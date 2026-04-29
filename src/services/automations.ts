import apiClient from "@/lib/axios";
import type { AutomationRule, CreateRulePayload, UpdateRulePayload } from "@/types/automation";

export const automationsService = {
  async getAll(): Promise<AutomationRule[]> {
    const res = await apiClient.get("/rules");
    return res.data;
  },

  async create(data: CreateRulePayload): Promise<AutomationRule> {
    const res = await apiClient.post("/rules", data);
    return res.data;
  },

  async update(id: string, data: UpdateRulePayload): Promise<AutomationRule> {
    const res = await apiClient.put(`/rules/${id}`, data);
    return res.data;
  },

  async delete(id: string): Promise<void> {
    await apiClient.delete(`/rules/${id}`);
  },
};
