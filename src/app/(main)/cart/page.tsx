"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import { Trash2, Plus, Minus, ShoppingCart, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotal, clearCart } =
    useCartStore();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <ShoppingCart className="mx-auto h-16 w-16 text-gray-300" />
        <h1 className="mt-4 text-2xl font-bold text-gray-900">
          Your Cart is Empty
        </h1>
        <p className="mt-2 text-muted">
          Browse our marketplace to find amazing trading cards.
        </p>
        <Link href="/products" className="mt-6 inline-block">
          <Button>Browse Products</Button>
        </Link>
      </div>
    );
  }

  // Group items by merchant
  const groupedItems = items.reduce(
    (groups, item) => {
      const key = item.product.merchantSlug;
      if (!groups[key]) {
        groups[key] = {
          merchantName: item.product.merchantName,
          merchantSlug: item.product.merchantSlug,
          items: [],
        };
      }
      groups[key].items.push(item);
      return groups;
    },
    {} as Record<
      string,
      { merchantName: string; merchantSlug: string; items: typeof items }
    >
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Shopping Cart</h1>
        <button
          onClick={clearCart}
          className="text-sm text-muted hover:text-danger"
        >
          Clear Cart
        </button>
      </div>

      <div className="space-y-6">
        {Object.entries(groupedItems).map(([slug, group]) => (
          <Card key={slug}>
            <CardHeader>
              <Link
                href={`/${group.merchantSlug}`}
                className="text-sm font-medium text-primary hover:underline"
              >
                {group.merchantName}
              </Link>
            </CardHeader>
            <CardContent className="divide-y divide-border">
              {group.items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
                >
                  {/* Image */}
                  <div className="h-20 w-16 rounded-lg bg-gray-100 shrink-0 flex items-center justify-center overflow-hidden">
                    {item.product.imageUrl ? (
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-xs text-gray-400">No img</span>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-gray-900 truncate">
                      {item.product.name}
                    </h3>
                    <p className="text-sm text-muted">
                      {formatPrice(item.product.priceInCents)} each
                    </p>
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity - 1)
                      }
                      className="rounded border border-border p-1 hover:bg-gray-50"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-8 text-center text-sm font-medium">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity + 1)
                      }
                      className="rounded border border-border p-1 hover:bg-gray-50"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>

                  {/* Price & Remove */}
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">
                      {formatPrice(
                        item.product.priceInCents * item.quantity
                      )}
                    </p>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="mt-1 text-xs text-muted hover:text-danger"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}

        {/* Order Summary */}
        <Card>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted">Subtotal</span>
                <span className="font-medium">{formatPrice(getTotal())}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">Shipping</span>
                <span className="text-muted">Calculated at checkout</span>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-3">
            <div className="flex w-full justify-between text-lg font-bold">
              <span>Total</span>
              <span>{formatPrice(getTotal())}</span>
            </div>
            <Link href="/checkout" className="w-full">
              <Button size="lg" className="w-full">
                Proceed to Checkout
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
