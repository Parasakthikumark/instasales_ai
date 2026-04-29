"use client";

import { cn } from "@/lib/utils";
import { motion, type HTMLMotionProps } from "framer-motion";
import { forwardRef } from "react";

interface GradientButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export const GradientButton = forwardRef<HTMLButtonElement, GradientButtonProps>(
  ({ variant = "primary", size = "md", className, children, ...props }, ref) => {
    const baseClasses =
      "relative inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 cursor-pointer";

    const sizeClasses = {
      sm: "px-4 py-2 text-sm gap-1.5",
      md: "px-6 py-3 text-base gap-2",
      lg: "px-8 py-4 text-lg gap-2.5",
    };

    const variantClasses = {
      primary:
        "gradient-primary text-white hover:shadow-[0_0_30px_rgba(221,42,123,0.3)] hover:scale-[1.02] active:scale-[0.98]",
      outline:
        "bg-transparent text-white border border-dark-border hover:border-insta-pink hover:text-insta-pink hover:shadow-[0_0_20px_rgba(221,42,123,0.15)]",
      ghost:
        "bg-transparent text-dark-muted hover:text-white hover:bg-dark-card",
    };

    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.97 }}
        className={cn(baseClasses, sizeClasses[size], variantClasses[variant], className)}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);

GradientButton.displayName = "GradientButton";
