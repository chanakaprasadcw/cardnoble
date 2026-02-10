import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get("slug");

    if (slug) {
      const merchant = await db.merchant.findUnique({
        where: { slug },
        include: {
          user: { select: { name: true, email: true } },
          _count: { select: { products: true, orders: true } },
        },
      });

      if (!merchant || !merchant.isActive) {
        return NextResponse.json(
          { error: "Merchant not found" },
          { status: 404 }
        );
      }

      return NextResponse.json(merchant);
    }

    // List active merchants
    const merchants = await db.merchant.findMany({
      where: { isActive: true },
      select: {
        id: true,
        slug: true,
        storeName: true,
        description: true,
        logoUrl: true,
        _count: { select: { products: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ merchants });
  } catch (error) {
    console.error("Merchants fetch error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
