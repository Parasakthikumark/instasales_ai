import apiClient from "@/lib/axios";
import type {
  DashboardAnalytics,
  TrendData,
  KeywordPerformance,
  AIInsight,
} from "@/types/analytics";

export const analyticsService = {
  async getDashboard(): Promise<DashboardAnalytics> {
    const res = await apiClient.get("/analytics/dashboard");
    return res.data;
  },

  async getTrends(period?: string): Promise<TrendData[]> {
    const res = await apiClient.get("/analytics/trends", { params: { period } });
    return res.data;
  },

  async getKeywords(): Promise<KeywordPerformance[]> {
    const res = await apiClient.get("/analytics/keywords");
    return res.data;
  },

  async getAIInsights(): Promise<AIInsight[]> {
    const res = await apiClient.get("/analytics/ai-insights");
    return res.data;
  },
};
