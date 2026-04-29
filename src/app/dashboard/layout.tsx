"use client";

import { Sidebar } from "@/components/dashboard/Sidebar";
import { TopNavbar } from "@/components/dashboard/TopNavbar";
import { useSidebarStore } from "@/store/useSidebarStore";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/shared/Logo";
import { DASHBOARD_NAV } from "@/lib/constants";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Zap, Users, MessageCircle, BarChart3, Handshake, Store, CreditCard, Settings, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const iconMap: Record<string, React.ElementType> = { LayoutDashboard, Zap, Users, MessageCircle, BarChart3, Handshake, Store, CreditCard, Settings };

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { isCollapsed, isMobileOpen, setMobileOpen } = useSidebarStore();
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-dark-bg">
      <Sidebar />

      {/* Mobile drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)} className="fixed inset-0 bg-black/60 z-40 lg:hidden" />
            <motion.div initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }} transition={{ type: "spring", damping: 25 }} className="fixed left-0 top-0 bottom-0 w-72 bg-dark-card border-r border-dark-border z-50 lg:hidden p-4">
              <div className="flex items-center justify-between mb-6">
                <Logo size="small" />
                <button onClick={() => setMobileOpen(false)} className="p-1.5 text-dark-muted hover:text-white"><X className="w-5 h-5" /></button>
              </div>
              <nav className="space-y-1">
                {DASHBOARD_NAV.map((item) => {
                  const Icon = iconMap[item.icon];
                  const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
                  return (
                    <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className={cn("flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all", isActive ? "bg-insta-pink/10 text-insta-pink" : "text-dark-muted hover:text-white hover:bg-dark-card-hover")}>
                      <Icon className="w-5 h-5" /><span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className={cn("transition-all duration-300", isCollapsed ? "lg:ml-[72px]" : "lg:ml-64")}>
        <TopNavbar />
        <main className="p-4 lg:p-8 max-w-[1400px] mx-auto">{children}</main>
      </div>
    </div>
  );
}
