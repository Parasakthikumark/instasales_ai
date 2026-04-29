import apiClient from "@/lib/axios";
import type {
  Plan,
  BillingUsage,
  CreateSubscriptionPayload,
  VerifyPaymentPayload,
  SubscriptionResponse,
} from "@/types/billing";

export const billingService = {
  async getPlans(): Promise<Plan[]> {
    const res = await apiClient.get("/billing/plans");
    return res.data;
  },

  async getUsage(): Promise<BillingUsage> {
    const res = await apiClient.get("/billing/usage");
    return res.data;
  },

  async createSubscription(data: CreateSubscriptionPayload): Promise<SubscriptionResponse> {
    const res = await apiClient.post("/billing/create-subscription", data);
    return res.data;
  },

  async verifyPayment(data: VerifyPaymentPayload): Promise<{ success: boolean }> {
    const res = await apiClient.post("/billing/verify-payment", data);
    return res.data;
  },
};
