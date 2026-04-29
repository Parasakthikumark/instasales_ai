"use client";

import Link from "next/link";
import { Zap } from "lucide-react";

export function Logo({ size = "default" }: { size?: "small" | "default" | "large" }) {
  const sizeClasses = {
    small: "text-lg",
    default: "text-xl",
    large: "text-3xl",
  };

  return (
    <Link href="/" className="flex items-center gap-2 group">
      <div className="relative">
        <div className="w-8 h-8 rounded-xl gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
          <Zap className="w-4 h-4 text-white" fill="white" />
        </div>
        <div className="absolute inset-0 rounded-xl gradient-primary opacity-0 group-hover:opacity-40 blur-lg transition-opacity duration-300" />
      </div>
      <span className={`font-bold ${sizeClasses[size]} tracking-tight`}>
        <span className="text-white">Insta</span>
        <span className="gradient-text">Sales</span>
        <span className="text-dark-muted ml-0.5 font-light text-sm">AI</span>
      </span>
    </Link>
  );
}
