import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white font-bold">
                C
              </div>
              <span className="text-lg font-bold">CardNoble</span>
            </div>
            <p className="text-sm text-muted">
              The premier marketplace for trading card games. Buy and sell cards
              from trusted merchants.
            </p>
          </div>

          {/* Games */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-900">
              Games
            </h3>
            <ul className="space-y-2">
              <li><Link href="/products?game=mtg" className="text-sm text-muted hover:text-primary">Magic: The Gathering</Link></li>
              <li><Link href="/products?game=pokemon" className="text-sm text-muted hover:text-primary">Pokémon</Link></li>
              <li><Link href="/products?game=yugioh" className="text-sm text-muted hover:text-primary">Yu-Gi-Oh!</Link></li>
              <li><Link href="/products?game=one-piece" className="text-sm text-muted hover:text-primary">One Piece</Link></li>
              <li><Link href="/products?game=lorcana" className="text-sm text-muted hover:text-primary">Disney Lorcana</Link></li>
            </ul>
          </div>

          {/* For Merchants */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-900">
              For Merchants
            </h3>
            <ul className="space-y-2">
              <li><Link href="/auth/register?role=merchant" className="text-sm text-muted hover:text-primary">Sell on CardNoble</Link></li>
              <li><Link href="/admin/dashboard" className="text-sm text-muted hover:text-primary">Merchant Dashboard</Link></li>
              <li><Link href="#" className="text-sm text-muted hover:text-primary">Pricing</Link></li>
              <li><Link href="#" className="text-sm text-muted hover:text-primary">Help Center</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-900">
              Support
            </h3>
            <ul className="space-y-2">
              <li><Link href="#" className="text-sm text-muted hover:text-primary">Contact Us</Link></li>
              <li><Link href="#" className="text-sm text-muted hover:text-primary">FAQs</Link></li>
              <li><Link href="#" className="text-sm text-muted hover:text-primary">Terms of Service</Link></li>
              <li><Link href="#" className="text-sm text-muted hover:text-primary">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted">
          &copy; {new Date().getFullYear()} CardNoble. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
