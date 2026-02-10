import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Create admin user
  const adminPassword = await bcrypt.hash("QWERT1234", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@cardnoble.com" },
    update: {},
    create: {
      email: "admin@cardnoble.com",
      name: "Admin",
      passwordHash: adminPassword,
      role: "ADMIN",
    },
  });

  // Create merchant user: Kevin
  const kevinPassword = await bcrypt.hash("QWERT1234", 12);
  const kevin = await prisma.user.upsert({
    where: { email: "kevinphp@yopmail.com" },
    update: {},
    create: {
      email: "kevinphp@yopmail.com",
      name: "Kevin",
      passwordHash: kevinPassword,
      role: "MERCHANT",
    },
  });

  const kevinMerchant = await prisma.merchant.upsert({
    where: { slug: "kevinphp" },
    update: {},
    create: {
      userId: kevin.id,
      slug: "kevinphp",
      storeName: "Kevin's Cards",
      description: "Your trusted source for trading cards and collectibles.",
      themeColor: "#1e40af",
    },
  });

  // Create merchant: Tom
  const tomPassword = await bcrypt.hash("QWERT1234", 12);
  const tom = await prisma.user.upsert({
    where: { email: "tomchina@yopmail.com" },
    update: {},
    create: {
      email: "tomchina@yopmail.com",
      name: "Tom",
      passwordHash: tomPassword,
      role: "MERCHANT",
    },
  });

  const tomMerchant = await prisma.merchant.upsert({
    where: { slug: "tomchina" },
    update: {},
    create: {
      userId: tom.id,
      slug: "tomchina",
      storeName: "Tom's TCG",
      description: "Premium trading cards from around the world.",
      themeColor: "#7c3aed",
    },
  });

  // Create merchant: Mr. Ephraiel
  const ephPassword = await bcrypt.hash("QWERT1234", 12);
  const ephraiel = await prisma.user.upsert({
    where: { email: "ephraiel@yopmail.com" },
    update: {},
    create: {
      email: "ephraiel@yopmail.com",
      name: "Mr. Ephraiel",
      passwordHash: ephPassword,
      role: "MERCHANT",
    },
  });

  const ephMerchant = await prisma.merchant.upsert({
    where: { slug: "mr-ephraiel" },
    update: {},
    create: {
      userId: ephraiel.id,
      slug: "mr-ephraiel",
      storeName: "Mr. Ephraiel's Cards",
      description: "MTG specialist with a focus on rare and vintage cards.",
      themeColor: "#059669",
    },
  });

  // Seed products for Kevin's store
  const kevinProducts = [
    { name: "Black Lotus", slug: "black-lotus", game: "MTG" as const, setName: "Alpha", rarity: "Rare", condition: "NEAR_MINT" as const, priceInCents: 999900, quantity: 1, isFeatured: true },
    { name: "Mox Sapphire", slug: "mox-sapphire", game: "MTG" as const, setName: "Beta", rarity: "Rare", condition: "LIGHTLY_PLAYED" as const, priceInCents: 350000, quantity: 1, isFeatured: true },
    { name: "Charizard VMAX", slug: "charizard-vmax", game: "POKEMON" as const, setName: "Champion's Path", rarity: "Secret Rare", condition: "NEAR_MINT" as const, priceInCents: 15000, quantity: 3, isFeatured: true },
    { name: "Pikachu VMAX Secret", slug: "pikachu-vmax-secret", game: "POKEMON" as const, setName: "Vivid Voltage", rarity: "Secret Rare", condition: "NEAR_MINT" as const, priceInCents: 18500, quantity: 1, isFeatured: false },
    { name: "Booster Box - Scarlet & Violet", slug: "booster-box-sv", game: "POKEMON" as const, type: "SEALED" as const, setName: "Scarlet & Violet", priceInCents: 14999, quantity: 5, isFeatured: true },
    { name: "Ultra Pro Deck Box", slug: "ultra-pro-deck-box", game: "OTHER" as const, type: "ACCESSORY" as const, priceInCents: 1299, quantity: 20, isFeatured: false },
  ];

  for (const p of kevinProducts) {
    await prisma.product.upsert({
      where: { merchantId_slug: { merchantId: kevinMerchant.id, slug: p.slug } },
      update: {},
      create: {
        merchantId: kevinMerchant.id,
        name: p.name,
        slug: p.slug,
        game: p.game,
        type: p.type || "CARD",
        setName: p.setName,
        rarity: p.rarity,
        condition: p.condition || null,
        priceInCents: p.priceInCents,
        quantity: p.quantity,
        isFeatured: p.isFeatured,
      },
    });
  }

  // Seed products for Tom's store
  const tomProducts = [
    { name: "Blue-Eyes White Dragon", slug: "blue-eyes-white-dragon", game: "YUGIOH" as const, setName: "Legend of Blue Eyes", rarity: "Ultra Rare", condition: "NEAR_MINT" as const, priceInCents: 8500, quantity: 2, isFeatured: true },
    { name: "Dark Magician", slug: "dark-magician", game: "YUGIOH" as const, setName: "Starter Deck Yugi", rarity: "Ultra Rare", condition: "LIGHTLY_PLAYED" as const, priceInCents: 4500, quantity: 3, isFeatured: true },
    { name: "Monkey D. Luffy Leader", slug: "luffy-leader", game: "ONE_PIECE" as const, setName: "Romance Dawn", rarity: "Leader", condition: "NEAR_MINT" as const, priceInCents: 3500, quantity: 4, isFeatured: true },
  ];

  for (const p of tomProducts) {
    await prisma.product.upsert({
      where: { merchantId_slug: { merchantId: tomMerchant.id, slug: p.slug } },
      update: {},
      create: {
        merchantId: tomMerchant.id,
        name: p.name,
        slug: p.slug,
        game: p.game,
        setName: p.setName,
        rarity: p.rarity,
        condition: p.condition,
        priceInCents: p.priceInCents,
        quantity: p.quantity,
        isFeatured: p.isFeatured,
      },
    });
  }

  // Seed products for Mr. Ephraiel
  const ephProducts = [
    { name: "Underground Sea", slug: "underground-sea", game: "MTG" as const, setName: "Revised", rarity: "Rare", condition: "NEAR_MINT" as const, priceInCents: 75000, quantity: 2, isFeatured: true },
    { name: "Force of Will", slug: "force-of-will", game: "MTG" as const, setName: "Alliances", rarity: "Uncommon", condition: "MODERATELY_PLAYED" as const, priceInCents: 12000, quantity: 3, isFeatured: true },
    { name: "Jace, the Mind Sculptor", slug: "jace-mind-sculptor", game: "MTG" as const, setName: "Worldwake", rarity: "Mythic Rare", condition: "NEAR_MINT" as const, priceInCents: 8000, quantity: 1, isFeatured: true },
  ];

  for (const p of ephProducts) {
    await prisma.product.upsert({
      where: { merchantId_slug: { merchantId: ephMerchant.id, slug: p.slug } },
      update: {},
      create: {
        merchantId: ephMerchant.id,
        name: p.name,
        slug: p.slug,
        game: p.game,
        setName: p.setName,
        rarity: p.rarity,
        condition: p.condition,
        priceInCents: p.priceInCents,
        quantity: p.quantity,
        isFeatured: p.isFeatured,
      },
    });
  }

  // Seed shipping methods for Kevin
  await prisma.shippingMethod.createMany({
    data: [
      { merchantId: kevinMerchant.id, name: "Standard Shipping", description: "5-7 business days", priceInCents: 499, minDays: 5, maxDays: 7 },
      { merchantId: kevinMerchant.id, name: "Express Shipping", description: "2-3 business days", priceInCents: 1299, minDays: 2, maxDays: 3 },
      { merchantId: kevinMerchant.id, name: "Free Shipping (Orders $50+)", description: "7-10 business days", priceInCents: 0, minDays: 7, maxDays: 10 },
    ],
    skipDuplicates: true,
  });

  console.log("Seeding complete!");
  console.log(`Created merchants: kevinphp, tomchina, mr-ephraiel`);
  console.log(`Login with: kevinphp@yopmail.com / QWERT1234`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
