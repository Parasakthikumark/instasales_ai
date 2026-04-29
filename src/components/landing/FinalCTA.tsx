"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GradientButton } from "@/components/shared/GradientButton";
import { ArrowRight } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative rounded-3xl border border-dark-border bg-dark-card/60 backdrop-blur-xl p-12 md:p-16 text-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-insta-orange/5 via-insta-pink/5 to-insta-purple/5" />
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Ready to <span className="gradient-text">10x your Instagram</span> revenue?</h2>
            <p className="text-dark-muted text-lg max-w-xl mx-auto mb-8">Join 10,000+ creators who are automating their Instagram sales with AI. Start free today.</p>
            <Link href="/register"><GradientButton size="lg">Start Free Trial <ArrowRight className="w-5 h-5" /></GradientButton></Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
