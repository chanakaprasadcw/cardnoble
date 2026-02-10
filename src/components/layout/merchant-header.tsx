"use client";

import Link from "next/link";
import { Search, ShoppingCart, Menu, X } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { useState } from "react";
import { GAME_CATEGORIES } from "@/lib/constants";

interface MerchantHeaderProps {
  merchantSlug: string;
  storeName: string;
  logoUrl?: string | null;
  themeColor?: string;
}

export function MerchantHeader({
  merchantSlug,
  storeName,
  logoUrl,
  themeColor = "#1e40af",
}: MerchantHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const itemCount = useCartStore((s) => s.getItemCount());

  const basePath = `/${merchantSlug}`;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Merchant Logo & Name */}
          <Link href={basePath} className="flex items-center gap-2">
            {logoUrl ? (
              <img src={logoUrl} alt={storeName} className="h-9 w-9 rounded-lg object-cover" />
            ) : (
              <div
                className="flex h-9 w-9 items-center justify-center rounded-lg text-white font-bold text-lg"
                style={{ backgroundColor: themeColor }}
              >
                {storeName.charAt(0).toUpperCase()}
              </div>
            )}
            <span className="text-xl font-bold text-gray-900">{storeName}</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {Object.values(GAME_CATEGORIES)
              .filter((g) => g.slug !== "other")
              .map((game) => (
                <Link
                  key={game.slug}
                  href={`${basePath}/products/${game.slug}`}
                  className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                >
                  {game.shortName}
                </Link>
              ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center rounded-lg border border-border bg-gray-50 px-3 py-1.5">
              <Search className="h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search this store..."
                className="ml-2 w-40 bg-transparent text-sm outline-none placeholder:text-gray-400"
              />
            </div>

            <Link href="/cart" className="relative p-2 text-gray-600 hover:text-gray-900">
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                  {itemCount}
                </span>
              )}
            </Link>

            <button
              className="p-2 md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2">
            {Object.values(GAME_CATEGORIES)
              .filter((g) => g.slug !== "other")
              .map((game) => (
                <Link
                  key={game.slug}
                  href={`${basePath}/products/${game.slug}`}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {game.name}
                </Link>
              ))}
          </nav>
        </div>
      )}

      {/* "Powered by" banner */}
      <div className="border-t border-border bg-gray-50 px-4 py-1 text-center text-xs text-muted">
        Powered by{" "}
        <a href="https://cardnoble.com" className="font-medium hover:underline">
          CardNoble
        </a>
      </div>
    </header>
  );
}
