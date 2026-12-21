"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, GraduationCap, Building2, Hand, Sparkles } from "lucide-react";
import Stack from "@/components/ui/Stack";

export interface MouPartner {
  title: string;
  date: string;
  image: string;
}

const MOU_PARTNERS: MouPartner[] = [
  {
    title: "PPSU University",
    date: "2022-03-28",
    image: "/images/mou/mou.png",
  },
  {
    title: "UPL University",
    date: "2023-01-19",
    image: "/images/mou/mou-1.png",
  },
  {
    title: "Government Polytechnic, Waghai",
    date: "2021-12-13",
    image: "/images/mou/mou-2.png",
  },
  {
    title: "Shri K J Polytechnic, Bharuch",
    date: "2021-11-26",
    image: "/images/mou/mou-3.png",
  },
  {
    title: "Parul University",
    date: "2023-01-04",
    image: "/images/mou/mou-4.jpeg",
  },
  {
    title: "Vidhyadeep University, Surat",
    date: "2023-01-18",
    image: "/images/mou/mou-5.jpeg",
  },
];

export default function MouShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePartner = MOU_PARTNERS[activeIndex] ?? MOU_PARTNERS[0];

  return (
    <section className="relative pt-6 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Interactive Draggable Card Stack with Ambient Glow */}
          <div className="lg:col-span-6 flex flex-col items-center relative">
            <div className="absolute -inset-6 bg-gradient-to-tr from-blue-100/70 via-cyan-50/50 to-indigo-100/60 rounded-full blur-3xl -z-10 pointer-events-none" />

            <div className="w-full max-w-[340px] h-[380px] sm:max-w-[460px] sm:h-[480px]">
              <Stack
                layout="fan"
                visible={4}
                spread={0.55}
                depth={0.5}
                radius={24}
                frame={0}
                sendToBackOnClick
                style={{}}
                onChange={(index: number) => setActiveIndex(index)}
                cards={MOU_PARTNERS.map((item) => (
                  <div key={item.title} className="relative w-full h-full">
                    <Image
                      src={item.image}
                      alt={`${item.title} MOU with Techomax Solution`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      draggable={false}
                      className="object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent p-5 text-white pointer-events-none">
                      <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-blue-300 mb-1">
                        {item.date}
                      </span>
                      <p className="text-base sm:text-lg font-bold leading-snug">
                        {item.title}
                      </p>
                    </div>
                  </div>
                ))}
              />
            </div>

            <div className="mt-10 inline-flex items-center gap-2 text-xs font-medium text-slate-600 bg-white border border-slate-200/80 shadow-sm px-4 py-2 rounded-full">
              <Hand className="w-3.5 h-3.5 text-blue-600" />
              <span>Drag or click the top card to explore all {MOU_PARTNERS.length} MOUs</span>
            </div>
          </div>

          {/* Right: Elevated Active MOU Details & Partner Directory */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="relative rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-9 shadow-[0_20px_50px_rgba(15,23,42,0.06)] overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600" />

              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Signed {activePartner.date}</span>
                </div>

                <span className="text-xs font-mono font-semibold text-slate-400">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(MOU_PARTNERS.length).padStart(2, "0")}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activePartner.title}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mb-3">
                    {activePartner.title}
                  </h2>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                    Official Memorandum of Understanding with Techomax Solution
                    to foster industry-academia collaboration, technical
                    workshops, and real-world software engineering exposure.
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-wrap items-center gap-6 pt-5 border-t border-slate-100 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-blue-600" />
                  Academic Partnership
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-slate-400" />
                  Techomax Solution
                </span>
                <span className="inline-flex items-center gap-1.5 ml-auto text-blue-600 font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  Verified MOU
                </span>
              </div>
            </div>

            {/* Partner Institutions Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {MOU_PARTNERS.map((partner, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={partner.title}
                    className={`rounded-2xl border px-4 py-3.5 transition-all duration-200 flex items-center gap-3 ${
                      isActive
                        ? "border-blue-500/70 bg-blue-50/70 shadow-sm ring-1 ring-blue-500/20"
                        : "border-slate-200/70 bg-white/80 hover:border-slate-300"
                    }`}
                  >
                    <span
                      className={`text-xs font-mono font-bold px-2 py-1 rounded-lg ${
                        isActive
                          ? "bg-blue-600 text-white"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <p
                        className={`text-sm font-semibold truncate ${
                          isActive ? "text-blue-800" : "text-slate-800"
                        }`}
                      >
                        {partner.title}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {partner.date}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
