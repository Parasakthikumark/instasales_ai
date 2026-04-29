import apiClient from "@/lib/axios";
import type { LoginPayload, RegisterPayload, AuthResponse, User } from "@/types/auth";

export const authService = {
  async register(data: RegisterPayload): Promise<AuthResponse> {
    const res = await apiClient.post("/auth/register", data);
    return res.data;
  },

  async login(data: LoginPayload): Promise<AuthResponse> {
    const res = await apiClient.post("/auth/login", data);
    return res.data;
  },

  async getMe(): Promise<User> {
    const res = await apiClient.get("/auth/me");
    return res.data;
  },
};
