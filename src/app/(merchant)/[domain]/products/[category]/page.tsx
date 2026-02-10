import { ProductCard } from "@/components/products/product-card";
import { ProductGrid } from "@/components/products/product-grid";
import { GAME_CATEGORIES, CARD_CONDITIONS, PRODUCT_TYPES } from "@/lib/constants";

// Mock products per category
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
  },
  {
    id: "2",
    name: "Mox Sapphire",
    slug: "mox-sapphire",
    imageUrl: null,
    priceInCents: 350000,
    compareAtPriceInCents: null,
    condition: "lightly_played" as const,
    setName: "Beta",
    quantity: 1,
  },
  {
    id: "3",
    name: "Underground Sea",
    slug: "underground-sea",
    imageUrl: null,
    priceInCents: 75000,
    compareAtPriceInCents: 85000,
    condition: "near_mint" as const,
    setName: "Revised",
    quantity: 2,
  },
];

interface CategoryPageProps {
  params: Promise<{ domain: string; category: string }>;
}

export default async function MerchantCategoryPage({ params }: CategoryPageProps) {
  const { domain, category } = await params;

  const gameInfo = Object.values(GAME_CATEGORIES).find(
    (g) => g.slug === category
  );
  const gameName = gameInfo?.name || category;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">{gameName}</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters */}
        <aside className="w-full lg:w-56 shrink-0">
          <div className="space-y-6">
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

            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-2">
                Price
              </h3>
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
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-muted">
              {MOCK_PRODUCTS.length} products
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
                href={`/${domain}/products/${category}/${product.slug}`}
              />
            ))}
          </ProductGrid>
        </div>
      </div>
    </div>
  );
}
