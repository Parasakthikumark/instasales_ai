import apiClient from "@/lib/axios";
import type { Product, CreateProductPayload } from "@/types/product";

export const productsService = {
  async getAll(): Promise<Product[]> {
    const res = await apiClient.get("/products");
    return res.data;
  },

  async create(data: CreateProductPayload): Promise<Product> {
    const res = await apiClient.post("/products", data);
    return res.data;
  },
};
