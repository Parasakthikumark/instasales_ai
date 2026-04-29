"use client";

import { cn } from "@/lib/utils";
import { motion, type HTMLMotionProps } from "framer-motion";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  hover?: boolean;
  glow?: boolean;
  children: React.ReactNode;
}

export function GlassCard({
  hover = true,
  glow = false,
  className,
  children,
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn(
        "rounded-2xl border border-dark-border bg-dark-card/60 backdrop-blur-xl p-6",
        hover && "hover:border-dark-border-hover hover:bg-dark-card-hover transition-all duration-300",
        glow && "hover:shadow-[0_0_30px_rgba(221,42,123,0.1)]",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
