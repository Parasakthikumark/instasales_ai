"use client";

import { StatCard } from "@/components/shared/StatCard";
import { GlassCard } from "@/components/shared/GlassCard";
import { MessageCircle, Zap, Users, DollarSign, TrendingUp, Sparkles, Hash } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { formatTimeAgo } from "@/lib/utils";

const trendData = [
  { date: "Mon", leads: 42, dms: 85 }, { date: "Tue", leads: 58, dms: 110 },
  { date: "Wed", leads: 45, dms: 92 }, { date: "Thu", leads: 72, dms: 145 },
  { date: "Fri", leads: 63, dms: 128 }, { date: "Sat", leads: 89, dms: 165 },
  { date: "Sun", leads: 78, dms: 152 },
];

const activities = [
  { user: "@priya_fitness", action: "commented 'PLAN' on your reel", time: new Date(Date.now() - 120000).toISOString() },
  { user: "@mike_coach", action: "received auto DM for 'PRICE'", time: new Date(Date.now() - 300000).toISOString() },
  { user: "@yoga_daily", action: "converted to lead from 'JOIN'", time: new Date(Date.now() - 600000).toISOString() },
  { user: "@fit_guru_21", action: "replied to AI conversation", time: new Date(Date.now() - 900000).toISOString() },
  { user: "@health_nut", action: "commented 'DIET' on your post", time: new Date(Date.now() - 1500000).toISOString() },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload) return null;
  return (
    <div className="rounded-lg bg-dark-card border border-dark-border p-3 shadow-xl text-sm">
      <p className="text-white font-medium mb-1">{label}</p>
      {payload.map((p: any) => (<p key={p.name} style={{ color: p.color }}>{p.name}: {p.value}</p>))}
    </div>
  );
};

export default function DashboardPage() {
  return (
    <div>
      <div className="mb-8"><h1 className="text-2xl font-bold">Dashboard Overview</h1><p className="text-dark-muted mt-1">Welcome back! Here&apos;s how your Instagram is performing.</p></div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Comments Today" value={284} change={12} icon={MessageCircle} iconColor="text-insta-orange" delay={0} />
        <StatCard title="DMs Sent" value={152} change={8} icon={Zap} iconColor="text-insta-pink" delay={1} />
        <StatCard title="Leads Captured" value={84} change={23} icon={Users} iconColor="text-insta-purple" delay={2} />
        <StatCard title="Revenue" value={24500} change={15} prefix="₹" icon={DollarSign} iconColor="text-success" delay={3} />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <GlassCard>
          <h3 className="text-lg font-semibold mb-4">7-Day Leads Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={trendData}>
              <defs><linearGradient id="leadGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#dd2a7b" stopOpacity={0.3} /><stop offset="95%" stopColor="#dd2a7b" stopOpacity={0} /></linearGradient></defs>
              <XAxis dataKey="date" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="leads" stroke="#dd2a7b" fill="url(#leadGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard>
          <h3 className="text-lg font-semibold mb-4">DMs vs Leads</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={trendData}>
              <XAxis dataKey="date" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="dms" fill="#8134af" radius={[4, 4, 0, 0]} />
              <Bar dataKey="leads" fill="#dd2a7b" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Bottom cards */}
      <div className="grid lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><TrendingUp className="w-5 h-5 text-insta-pink" /> Recent Activity</h3>
          <div className="space-y-3">
            {activities.map((a, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-dark-bg/50 transition-colors">
                <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-white text-xs font-bold">{a.user[1].toUpperCase()}</div>
                <div className="flex-1 min-w-0"><p className="text-sm text-white"><span className="font-medium">{a.user}</span> {a.action}</p><p className="text-xs text-dark-muted-foreground">{formatTimeAgo(a.time)}</p></div>
              </div>
            ))}
          </div>
        </GlassCard>

        <div className="space-y-6">
          <GlassCard>
            <h3 className="text-sm font-semibold mb-3 flex items-center gap-2"><Sparkles className="w-4 h-4 text-insta-orange" /> AI Suggestion</h3>
            <p className="text-sm text-dark-muted">Your keyword &quot;PLAN&quot; has a 34% conversion rate. Try adding &quot;FREE&quot; as a keyword — similar creators see 2x more leads.</p>
          </GlassCard>
          <GlassCard>
            <h3 className="text-sm font-semibold mb-3 flex items-center gap-2"><Hash className="w-4 h-4 text-insta-purple" /> Best Keyword Today</h3>
            <div className="flex items-baseline gap-2"><span className="text-2xl font-bold gradient-text">PLAN</span><span className="text-sm text-dark-muted">47 leads</span></div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
