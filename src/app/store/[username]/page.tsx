"use client";

import { GradientButton } from "@/components/shared/GradientButton";
import { Camera, ExternalLink, ShoppingBag, Star } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { motion } from "framer-motion";

const mockCreator = {
  name: "Priya Sharma",
  username: "priya_fitness",
  bio: "🏋️ Certified Fitness Coach | 💪 Helping 10K+ people get fit | 📩 DM 'PLAN' for free guide",
  followers: "12.5K",
  posts: "847",
  products: [
    { id: "1", title: "Ultimate Fitness Plan", price: 1999, type: "digital", rating: 4.9, sales: 147 },
    { id: "2", title: "1-on-1 Coaching (Monthly)", price: 4999, type: "service", rating: 5.0, sales: 34 },
    { id: "3", title: "Recipe E-Book", price: 499, type: "digital", rating: 4.7, sales: 312 },
    { id: "4", title: "Home Workout Equipment Kit", price: 2499, type: "physical", rating: 4.8, sales: 89 },
    { id: "5", title: "Nutrition Masterclass", price: 2999, type: "course", rating: 4.9, sales: 67 },
    { id: "6", title: "Transformation Challenge (8 Weeks)", price: 3999, type: "service", rating: 5.0, sales: 23 },
  ],
};

export default function StorePage() {
  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Header */}
      <div className="relative">
        <div className="h-32 sm:h-48 gradient-primary opacity-20" />
        <div className="max-w-2xl mx-auto px-4 -mt-16 sm:-mt-20 relative z-10">
          {/* Avatar */}
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-24 h-24 sm:w-28 sm:h-28 rounded-full gradient-primary flex items-center justify-center text-white text-3xl font-bold border-4 border-dark-bg mx-auto">
            P
          </motion.div>

          {/* Profile info */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-center mt-4">
            <h1 className="text-2xl font-bold text-white">{mockCreator.name}</h1>
            <p className="text-dark-muted text-sm mt-1">@{mockCreator.username}</p>
            <p className="text-dark-muted text-sm mt-3 max-w-md mx-auto leading-relaxed">{mockCreator.bio}</p>
            <div className="flex items-center justify-center gap-6 mt-4 text-sm">
              <div><span className="font-bold text-white">{mockCreator.followers}</span> <span className="text-dark-muted">followers</span></div>
              <div><span className="font-bold text-white">{mockCreator.posts}</span> <span className="text-dark-muted">posts</span></div>
            </div>
            <div className="flex items-center justify-center gap-3 mt-4">
              <a href="#" className="p-2.5 rounded-xl border border-dark-border bg-dark-card hover:border-dark-border-hover text-dark-muted hover:text-white transition-all"><Camera className="w-5 h-5" /></a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Products */}
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2"><ShoppingBag className="w-5 h-5 text-insta-pink" /> Products</h2>
        <div className="grid gap-4">
          {mockCreator.products.map((product, i) => (
            <motion.div key={product.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="rounded-2xl border border-dark-border bg-dark-card/60 p-4 sm:p-5 hover:border-dark-border-hover transition-all group">
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-white group-hover:text-insta-pink transition-colors">{product.title}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-dark-muted capitalize">{product.type}</span>
                    <span className="flex items-center gap-1 text-xs text-insta-orange"><Star className="w-3 h-3 fill-current" />{product.rating}</span>
                    <span className="text-xs text-dark-muted">{product.sales} sold</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 ml-4">
                  <span className="text-lg font-bold text-white">{formatCurrency(product.price)}</span>
                  <GradientButton size="sm">Buy Now</GradientButton>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-12 pb-8">
          <p className="text-dark-muted-foreground text-xs">Powered by <span className="gradient-text font-semibold">InstaSales AI</span></p>
        </div>
      </div>
    </div>
  );
}
