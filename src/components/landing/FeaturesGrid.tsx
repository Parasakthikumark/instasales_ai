"use client";

import { motion } from "framer-motion";
import { MessageCircle, Bot, Users, BarChart3, Store, Handshake } from "lucide-react";

const features = [
  {
    icon: MessageCircle,
    title: "Auto Comment to DM",
    description: "Instantly DM anyone who comments a keyword on your posts. Never miss a lead again.",
    color: "text-insta-orange",
    bg: "bg-insta-orange/10",
  },
  {
    icon: Bot,
    title: "AI-Powered Replies",
    description: "Let AI handle conversations naturally. Close sales and answer FAQs 24/7 on autopilot.",
    color: "text-insta-pink",
    bg: "bg-insta-pink/10",
  },
  {
    icon: Users,
    title: "Lead CRM",
    description: "Track every lead with sentiment analysis, conversation history, and conversion tracking.",
    color: "text-insta-purple",
    bg: "bg-insta-purple/10",
  },
  {
    icon: BarChart3,
    title: "Smart Analytics",
    description: "See exactly which keywords, posts, and automations drive the most revenue and engagement.",
    color: "text-insta-blue",
    bg: "bg-insta-blue/10",
  },
  {
    icon: Store,
    title: "Product Link Store",
    description: "Create a beautiful storefront for your products. Share one link, sell everything.",
    color: "text-success",
    bg: "bg-success/10",
  },
  {
    icon: Handshake,
    title: "Brand Deal Alerts",
    description: "AI detects collaboration inquiries in your DMs so you never miss a brand deal.",
    color: "text-warning",
    bg: "bg-warning/10",
  },
];

export function FeaturesGrid() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Everything you need to{" "}
            <span className="gradient-text">grow on Instagram</span>
          </h2>
          <p className="text-dark-muted text-lg max-w-2xl mx-auto">
            From comment automation to AI conversations — one platform to capture leads, close sales, and grow your brand.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group rounded-2xl border border-dark-border bg-dark-card/40 p-6 hover:bg-dark-card/70 hover:border-dark-border-hover hover:shadow-[0_0_30px_rgba(221,42,123,0.05)] transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-dark-muted text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
