"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/PageHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { GradientButton } from "@/components/shared/GradientButton";
import { StatCard } from "@/components/shared/StatCard";
import { Plus, Package, DollarSign, ShoppingBag, X, Edit2 } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

const mockProducts = [
  { id: "1", title: "Ultimate Fitness Plan", price: 1999, type: "digital", status: "active", sales_count: 147, revenue: 293853 },
  { id: "2", title: "1-on-1 Coaching (Monthly)", price: 4999, type: "service", status: "active", sales_count: 34, revenue: 169966 },
  { id: "3", title: "Recipe E-Book", price: 499, type: "digital", status: "active", sales_count: 312, revenue: 155688 },
  { id: "4", title: "Masterclass Course", price: 2999, type: "course", status: "draft", sales_count: 0, revenue: 0 },
];

const typeColors = { digital: "bg-insta-blue/10 text-insta-blue", physical: "bg-insta-orange/10 text-insta-orange", service: "bg-insta-pink/10 text-insta-pink", course: "bg-insta-purple/10 text-insta-purple" };

export default function LinkStorePage() {
  const [showModal, setShowModal] = useState(false);
  const totalRevenue = mockProducts.reduce((sum, p) => sum + p.revenue, 0);
  const totalSales = mockProducts.reduce((sum, p) => sum + p.sales_count, 0);

  return (
    <div>
      <PageHeader title="Link Store" description="Manage your products and digital storefront." action={<GradientButton onClick={() => setShowModal(true)}><Plus className="w-4 h-4" /> Add Product</GradientButton>} />

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <StatCard title="Total Revenue" value={totalRevenue} prefix="₹" icon={DollarSign} iconColor="text-success" />
        <StatCard title="Total Sales" value={totalSales} icon={ShoppingBag} iconColor="text-insta-pink" delay={1} />
        <StatCard title="Active Products" value={mockProducts.filter(p => p.status === "active").length} icon={Package} iconColor="text-insta-purple" delay={2} />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {mockProducts.map((product, i) => (
          <GlassCard key={product.id} glow transition={{ delay: i * 0.05 }}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-dark-bg flex items-center justify-center"><Package className="w-6 h-6 text-dark-muted" /></div>
                <div>
                  <h3 className="font-semibold text-white">{product.title}</h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${typeColors[product.type as keyof typeof typeColors]}`}>{product.type}</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${product.status === "active" ? "bg-success/10 text-success" : "bg-dark-muted/10 text-dark-muted"}`}>{product.status}</span>
                  </div>
                </div>
              </div>
              <button className="p-1.5 rounded-lg hover:bg-dark-card-hover text-dark-muted hover:text-white"><Edit2 className="w-4 h-4" /></button>
            </div>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div><p className="text-dark-muted-foreground text-xs">Price</p><p className="font-medium text-white">{formatCurrency(product.price)}</p></div>
              <div><p className="text-dark-muted-foreground text-xs">Sales</p><p className="font-medium text-white">{product.sales_count}</p></div>
              <div><p className="text-dark-muted-foreground text-xs">Revenue</p><p className="font-medium text-white">{formatCurrency(product.revenue)}</p></div>
            </div>
          </GlassCard>
        ))}
      </div>

      <AnimatePresence>
        {showModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} onClick={(e) => e.stopPropagation()} className="w-full max-w-lg rounded-2xl border border-dark-border bg-dark-card p-6">
              <div className="flex items-center justify-between mb-6"><h2 className="text-xl font-bold">Add Product</h2><button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg hover:bg-dark-card-hover text-dark-muted"><X className="w-5 h-5" /></button></div>
              <div className="space-y-4">
                <div><label className="text-sm text-dark-muted mb-1.5 block">Product Title</label><input placeholder="e.g. Fitness Plan" className="w-full px-4 py-3 rounded-xl bg-dark-bg border border-dark-border text-white placeholder:text-dark-muted-foreground focus:border-insta-pink outline-none" /></div>
                <div><label className="text-sm text-dark-muted mb-1.5 block">Price (₹)</label><input type="number" placeholder="999" className="w-full px-4 py-3 rounded-xl bg-dark-bg border border-dark-border text-white placeholder:text-dark-muted-foreground focus:border-insta-pink outline-none" /></div>
                <div><label className="text-sm text-dark-muted mb-1.5 block">Type</label><select className="w-full px-4 py-3 rounded-xl bg-dark-bg border border-dark-border text-white focus:border-insta-pink outline-none"><option>Digital</option><option>Physical</option><option>Service</option><option>Course</option></select></div>
                <div><label className="text-sm text-dark-muted mb-1.5 block">Description</label><textarea placeholder="Describe your product..." rows={3} className="w-full px-4 py-3 rounded-xl bg-dark-bg border border-dark-border text-white placeholder:text-dark-muted-foreground focus:border-insta-pink outline-none resize-none" /></div>
              </div>
              <div className="flex gap-3 mt-6"><GradientButton variant="outline" onClick={() => setShowModal(false)} className="flex-1">Cancel</GradientButton><GradientButton onClick={() => { toast.success("Product created!"); setShowModal(false); }} className="flex-1">Add Product</GradientButton></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
