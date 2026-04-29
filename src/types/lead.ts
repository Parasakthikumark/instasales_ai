export interface Lead {
  id: string;
  name: string;
  username: string;
  phone?: string;
  email?: string;
  interest: string;
  sentiment: "positive" | "neutral" | "negative";
  source_keyword: string;
  source_post?: string;
  converted: boolean;
  notes?: string;
  conversation_preview?: string;
  created_at: string;
  updated_at: string;
}

export interface LeadFilters {
  page?: number;
  limit?: number;
  keyword?: string;
  sentiment?: string;
  converted?: boolean;
  date_from?: string;
  date_to?: string;
  search?: string;
}

export interface LeadsResponse {
  leads: Lead[];
  total: number;
  page: number;
  pages: number;
}

export interface UpdateLeadPayload {
  converted?: boolean;
  notes?: string;
  phone?: string;
  email?: string;
}
