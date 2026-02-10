import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

async function getUserFromSession(request: NextRequest) {
  const token = request.cookies.get("session_token")?.value;
  if (!token) return null;

  const session = await db.session.findUnique({
    where: { token },
    include: { user: true },
  });

  if (!session || session.expiresAt < new Date()) return null;
  return session.user;
}

export async function GET(request: NextRequest) {
  try {
    const user = await getUserFromSession(request);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");

    const where: Record<string, unknown> = {};

    // If merchant, show orders for their store
    if (user.role === "MERCHANT") {
      const merchant = await db.merchant.findUnique({
        where: { userId: user.id },
      });
      if (merchant) {
        where.merchantId = merchant.id;
      }
    } else {
      where.userId = user.id;
    }

    if (status) {
      where.status = status.toUpperCase();
    }

    const [orders, total] = await Promise.all([
      db.order.findMany({
        where,
        include: {
          items: { include: { product: true } },
          user: { select: { name: true, email: true } },
          merchant: { select: { storeName: true, slug: true } },
        },
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      db.order.count({ where }),
    ]);

    return NextResponse.json({
      orders,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Orders fetch error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getUserFromSession(request);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { shippingAddress, shippingMethod } = await request.json();

    // Get user's cart items
    const cartItems = await db.cartItem.findMany({
      where: { userId: user.id },
      include: {
        product: {
          include: { merchant: true },
        },
      },
    });

    if (cartItems.length === 0) {
      return NextResponse.json(
        { error: "Cart is empty" },
        { status: 400 }
      );
    }

    // Group cart items by merchant
    const merchantGroups = new Map<
      string,
      typeof cartItems
    >();
    for (const item of cartItems) {
      const mid = item.product.merchantId;
      if (!merchantGroups.has(mid)) {
        merchantGroups.set(mid, []);
      }
      merchantGroups.get(mid)!.push(item);
    }

    // Create one order per merchant
    const orders = [];
    for (const [merchantId, items] of merchantGroups) {
      const totalInCents = items.reduce(
        (sum, item) => sum + item.product.priceInCents * item.quantity,
        0
      );

      const order = await db.order.create({
        data: {
          userId: user.id,
          merchantId,
          totalInCents,
          shippingMethod,
          items: {
            create: items.map((item) => ({
              productId: item.productId,
              productName: item.product.name,
              quantity: item.quantity,
              priceInCents: item.product.priceInCents,
            })),
          },
          shippingAddress: shippingAddress
            ? {
                create: {
                  name: shippingAddress.name,
                  line1: shippingAddress.line1,
                  line2: shippingAddress.line2,
                  city: shippingAddress.city,
                  state: shippingAddress.state,
                  zip: shippingAddress.zip,
                  country: shippingAddress.country || "US",
                },
              }
            : undefined,
        },
        include: { items: true },
      });

      // Decrement stock
      for (const item of items) {
        await db.product.update({
          where: { id: item.productId },
          data: { quantity: { decrement: item.quantity } },
        });
      }

      orders.push(order);
    }

    // Clear cart
    await db.cartItem.deleteMany({ where: { userId: user.id } });

    return NextResponse.json({ orders }, { status: 201 });
  } catch (error) {
    console.error("Order creation error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
