import apiClient from "@/lib/axios";
import type { Lead, LeadFilters, LeadsResponse, UpdateLeadPayload } from "@/types/lead";

export const leadsService = {
  async getAll(filters?: LeadFilters): Promise<LeadsResponse> {
    const res = await apiClient.get("/leads", { params: filters });
    return res.data;
  },

  async getById(id: string): Promise<Lead> {
    const res = await apiClient.get(`/leads/${id}`);
    return res.data;
  },

  async update(id: string, data: UpdateLeadPayload): Promise<Lead> {
    const res = await apiClient.patch(`/leads/${id}`, data);
    return res.data;
  },

  async exportCSV(): Promise<Blob> {
    const res = await apiClient.get("/leads/export", { responseType: "blob" });
    return res.data;
  },
};
