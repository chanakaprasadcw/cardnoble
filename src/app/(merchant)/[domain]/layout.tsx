import { MerchantHeader } from "@/components/layout/merchant-header";
import { Footer } from "@/components/layout/footer";

// In production, this would fetch merchant data from the database
async function getMerchantBySlug(slug: string) {
  // TODO: Replace with database query
  const merchants: Record<string, { storeName: string; logoUrl: string | null; themeColor: string }> = {
    kevinphp: { storeName: "Kevin's Cards", logoUrl: null, themeColor: "#1e40af" },
    tomchina: { storeName: "Tom's TCG", logoUrl: null, themeColor: "#7c3aed" },
    "mr-ephraiel": { storeName: "Mr. Ephraiel's", logoUrl: null, themeColor: "#059669" },
  };
  return merchants[slug] || { storeName: slug, logoUrl: null, themeColor: "#1e40af" };
}

export default async function MerchantLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ domain: string }>;
}) {
  const { domain } = await params;
  const merchant = await getMerchantBySlug(domain);

  return (
    <>
      <MerchantHeader
        merchantSlug={domain}
        storeName={merchant.storeName}
        logoUrl={merchant.logoUrl}
        themeColor={merchant.themeColor}
      />
      <main className="min-h-[calc(100vh-4rem)]">{children}</main>
      <Footer />
    </>
  );
}
