"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ServiceCategory } from "@/types";

interface ServiceCardProps {
  service: ServiceCategory;
  index?: number;
}

export default function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="glass-card rounded-[28px] p-8 sm:p-10 flex flex-col justify-between h-full border border-blue-600/15 hover:border-blue-600/40 transition-all duration-300 group hover:-translate-y-2 shadow-sm hover:shadow-xl relative overflow-hidden"
    >
      {/* Background Subtle Gradient Glow */}
      <div
        className="absolute -top-24 -right-24 w-60 h-60 rounded-full blur-[90px] opacity-20 group-hover:opacity-40 transition-opacity pointer-events-none"
        style={{
          background: "linear-gradient(135deg, #123B8F 0%, #FF8C2A 100%)",
        }}
      />

      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-600/10 px-3.5 py-1.5 rounded-full">
            {service.subtitle}
          </span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-bold font-heading text-slate-800 mb-4 group-hover:text-blue-600 transition-colors">
          {service.title}
        </h3>

        <p className="text-slate-500 text-base leading-relaxed mb-6">
          {service.description}
        </p>

        <div className="space-y-3 mb-8">
          {service.features.map((feature, i) => (
            <div key={i} className="flex items-start gap-2.5">
              <CheckCircle2
                size={18}
                className="text-blue-600 shrink-0 mt-0.5"
              />
              <span className="text-sm font-medium text-slate-800">
                {feature}
              </span>
            </div>
          ))}
        </div>
      </div>

      <Link
        href={`/services/${service.slug}`}
        className="inline-flex items-center gap-2 font-bold text-blue-600 group-hover:text-[#123B8F] transition-colors text-base pt-4 border-t border-blue-600/10"
      >
        <span>Explore {service.title}</span>
        <ArrowRight
          size={18}
          className="group-hover:translate-x-1.5 transition-transform"
        />
      </Link>
    </motion.div>
  );
}
