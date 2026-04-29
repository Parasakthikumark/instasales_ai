"use client";

import Link from "next/link";
import { GradientButton } from "@/components/shared/GradientButton";
import { motion } from "framer-motion";
import { Play, ArrowRight, MessageCircle, Zap, Users, TrendingUp } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-insta-purple/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-insta-pink/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-insta-orange/5 rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-dark-border bg-dark-card/50 backdrop-blur-sm mb-8"
          >
            <span className="flex h-2 w-2 rounded-full bg-success animate-pulse" />
            <span className="text-sm text-dark-muted">
              Trusted by 10,000+ Instagram creators
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight max-w-4xl mx-auto leading-[1.1]"
          >
            Turn Instagram Comments Into{" "}
            <span className="gradient-text">Sales Automatically</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl text-dark-muted max-w-2xl mx-auto"
          >
            Auto DM every comment, capture leads, close sales with AI.
            The all-in-one Instagram automation platform for creators and brands.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
          >
            <Link href="/register">
              <GradientButton size="lg">
                Start Free Trial
                <ArrowRight className="w-5 h-5" />
              </GradientButton>
            </Link>
            <GradientButton variant="outline" size="lg">
              <Play className="w-5 h-5" />
              Watch Demo
            </GradientButton>
          </motion.div>

          {/* Social proof mini */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-12 flex items-center justify-center gap-8 text-dark-muted-foreground text-sm"
          >
            <span>No credit card required</span>
            <span className="w-1 h-1 rounded-full bg-dark-border" />
            <span>14-day free trial</span>
            <span className="w-1 h-1 rounded-full bg-dark-border hidden sm:block" />
            <span className="hidden sm:block">Cancel anytime</span>
          </motion.div>

          {/* Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-16 relative max-w-5xl mx-auto"
          >
            <div className="rounded-2xl border border-dark-border bg-dark-card/80 backdrop-blur-xl p-4 shadow-2xl">
              {/* Fake browser bar */}
              <div className="flex items-center gap-2 mb-4 px-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <div className="flex-1 ml-4 h-7 rounded-lg bg-dark-bg/50 flex items-center px-3">
                  <span className="text-xs text-dark-muted-foreground">app.instasales.ai/dashboard</span>
                </div>
              </div>

              {/* Dashboard mockup */}
              <div className="rounded-xl bg-dark-bg p-6 grid grid-cols-4 gap-4">
                {/* Stats row */}
                {[
                  { icon: MessageCircle, label: "Comments", value: "2,847", color: "text-insta-orange" },
                  { icon: Zap, label: "DMs Sent", value: "1,523", color: "text-insta-pink" },
                  { icon: Users, label: "Leads", value: "847", color: "text-insta-purple" },
                  { icon: TrendingUp, label: "Revenue", value: "₹2.4L", color: "text-success" },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + i * 0.1 }}
                    className="rounded-xl border border-dark-border bg-dark-card/50 p-4"
                  >
                    <stat.icon className={`w-5 h-5 ${stat.color} mb-2`} />
                    <div className="text-lg font-bold text-white">{stat.value}</div>
                    <div className="text-xs text-dark-muted">{stat.label}</div>
                  </motion.div>
                ))}

                {/* Chart placeholder */}
                <div className="col-span-2 rounded-xl border border-dark-border bg-dark-card/50 p-4 h-40">
                  <div className="text-xs text-dark-muted mb-3">Leads Trend (7 days)</div>
                  <div className="flex items-end gap-1 h-24">
                    {[40, 65, 50, 80, 60, 90, 75].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ delay: 1 + i * 0.05, duration: 0.5 }}
                        className="flex-1 rounded-t gradient-primary opacity-80"
                      />
                    ))}
                  </div>
                </div>

                <div className="col-span-2 rounded-xl border border-dark-border bg-dark-card/50 p-4 h-40">
                  <div className="text-xs text-dark-muted mb-3">Recent Activity</div>
                  <div className="space-y-2">
                    {["@sarah_fit commented 'PLAN'", "@mike_coach commented 'PRICE'", "@yoga_daily commented 'JOIN'"].map((msg, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1.2 + i * 0.1 }}
                        className="flex items-center gap-2 text-xs"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-success" />
                        <span className="text-dark-muted">{msg}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Glow effects behind dashboard */}
            <div className="absolute -inset-4 bg-gradient-to-r from-insta-orange/20 via-insta-pink/20 to-insta-purple/20 rounded-3xl blur-3xl -z-10 opacity-30" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
