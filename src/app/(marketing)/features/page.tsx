"use client";

import { motion } from "framer-motion";
import { MessageCircle, Bot, Users, BarChart3, Store, Handshake, Shield, Zap, Globe, Clock, Sparkles, Target } from "lucide-react";

const features = [
  { icon: MessageCircle, title: "Comment to DM Automation", desc: "Set keywords and auto-DM anyone who comments. Works with reels, carousels, and feed posts.", color: "text-insta-orange", bg: "bg-insta-orange/10" },
  { icon: Bot, title: "AI-Powered Conversations", desc: "Natural AI replies that understand context, answer FAQs, and guide leads to purchase.", color: "text-insta-pink", bg: "bg-insta-pink/10" },
  { icon: Users, title: "Lead CRM & Management", desc: "Full CRM with sentiment analysis, conversion tracking, phone capture, and export.", color: "text-insta-purple", bg: "bg-insta-purple/10" },
  { icon: BarChart3, title: "Advanced Analytics", desc: "Revenue tracking, keyword performance, conversion funnels, and AI-powered insights.", color: "text-insta-blue", bg: "bg-insta-blue/10" },
  { icon: Store, title: "Product Link Store", desc: "Beautiful storefront to showcase and sell products directly through Instagram.", color: "text-success", bg: "bg-success/10" },
  { icon: Handshake, title: "Brand Deal Detection", desc: "AI scans DMs for collaboration inquiries so you never miss a sponsorship opportunity.", color: "text-warning", bg: "bg-warning/10" },
  { icon: Shield, title: "Meta API Compliant", desc: "Built on the official Meta Instagram API. Your account is always safe and secure.", color: "text-insta-blue", bg: "bg-insta-blue/10" },
  { icon: Clock, title: "24/7 Automation", desc: "Works around the clock. Capture leads and close sales even while you sleep.", color: "text-insta-orange", bg: "bg-insta-orange/10" },
  { icon: Target, title: "Smart Follow-ups", desc: "Automated follow-up sequences to nurture leads and maximize conversions.", color: "text-insta-pink", bg: "bg-insta-pink/10" },
];

export default function FeaturesPage() {
  return (
    <div className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Powerful features for <span className="gradient-text">modern creators</span></h1>
          <p className="text-dark-muted text-lg max-w-2xl mx-auto">Everything you need to automate, analyze, and accelerate your Instagram business.</p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="group rounded-2xl border border-dark-border bg-dark-card/40 p-6 hover:bg-dark-card/70 hover:border-dark-border-hover transition-all duration-300">
              <div className={`w-12 h-12 rounded-xl ${f.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <f.icon className={`w-6 h-6 ${f.color}`} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-dark-muted text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
