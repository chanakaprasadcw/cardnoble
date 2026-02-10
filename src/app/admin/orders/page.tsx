import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

const MOCK_ORDERS = [
  { id: "ORD-001", customer: "John Smith", email: "john@example.com", items: 1, total: "$9,999.00", status: "shipped", date: "2025-01-15" },
  { id: "ORD-002", customer: "Jane Doe", email: "jane@example.com", items: 2, total: "$300.00", status: "processing", date: "2025-01-14" },
  { id: "ORD-003", customer: "Mike Wilson", email: "mike@example.com", items: 1, total: "$149.99", status: "pending", date: "2025-01-14" },
  { id: "ORD-004", customer: "Sarah Lee", email: "sarah@example.com", items: 3, total: "$425.00", status: "delivered", date: "2025-01-13" },
  { id: "ORD-005", customer: "Tom Brown", email: "tom@example.com", items: 1, total: "$185.00", status: "confirmed", date: "2025-01-12" },
  { id: "ORD-006", customer: "Alice Chen", email: "alice@example.com", items: 2, total: "$67.50", status: "cancelled", date: "2025-01-11" },
];

const statusVariant: Record<string, "success" | "warning" | "info" | "default" | "danger"> = {
  pending: "warning",
  confirmed: "info",
  processing: "info",
  shipped: "default",
  delivered: "success",
  cancelled: "danger",
  refunded: "danger",
};

export default function OrdersPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
        <p className="text-sm text-muted mt-1">Manage and fulfill customer orders</p>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <div className="flex items-center gap-4 p-4">
          <div className="flex flex-1 items-center rounded-lg border border-border bg-gray-50 px-3 py-2">
            <Search className="h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search orders..."
              className="ml-2 w-full bg-transparent text-sm outline-none"
            />
          </div>
          <select className="rounded-lg border border-border bg-white px-3 py-2 text-sm">
            <option>All Statuses</option>
            <option>Pending</option>
            <option>Confirmed</option>
            <option>Processing</option>
            <option>Shipped</option>
            <option>Delivered</option>
            <option>Cancelled</option>
          </select>
        </div>
      </Card>

      {/* Orders Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">Order</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">Items</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">Total</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted">Date</th>
                <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {MOCK_ORDERS.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-primary">{order.id}</td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-gray-900">{order.customer}</p>
                    <p className="text-xs text-muted">{order.email}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{order.items}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{order.total}</td>
                  <td className="px-6 py-4">
                    <Badge variant={statusVariant[order.status] || "default"}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{order.date}</td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="sm">View</Button>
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
