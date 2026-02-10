"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import Link from "next/link";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isMerchant = searchParams.get("role") === "merchant";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    storeName: "",
    storeSlug: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field === "storeName" && !formData.storeSlug) {
      setFormData((prev) => ({
        ...prev,
        [field]: value,
        storeSlug: value
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, ""),
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: isMerchant ? "merchant" : "customer",
          storeName: isMerchant ? formData.storeName : undefined,
          storeSlug: isMerchant ? formData.storeSlug : undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Registration failed");
        return;
      }

      router.push("/auth/login?registered=true");
    } catch {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <Link href="/" className="inline-flex items-center justify-center gap-2 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white font-bold text-xl">
            C
          </div>
          <span className="text-2xl font-bold">CardNoble</span>
        </Link>
        <h1 className="text-xl font-semibold text-gray-900">
          {isMerchant ? "Create Your Store" : "Create an Account"}
        </h1>
        {isMerchant && (
          <p className="mt-1 text-sm text-muted">
            Set up your trading card store on CardNoble
          </p>
        )}
      </CardHeader>
      <CardContent>
        {/* Toggle */}
        <div className="mb-6 flex rounded-lg border border-border overflow-hidden">
          <Link
            href="/auth/register"
            className={`flex-1 py-2 text-center text-sm font-medium ${
              !isMerchant
                ? "bg-primary text-white"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            Buyer
          </Link>
          <Link
            href="/auth/register?role=merchant"
            className={`flex-1 py-2 text-center text-sm font-medium ${
              isMerchant
                ? "bg-primary text-white"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            Merchant
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-danger">
              {error}
            </div>
          )}

          <Input
            id="name"
            label="Full Name"
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => updateField("name", e.target.value)}
            required
          />

          <Input
            id="email"
            label="Email"
            type="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={(e) => updateField("email", e.target.value)}
            required
          />

          {isMerchant && (
            <>
              <Input
                id="storeName"
                label="Store Name"
                placeholder="My Card Shop"
                value={formData.storeName}
                onChange={(e) => updateField("storeName", e.target.value)}
                required
              />
              <div>
                <Input
                  id="storeSlug"
                  label="Store URL"
                  placeholder="my-card-shop"
                  value={formData.storeSlug}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      storeSlug: e.target.value
                        .toLowerCase()
                        .replace(/[^a-z0-9-]/g, ""),
                    }))
                  }
                  required
                />
                <p className="mt-1 text-xs text-muted">
                  {formData.storeSlug || "your-store"}.cardnoble.com
                </p>
              </div>
            </>
          )}

          <Input
            id="password"
            label="Password"
            type="password"
            placeholder="At least 8 characters"
            value={formData.password}
            onChange={(e) => updateField("password", e.target.value)}
            required
          />

          <Input
            id="confirmPassword"
            label="Confirm Password"
            type="password"
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChange={(e) => updateField("confirmPassword", e.target.value)}
            required
          />

          <Button type="submit" className="w-full" disabled={loading}>
            {loading
              ? "Creating Account..."
              : isMerchant
                ? "Create Store"
                : "Create Account"}
          </Button>

          <p className="text-center text-sm text-muted">
            Already have an account?{" "}
            <Link
              href="/auth/login"
              className="text-primary hover:underline font-medium"
            >
              Sign in
            </Link>
          </p>
        </form>
      </CardContent>
    </Card>
  );
}

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <Suspense fallback={<div>Loading...</div>}>
        <RegisterForm />
      </Suspense>
    </div>
  );
}
