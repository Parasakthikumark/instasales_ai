"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/shared/Logo";
import { GradientButton } from "@/components/shared/GradientButton";
import { Mail, Lock, Eye, EyeOff, Zap, Users, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useAuthStore } from "@/store/useAuthStore";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const login = useAuthStore((s) => s.login);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Mock login for demo
    setTimeout(() => {
      login({ id: "1", email, name: "Demo User", plan: "pro", instagram_connected: true, instagram_username: "demo_creator", onboarding_completed: true, created_at: new Date().toISOString() }, "mock-jwt-token");
      toast.success("Welcome back!");
      router.push("/dashboard");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel - desktop only */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-10" />
        <div className="absolute inset-0 bg-dark-bg/80" />
        <div className="relative z-10 flex flex-col justify-center px-16">
          <Logo size="large" />
          <h2 className="text-3xl font-bold mt-8 mb-4">Welcome back</h2>
          <p className="text-dark-muted text-lg mb-12">Log in to manage your Instagram automations and track your growth.</p>
          <div className="space-y-4">
            {[{ icon: Zap, text: "Automate comment-to-DM workflows" }, { icon: Users, text: "Manage and nurture your leads" }, { icon: BarChart3, text: "Track revenue and analytics" }].map((item) => (
              <div key={item.text} className="flex items-center gap-3 text-dark-muted"><item.icon className="w-5 h-5 text-insta-pink" /><span>{item.text}</span></div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <div className="lg:hidden mb-8"><Logo /></div>
          <h1 className="text-2xl font-bold mb-2">Log in to your account</h1>
          <p className="text-dark-muted mb-8">Enter your credentials to continue</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm text-dark-muted mb-1.5 block">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-muted" />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required className="w-full pl-10 pr-4 py-3 rounded-xl bg-dark-card border border-dark-border text-white placeholder:text-dark-muted-foreground focus:border-insta-pink focus:ring-1 focus:ring-insta-pink outline-none transition-all" />
              </div>
            </div>
            <div>
              <label className="text-sm text-dark-muted mb-1.5 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-muted" />
                <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required className="w-full pl-10 pr-12 py-3 rounded-xl bg-dark-card border border-dark-border text-white placeholder:text-dark-muted-foreground focus:border-insta-pink focus:ring-1 focus:ring-insta-pink outline-none transition-all" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-muted hover:text-white">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <GradientButton type="submit" className="w-full" disabled={loading}>
              {loading ? "Signing in..." : "Continue"}
            </GradientButton>
          </form>

          <div className="relative my-6"><div className="absolute inset-0 flex items-center"><div className="w-full border-t border-dark-border" /></div><div className="relative flex justify-center text-sm"><span className="bg-dark-bg px-4 text-dark-muted">or</span></div></div>

          <button className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border border-dark-border bg-dark-card hover:bg-dark-card-hover text-white font-medium transition-all">
            <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
            Continue with Google
          </button>

          <p className="text-center text-dark-muted text-sm mt-6">Don&apos;t have an account? <Link href="/register" className="text-insta-pink hover:underline font-medium">Sign up</Link></p>
        </motion.div>
      </div>
    </div>
  );
}
