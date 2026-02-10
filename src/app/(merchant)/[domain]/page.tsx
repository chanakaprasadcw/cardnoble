import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/products/product-card";
import { ProductGrid } from "@/components/products/product-grid";
import { GAME_CATEGORIES } from "@/lib/constants";

// Mock data - will be replaced with database queries
const MOCK_FEATURED = [
  {
    id: "1",
    name: "Charizard VMAX Rainbow Rare",
    slug: "charizard-vmax-rainbow",
    imageUrl: null,
    priceInCents: 25000,
    compareAtPriceInCents: 30000,
    condition: "near_mint" as const,
    setName: "Champion's Path",
    quantity: 2,
  },
  {
    id: "2",
    name: "Pikachu VMAX Secret Rare",
    slug: "pikachu-vmax-secret",
    imageUrl: null,
    priceInCents: 18500,
    compareAtPriceInCents: null,
    condition: "near_mint" as const,
    setName: "Vivid Voltage",
    quantity: 1,
  },
  {
    id: "3",
    name: "Booster Box - Scarlet & Violet",
    slug: "booster-box-sv",
    imageUrl: null,
    priceInCents: 14999,
    compareAtPriceInCents: 16999,
    condition: null,
    setName: "Scarlet & Violet",
    quantity: 5,
  },
];

interface MerchantHomePageProps {
  params: Promise<{ domain: string }>;
}

export default async function MerchantHomePage({ params }: MerchantHomePageProps) {
  const { domain } = await params;

  return (
    <div>
      {/* Banner */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-700 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold sm:text-4xl">
            Welcome to Our Store
          </h1>
          <p className="mt-2 text-gray-300 max-w-xl">
            Browse our selection of trading cards, sealed products, and
            accessories. Quality cards at competitive prices.
          </p>
          <Link href={`/${domain}/products/mtg`}>
            <Button
              variant="outline"
              size="lg"
              className="mt-6 border-white text-white hover:bg-white/10"
            >
              Browse Products
            </Button>
          </Link>
        </div>
      </section>

      {/* Game Categories */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">
          Shop by Game
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {Object.entries(GAME_CATEGORIES)
            .filter(([key]) => key !== "other")
            .map(([key, game]) => (
              <Link
                key={key}
                href={`/${domain}/products/${game.slug}`}
                className="group rounded-xl border border-border bg-white p-4 text-center transition-shadow hover:shadow-md"
              >
                <div className="text-2xl font-bold text-primary/20 mb-2">
                  {game.shortName}
                </div>
                <h3 className="text-sm font-semibold text-gray-900 group-hover:text-primary">
                  {game.name}
                </h3>
              </Link>
            ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Featured Products</h2>
          <Link
            href={`/${domain}/products/mtg`}
            className="text-sm text-primary hover:underline"
          >
            View All
          </Link>
        </div>
        <ProductGrid>
          {MOCK_FEATURED.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              href={`/${domain}/products/mtg/${product.slug}`}
            />
          ))}
        </ProductGrid>
      </section>
    </div>
  );
}
