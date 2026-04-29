export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  type: "digital" | "physical" | "service" | "course";
  thumbnail?: string;
  status: "active" | "draft";
  sales_count: number;
  revenue: number;
  url?: string;
  created_at: string;
}

export interface CreateProductPayload {
  title: string;
  description: string;
  price: number;
  type: "digital" | "physical" | "service" | "course";
  thumbnail?: string;
  url?: string;
}
