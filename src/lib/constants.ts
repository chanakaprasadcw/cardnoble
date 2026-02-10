export const GAME_CATEGORIES = {
  mtg: { name: "Magic: The Gathering", shortName: "MTG", slug: "mtg" },
  pokemon: { name: "Pokémon", shortName: "Pokémon", slug: "pokemon" },
  yugioh: { name: "Yu-Gi-Oh!", shortName: "Yu-Gi-Oh!", slug: "yugioh" },
  one_piece: { name: "One Piece", shortName: "One Piece", slug: "one-piece" },
  lorcana: { name: "Disney Lorcana", shortName: "Lorcana", slug: "lorcana" },
  other: { name: "Other", shortName: "Other", slug: "other" },
} as const;

export const CARD_CONDITIONS = {
  near_mint: { label: "Near Mint", shortLabel: "NM" },
  lightly_played: { label: "Lightly Played", shortLabel: "LP" },
  moderately_played: { label: "Moderately Played", shortLabel: "MP" },
  heavily_played: { label: "Heavily Played", shortLabel: "HP" },
  damaged: { label: "Damaged", shortLabel: "DMG" },
} as const;

export const PRODUCT_TYPES = {
  card: { label: "Single Cards", icon: "cards" },
  sealed: { label: "Sealed Products", icon: "package" },
  accessory: { label: "Accessories", icon: "shield" },
} as const;

export const ORDER_STATUSES = {
  pending: { label: "Pending", color: "yellow" },
  confirmed: { label: "Confirmed", color: "blue" },
  processing: { label: "Processing", color: "indigo" },
  shipped: { label: "Shipped", color: "purple" },
  delivered: { label: "Delivered", color: "green" },
  cancelled: { label: "Cancelled", color: "red" },
  refunded: { label: "Refunded", color: "gray" },
} as const;
