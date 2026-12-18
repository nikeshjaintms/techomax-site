"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface ProcessStep {
  title: string;
  description: string;
}

interface ProcessAccordionProps {
  steps: ProcessStep[];
  title: string;
}

export default function ProcessAccordion({ steps, title }: ProcessAccordionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIdx(openIdx === index ? null : index);
  };

  return (
    <section className="bg-slate-50 py-20 md:py-32 px-4 sm:px-6 lg:px-12 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-24 items-start relative z-10">
        {/* Left Column: Title */}
        <div className="lg:col-span-5 lg:sticky lg:top-32">
          <div className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-600 font-bold text-sm tracking-wide mb-6 border border-blue-200">
            OUR METHODOLOGY
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight font-heading">
            {title}
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
            We follow a structured, transparent, and highly collaborative process to ensure your solutions are delivered on time and exceed expectations.
          </p>
        </div>

        {/* Right Column: Accordion */}
        <div className="lg:col-span-7 space-y-4 pt-4 lg:pt-0">
          {steps.map((step, index) => {
            const isOpen = openIdx === index;
            
            return (
              <div
                key={index}
                className={`border rounded-xl transition-all duration-300 overflow-hidden ${
                  isOpen 
                    ? "bg-white border-blue-200 shadow-xl shadow-blue-900/5" 
                    : "bg-white/60 border-slate-200 hover:border-blue-300 hover:bg-white"
                }`}
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full p-5 sm:p-8 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  aria-expanded={isOpen}
                >
                  <h3 className={`text-xl md:text-2xl font-bold transition-colors duration-300 ${isOpen ? "text-blue-600" : "text-slate-800"}`}>
                    {step.title}
                  </h3>
                  <div 
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shrink-0 ${
                      isOpen 
                        ? "bg-blue-100 text-blue-600 rotate-180" 
                        : "bg-slate-100 text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                    }`}
                  >
                    <ChevronDown size={20} />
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
                      <div className="px-6 md:px-8 pb-6 md:pb-8 pt-2 text-slate-600 text-base md:text-lg leading-relaxed">
                        {step.description}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
