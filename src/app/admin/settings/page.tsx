"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Upload } from "lucide-react";

export default function SettingsPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Store Settings</h1>
        <p className="text-sm text-muted mt-1">
          Configure your store details and preferences
        </p>
      </div>

      <div className="space-y-6 max-w-3xl">
        {/* Store Details */}
        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold">Store Details</h2>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              id="storeName"
              label="Store Name"
              defaultValue="Kevin's Cards"
            />
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Store Description
              </label>
              <textarea
                rows={3}
                className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                defaultValue="Your trusted source for trading cards and collectibles."
              />
            </div>
            <Input
              id="storeSlug"
              label="Store URL"
              defaultValue="kevinphp"
              disabled
            />
            <p className="text-xs text-muted">
              Your store URL: kevinphp.cardnoble.com
            </p>
          </CardContent>
        </Card>

        {/* Branding */}
        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold">Branding</h2>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Store Logo
              </label>
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-lg bg-gray-100 flex items-center justify-center">
                  <Upload className="h-6 w-6 text-gray-400" />
                </div>
                <Button variant="outline" size="sm">
                  Upload Logo
                </Button>
              </div>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Theme Color
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  defaultValue="#1e40af"
                  className="h-10 w-10 rounded border border-border cursor-pointer"
                />
                <Input
                  id="themeColor"
                  defaultValue="#1e40af"
                  className="max-w-[150px]"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment */}
        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold">Payment Settings</h2>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border border-border p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Stripe</h3>
                  <p className="text-sm text-muted">Accept credit card payments</p>
                </div>
                <Button variant="outline" size="sm">Connect</Button>
              </div>
            </div>
            <div className="rounded-lg border border-border p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">PayPal</h3>
                  <p className="text-sm text-muted">Accept PayPal payments</p>
                </div>
                <Button variant="outline" size="sm">Connect</Button>
              </div>
            </div>
            <Input
              id="currency"
              label="Default Currency"
              defaultValue="USD"
            />
          </CardContent>
        </Card>

        {/* Save */}
        <div className="flex justify-end">
          <Button>Save Changes</Button>
        </div>
      </div>
    </div>
  );
}
