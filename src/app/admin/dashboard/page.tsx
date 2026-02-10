import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  DollarSign,
  ShoppingCart,
  Package,
  TrendingUp,
} from "lucide-react";

const stats = [
  {
    label: "Total Revenue",
    value: "$12,450.00",
    change: "+12.5%",
    icon: DollarSign,
    color: "text-green-600 bg-green-100",
  },
  {
    label: "Orders",
    value: "156",
    change: "+8.2%",
    icon: ShoppingCart,
    color: "text-blue-600 bg-blue-100",
  },
  {
    label: "Products Listed",
    value: "342",
    change: "+23",
    icon: Package,
    color: "text-purple-600 bg-purple-100",
  },
  {
    label: "Conversion Rate",
    value: "3.2%",
    change: "+0.4%",
    icon: TrendingUp,
    color: "text-orange-600 bg-orange-100",
  },
];

const recentOrders = [
  {
    id: "ORD-001",
    customer: "John Smith",
    product: "Black Lotus (Alpha)",
    total: "$9,999.00",
    status: "shipped",
  },
  {
    id: "ORD-002",
    customer: "Jane Doe",
    product: "Charizard VMAX",
    total: "$150.00",
    status: "processing",
  },
  {
    id: "ORD-003",
    customer: "Mike Wilson",
    product: "Booster Box - SV",
    total: "$149.99",
    status: "pending",
  },
  {
    id: "ORD-004",
    customer: "Sarah Lee",
    product: "Blue-Eyes White Dragon",
    total: "$85.00",
    status: "delivered",
  },
  {
    id: "ORD-005",
    customer: "Tom Brown",
    product: "Pikachu VMAX",
    total: "$185.00",
    status: "confirmed",
  },
];

const statusColors: Record<string, "success" | "warning" | "info" | "default" | "danger"> = {
  pending: "warning",
  confirmed: "info",
  processing: "info",
  shipped: "default",
  delivered: "success",
  cancelled: "danger",
};

export default function DashboardPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-muted mt-1">
          Welcome back! Here&apos;s an overview of your store.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="flex items-center gap-4">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-lg ${stat.color}`}
              >
                <stat.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stat.value}
                </p>
                <p className="text-xs text-green-600">{stat.change}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Orders */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold">Recent Orders</h2>
        </CardHeader>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">
                  Order ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">
                  Product
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-primary">
                    {order.id}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {order.customer}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {order.product}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {order.total}
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={statusColors[order.status] || "default"}>
                      {order.status.charAt(0).toUpperCase() +
                        order.status.slice(1)}
                    </Badge>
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
