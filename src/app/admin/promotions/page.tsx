import { Card, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus } from "lucide-react";

const MOCK_PROMOTIONS = [
  { id: "1", code: "WELCOME10", description: "10% off first order", type: "percentage", value: 10, used: 23, maxUses: 100, isActive: true },
  { id: "2", code: "SUMMER25", description: "25% off all products", type: "percentage", value: 25, used: 5, maxUses: 50, isActive: true },
  { id: "3", code: "FLAT5", description: "$5 off orders over $50", type: "fixed", value: 500, used: 45, maxUses: 45, isActive: false },
];

export default function PromotionsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Promotions</h1>
          <p className="text-sm text-muted mt-1">Manage discount codes and promotions</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Create Promotion
        </Button>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">Code</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">Description</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">Discount</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">Usage</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">Status</th>
                <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {MOCK_PROMOTIONS.map((promo) => (
                <tr key={promo.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <code className="rounded bg-gray-100 px-2 py-1 text-sm font-mono font-medium">
                      {promo.code}
                    </code>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{promo.description}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {promo.type === "percentage" ? `${promo.value}%` : `$${(promo.value / 100).toFixed(2)}`}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {promo.used} / {promo.maxUses || "∞"}
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={promo.isActive ? "success" : "default"}>
                      {promo.isActive ? "Active" : "Expired"}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="sm">Edit</Button>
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
