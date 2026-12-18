"use client";

import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  badge?: string;
  className?: string;
  index?: number;
}

export default function FeatureCard({
  title,
  description,
  icon,
  badge,
  className,
  index = 0,
}: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={cn(
        "glass-card rounded-[24px] p-7 border border-blue-600/15 hover:border-blue-600/40 transition-all duration-300 group hover:-translate-y-1.5 shadow-sm hover:shadow-xl",
        className
      )}
    >
      <div className="flex items-center justify-between mb-5">
        {icon && (
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#123B8F] to-[#2F6BFF] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
            {icon}
          </div>
        )}
        {badge && (
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-600/10 px-3 py-1 rounded-full">
            {badge}
          </span>
        )}
      </div>

      <h4 className="text-xl font-bold font-heading text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">
        {title}
      </h4>

      <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
    </motion.div>
  );
}
