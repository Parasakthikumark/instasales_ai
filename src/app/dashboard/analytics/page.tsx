"use client";

import { GlassCard } from "@/components/shared/GlassCard";
import { StatCard } from "@/components/shared/StatCard";
import { TrendingUp, DollarSign, Target, Sparkles, AlertTriangle, Lightbulb } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, FunnelChart, Funnel, LabelList, Cell } from "recharts";

const revenueData = [
  { date: "Week 1", revenue: 12000 }, { date: "Week 2", revenue: 18000 },
  { date: "Week 3", revenue: 15000 }, { date: "Week 4", revenue: 24500 },
];

const keywordData = [
  { keyword: "PLAN", leads: 187, conversion: 34 }, { keyword: "PRICE", leads: 98, conversion: 28 },
  { keyword: "JOIN", leads: 112, conversion: 42 }, { keyword: "LINK", leads: 45, conversion: 18 },
  { keyword: "COURSE", leads: 67, conversion: 31 }, { keyword: "DIET", leads: 54, conversion: 25 },
];

const funnelData = [
  { name: "Comments", value: 2847, fill: "#f58529" }, { name: "DMs Sent", value: 1523, fill: "#dd2a7b" },
  { name: "Leads", value: 847, fill: "#8134af" }, { name: "Converted", value: 234, fill: "#515bd4" },
];

const insights = [
  { type: "tip" as const, icon: Lightbulb, title: "Post Reels at 7 PM", desc: "Your reels posted between 7-9 PM get 3x more comments.", color: "text-success bg-success/10" },
  { type: "alert" as const, icon: AlertTriangle, title: "DM Quota at 80%", desc: "You've used 1,600 of 2,000 DMs. Consider upgrading.", color: "text-warning bg-warning/10" },
  { type: "opportunity" as const, icon: Sparkles, title: "Trending: RECIPE keyword", desc: "Food creators using 'RECIPE' see 45% higher conversion.", color: "text-insta-purple bg-insta-purple/10" },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload) return null;
  return (<div className="rounded-lg bg-dark-card border border-dark-border p-3 shadow-xl text-sm"><p className="text-white font-medium mb-1">{label}</p>{payload.map((p: any) => (<p key={p.name} style={{ color: p.color || "#dd2a7b" }}>{p.name}: {p.value}</p>))}</div>);
};

export default function AnalyticsPage() {
  return (
    <div>
      <div className="mb-8"><h1 className="text-2xl font-bold">Analytics</h1><p className="text-dark-muted mt-1">Track your performance and discover insights.</p></div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Growth Rate" value={23} suffix="%" icon={TrendingUp} iconColor="text-success" delay={0} />
        <StatCard title="Revenue (MTD)" value={69500} prefix="₹" icon={DollarSign} iconColor="text-insta-orange" delay={1} change={15} />
        <StatCard title="Conversion Rate" value={28} suffix="%" icon={Target} iconColor="text-insta-pink" delay={2} change={5} />
        <StatCard title="AI Handled" value={89} suffix="%" icon={Sparkles} iconColor="text-insta-purple" delay={3} change={3} />
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <GlassCard>
          <h3 className="text-lg font-semibold mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={revenueData}>
              <defs><linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#f58529" stopOpacity={0.3} /><stop offset="95%" stopColor="#f58529" stopOpacity={0} /></linearGradient></defs>
              <XAxis dataKey="date" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="#f58529" fill="url(#revGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard>
          <h3 className="text-lg font-semibold mb-4">Keyword Performance</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={keywordData} layout="vertical">
              <XAxis type="number" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis type="category" dataKey="keyword" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} width={60} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="leads" fill="#dd2a7b" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-1">
          <h3 className="text-lg font-semibold mb-4">Conversion Funnel</h3>
          <div className="space-y-3">
            {funnelData.map((item, i) => (
              <div key={item.name}>
                <div className="flex justify-between text-sm mb-1"><span className="text-dark-muted">{item.name}</span><span className="font-medium text-white">{item.value.toLocaleString()}</span></div>
                <div className="h-2 rounded-full bg-dark-bg overflow-hidden"><div className="h-full rounded-full transition-all duration-1000" style={{ width: `${(item.value / funnelData[0].value) * 100}%`, background: item.fill }} /></div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4">AI Insights</h3>
          <div className="space-y-3">
            {insights.map((insight) => (
              <div key={insight.title} className="flex items-start gap-3 p-3 rounded-xl bg-dark-bg/50 border border-dark-border/50">
                <div className={`p-2 rounded-lg ${insight.color}`}><insight.icon className="w-4 h-4" /></div>
                <div><p className="text-sm font-medium text-white">{insight.title}</p><p className="text-xs text-dark-muted mt-0.5">{insight.desc}</p></div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
