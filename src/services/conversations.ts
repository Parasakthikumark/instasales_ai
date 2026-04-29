import apiClient from "@/lib/axios";
import type { Conversation, ReplyPayload } from "@/types/conversation";

export const conversationsService = {
  async getAll(): Promise<Conversation[]> {
    const res = await apiClient.get("/conversations");
    return res.data;
  },

  async reply(id: string, data: ReplyPayload): Promise<void> {
    await apiClient.post(`/conversations/${id}/reply`, data);
  },

  async enableAI(id: string): Promise<void> {
    await apiClient.post(`/conversations/${id}/enable-ai`);
  },

  async disableAI(id: string): Promise<void> {
    await apiClient.post(`/conversations/${id}/disable-ai`);
  },
};
