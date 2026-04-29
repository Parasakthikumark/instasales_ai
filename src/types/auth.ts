export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  instagram_username?: string;
  instagram_connected: boolean;
  plan: "starter" | "pro" | "growth" | "agency";
  creator_type?: string;
  goal?: string;
  ai_persona?: string;
  onboarding_completed: boolean;
  created_at: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}
