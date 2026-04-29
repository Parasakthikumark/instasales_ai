export interface Conversation {
  id: string;
  lead_id: string;
  username: string;
  name: string;
  avatar?: string;
  last_message: string;
  last_message_at: string;
  unread_count: number;
  is_ai_enabled: boolean;
  messages: Message[];
}

export interface Message {
  id: string;
  conversation_id: string;
  content: string;
  sender: "user" | "lead" | "ai";
  sent_at: string;
  read: boolean;
}

export interface ReplyPayload {
  message: string;
}
