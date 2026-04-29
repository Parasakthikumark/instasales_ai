export interface AutomationRule {
  id: string;
  keyword: string;
  dm_message: string;
  target_posts: string[];
  ai_reply_enabled: boolean;
  follow_up_enabled: boolean;
  status: "active" | "paused";
  dm_sent_count: number;
  leads_count: number;
  created_at: string;
  updated_at: string;
}

export interface CreateRulePayload {
  keyword: string;
  dm_message: string;
  target_posts?: string[];
  ai_reply_enabled: boolean;
  follow_up_enabled: boolean;
}

export interface UpdateRulePayload extends Partial<CreateRulePayload> {
  status?: "active" | "paused";
}
