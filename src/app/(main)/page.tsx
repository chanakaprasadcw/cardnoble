import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GAME_CATEGORIES } from "@/lib/constants";

const FEATURED_GAMES = [
  {
    ...GAME_CATEGORIES.mtg,
    image: "/images/games/mtg.jpg",
    description: "The original trading card game with decades of history.",
  },
  {
    ...GAME_CATEGORIES.pokemon,
    image: "/images/games/pokemon.jpg",
    description: "Collect and battle with your favorite Pokémon.",
  },
  {
    ...GAME_CATEGORIES.yugioh,
    image: "/images/games/yugioh.jpg",
    description: "It's time to duel! Thousands of cards to collect.",
  },
  {
    ...GAME_CATEGORIES.one_piece,
    image: "/images/games/onepiece.jpg",
    description: "Set sail with the Straw Hat crew in this exciting TCG.",
  },
  {
    ...GAME_CATEGORIES.lorcana,
    image: "/images/games/lorcana.jpg",
    description: "Disney's enchanting trading card game.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-dark via-primary to-secondary text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Your Trading Card
              <br />
              Marketplace
            </h1>
            <p className="mt-4 text-lg text-blue-100">
              Buy and sell trading cards from Magic: The Gathering, Pokémon,
              Yu-Gi-Oh!, and more. Join thousands of collectors and merchants on
              CardNoble.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/products">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white bg-white text-primary hover:bg-blue-50"
                >
                  Browse Cards
                </Button>
              </Link>
              <Link href="/auth/register?role=merchant">
                <Button
                  variant="ghost"
                  size="lg"
                  className="border border-white/30 text-white hover:bg-white/10"
                >
                  Start Selling
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Game Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">
          Browse by Game
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {FEATURED_GAMES.map((game) => (
            <Link
              key={game.slug}
              href={`/products?game=${game.slug}`}
              className="group relative overflow-hidden rounded-xl border border-border bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                <span className="text-3xl font-bold text-primary/30">
                  {game.shortName}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 group-hover:text-primary transition-colors">
                  {game.name}
                </h3>
                <p className="mt-1 text-xs text-muted line-clamp-2">
                  {game.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-100 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-gray-900 mb-12">
            How CardNoble Works
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                step: "1",
                title: "Browse & Discover",
                description:
                  "Search across thousands of cards from multiple merchants. Filter by game, condition, price, and more.",
              },
              {
                step: "2",
                title: "Buy with Confidence",
                description:
                  "Purchase from verified merchants with secure payments via Stripe and PayPal. Buyer protection included.",
              },
              {
                step: "3",
                title: "Collect & Trade",
                description:
                  "Build your collection, track your inventory, and connect with other collectors worldwide.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white text-lg font-bold">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA for Merchants */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-r from-primary to-secondary p-8 sm:p-12 text-white text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Ready to Start Selling?
          </h2>
          <p className="mt-3 text-blue-100 max-w-xl mx-auto">
            Create your own storefront on CardNoble. Get your own subdomain,
            manage inventory, process orders, and reach thousands of collectors.
          </p>
          <Link href="/auth/register?role=merchant">
            <Button
              variant="outline"
              size="lg"
              className="mt-6 border-white bg-white text-primary hover:bg-blue-50"
            >
              Create Your Store
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
