"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { GradientButton } from "@/components/shared/GradientButton";
import { Handshake, ExternalLink, X } from "lucide-react";
import { formatNumber, formatDate } from "@/lib/utils";
import { toast } from "sonner";

const mockDeals = [
  { id: "1", brand_name: "Nike India", brand_username: "@nike_india", message: "Hi! We love your fitness content. Would you be interested in a collaboration for our upcoming campaign?", follower_count: 2500000, detected_at: "2024-03-15", status: "new" as const },
  { id: "2", brand_name: "Protein World", brand_username: "@proteinworld", message: "Hey! We'd love to send you some products for review. DM us your address!", follower_count: 850000, detected_at: "2024-03-14", status: "new" as const },
  { id: "3", brand_name: "GymShark", brand_username: "@gymshark", message: "Your transformation content is amazing! Let's work together on a sponsored series.", follower_count: 6000000, detected_at: "2024-03-13", status: "interested" as const },
  { id: "4", brand_name: "FitBit India", brand_username: "@fitbit_in", message: "We're launching a new product and looking for fitness influencers. Interested?", follower_count: 1200000, detected_at: "2024-03-12", status: "new" as const },
];

export default function BrandDealsPage() {
  return (
    <div>
      <PageHeader title="Brand Deals" description="AI-detected collaboration inquiries from your DMs." />

      <div className="grid md:grid-cols-2 gap-4">
        {mockDeals.map((deal, i) => (
          <GlassCard key={deal.id} glow transition={{ delay: i * 0.05 }}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-lg">{deal.brand_name[0]}</div>
                <div>
                  <h3 className="font-semibold text-white">{deal.brand_name}</h3>
                  <p className="text-xs text-dark-muted">{deal.brand_username} · {formatNumber(deal.follower_count)} followers</p>
                </div>
              </div>
              {deal.status === "interested" && <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-success/10 text-success">Interested</span>}
            </div>
            <p className="text-sm text-dark-muted mb-4 leading-relaxed">&ldquo;{deal.message}&rdquo;</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-dark-muted-foreground">{formatDate(deal.detected_at)}</span>
              <div className="flex gap-2">
                <GradientButton variant="ghost" size="sm" onClick={() => toast.info("Dismissed")}><X className="w-4 h-4" /> Dismiss</GradientButton>
                <GradientButton size="sm" onClick={() => toast.success("Marked as interested!")}><Handshake className="w-4 h-4" /> Interested</GradientButton>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
