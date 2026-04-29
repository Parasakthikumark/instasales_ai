"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { GradientButton } from "@/components/shared/GradientButton";
import { Check } from "lucide-react";

const plans = [
  { name: "Starter", price: 0, period: "Free forever", features: ["100 DMs/month", "2 keyword rules", "1 Instagram account", "Basic analytics", "Email support"], cta: "Get Started", popular: false },
  { name: "Pro", price: 999, period: "/month", features: ["2,000 DMs/month", "10 keyword rules", "2 Instagram accounts", "Advanced analytics", "AI conversations", "Lead CRM", "Priority support"], cta: "Start Free Trial", popular: true },
  { name: "Growth", price: 2499, period: "/month", features: ["10,000 DMs/month", "Unlimited rules", "5 Instagram accounts", "Full analytics suite", "AI conversations", "Brand deal alerts", "Product store", "Dedicated support"], cta: "Start Free Trial", popular: false },
];

export function PricingPreview() {
  return (
    <section className="py-24 border-t border-dark-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Simple, <span className="gradient-text">transparent pricing</span></h2>
          <p className="text-dark-muted text-lg">Start free. Upgrade when you&apos;re ready to grow.</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div key={plan.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className={`rounded-2xl border p-8 relative ${plan.popular ? "border-insta-pink/50 bg-dark-card/80 shadow-[0_0_40px_rgba(221,42,123,0.1)]" : "border-dark-border bg-dark-card/40"}`}>
              {plan.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full gradient-primary text-xs font-semibold text-white">Most Popular</div>}
              <h3 className="text-xl font-semibold text-white mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-bold text-white">{plan.price === 0 ? "Free" : `₹${plan.price}`}</span>
                {plan.price > 0 && <span className="text-dark-muted text-sm">{plan.period}</span>}
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (<li key={f} className="flex items-center gap-2 text-sm text-dark-muted"><Check className="w-4 h-4 text-success shrink-0" />{f}</li>))}
              </ul>
              <Link href="/register">
                <GradientButton variant={plan.popular ? "primary" : "outline"} className="w-full">{plan.cta}</GradientButton>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
