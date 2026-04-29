"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  { name: "Priya Sharma", role: "Fitness Coach", handle: "@priya_fitness", content: "InstaSales AI 5x'd my coaching signups. The comment-to-DM automation is pure magic.", rating: 5 },
  { name: "Arjun Mehta", role: "Digital Marketer", handle: "@arjun_digital", content: "We switched from ManyChat and haven't looked back. AI replies are so natural.", rating: 5 },
  { name: "Sneha Patel", role: "E-commerce Brand", handle: "@sneha_styles", content: "DM sales went from ₹50K to ₹3L per month in 2 weeks. Analytics are incredible.", rating: 5 },
  { name: "Rahul Kumar", role: "Course Creator", handle: "@rahul_academy", content: "Brand deal detection is genius. Landed 3 sponsorships I would have missed.", rating: 5 },
  { name: "Ananya Gupta", role: "Lifestyle Influencer", handle: "@ananya_life", content: "Setup took 3 minutes. Now capturing 200+ leads per week automatically.", rating: 5 },
  { name: "Vikram Singh", role: "Business Coach", handle: "@vikram_biz", content: "The CRM shows every lead, sentiment, and conversation history. Game changer.", rating: 5 },
];

export function Testimonials() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Loved by <span className="gradient-text">10,000+ creators</span></h2>
          <p className="text-dark-muted text-lg">See why creators and brands trust InstaSales AI.</p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="rounded-2xl border border-dark-border bg-dark-card/40 p-6 hover:border-dark-border-hover transition-all duration-300">
              <div className="flex gap-1 mb-4">{[...Array(t.rating)].map((_, j) => (<Star key={j} className="w-4 h-4 text-insta-orange fill-insta-orange" />))}</div>
              <p className="text-dark-muted text-sm leading-relaxed mb-6">&ldquo;{t.content}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white text-sm font-bold">{t.name[0]}</div>
                <div><div className="text-sm font-semibold text-white">{t.name}</div><div className="text-xs text-dark-muted">{t.role} · {t.handle}</div></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
