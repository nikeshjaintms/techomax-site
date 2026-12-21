"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from "@/data/portfolio";

export default function NewCaseStudiesList() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = useMemo(() => {
    const matching = PORTFOLIO_ITEMS.filter((item) =>
      activeCategory === "All"
        ? true
        : item.category === activeCategory ||
          Boolean(item.categories?.includes(activeCategory))
    );

    // Ensure featured flagship projects always keep first priority at the top
    return [...matching].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [activeCategory]);

  return (
    <div className="bg-[#f8f9fa] font-sans">
      {/* FILTER SECTION */}
      <section className="px-4 sm:px-6 lg:px-12 max-w-[1400px] mx-auto pt-12 mb-14">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-4">
          <div className="flex flex-wrap items-center justify-center gap-3 w-full">
            {PORTFOLIO_CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 border-2 cursor-pointer ${
                  activeCategory === category
                    ? "bg-[#0B3A82] text-white border-[#0B3A82] shadow-md shadow-[#0B3A82]/20"
                    : "bg-white text-slate-600 border-transparent hover:border-slate-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO LIST */}
      <section className="px-4 sm:px-6 lg:px-12 max-w-[1400px] mx-auto">
        <motion.div layout className="flex flex-col gap-12 md:gap-16">
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
                key={item.id}
                className="group bg-white rounded-[2rem] p-6 sm:p-8 lg:p-10 border border-slate-200/80 shadow-[0_10px_34px_rgba(15,23,42,0.04)] hover:border-blue-300/80 hover:shadow-[0_18px_46px_rgba(18,59,143,0.09)] transition-all duration-300 flex flex-col lg:flex-row gap-8 lg:gap-12 items-center"
              >
                {/* Image Container */}
                <div className="w-full lg:w-[44%] aspect-[16/10] rounded-2xl overflow-hidden relative shadow-sm bg-slate-50 border border-slate-100">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 1023px) 100vw, 616px"
                    loading="lazy"
                    className="object-contain transform group-hover:scale-103 transition-transform duration-700 ease-in-out"
                  />
                </div>

                {/* Content Container */}
                <div className="w-full lg:w-[56%] flex flex-col">
                  {/* Category + Featured Badge */}
                  <div className="flex flex-wrap items-center gap-2.5 mb-3">
                    {item.featured && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#123B8F] text-xs font-extrabold uppercase tracking-wider">
                        <Sparkles size={12} className="text-[#3B82F6]" />
                        Featured Highlight
                      </span>
                    )}
                    <span className="text-[#0B3A82] font-bold text-xs tracking-wider uppercase px-3 py-1 rounded-full bg-[#F4F7FD]">
                      {item.category}
                    </span>
                    <span className="text-slate-500 text-xs font-semibold">
                      {item.industry}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 mb-4 font-heading leading-tight group-hover:text-[#0B3A82] transition-colors">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
                    {item.description}
                  </p>

                  {/* Highlights Preview for Featured Items */}
                  {item.highlights && item.highlights.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                      {item.highlights.slice(0, 4).map((hl, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle2 size={16} className="text-[#3B82F6] shrink-0 mt-0.5" />
                          <span className="leading-snug">{hl}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Metrics Row */}
                  {item.metrics && item.metrics.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 mb-6 pb-6 border-b border-slate-200">
                      {item.metrics.map((metric, idx) => (
                        <div key={idx} className="flex flex-col">
                          <span className="text-xl sm:text-2xl lg:text-3xl font-black text-[#123B8F] mb-0.5 font-heading">
                            {metric.value}
                          </span>
                          <span className="text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider">
                            {metric.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Technologies + CTA */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mt-auto">
                    <div className="flex flex-wrap gap-2 max-w-lg">
                      {item.technologies?.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-bold text-slate-600 bg-slate-50 px-3.5 py-1.5 rounded-full border border-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                      {(item.technologies?.length ?? 0) > 6 && (
                        <span className="text-xs font-bold text-[#123B8F] bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100">
                          +{(item.technologies?.length ?? 0) - 6} more
                        </span>
                      )}
                    </div>

                    <Link
                      href={`/case-studies/${item.id}`}
                      className="inline-flex items-center justify-center gap-2.5 bg-[#0B3A82] text-white font-bold px-7 py-3.5 rounded-full hover:bg-[#082a5c] transition-colors shrink-0 shadow-lg shadow-[#0B3A82]/25 hover:shadow-xl text-sm"
                    >
                      <span>View Full Case Study</span>
                      <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl mt-10 shadow-sm">
            <p className="text-xl font-bold text-slate-500">No projects found for this category.</p>
            <button
              onClick={() => setActiveCategory("All")}
              className="mt-4 text-[#0B3A82] font-bold hover:underline"
            >
              View All Projects
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
