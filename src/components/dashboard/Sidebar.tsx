"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/shared/Logo";
import { useSidebarStore } from "@/store/useSidebarStore";
import { cn } from "@/lib/utils";
import { DASHBOARD_NAV } from "@/lib/constants";
import { LayoutDashboard, Zap, Users, MessageCircle, BarChart3, Handshake, Store, CreditCard, Settings, ChevronLeft } from "lucide-react";

const iconMap: Record<string, React.ElementType> = { LayoutDashboard, Zap, Users, MessageCircle, BarChart3, Handshake, Store, CreditCard, Settings };

export function Sidebar() {
  const pathname = usePathname();
  const { isCollapsed, toggle } = useSidebarStore();

  return (
    <aside className={cn("hidden lg:flex flex-col h-screen border-r border-dark-border bg-dark-card/50 transition-all duration-300 fixed left-0 top-0 z-40", isCollapsed ? "w-[72px]" : "w-64")}>
      <div className="flex items-center justify-between p-4 h-16 border-b border-dark-border">
        {!isCollapsed && <Logo size="small" />}
        <button onClick={toggle} className="p-1.5 rounded-lg hover:bg-dark-card-hover text-dark-muted hover:text-white transition-all">
          <ChevronLeft className={cn("w-4 h-4 transition-transform", isCollapsed && "rotate-180")} />
        </button>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {DASHBOARD_NAV.map((item) => {
          const Icon = iconMap[item.icon];
          const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
          return (
            <Link key={item.href} href={item.href} className={cn("flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all", isActive ? "bg-insta-pink/10 text-insta-pink" : "text-dark-muted hover:text-white hover:bg-dark-card-hover", isCollapsed && "justify-center px-2")}>
              <Icon className="w-5 h-5 shrink-0" />
              {!isCollapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-dark-border">
        {!isCollapsed && (
          <div className="p-3 rounded-xl bg-gradient-to-br from-insta-pink/10 to-insta-purple/10 border border-insta-pink/20">
            <p className="text-xs text-dark-muted mb-2">Upgrade to Pro</p>
            <p className="text-xs text-white font-medium">Unlock AI conversations & unlimited rules</p>
          </div>
        )}
      </div>
    </aside>
  );
}
