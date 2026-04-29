"use client";

import { useState } from "react";
import { useSidebarStore } from "@/store/useSidebarStore";
import { useNotificationStore } from "@/store/useNotificationStore";
import { Search, Bell, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { formatTimeAgo } from "@/lib/utils";

export function TopNavbar() {
  const { setMobileOpen, isMobileOpen } = useSidebarStore();
  const { notifications, unreadCount, markAllRead } = useNotificationStore();
  const [showNotifs, setShowNotifs] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="h-16 border-b border-dark-border bg-dark-card/50 backdrop-blur-xl flex items-center justify-between px-4 lg:px-6 sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button onClick={() => setMobileOpen(!isMobileOpen)} className="lg:hidden p-2 text-dark-muted hover:text-white">
          {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-muted" />
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search..." className="pl-9 pr-4 py-2 w-64 rounded-xl bg-dark-bg border border-dark-border text-sm text-white placeholder:text-dark-muted-foreground focus:border-insta-pink outline-none transition-all" />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium gradient-primary text-white">Pro Plan</span>
        <span className="hidden sm:inline text-sm text-dark-muted">@demo_creator</span>

        {/* Notifications */}
        <div className="relative">
          <button onClick={() => setShowNotifs(!showNotifs)} className="relative p-2 text-dark-muted hover:text-white transition-colors">
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-insta-pink text-[10px] text-white flex items-center justify-center font-bold">{unreadCount}</span>}
          </button>
          <AnimatePresence>
            {showNotifs && (
              <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }} className="absolute right-0 top-12 w-80 rounded-xl border border-dark-border bg-dark-card shadow-xl z-50">
                <div className="flex items-center justify-between p-4 border-b border-dark-border">
                  <h3 className="font-semibold text-sm">Notifications</h3>
                  <button onClick={markAllRead} className="text-xs text-insta-pink hover:underline">Mark all read</button>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map((n) => (
                    <div key={n.id} className={`p-4 border-b border-dark-border/50 hover:bg-dark-card-hover transition-colors ${!n.read ? "bg-insta-pink/5" : ""}`}>
                      <p className="text-sm font-medium text-white">{n.title}</p>
                      <p className="text-xs text-dark-muted mt-0.5">{n.message}</p>
                      <p className="text-xs text-dark-muted-foreground mt-1">{formatTimeAgo(n.created_at)}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-white text-sm font-bold cursor-pointer">D</div>
      </div>
    </header>
  );
}
