"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";
import { GradientButton } from "@/components/shared/GradientButton";
import type { Metadata } from "next";

const plans = [
  { name: "Starter", price: 0, yearly: 0, desc: "For creators just getting started", features: ["100 DMs/month", "2 keyword rules", "1 Instagram account", "Basic analytics", "Email support"], cta: "Get Started", popular: false },
  { name: "Pro", price: 999, yearly: 799, desc: "For growing creators & coaches", features: ["2,000 DMs/month", "10 keyword rules", "2 Instagram accounts", "Advanced analytics", "AI conversations", "Lead CRM", "CSV export", "Priority support"], cta: "Start Free Trial", popular: true },
  { name: "Growth", price: 2499, yearly: 1999, desc: "For serious creators & brands", features: ["10,000 DMs/month", "Unlimited rules", "5 Instagram accounts", "Full analytics suite", "AI conversations", "Brand deal alerts", "Product store", "Conversion tracking", "Dedicated support"], cta: "Start Free Trial", popular: false },
  { name: "Agency", price: 4999, yearly: 3999, desc: "For agencies managing multiple creators", features: ["50,000 DMs/month", "Unlimited rules", "20 Instagram accounts", "White-label options", "Team management", "API access", "Custom integrations", "SLA guarantee", "Dedicated account manager"], cta: "Contact Sales", popular: false },
];

export default function PricingPage() {
  return (
    <div className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Simple, <span className="gradient-text">transparent pricing</span></h1>
          <p className="text-dark-muted text-lg max-w-xl mx-auto">Start free. Upgrade as you grow. No hidden fees, cancel anytime.</p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, i) => (
            <motion.div key={plan.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className={`rounded-2xl border p-6 relative flex flex-col ${plan.popular ? "border-insta-pink/50 bg-dark-card/80 shadow-[0_0_40px_rgba(221,42,123,0.1)]" : "border-dark-border bg-dark-card/40"}`}>
              {plan.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full gradient-primary text-xs font-semibold text-white">Most Popular</div>}
              <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
              <p className="text-dark-muted text-sm mt-1 mb-4">{plan.desc}</p>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-3xl font-bold text-white">{plan.price === 0 ? "Free" : `₹${plan.price}`}</span>
                {plan.price > 0 && <span className="text-dark-muted text-sm">/mo</span>}
              </div>
              <ul className="space-y-2.5 mb-8 flex-1">
                {plan.features.map((f) => (<li key={f} className="flex items-start gap-2 text-sm text-dark-muted"><Check className="w-4 h-4 text-success shrink-0 mt-0.5" />{f}</li>))}
              </ul>
              <Link href="/register"><GradientButton variant={plan.popular ? "primary" : "outline"} className="w-full">{plan.cta}</GradientButton></Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
