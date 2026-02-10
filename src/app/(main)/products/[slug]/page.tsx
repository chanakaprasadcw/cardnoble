"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import { ShoppingCart, Minus, Plus, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

// Mock data - will be replaced with database query
const MOCK_PRODUCT = {
  id: "1",
  name: "Black Lotus",
  slug: "black-lotus",
  description:
    "One of the most iconic and valuable cards in Magic: The Gathering history. This Alpha edition Black Lotus is in Near Mint condition.",
  type: "card" as const,
  game: "mtg" as const,
  setName: "Alpha",
  rarity: "Rare",
  condition: "near_mint" as const,
  language: "English",
  priceInCents: 999900,
  compareAtPriceInCents: null,
  quantity: 1,
  imageUrl: null,
  isFeatured: true,
  merchantId: "m1",
  merchantSlug: "kevinphp",
  merchantName: "Kevin's Cards",
};

export default function ProductDetailPage() {
  const [qty, setQty] = useState(1);
  const addItem = useCartStore((s) => s.addItem);
  const product = MOCK_PRODUCT;

  const handleAddToCart = () => {
    addItem(
      {
        id: product.id,
        name: product.name,
        slug: product.slug,
        priceInCents: product.priceInCents,
        imageUrl: product.imageUrl,
        merchantId: product.merchantId,
        merchantSlug: product.merchantSlug,
        merchantName: product.merchantName,
        maxQuantity: product.quantity,
      },
      qty
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/products"
        className="mb-6 inline-flex items-center text-sm text-muted hover:text-primary"
      >
        <ArrowLeft className="mr-1 h-4 w-4" />
        Back to Products
      </Link>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Image */}
        <div className="aspect-[3/4] rounded-xl bg-gray-100 flex items-center justify-center">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="h-full w-full rounded-xl object-cover"
            />
          ) : (
            <div className="text-gray-300">
              <svg
                className="h-32 w-32"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <div className="mb-4 flex flex-wrap gap-2">
            <Badge variant="info">MTG</Badge>
            <Badge>Near Mint</Badge>
            {product.isFeatured && <Badge variant="warning">Featured</Badge>}
          </div>

          <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>

          <p className="mt-1 text-sm text-muted">
            {product.setName} &middot; {product.rarity} &middot;{" "}
            {product.language}
          </p>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-gray-900">
              {formatPrice(product.priceInCents)}
            </span>
            {product.compareAtPriceInCents && (
              <span className="text-lg text-muted line-through">
                {formatPrice(product.compareAtPriceInCents)}
              </span>
            )}
          </div>

          <p className="mt-2 text-sm text-muted">
            Sold by{" "}
            <Link
              href={`/${product.merchantSlug}`}
              className="font-medium text-primary hover:underline"
            >
              {product.merchantName}
            </Link>
          </p>

          <div className="mt-6 border-t border-border pt-6">
            <p className="text-sm text-gray-700">{product.description}</p>
          </div>

          {/* Add to Cart */}
          <Card className="mt-6">
            <CardContent className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">
                  Quantity
                </span>
                <span className="text-sm text-muted">
                  {product.quantity} available
                </span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="rounded-lg border border-border p-2 hover:bg-gray-50"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center font-medium">{qty}</span>
                <button
                  onClick={() => setQty(Math.min(product.quantity, qty + 1))}
                  className="rounded-lg border border-border p-2 hover:bg-gray-50"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <Button
                size="lg"
                className="w-full"
                onClick={handleAddToCart}
                disabled={product.quantity <= 0}
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                {product.quantity <= 0 ? "Out of Stock" : "Add to Cart"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
