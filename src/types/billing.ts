export interface Plan {
  id: string;
  name: string;
  slug: "starter" | "pro" | "growth" | "agency";
  price_monthly: number;
  price_yearly: number;
  features: string[];
  limits: {
    dms_per_month: number;
    rules: number;
    accounts: number;
  };
  popular?: boolean;
}

export interface BillingUsage {
  dms_used: number;
  dms_limit: number;
  rules_used: number;
  rules_limit: number;
  accounts_used: number;
  accounts_limit: number;
  billing_period_start: string;
  billing_period_end: string;
}

export interface CreateSubscriptionPayload {
  plan_id: string;
  billing_cycle: "monthly" | "yearly";
}

export interface VerifyPaymentPayload {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

export interface SubscriptionResponse {
  order_id: string;
  amount: number;
  currency: string;
  key: string;
}
