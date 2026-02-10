import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const game = searchParams.get("game");
    const type = searchParams.get("type");
    const merchantSlug = searchParams.get("merchant");
    const search = searchParams.get("search");
    const sort = searchParams.get("sort") || "newest";
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");

    const where: Record<string, unknown> = { isActive: true };

    if (game) {
      where.game = game.toUpperCase();
    }
    if (type) {
      where.type = type.toUpperCase();
    }
    if (merchantSlug) {
      where.merchant = { slug: merchantSlug };
    }
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { setName: { contains: search, mode: "insensitive" } },
      ];
    }

    const orderBy: Record<string, string> = {};
    switch (sort) {
      case "price_asc":
        orderBy.priceInCents = "asc";
        break;
      case "price_desc":
        orderBy.priceInCents = "desc";
        break;
      case "name":
        orderBy.name = "asc";
        break;
      default:
        orderBy.createdAt = "desc";
    }

    const [products, total] = await Promise.all([
      db.product.findMany({
        where,
        include: {
          merchant: {
            select: { slug: true, storeName: true },
          },
        },
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
      }),
      db.product.count({ where }),
    ]);

    return NextResponse.json({
      products,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Products fetch error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // TODO: Verify authentication and merchant ownership
    const {
      name,
      description,
      type,
      game,
      setName,
      rarity,
      condition,
      priceInCents,
      compareAtPriceInCents,
      quantity,
      imageUrl,
      merchantId,
      isFeatured,
    } = body;

    if (!name || !priceInCents || !merchantId) {
      return NextResponse.json(
        { error: "Name, price, and merchant are required" },
        { status: 400 }
      );
    }

    // Generate slug
    const slug = name
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_]+/g, "-")
      .replace(/^-+|-+$/g, "");

    const product = await db.product.create({
      data: {
        merchantId,
        name,
        slug,
        description,
        type: type || "CARD",
        game: game || "MTG",
        setName,
        rarity,
        condition,
        priceInCents,
        compareAtPriceInCents,
        quantity: quantity || 0,
        imageUrl,
        isFeatured: isFeatured || false,
      },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error("Product creation error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
