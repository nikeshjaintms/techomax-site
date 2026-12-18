"use client";

import React from "react";
import { motion } from "motion/react";
import { TechnologyItem } from "@/types";

interface TechCardProps {
  tech: TechnologyItem;
  index?: number;
}

export default function TechCard({ tech, index = 0 }: TechCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="glass-card rounded-[22px] p-6 border border-blue-600/10 hover:border-blue-600/35 transition-all duration-300 group hover:-translate-y-1.5 shadow-sm hover:shadow-lg flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF8C2A] bg-[#FF8C2A]/10 px-3 py-1 rounded-full">
            {tech.category}
          </span>
          {tech.badge && (
            <span className="text-[10px] font-semibold text-blue-600 bg-blue-600/10 px-2 py-0.5 rounded-full">
              {tech.badge}
            </span>
          )}
        </div>

        <h4 className="text-lg font-bold font-heading text-slate-800 group-hover:text-blue-600 transition-colors mb-2">
          {tech.name}
        </h4>

        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
          {tech.description}
        </p>
      </div>
    </motion.div>
  );
}
