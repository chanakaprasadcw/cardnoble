export type CardCondition =
  | "near_mint"
  | "lightly_played"
  | "moderately_played"
  | "heavily_played"
  | "damaged";

export type ProductType = "card" | "sealed" | "accessory";

export type GameCategory = "mtg" | "pokemon" | "yugioh" | "one_piece" | "lorcana" | "other";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";

export type UserRole = "customer" | "merchant" | "admin";

export interface Merchant {
  id: string;
  slug: string;
  storeName: string;
  description: string | null;
  logoUrl: string | null;
  bannerUrl: string | null;
  customDomain: string | null;
  currency: string;
  isActive: boolean;
  createdAt: Date;
}

export interface Product {
  id: string;
  name: string;
  description: string | null;
  type: ProductType;
  game: GameCategory;
  setName: string | null;
  condition: CardCondition | null;
  priceInCents: number;
  compareAtPriceInCents: number | null;
  quantity: number;
  imageUrl: string | null;
  merchantId: string;
  merchant?: Merchant;
  slug: string;
  isFeatured: boolean;
  createdAt: Date;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  merchantId: string;
  status: OrderStatus;
  totalInCents: number;
  items: OrderItem[];
  createdAt: Date;
}

export interface OrderItem {
  id: string;
  productId: string;
  product?: Product;
  quantity: number;
  priceInCents: number;
}
