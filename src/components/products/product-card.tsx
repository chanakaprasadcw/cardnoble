import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";
import { CARD_CONDITIONS } from "@/lib/constants";
import type { CardCondition } from "@/types";

interface ProductCardProps {
  id: string;
  name: string;
  slug: string;
  imageUrl: string | null;
  priceInCents: number;
  compareAtPriceInCents?: number | null;
  condition?: CardCondition | null;
  setName?: string | null;
  quantity: number;
  href: string;
  merchantName?: string;
}

export function ProductCard({
  name,
  imageUrl,
  priceInCents,
  compareAtPriceInCents,
  condition,
  setName,
  quantity,
  href,
  merchantName,
}: ProductCardProps) {
  const isOnSale = compareAtPriceInCents && compareAtPriceInCents > priceInCents;
  const isOutOfStock = quantity <= 0;

  return (
    <Link href={href}>
      <Card className="group overflow-hidden transition-shadow hover:shadow-md">
        {/* Image */}
        <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={name}
              className="h-full w-full object-cover transition-transform group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-gray-400">
              <svg
                className="h-16 w-16"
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

          {/* Badges */}
          <div className="absolute left-2 top-2 flex flex-col gap-1">
            {isOnSale && <Badge variant="danger">Sale</Badge>}
            {isOutOfStock && <Badge variant="default">Sold Out</Badge>}
          </div>
        </div>

        {/* Info */}
        <div className="p-3">
          <h3 className="text-sm font-medium text-gray-900 line-clamp-2 mb-1">
            {name}
          </h3>

          {setName && (
            <p className="text-xs text-muted mb-1">{setName}</p>
          )}

          {condition && (
            <p className="text-xs text-muted mb-2">
              {CARD_CONDITIONS[condition]?.label}
            </p>
          )}

          <div className="flex items-center gap-2">
            <span className="text-base font-bold text-gray-900">
              {formatPrice(priceInCents)}
            </span>
            {isOnSale && (
              <span className="text-sm text-muted line-through">
                {formatPrice(compareAtPriceInCents!)}
              </span>
            )}
          </div>

          {merchantName && (
            <p className="mt-1 text-xs text-muted">by {merchantName}</p>
          )}
        </div>
      </Card>
    </Link>
  );
}
