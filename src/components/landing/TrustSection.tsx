"use client";

import { motion } from "framer-motion";

const logos = [
  "Creator Studio", "FitCoach Pro", "StyleGuru", "MindsetAcademy",
  "FoodieHub", "TravelCreators", "BeautyBox", "TechReviews"
];

export function TrustSection() {
  return (
    <section className="py-16 border-y border-dark-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-dark-muted-foreground text-sm mb-8 uppercase tracking-widest"
        >
          Trusted by creators, coaches & brands worldwide
        </motion.p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {logos.map((name, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="text-dark-muted-foreground/40 hover:text-dark-muted transition-colors duration-300 font-bold text-lg tracking-tight"
            >
              {name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
