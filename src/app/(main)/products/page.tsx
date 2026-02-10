import { ProductCard } from "@/components/products/product-card";
import { ProductGrid } from "@/components/products/product-grid";
import { GAME_CATEGORIES, CARD_CONDITIONS, PRODUCT_TYPES } from "@/lib/constants";

// This will be replaced with real data from the database
const MOCK_PRODUCTS = [
  {
    id: "1",
    name: "Black Lotus",
    slug: "black-lotus",
    imageUrl: null,
    priceInCents: 999900,
    compareAtPriceInCents: null,
    condition: "near_mint" as const,
    setName: "Alpha",
    quantity: 1,
    merchantName: "Kevin's Cards",
  },
  {
    id: "2",
    name: "Charizard VMAX",
    slug: "charizard-vmax",
    imageUrl: null,
    priceInCents: 15000,
    compareAtPriceInCents: 20000,
    condition: "near_mint" as const,
    setName: "Champion's Path",
    quantity: 3,
    merchantName: "Tom's TCG",
  },
  {
    id: "3",
    name: "Blue-Eyes White Dragon",
    slug: "blue-eyes-white-dragon",
    imageUrl: null,
    priceInCents: 8500,
    compareAtPriceInCents: null,
    condition: "lightly_played" as const,
    setName: "Legend of Blue Eyes",
    quantity: 2,
    merchantName: "Mr. Ephraiel",
  },
];

interface ProductsPageProps {
  searchParams: Promise<{ game?: string; type?: string; condition?: string; sort?: string }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const activeGame = params.game || "all";

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        {activeGame !== "all"
          ? GAME_CATEGORIES[activeGame as keyof typeof GAME_CATEGORIES]?.name || "Products"
          : "All Products"}
      </h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside className="w-full lg:w-56 shrink-0">
          <div className="space-y-6">
            {/* Game Filter */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Game</h3>
              <div className="space-y-1">
                <a
                  href="/products"
                  className={`block rounded px-2 py-1 text-sm ${
                    activeGame === "all"
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  All Games
                </a>
                {Object.entries(GAME_CATEGORIES).map(([key, game]) => (
                  <a
                    key={key}
                    href={`/products?game=${game.slug}`}
                    className={`block rounded px-2 py-1 text-sm ${
                      activeGame === game.slug
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {game.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Type Filter */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-2">
                Product Type
              </h3>
              <div className="space-y-1">
                {Object.entries(PRODUCT_TYPES).map(([key, type]) => (
                  <label
                    key={key}
                    className="flex items-center gap-2 px-2 py-1 text-sm text-gray-600"
                  >
                    <input type="checkbox" className="rounded border-gray-300" />
                    {type.label}
                  </label>
                ))}
              </div>
            </div>

            {/* Condition Filter */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-2">
                Condition
              </h3>
              <div className="space-y-1">
                {Object.entries(CARD_CONDITIONS).map(([key, cond]) => (
                  <label
                    key={key}
                    className="flex items-center gap-2 px-2 py-1 text-sm text-gray-600"
                  >
                    <input type="checkbox" className="rounded border-gray-300" />
                    {cond.label}
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Price</h3>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  className="w-full rounded border border-border px-2 py-1 text-sm"
                />
                <span className="text-gray-400">-</span>
                <input
                  type="number"
                  placeholder="Max"
                  className="w-full rounded border border-border px-2 py-1 text-sm"
                />
              </div>
            </div>
          </div>
        </aside>

        {/* Products */}
        <div className="flex-1">
          {/* Sort Bar */}
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-muted">
              {MOCK_PRODUCTS.length} products found
            </p>
            <select className="rounded border border-border bg-white px-3 py-1.5 text-sm">
              <option>Sort: Newest</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Name: A-Z</option>
            </select>
          </div>

          <ProductGrid>
            {MOCK_PRODUCTS.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                href={`/products/${product.slug}`}
              />
            ))}
          </ProductGrid>

          {MOCK_PRODUCTS.length === 0 && (
            <div className="py-20 text-center text-muted">
              <p className="text-lg">No products found</p>
              <p className="text-sm mt-1">Try adjusting your filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
