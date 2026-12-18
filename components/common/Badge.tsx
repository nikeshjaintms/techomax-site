"use client";
import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "blue" | "orange" | "navy" | "glass";
  className?: string;
}

export default function Badge({
  children,
  variant = "blue",
  className,
}: BadgeProps) {
  const variantStyles = {
    blue: "bg-blue-600/10 text-blue-600 border border-blue-600/20",
    orange: "bg-[#FF8C2A]/15 text-[#FF8C2A] border border-[#FF8C2A]/25",
    navy: "bg-slate-800/10 text-slate-800 border border-slate-800/20",
    glass:
      "bg-white/80 backdrop-blur-md text-[#123B8F] border border-[#123B8F]/15 shadow-sm",
  }[variant];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider",
        variantStyles,
        className
      )}
    >
      {children}
    </span>
  );
}
