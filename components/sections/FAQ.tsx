"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";
import { FAQ_DATA } from "@/data/faq";
import SectionTitle from "@/components/common/SectionTitle";

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIdx(openIdx === index ? null : index);
  };

  return (
    <section className="section-spacing px-6 md:px-16 lg:px-20 relative bg-slate-50 overflow-hidden">
      <div className="max-w-[1000px] mx-auto">
        <SectionTitle
          subtitle="FREQUENTLY ASKED QUESTIONS"
          title="Everything You Need To Know"
          description="Clear, transparent answers to common questions about our enterprise engineering, timelines, and security practices."
          align="center"
        />

        <div className="space-y-4">
          {FAQ_DATA.map((item, i) => {
            const isOpen = openIdx === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className={`rounded-[16px] border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-white border-[#2563eb] shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
                    : "bg-white border-slate-100 shadow-sm hover:border-slate-200"
                }`}
              >
                <button
                  onClick={() => toggleFAQ(i)}
                  className="w-full py-5 px-5 sm:py-6 sm:px-7 flex items-center justify-between gap-4 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-[15px] sm:text-[17px] font-bold font-heading text-slate-800">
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
                      <div className="px-5 pb-6 pt-4 sm:px-7 sm:pb-7 text-slate-500 text-[15px] leading-relaxed border-t border-slate-100/80">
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
    </section>
  );
}
