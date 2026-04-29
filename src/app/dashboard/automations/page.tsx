"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/PageHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { GradientButton } from "@/components/shared/GradientButton";
import { AUTOMATION_TEMPLATES } from "@/lib/constants";
import { Plus, Zap, Edit2, Trash2, X, ToggleLeft, ToggleRight, Send, Users } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

const mockRules = [
  { id: "1", keyword: "PLAN", status: "active" as const, dm_sent_count: 523, leads_count: 187, dm_message: "Hey! Thanks for your interest in the plan.", ai_reply_enabled: true, follow_up_enabled: true },
  { id: "2", keyword: "PRICE", status: "active" as const, dm_sent_count: 312, leads_count: 98, dm_message: "Here are our pricing details!", ai_reply_enabled: true, follow_up_enabled: false },
  { id: "3", keyword: "LINK", status: "paused" as const, dm_sent_count: 156, leads_count: 45, dm_message: "Here's the link you requested.", ai_reply_enabled: false, follow_up_enabled: false },
  { id: "4", keyword: "JOIN", status: "active" as const, dm_sent_count: 234, leads_count: 112, dm_message: "Welcome! Here's how to join our community.", ai_reply_enabled: true, follow_up_enabled: true },
];

export default function AutomationsPage() {
  const [showModal, setShowModal] = useState(false);
  const [keyword, setKeyword] = useState("");
  const [dmMessage, setDmMessage] = useState("");
  const [aiReply, setAiReply] = useState(true);
  const [followUp, setFollowUp] = useState(false);

  const handleCreate = () => { toast.success(`Automation "${keyword}" created!`); setShowModal(false); setKeyword(""); setDmMessage(""); };

  return (
    <div>
      <PageHeader title="Automations" description="Manage your comment-to-DM keyword rules." action={<GradientButton onClick={() => setShowModal(true)}><Plus className="w-4 h-4" /> Create Automation</GradientButton>} />

      {/* Template gallery */}
      <div className="mb-8">
        <h3 className="text-sm font-medium text-dark-muted mb-3">Quick Templates</h3>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {AUTOMATION_TEMPLATES.map((t) => (
            <button key={t.keyword} onClick={() => { setKeyword(t.keyword); setShowModal(true); }} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-dark-border bg-dark-card hover:border-dark-border-hover text-sm whitespace-nowrap transition-all">
              <span>{t.icon}</span><span className="font-medium">{t.keyword}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Rules grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {mockRules.map((rule, i) => (
          <GlassCard key={rule.id} glow transition={{ delay: i * 0.05 }}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-insta-pink/10 flex items-center justify-center"><Zap className="w-5 h-5 text-insta-pink" /></div>
                <div><h3 className="font-semibold text-white">{rule.keyword}</h3><span className={`text-xs px-2 py-0.5 rounded-full ${rule.status === "active" ? "bg-success/10 text-success" : "bg-dark-muted/10 text-dark-muted"}`}>{rule.status}</span></div>
              </div>
              <div className="flex gap-1">
                <button className="p-1.5 rounded-lg hover:bg-dark-card-hover text-dark-muted hover:text-white"><Edit2 className="w-4 h-4" /></button>
                <button className="p-1.5 rounded-lg hover:bg-dark-card-hover text-dark-muted hover:text-destructive"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2 text-dark-muted"><Send className="w-4 h-4" /> {rule.dm_sent_count} DMs sent</div>
              <div className="flex items-center gap-2 text-dark-muted"><Users className="w-4 h-4" /> {rule.leads_count} leads</div>
            </div>
            <div className="flex gap-3 mt-4 text-xs text-dark-muted">
              {rule.ai_reply_enabled && <span className="px-2 py-1 rounded-full bg-insta-purple/10 text-insta-purple">AI Reply</span>}
              {rule.follow_up_enabled && <span className="px-2 py-1 rounded-full bg-insta-orange/10 text-insta-orange">Follow-up</span>}
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Create Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} onClick={(e) => e.stopPropagation()} className="w-full max-w-lg rounded-2xl border border-dark-border bg-dark-card p-6">
              <div className="flex items-center justify-between mb-6"><h2 className="text-xl font-bold">Create Automation</h2><button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg hover:bg-dark-card-hover text-dark-muted"><X className="w-5 h-5" /></button></div>
              <div className="space-y-4">
                <div><label className="text-sm text-dark-muted mb-1.5 block">Trigger Keyword</label><input type="text" value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="e.g. PLAN" className="w-full px-4 py-3 rounded-xl bg-dark-bg border border-dark-border text-white placeholder:text-dark-muted-foreground focus:border-insta-pink outline-none" /></div>
                <div><label className="text-sm text-dark-muted mb-1.5 block">DM Message</label><textarea value={dmMessage} onChange={(e) => setDmMessage(e.target.value)} placeholder="Message to send..." rows={3} className="w-full px-4 py-3 rounded-xl bg-dark-bg border border-dark-border text-white placeholder:text-dark-muted-foreground focus:border-insta-pink outline-none resize-none" /></div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-dark-bg border border-dark-border"><div><p className="text-sm font-medium text-white">AI Reply</p><p className="text-xs text-dark-muted">Let AI handle follow-up conversations</p></div><button onClick={() => setAiReply(!aiReply)} className="text-insta-pink">{aiReply ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8 text-dark-muted" />}</button></div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-dark-bg border border-dark-border"><div><p className="text-sm font-medium text-white">Follow-up Sequence</p><p className="text-xs text-dark-muted">Auto follow-up after 24 hours</p></div><button onClick={() => setFollowUp(!followUp)} className="text-insta-pink">{followUp ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8 text-dark-muted" />}</button></div>
              </div>
              <div className="flex gap-3 mt-6"><GradientButton variant="outline" onClick={() => setShowModal(false)} className="flex-1">Cancel</GradientButton><GradientButton onClick={handleCreate} className="flex-1">Create Rule</GradientButton></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
