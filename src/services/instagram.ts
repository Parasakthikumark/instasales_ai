import apiClient from "@/lib/axios";

export interface InstagramAccount {
  id: string;
  username: string;
  name: string;
  profile_picture: string;
  followers_count: number;
  connected: boolean;
}

export const instagramService = {
  async getAuthUrl(): Promise<{ url: string }> {
    const res = await apiClient.get("/instagram/auth-url");
    return res.data;
  },

  async callback(code: string): Promise<{ success: boolean }> {
    const res = await apiClient.post("/instagram/callback", { code });
    return res.data;
  },

  async getAccounts(): Promise<InstagramAccount[]> {
    const res = await apiClient.get("/instagram/accounts");
    return res.data;
  },
};
