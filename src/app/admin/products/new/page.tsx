"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowLeft, Upload } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const gameOptions = [
  { value: "MTG", label: "Magic: The Gathering" },
  { value: "POKEMON", label: "Pokémon" },
  { value: "YUGIOH", label: "Yu-Gi-Oh!" },
  { value: "ONE_PIECE", label: "One Piece" },
  { value: "LORCANA", label: "Disney Lorcana" },
  { value: "OTHER", label: "Other" },
];

const typeOptions = [
  { value: "CARD", label: "Single Card" },
  { value: "SEALED", label: "Sealed Product" },
  { value: "ACCESSORY", label: "Accessory" },
];

const conditionOptions = [
  { value: "", label: "N/A (Sealed/Accessory)" },
  { value: "NEAR_MINT", label: "Near Mint" },
  { value: "LIGHTLY_PLAYED", label: "Lightly Played" },
  { value: "MODERATELY_PLAYED", label: "Moderately Played" },
  { value: "HEAVILY_PLAYED", label: "Heavily Played" },
  { value: "DAMAGED", label: "Damaged" },
];

export default function NewProductPage() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // TODO: Submit to API
    setTimeout(() => setLoading(false), 1000);
  };

  return (
    <div>
      <Link
        href="/admin/products"
        className="mb-6 inline-flex items-center text-sm text-muted hover:text-primary"
      >
        <ArrowLeft className="mr-1 h-4 w-4" />
        Back to Products
      </Link>

      <h1 className="text-2xl font-bold text-gray-900 mb-6">Add New Product</h1>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold">Product Information</h2>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input id="name" label="Product Name" placeholder="e.g., Black Lotus" required />
                <div className="grid grid-cols-2 gap-4">
                  <Select id="game" label="Game" options={gameOptions} />
                  <Select id="type" label="Product Type" options={typeOptions} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input id="setName" label="Set / Edition" placeholder="e.g., Alpha" />
                  <Select id="condition" label="Condition" options={conditionOptions} />
                </div>
                <Input id="rarity" label="Rarity" placeholder="e.g., Rare, Mythic Rare" />
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Description
                  </label>
                  <textarea
                    id="description"
                    rows={4}
                    className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="Describe the product..."
                  />
                </div>
              </CardContent>
            </Card>

            {/* Image */}
            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold">Product Image</h2>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-border py-12">
                  <div className="text-center">
                    <Upload className="mx-auto h-10 w-10 text-gray-400" />
                    <p className="mt-2 text-sm text-muted">
                      Drag and drop an image, or click to browse
                    </p>
                    <p className="text-xs text-muted mt-1">
                      PNG, JPG up to 5MB
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Pricing */}
            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold">Pricing & Stock</h2>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input
                  id="price"
                  label="Price ($)"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  required
                />
                <Input
                  id="compareAtPrice"
                  label="Compare At Price ($)"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                />
                <Input
                  id="quantity"
                  label="Quantity"
                  type="number"
                  min="0"
                  placeholder="0"
                  required
                />
              </CardContent>
            </Card>

            {/* Visibility */}
            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold">Visibility</h2>
              </CardHeader>
              <CardContent className="space-y-3">
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" defaultChecked className="rounded border-gray-300" />
                  Active (visible in store)
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" className="rounded border-gray-300" />
                  Featured product
                </label>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex gap-3">
              <Button type="submit" className="flex-1" disabled={loading}>
                {loading ? "Saving..." : "Save Product"}
              </Button>
              <Link href="/admin/products">
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
