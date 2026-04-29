"use client";

import { useState } from "react";
import { GlassCard } from "@/components/shared/GlassCard";
import { GradientButton } from "@/components/shared/GradientButton";
import { cn } from "@/lib/utils";
import { User, Bot, Bell, Link, Shield, Camera, Save } from "lucide-react";
import { toast } from "sonner";

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "ai", label: "AI Persona", icon: Bot },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "accounts", label: "Connected Accounts", icon: Link },
  { id: "security", label: "Security", icon: Shield },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");

  const renderTab = () => {
    switch (activeTab) {
      case "profile":
        return (
          <div className="space-y-4 max-w-lg">
            <div><label className="text-sm text-dark-muted mb-1.5 block">Full Name</label><input defaultValue="Demo User" className="w-full px-4 py-3 rounded-xl bg-dark-bg border border-dark-border text-white focus:border-insta-pink outline-none" /></div>
            <div><label className="text-sm text-dark-muted mb-1.5 block">Email</label><input defaultValue="demo@instasales.ai" className="w-full px-4 py-3 rounded-xl bg-dark-bg border border-dark-border text-white focus:border-insta-pink outline-none" /></div>
            <div><label className="text-sm text-dark-muted mb-1.5 block">Phone</label><input defaultValue="+91-98765-43210" className="w-full px-4 py-3 rounded-xl bg-dark-bg border border-dark-border text-white focus:border-insta-pink outline-none" /></div>
            <GradientButton onClick={() => toast.success("Profile saved!")}><Save className="w-4 h-4" /> Save Changes</GradientButton>
          </div>
        );
      case "ai":
        return (
          <div className="space-y-4 max-w-lg">
            <div><label className="text-sm text-dark-muted mb-1.5 block">AI Persona</label>
              <select className="w-full px-4 py-3 rounded-xl bg-dark-bg border border-dark-border text-white focus:border-insta-pink outline-none"><option>Friendly & Casual</option><option>Professional</option><option>Witty & Fun</option></select>
            </div>
            <div><label className="text-sm text-dark-muted mb-1.5 block">Custom Instructions</label><textarea defaultValue="Always include emojis. Be warm and helpful. If someone asks about pricing, share the link." rows={4} className="w-full px-4 py-3 rounded-xl bg-dark-bg border border-dark-border text-white focus:border-insta-pink outline-none resize-none" /></div>
            <div><label className="text-sm text-dark-muted mb-1.5 block">Response Language</label>
              <select className="w-full px-4 py-3 rounded-xl bg-dark-bg border border-dark-border text-white focus:border-insta-pink outline-none"><option>English</option><option>Hindi</option><option>Hinglish</option></select>
            </div>
            <GradientButton onClick={() => toast.success("AI persona saved!")}><Save className="w-4 h-4" /> Save Changes</GradientButton>
          </div>
        );
      case "notifications":
        return (
          <div className="space-y-3 max-w-lg">
            {["New lead captured", "Brand deal detected", "DM quota warning", "Weekly analytics report", "AI escalation alerts"].map((item) => (
              <div key={item} className="flex items-center justify-between p-4 rounded-xl bg-dark-bg border border-dark-border">
                <span className="text-sm text-white">{item}</span>
                <label className="relative inline-flex items-center cursor-pointer"><input type="checkbox" defaultChecked className="sr-only peer" /><div className="w-11 h-6 bg-dark-border rounded-full peer peer-checked:bg-insta-pink transition-colors after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full" /></label>
              </div>
            ))}
          </div>
        );
      case "accounts":
        return (
          <div className="space-y-4 max-w-lg">
            <div className="flex items-center justify-between p-4 rounded-xl bg-dark-bg border border-dark-border">
              <div className="flex items-center gap-3"><Camera className="w-5 h-5 text-insta-pink" /><div><p className="text-sm font-medium text-white">@demo_creator</p><p className="text-xs text-dark-muted">Connected · 12.5K followers</p></div></div>
              <GradientButton variant="ghost" size="sm">Disconnect</GradientButton>
            </div>
            <GradientButton variant="outline"><Camera className="w-4 h-4" /> Connect Another Account</GradientButton>
          </div>
        );
      case "security":
        return (
          <div className="space-y-4 max-w-lg">
            <div><label className="text-sm text-dark-muted mb-1.5 block">Current Password</label><input type="password" placeholder="••••••••" className="w-full px-4 py-3 rounded-xl bg-dark-bg border border-dark-border text-white focus:border-insta-pink outline-none" /></div>
            <div><label className="text-sm text-dark-muted mb-1.5 block">New Password</label><input type="password" placeholder="••••••••" className="w-full px-4 py-3 rounded-xl bg-dark-bg border border-dark-border text-white focus:border-insta-pink outline-none" /></div>
            <GradientButton onClick={() => toast.success("Password updated!")}><Shield className="w-4 h-4" /> Update Password</GradientButton>
          </div>
        );
    }
  };

  return (
    <div>
      <div className="mb-8"><h1 className="text-2xl font-bold">Settings</h1><p className="text-dark-muted mt-1">Manage your account preferences.</p></div>

      <div className="flex flex-col sm:flex-row gap-6">
        {/* Tabs */}
        <div className="sm:w-56 shrink-0">
          <div className="flex sm:flex-col gap-1 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0">
            {tabs.map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={cn("flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all", activeTab === tab.id ? "bg-insta-pink/10 text-insta-pink" : "text-dark-muted hover:text-white hover:bg-dark-card-hover")}>
                <tab.icon className="w-4 h-4" />{tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <GlassCard className="flex-1">{renderTab()}</GlassCard>
      </div>
    </div>
  );
}
