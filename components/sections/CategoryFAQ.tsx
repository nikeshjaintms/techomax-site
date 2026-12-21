"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQ_DATA } from "@/data/faq";
import SectionTitle from "@/components/common/SectionTitle";

export default function CategoryFAQ() {
  // Extract unique categories from data
  const categories = useMemo(() => {
    const unique = new Set(FAQ_DATA.map((item) => item.category).filter(Boolean) as string[]);
    return Array.from(unique);
  }, []);

  const [activeCategory, setActiveCategory] = useState<string>(categories[0] || "");
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  // Filter questions based on active category
  const filteredData = useMemo(() => {
    return FAQ_DATA.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const toggleFAQ = (index: number) => {
    setOpenIdx(openIdx === index ? null : index);
  };

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setOpenIdx(0); // Open first FAQ in newly selected category
  };

  return (
    <section className="section-spacing px-6 md:px-12 lg:px-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto">
        <SectionTitle
          subtitle="FREQUENTLY ASKED QUESTIONS"
          title="Everything You Need To Know"
          description="Clear, transparent answers to common questions about our enterprise engineering, timelines, technologies, and support."
          align="center"
        />

        <div className="mt-12 flex flex-col md:flex-row gap-8 lg:gap-10 items-start">
          {/* Left Sidebar - Categories */}
          <div className="w-full md:w-[280px] shrink-0 bg-white rounded-[16px] shadow-sm border border-slate-100 p-2 md:sticky md:top-28">
            <div className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-slate-400 font-heading">
              Categories
            </div>
            <div className="flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-visible pb-1 md:pb-0">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                const count = FAQ_DATA.filter((item) => item.category === cat).length;
                return (
                  <button
                    key={cat}
                    onClick={() => handleCategoryChange(cat)}
                    className={`shrink-0 md:w-full flex items-center justify-between text-left px-4 py-3.5 rounded-xl font-semibold text-[15px] transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#123B8F] text-white shadow-sm"
                        : "text-slate-600 hover:bg-slate-50 hover:text-[#123B8F]"
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`ml-2 text-xs px-2 py-0.5 rounded-full font-medium ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Content Area */}
          <div className="flex-1 w-full space-y-4">
            {/* Category Header */}
            <div className="bg-white rounded-[16px] border border-slate-100 shadow-sm px-7 py-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#123B8F] flex items-center justify-center shrink-0">
                  <HelpCircle size={20} strokeWidth={2.2} />
                </div>
                <div>
                  <h2 className="text-xl md:text-2xl font-bold text-slate-800 font-heading">
                    {activeCategory}
                  </h2>
                  <p className="text-sm text-slate-500">
                    {filteredData.length} {filteredData.length === 1 ? "question" : "questions"} in this category
                  </p>
                </div>
              </div>
            </div>

            {/* FAQ List */}
            <div className="space-y-4">
              {filteredData.map((item, i) => {
                const isOpen = openIdx === i;
                return (
                  <motion.div
                    key={`${activeCategory}-${i}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className={`rounded-[16px] border transition-all duration-300 overflow-hidden ${
                      isOpen
                        ? "bg-white border-[#2563eb] shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
                        : "bg-white border-slate-100 shadow-sm hover:border-slate-200"
                    }`}
                  >
                    <button
                      onClick={() => toggleFAQ(i)}
                      className="w-full py-6 px-7 flex items-center justify-between text-left cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span
                        className={`text-[17px] font-bold font-heading pr-4 transition-colors ${
                          isOpen ? "text-[#123B8F]" : "text-slate-800"
                        }`}
                      >
                        {item.question}
                      </span>
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all ${
                          isOpen
                            ? "bg-[#2563eb] text-white rotate-180"
                            : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                        }`}
                      >
                        <ChevronDown size={18} strokeWidth={2.5} />
                      </div>
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                        >
                          <div className="px-7 pb-7 pt-4 text-slate-500 text-[15px] leading-relaxed border-t border-slate-100/80">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
