export interface BrandDeal {
  id: string;
  brand_name: string;
  brand_username: string;
  message: string;
  follower_count: number;
  status: "new" | "interested" | "dismissed";
  detected_at: string;
  avatar?: string;
}
