"use client";

import { motion } from "framer-motion";
import { Camera, Zap, TrendingUp } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Camera,
    title: "Connect Instagram",
    description: "Link your Instagram account in one click. We use the official Meta API — fully safe and compliant.",
    color: "from-insta-orange to-insta-pink",
  },
  {
    step: "02",
    icon: Zap,
    title: "Create Keyword Rules",
    description: "Set up keywords like 'PLAN' or 'PRICE'. Anyone who comments these words gets an instant DM.",
    color: "from-insta-pink to-insta-purple",
  },
  {
    step: "03",
    icon: TrendingUp,
    title: "Watch Leads Flow",
    description: "Sit back as leads pour in. Track conversations, conversions, and revenue all in one dashboard.",
    color: "from-insta-purple to-insta-blue",
  },
];

export function HowItWorks() {
  return (
    <section className="py-24 border-t border-dark-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Set up in <span className="gradient-text">3 minutes</span>
          </h2>
          <p className="text-dark-muted text-lg max-w-xl mx-auto">
            No coding, no complex setup. Just connect, configure, and convert.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-20 left-1/6 right-1/6 h-px bg-gradient-to-r from-insta-orange via-insta-pink to-insta-purple opacity-20" />

          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="text-center relative"
            >
              <div className="relative inline-flex mb-6">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center`}>
                  <step.icon className="w-7 h-7 text-white" />
                </div>
                <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-dark-bg border-2 border-dark-border flex items-center justify-center text-xs font-bold text-dark-muted">
                  {step.step}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
              <p className="text-dark-muted text-sm leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
