"use client";

import { motion } from "framer-motion";
import { Zap, Heart, Target } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">We&apos;re building the future of <span className="gradient-text">Instagram commerce</span></h1>
          <p className="text-dark-muted text-lg max-w-2xl mx-auto">InstaSales AI was born from a simple idea: creators shouldn&apos;t have to choose between growing their audience and growing their revenue.</p>
        </motion.div>

        <div className="space-y-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-2xl border border-dark-border bg-dark-card/40 p-8">
            <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
            <p className="text-dark-muted leading-relaxed">We believe every Instagram creator deserves access to the same automation and AI tools that big brands use. Our mission is to democratize Instagram commerce — making it effortless for anyone to turn their audience into a sustainable business.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Zap, title: "Innovation", desc: "We push the boundaries of what&apos;s possible with Instagram automation and AI." },
              { icon: Heart, title: "Creator First", desc: "Every feature is designed with creators in mind. Your success is our success." },
              { icon: Target, title: "Results Driven", desc: "We measure our impact by the revenue and growth we deliver to our users." },
            ].map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="rounded-2xl border border-dark-border bg-dark-card/40 p-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-insta-pink/10 flex items-center justify-center mx-auto mb-4"><v.icon className="w-6 h-6 text-insta-pink" /></div>
                <h3 className="text-lg font-semibold text-white mb-2">{v.title}</h3>
                <p className="text-dark-muted text-sm">{v.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="grid grid-cols-3 gap-6 text-center">
            {[{ value: "10K+", label: "Active Creators" }, { value: "50M+", label: "DMs Sent" }, { value: "₹10Cr+", label: "Revenue Generated" }].map((s) => (
              <div key={s.label} className="rounded-2xl border border-dark-border bg-dark-card/40 p-6">
                <div className="text-3xl font-bold gradient-text">{s.value}</div>
                <div className="text-dark-muted text-sm mt-1">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
