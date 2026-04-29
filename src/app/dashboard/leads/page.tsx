"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/PageHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { GradientButton } from "@/components/shared/GradientButton";
import { Download, Search, Filter, ChevronDown, ChevronUp } from "lucide-react";
import { toast } from "sonner";
import { formatDate } from "@/lib/utils";

const mockLeads = [
  { id: "1", name: "Priya Sharma", username: "@priya_fit", phone: "+91-98765-43210", interest: "Fitness Plan", sentiment: "positive" as const, source: "PLAN", date: "2024-03-15", conversation: "Hey! I want the fitness plan details." },
  { id: "2", name: "Arjun Mehta", username: "@arjun_biz", phone: "+91-87654-32109", interest: "Pricing", sentiment: "neutral" as const, source: "PRICE", date: "2024-03-14", conversation: "Can you share the pricing?" },
  { id: "3", name: "Sneha Patel", username: "@sneha_style", phone: "", interest: "Course", sentiment: "positive" as const, source: "COURSE", date: "2024-03-14", conversation: "I'm interested in the course!" },
  { id: "4", name: "Rahul Kumar", username: "@rahul_tech", phone: "+91-76543-21098", interest: "Link", sentiment: "positive" as const, source: "LINK", date: "2024-03-13", conversation: "Send me the link please" },
  { id: "5", name: "Ananya Gupta", username: "@ananya_yoga", phone: "", interest: "Diet Plan", sentiment: "negative" as const, source: "DIET", date: "2024-03-13", conversation: "Is this actually free?" },
  { id: "6", name: "Vikram Singh", username: "@vikram_coach", phone: "+91-65432-10987", interest: "Membership", sentiment: "positive" as const, source: "JOIN", date: "2024-03-12", conversation: "I want to join!" },
];

const sentimentColors = { positive: "text-success bg-success/10", neutral: "text-warning bg-warning/10", negative: "text-destructive bg-destructive/10" };

export default function LeadsPage() {
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [sentimentFilter, setSentimentFilter] = useState("");

  const filtered = mockLeads.filter((l) => {
    if (search && !l.name.toLowerCase().includes(search.toLowerCase()) && !l.username.toLowerCase().includes(search.toLowerCase())) return false;
    if (sentimentFilter && l.sentiment !== sentimentFilter) return false;
    return true;
  });

  return (
    <div>
      <PageHeader title="Leads" description={`${mockLeads.length} total leads captured`} action={<GradientButton variant="outline" onClick={() => toast.success("CSV exported!")}><Download className="w-4 h-4" /> Export CSV</GradientButton>} />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-muted" /><input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search leads..." className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-dark-card border border-dark-border text-sm text-white placeholder:text-dark-muted-foreground focus:border-insta-pink outline-none" /></div>
        <select value={sentimentFilter} onChange={(e) => setSentimentFilter(e.target.value)} className="px-4 py-2.5 rounded-xl bg-dark-card border border-dark-border text-sm text-white focus:border-insta-pink outline-none appearance-none cursor-pointer">
          <option value="">All Sentiments</option><option value="positive">Positive</option><option value="neutral">Neutral</option><option value="negative">Negative</option>
        </select>
      </div>

      {/* Table */}
      <GlassCard className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-dark-border">
              {["Name", "Username", "Phone", "Interest", "Sentiment", "Source", "Date", ""].map((h) => (
                <th key={h} className="text-left text-dark-muted font-medium px-4 py-3 whitespace-nowrap">{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {filtered.map((lead) => (
                <>
                  <tr key={lead.id} className="border-b border-dark-border/50 hover:bg-dark-card-hover transition-colors cursor-pointer" onClick={() => setExpandedId(expandedId === lead.id ? null : lead.id)}>
                    <td className="px-4 py-3 font-medium text-white">{lead.name}</td>
                    <td className="px-4 py-3 text-dark-muted">{lead.username}</td>
                    <td className="px-4 py-3 text-dark-muted">{lead.phone || "—"}</td>
                    <td className="px-4 py-3 text-dark-muted">{lead.interest}</td>
                    <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${sentimentColors[lead.sentiment]}`}>{lead.sentiment}</span></td>
                    <td className="px-4 py-3"><span className="px-2 py-0.5 rounded-full text-xs font-medium bg-insta-purple/10 text-insta-purple">{lead.source}</span></td>
                    <td className="px-4 py-3 text-dark-muted">{formatDate(lead.date)}</td>
                    <td className="px-4 py-3">{expandedId === lead.id ? <ChevronUp className="w-4 h-4 text-dark-muted" /> : <ChevronDown className="w-4 h-4 text-dark-muted" />}</td>
                  </tr>
                  {expandedId === lead.id && (
                    <tr key={`${lead.id}-expand`}><td colSpan={8} className="px-4 py-3 bg-dark-bg/50">
                      <div className="p-3 rounded-xl bg-dark-card border border-dark-border"><p className="text-xs text-dark-muted mb-1">Conversation Preview</p><p className="text-sm text-white">{lead.conversation}</p></div>
                    </td></tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
