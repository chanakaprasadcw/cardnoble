import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Search } from "lucide-react";
import { formatPrice } from "@/lib/utils";

const MOCK_PRODUCTS = [
  { id: "1", name: "Black Lotus", game: "MTG", type: "Card", condition: "NM", price: 999900, quantity: 1, isActive: true },
  { id: "2", name: "Charizard VMAX", game: "Pokémon", type: "Card", condition: "NM", price: 15000, quantity: 3, isActive: true },
  { id: "3", name: "Blue-Eyes White Dragon", game: "Yu-Gi-Oh!", type: "Card", condition: "LP", price: 8500, quantity: 2, isActive: true },
  { id: "4", name: "Booster Box - Scarlet & Violet", game: "Pokémon", type: "Sealed", condition: "-", price: 14999, quantity: 5, isActive: true },
  { id: "5", name: "Ultra Pro Deck Box", game: "Accessories", type: "Accessory", condition: "-", price: 1299, quantity: 20, isActive: false },
];

export default function ProductsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Products</h1>
          <p className="text-sm text-muted mt-1">
            Manage your product inventory
          </p>
        </div>
        <Link href="/admin/products/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Product
          </Button>
        </Link>
      </div>

      {/* Search & Filters */}
      <Card className="mb-6">
        <div className="flex items-center gap-4 p-4">
          <div className="flex flex-1 items-center rounded-lg border border-border bg-gray-50 px-3 py-2">
            <Search className="h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              className="ml-2 w-full bg-transparent text-sm outline-none"
            />
          </div>
          <select className="rounded-lg border border-border bg-white px-3 py-2 text-sm">
            <option>All Games</option>
            <option>MTG</option>
            <option>Pokémon</option>
            <option>Yu-Gi-Oh!</option>
          </select>
          <select className="rounded-lg border border-border bg-white px-3 py-2 text-sm">
            <option>All Types</option>
            <option>Cards</option>
            <option>Sealed</option>
            <option>Accessories</option>
          </select>
        </div>
      </Card>

      {/* Products Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">
                  Product
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">
                  Game
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">
                  Condition
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">
                  Stock
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">
                  Status
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {MOCK_PRODUCTS.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-8 rounded bg-gray-100 shrink-0" />
                      <span className="text-sm font-medium text-gray-900">
                        {product.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {product.game}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {product.type}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {product.condition}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {formatPrice(product.price)}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {product.quantity}
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={product.isActive ? "success" : "default"}>
                      {product.isActive ? "Active" : "Draft"}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="sm">
                      Edit
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
