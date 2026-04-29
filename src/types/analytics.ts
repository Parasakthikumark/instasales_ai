export interface DashboardAnalytics {
  comments_today: number;
  dms_sent: number;
  leads_captured: number;
  revenue: number;
  comments_change: number;
  dms_change: number;
  leads_change: number;
  revenue_change: number;
}

export interface TrendData {
  date: string;
  leads: number;
  dms: number;
  revenue: number;
}

export interface KeywordPerformance {
  keyword: string;
  impressions: number;
  dms_sent: number;
  leads: number;
  conversion_rate: number;
}

export interface AIInsight {
  id: string;
  type: "tip" | "alert" | "opportunity";
  title: string;
  description: string;
  action?: string;
  created_at: string;
}

export interface ConversionFunnel {
  stage: string;
  count: number;
  percentage: number;
}
