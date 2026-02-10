"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Truck } from "lucide-react";

const MOCK_METHODS = [
  { id: "1", name: "Standard Shipping", description: "5-7 business days", price: 499, minDays: 5, maxDays: 7, isActive: true },
  { id: "2", name: "Express Shipping", description: "2-3 business days", price: 1299, minDays: 2, maxDays: 3, isActive: true },
  { id: "3", name: "Free Shipping (Orders $50+)", description: "7-10 business days", price: 0, minDays: 7, maxDays: 10, isActive: true },
  { id: "4", name: "International Shipping", description: "10-20 business days", price: 2499, minDays: 10, maxDays: 20, isActive: false },
];

export default function ShippingPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Shipping Methods</h1>
          <p className="text-sm text-muted mt-1">Configure shipping options for your store</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Method
        </Button>
      </div>

      <div className="grid gap-4">
        {MOCK_METHODS.map((method) => (
          <Card key={method.id}>
            <CardContent className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                  <Truck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">{method.name}</h3>
                  <p className="text-sm text-muted">{method.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-gray-900">
                  {method.price === 0 ? "Free" : `$${(method.price / 100).toFixed(2)}`}
                </span>
                <Badge variant={method.isActive ? "success" : "default"}>
                  {method.isActive ? "Active" : "Inactive"}
                </Badge>
                <Button variant="ghost" size="sm">Edit</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
