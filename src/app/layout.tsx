import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CardNoble - Trading Card Marketplace",
  description:
    "Buy and sell trading cards from Magic: The Gathering, Pokémon, Yu-Gi-Oh!, and more.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
