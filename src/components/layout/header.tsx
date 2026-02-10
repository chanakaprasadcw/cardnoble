"use client";

import Link from "next/link";
import { Search, ShoppingCart, User, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart";
import { useState } from "react";
import { GAME_CATEGORIES } from "@/lib/constants";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const itemCount = useCartStore((s) => s.getItemCount());

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white font-bold text-lg">
              C
            </div>
            <span className="text-xl font-bold text-gray-900">CardNoble</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {Object.values(GAME_CATEGORIES).map((game) => (
              <Link
                key={game.slug}
                href={`/products?game=${game.slug}`}
                className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
              >
                {game.shortName}
              </Link>
            ))}
          </nav>

          {/* Search & Actions */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center rounded-lg border border-border bg-gray-50 px-3 py-1.5">
              <Search className="h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search cards..."
                className="ml-2 w-48 bg-transparent text-sm outline-none placeholder:text-gray-400"
              />
            </div>

            <Link href="/cart" className="relative p-2 text-gray-600 hover:text-primary">
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-danger text-[10px] font-bold text-white">
                  {itemCount}
                </span>
              )}
            </Link>

            <Link href="/auth/login">
              <Button variant="outline" size="sm" className="hidden sm:inline-flex">
                <User className="mr-1.5 h-4 w-4" />
                Sign In
              </Button>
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
          <div className="flex items-center rounded-lg border border-border bg-gray-50 px-3 py-2 mb-4">
            <Search className="h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search cards..."
              className="ml-2 w-full bg-transparent text-sm outline-none"
            />
          </div>
          <nav className="flex flex-col gap-2">
            {Object.values(GAME_CATEGORIES).map((game) => (
              <Link
                key={game.slug}
                href={`/products?game=${game.slug}`}
                className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
                onClick={() => setMobileMenuOpen(false)}
              >
                {game.name}
              </Link>
            ))}
          </nav>
          <div className="mt-4 border-t border-border pt-4">
            <Link href="/auth/login" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="primary" className="w-full">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
