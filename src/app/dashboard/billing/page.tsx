"use client";

import { GlassCard } from "@/components/shared/GlassCard";
import { GradientButton } from "@/components/shared/GradientButton";
import { Check, CreditCard, Zap } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

const plans = [
  { name: "Starter", price: 0, features: ["100 DMs/month", "2 rules", "1 account"], limits: { dms: 100, rules: 2, accounts: 1 } },
  { name: "Pro", price: 999, features: ["2,000 DMs/month", "10 rules", "2 accounts", "AI conversations", "Lead CRM"], limits: { dms: 2000, rules: 10, accounts: 2 }, popular: true },
  { name: "Growth", price: 2499, features: ["10,000 DMs/month", "Unlimited rules", "5 accounts", "Brand deals", "Product store"], limits: { dms: 10000, rules: -1, accounts: 5 } },
  { name: "Agency", price: 4999, features: ["50,000 DMs/month", "Unlimited rules", "20 accounts", "API access", "White-label"], limits: { dms: 50000, rules: -1, accounts: 20 } },
];

const usage = { dms: { used: 1600, limit: 2000 }, rules: { used: 7, limit: 10 }, accounts: { used: 1, limit: 2 } };

export default function BillingPage() {
  return (
    <div>
      <div className="mb-8"><h1 className="text-2xl font-bold">Billing</h1><p className="text-dark-muted mt-1">Manage your subscription and usage.</p></div>

      {/* Current plan */}
      <GlassCard glow className="mb-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center"><CreditCard className="w-6 h-6 text-white" /></div>
            <div>
              <h3 className="text-lg font-semibold text-white">Pro Plan</h3>
              <p className="text-sm text-dark-muted">₹999/month · Renews Mar 15, 2024</p>
            </div>
          </div>
          <GradientButton variant="outline" size="sm">Manage Subscription</GradientButton>
        </div>
      </GlassCard>

      {/* Usage */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        {[
          { label: "DM Usage", ...usage.dms, color: "bg-insta-pink" },
          { label: "Rules Used", ...usage.rules, color: "bg-insta-purple" },
          { label: "Accounts", ...usage.accounts, color: "bg-insta-blue" },
        ].map((u) => (
          <GlassCard key={u.label}>
            <div className="flex justify-between text-sm mb-2"><span className="text-dark-muted">{u.label}</span><span className="text-white font-medium">{u.used} / {u.limit}</span></div>
            <div className="h-2 rounded-full bg-dark-bg overflow-hidden"><div className={`h-full rounded-full ${u.color} transition-all duration-1000`} style={{ width: `${(u.used / u.limit) * 100}%` }} /></div>
            {u.used / u.limit > 0.8 && <p className="text-xs text-warning mt-2">⚠️ Running low — consider upgrading</p>}
          </GlassCard>
        ))}
      </div>

      {/* Plans */}
      <h3 className="text-lg font-semibold mb-4">Available Plans</h3>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {plans.map((plan, i) => (
          <GlassCard key={plan.name} transition={{ delay: i * 0.05 }} className={plan.popular ? "border-insta-pink/50 shadow-[0_0_30px_rgba(221,42,123,0.1)]" : ""}>
            {plan.popular && <div className="text-xs font-semibold text-insta-pink mb-2">⭐ Current Plan</div>}
            <h4 className="text-lg font-semibold text-white">{plan.name}</h4>
            <div className="flex items-baseline gap-1 my-3"><span className="text-2xl font-bold text-white">{plan.price === 0 ? "Free" : `₹${plan.price}`}</span>{plan.price > 0 && <span className="text-dark-muted text-sm">/mo</span>}</div>
            <ul className="space-y-2 mb-6">
              {plan.features.map((f) => (<li key={f} className="flex items-center gap-2 text-sm text-dark-muted"><Check className="w-3.5 h-3.5 text-success shrink-0" />{f}</li>))}
            </ul>
            <GradientButton variant={plan.popular ? "primary" : "outline"} className="w-full" size="sm" onClick={() => toast.info("Razorpay modal would open here")}>
              {plan.popular ? "Current" : plan.price === 0 ? "Downgrade" : "Upgrade"}
            </GradientButton>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
