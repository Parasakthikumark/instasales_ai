"use client";

import { useState } from "react";
import { cn, formatTimeAgo } from "@/lib/utils";
import { Send, Bot, User, Search, ToggleLeft, ToggleRight } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

const mockChats = [
  { id: "1", name: "Priya Sharma", username: "@priya_fit", lastMsg: "That sounds great! Sign me up.", time: new Date(Date.now() - 120000).toISOString(), unread: 2, aiEnabled: true, avatar: "P" },
  { id: "2", name: "Arjun Mehta", username: "@arjun_biz", lastMsg: "What's the pricing for the pro plan?", time: new Date(Date.now() - 600000).toISOString(), unread: 0, aiEnabled: true, avatar: "A" },
  { id: "3", name: "Sneha Patel", username: "@sneha_style", lastMsg: "Can I get a demo first?", time: new Date(Date.now() - 1800000).toISOString(), unread: 1, aiEnabled: false, avatar: "S" },
  { id: "4", name: "Rahul Kumar", username: "@rahul_tech", lastMsg: "Thanks for the link!", time: new Date(Date.now() - 3600000).toISOString(), unread: 0, aiEnabled: true, avatar: "R" },
];

const mockMessages = [
  { id: "1", content: "Hey! I saw your post about the fitness plan. Can you tell me more?", sender: "lead" as const, time: new Date(Date.now() - 3600000).toISOString() },
  { id: "2", content: "Hi Priya! 👋 Thanks for your interest! Our fitness plan includes personalized workouts, nutrition guidance, and weekly check-ins. Would you like to know more about pricing?", sender: "ai" as const, time: new Date(Date.now() - 3500000).toISOString() },
  { id: "3", content: "Yes! How much does it cost?", sender: "lead" as const, time: new Date(Date.now() - 3000000).toISOString() },
  { id: "4", content: "Great question! We have two plans:\n\n✅ Basic: ₹999/month — Workout plans + diet guide\n✅ Pro: ₹1,999/month — Everything in Basic + 1-on-1 coaching\n\nWhich one interests you?", sender: "ai" as const, time: new Date(Date.now() - 2900000).toISOString() },
  { id: "5", content: "That sounds great! Sign me up for the Pro plan.", sender: "lead" as const, time: new Date(Date.now() - 120000).toISOString() },
];

export default function ConversationsPage() {
  const [selectedChat, setSelectedChat] = useState(mockChats[0]);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  const handleSend = () => {
    if (!message.trim()) return;
    toast.success("Message sent!");
    setMessage("");
  };

  return (
    <div>
      <div className="mb-6"><h1 className="text-2xl font-bold">Conversations</h1><p className="text-dark-muted mt-1">Manage DM conversations with your leads.</p></div>

      <div className="flex rounded-2xl border border-dark-border bg-dark-card/60 overflow-hidden" style={{ height: "calc(100vh - 220px)" }}>
        {/* Chat list */}
        <div className="w-80 border-r border-dark-border flex flex-col shrink-0 hidden sm:flex">
          <div className="p-3 border-b border-dark-border">
            <div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-muted" /><input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search chats..." className="w-full pl-9 pr-4 py-2 rounded-lg bg-dark-bg border border-dark-border text-sm text-white placeholder:text-dark-muted-foreground focus:border-insta-pink outline-none" /></div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {mockChats.map((chat) => (
              <button key={chat.id} onClick={() => setSelectedChat(chat)} className={cn("w-full flex items-center gap-3 p-3 hover:bg-dark-card-hover transition-colors text-left", selectedChat.id === chat.id && "bg-dark-card-hover")}>
                <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white text-sm font-bold shrink-0">{chat.avatar}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between"><span className="text-sm font-medium text-white truncate">{chat.name}</span><span className="text-xs text-dark-muted-foreground">{formatTimeAgo(chat.time)}</span></div>
                  <div className="flex items-center justify-between mt-0.5"><span className="text-xs text-dark-muted truncate">{chat.lastMsg}</span>{chat.unread > 0 && <span className="w-5 h-5 rounded-full bg-insta-pink text-[10px] text-white flex items-center justify-center font-bold">{chat.unread}</span>}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat area */}
        <div className="flex-1 flex flex-col">
          {/* Chat header */}
          <div className="flex items-center justify-between p-4 border-b border-dark-border">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full gradient-primary flex items-center justify-center text-white text-sm font-bold">{selectedChat.avatar}</div>
              <div><div className="text-sm font-medium text-white">{selectedChat.name}</div><div className="text-xs text-dark-muted">{selectedChat.username}</div></div>
            </div>
            <div className="flex items-center gap-2">
              <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium", selectedChat.aiEnabled ? "bg-insta-purple/10 text-insta-purple" : "bg-dark-muted/10 text-dark-muted")}>{selectedChat.aiEnabled ? "🤖 AI Active" : "👤 Manual"}</span>
              <button onClick={() => toast.info(selectedChat.aiEnabled ? "AI disabled" : "AI enabled")} className="text-dark-muted hover:text-white">{selectedChat.aiEnabled ? <ToggleRight className="w-7 h-7 text-insta-purple" /> : <ToggleLeft className="w-7 h-7" />}</button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {mockMessages.map((msg) => (
              <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={cn("flex", msg.sender === "lead" ? "justify-start" : "justify-end")}>
                <div className={cn("max-w-[70%] rounded-2xl px-4 py-3", msg.sender === "lead" ? "bg-dark-bg border border-dark-border rounded-bl-md" : msg.sender === "ai" ? "bg-insta-purple/20 border border-insta-purple/30 rounded-br-md" : "gradient-primary rounded-br-md")}>
                  {msg.sender !== "lead" && <div className="flex items-center gap-1 mb-1 text-xs text-dark-muted">{msg.sender === "ai" ? <><Bot className="w-3 h-3" /> AI</> : <><User className="w-3 h-3" /> You</>}</div>}
                  <p className="text-sm text-white whitespace-pre-line">{msg.content}</p>
                  <p className="text-[10px] text-dark-muted-foreground mt-1">{formatTimeAgo(msg.time)}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-dark-border">
            <div className="flex gap-2">
              <input type="text" value={message} onChange={(e) => setMessage(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleSend()} placeholder="Type a message..." className="flex-1 px-4 py-2.5 rounded-xl bg-dark-bg border border-dark-border text-sm text-white placeholder:text-dark-muted-foreground focus:border-insta-pink outline-none" />
              <button onClick={handleSend} className="p-2.5 rounded-xl gradient-primary text-white hover:opacity-90 transition-opacity"><Send className="w-5 h-5" /></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
