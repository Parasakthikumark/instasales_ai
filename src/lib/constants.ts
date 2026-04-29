export const APP_NAME = "InstaSales AI";
export const APP_DESCRIPTION = "Turn Instagram comments into sales automatically. Auto DM every comment, capture leads, close sales with AI.";
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

export const PLAN_NAMES = {
  starter: "Starter",
  pro: "Pro",
  growth: "Growth",
  agency: "Agency",
} as const;

export const NAV_ITEMS = [
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
] as const;

export const DASHBOARD_NAV = [
  { label: "Overview", href: "/dashboard", icon: "LayoutDashboard" },
  { label: "Automations", href: "/dashboard/automations", icon: "Zap" },
  { label: "Leads", href: "/dashboard/leads", icon: "Users" },
  { label: "Conversations", href: "/dashboard/conversations", icon: "MessageCircle" },
  { label: "Analytics", href: "/dashboard/analytics", icon: "BarChart3" },
  { label: "Brand Deals", href: "/dashboard/brand-deals", icon: "Handshake" },
  { label: "Link Store", href: "/dashboard/link-store", icon: "Store" },
  { label: "Billing", href: "/dashboard/billing", icon: "CreditCard" },
  { label: "Settings", href: "/dashboard/settings", icon: "Settings" },
] as const;

export const AUTOMATION_TEMPLATES = [
  { keyword: "PLAN", description: "Share your plan or program", icon: "📋" },
  { keyword: "LINK", description: "Send a link automatically", icon: "🔗" },
  { keyword: "PRICE", description: "Share pricing details", icon: "💰" },
  { keyword: "JOIN", description: "Invite to join a community", icon: "🤝" },
  { keyword: "DIET", description: "Share diet or health plan", icon: "🥗" },
  { keyword: "COURSE", description: "Promote online courses", icon: "📚" },
] as const;

export const CREATOR_TYPES = [
  { id: "influencer", label: "Influencer", icon: "⭐" },
  { id: "coach", label: "Coach / Consultant", icon: "🎯" },
  { id: "brand", label: "Brand / Business", icon: "🏢" },
  { id: "educator", label: "Educator / Creator", icon: "📖" },
  { id: "ecommerce", label: "E-commerce", icon: "🛍️" },
  { id: "other", label: "Other", icon: "✨" },
] as const;

export const GOALS = [
  { id: "leads", label: "Capture more leads", icon: "👥" },
  { id: "sales", label: "Increase sales", icon: "💰" },
  { id: "engagement", label: "Boost engagement", icon: "📈" },
  { id: "automation", label: "Automate DMs", icon: "🤖" },
  { id: "brand-deals", label: "Get brand deals", icon: "🤝" },
  { id: "community", label: "Build community", icon: "❤️" },
] as const;

export const SENTIMENTS = ["positive", "neutral", "negative"] as const;
