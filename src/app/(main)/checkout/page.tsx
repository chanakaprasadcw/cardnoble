"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import { CreditCard, Lock } from "lucide-react";

export default function CheckoutPage() {
  const { items, getTotal } = useCartStore();

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Checkout</h1>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        {/* Form */}
        <div className="lg:col-span-3 space-y-6">
          {/* Shipping */}
          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold">Shipping Address</h2>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input label="First Name" placeholder="John" id="firstName" />
              <Input label="Last Name" placeholder="Doe" id="lastName" />
              <div className="sm:col-span-2">
                <Input
                  label="Email"
                  type="email"
                  placeholder="john@example.com"
                  id="email"
                />
              </div>
              <div className="sm:col-span-2">
                <Input
                  label="Address"
                  placeholder="123 Main St"
                  id="address1"
                />
              </div>
              <div className="sm:col-span-2">
                <Input
                  label="Apartment, suite, etc. (optional)"
                  placeholder="Apt 4B"
                  id="address2"
                />
              </div>
              <Input label="City" placeholder="New York" id="city" />
              <Input label="State / Province" placeholder="NY" id="state" />
              <Input label="ZIP / Postal Code" placeholder="10001" id="zip" />
              <Input label="Country" placeholder="United States" id="country" />
            </CardContent>
          </Card>

          {/* Payment */}
          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Payment
              </h2>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg border border-border bg-gray-50 p-4 text-center text-sm text-muted">
                <Lock className="mx-auto h-8 w-8 mb-2 text-gray-400" />
                <p>
                  Stripe and PayPal payment integration will be connected here.
                </p>
                <p className="mt-1">
                  Secure payments with buyer protection.
                </p>
              </div>

              <div className="flex gap-3">
                <Button variant="primary" size="lg" className="flex-1">
                  Pay with Stripe
                </Button>
                <Button variant="outline" size="lg" className="flex-1">
                  Pay with PayPal
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-2">
          <Card className="sticky top-24">
            <CardHeader>
              <h2 className="text-lg font-semibold">Order Summary</h2>
            </CardHeader>
            <CardContent className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex items-center justify-between text-sm"
                >
                  <div className="flex-1 min-w-0">
                    <p className="truncate font-medium">{item.product.name}</p>
                    <p className="text-muted">Qty: {item.quantity}</p>
                  </div>
                  <span className="ml-4 font-medium">
                    {formatPrice(item.product.priceInCents * item.quantity)}
                  </span>
                </div>
              ))}

              <div className="border-t border-border pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Subtotal</span>
                  <span>{formatPrice(getTotal())}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Shipping</span>
                  <span className="text-muted">TBD</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Tax</span>
                  <span className="text-muted">TBD</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t border-border pt-2">
                  <span>Total</span>
                  <span>{formatPrice(getTotal())}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
