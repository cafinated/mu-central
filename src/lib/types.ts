export type NoticeCategory = "academic" | "events" | "urgent" | "general";

export type Notice = {
  id: string;
  user_id: string;
  title: string;
  content: string;
  category: NoticeCategory;
  is_pinned: boolean;
  created_at: string;
  profiles: { full_name: string | null } | null;
};

export type LostFoundType = "lost" | "found";
export type LostFoundStatus = "open" | "resolved";

export type LostFoundItem = {
  id: string;
  user_id: string;
  type: LostFoundType;
  title: string;
  description: string;
  location: string | null;
  image_url: string | null;
  status: LostFoundStatus;
  created_at: string;
  profiles: { full_name: string | null; email: string | null } | null;
};

export type MarketplaceCategory =
  | "books"
  | "electronics"
  | "furniture"
  | "other";
export type MarketplaceCondition = "new" | "like_new" | "used";
export type MarketplaceStatus = "available" | "sold";

export type MarketplaceListing = {
  id: string;
  user_id: string;
  title: string;
  description: string;
  price: number;
  category: MarketplaceCategory;
  condition: MarketplaceCondition;
  image_url: string | null;
  status: MarketplaceStatus;
  created_at: string;
  profiles: { full_name: string | null } | null;
};
