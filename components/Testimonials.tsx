"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star, Quote, ExternalLink } from "lucide-react";
import CardSwap, { Card, type CardSwapHandle } from "@/components/ui/CardSwap";
import { GOOGLE_TESTIMONIALS } from "@/lib/testimonials";

export default function Testimonials() {
  const swapRef = useRef<CardSwapHandle | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(1024);

  useEffect(() => {
    const checkViewport = () => setViewportWidth(window.innerWidth);
    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  const isMobile = viewportWidth < 640;
  const isCompactMobile = viewportWidth < 420;

  return (
    <section className="section-spacing px-4 sm:px-6 lg:px-12 relative bg-[#EEF4FF] border-y border-[rgba(18,59,143,0.08)] overflow-hidden">
      {/* Background Soft Glow Bulbs */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-blue-600/[0.05] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1400px] w-full mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Headers & Navigation Arrows */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <span className="section-subtitle">
              <span className="w-2 h-2 rounded-full bg-blue-600 inline-block mr-1" />
              CLIENT TESTIMONIALS
            </span>

            <h2 className="section-title mb-5">
              What Our Clients <br className="hidden sm:block" />
              Say <span className="text-blue-gradient">About Us</span>
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6 max-w-md">
              Trusted by startups and global enterprises for delivering high-performance digital products on time.
            </p>

            {/* Google Rating Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full bg-white border border-slate-200/80 px-4 py-2 shadow-sm mb-8">
              <div className="flex items-center gap-0.5 text-amber-400">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} size={14} fill="currentColor" />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-800">5.0</span>
              <span className="h-3.5 w-px bg-slate-200" />
              <span className="text-xs font-semibold text-slate-600">
                Verified Google Reviews
              </span>
            </div>

            {/* Prev / Next Controls + Counter */}
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => swapRef.current?.prev()}
                aria-label="Previous testimonial"
                className="w-12 h-12 rounded-full bg-white border border-slate-200 text-[#123B8F] shadow-sm flex items-center justify-center hover:bg-[#123B8F] hover:text-white hover:border-[#123B8F] transition-all duration-300 cursor-pointer"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={() => swapRef.current?.next()}
                aria-label="Next testimonial"
                className="w-12 h-12 rounded-full bg-white border border-slate-200 text-[#123B8F] shadow-sm flex items-center justify-center hover:bg-[#123B8F] hover:text-white hover:border-[#123B8F] transition-all duration-300 cursor-pointer"
              >
                <ChevronRight size={20} />
              </button>
              <span className="ml-2 text-sm font-bold tabular-nums text-slate-500">
                <span className="text-[#123B8F]">{String(activeIndex + 1).padStart(2, "0")}</span>
                {" / "}
                {String(GOOGLE_TESTIMONIALS.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          {/* Right Column: Interactive CardSwap Stack */}
          <div className="lg:col-span-7 relative h-[380px] sm:h-[420px] md:h-[460px] lg:h-[520px] w-full flex items-center justify-center lg:justify-end">
            <CardSwap
              ref={swapRef}
              width={isCompactMobile ? 275 : isMobile ? 330 : 640}
              height={isCompactMobile ? 285 : isMobile ? 310 : 400}
              cardDistance={isCompactMobile ? 8 : isMobile ? 12 : 40}
              verticalDistance={isCompactMobile ? 10 : isMobile ? 14 : 40}
              depth={isMobile ? 45 : 75}
              skewAmount={isMobile ? 1.5 : 3}
              visibleCards={isMobile ? 3 : 4}
              delay={4500}
              autoplay
              pauseOnHover
              draggable
              theme="light"
              cardRadius={24}
              onChange={setActiveIndex}
            >
              {GOOGLE_TESTIMONIALS.map((item) => (
                <Card key={item.id}>
                  <div className="h-full flex flex-col justify-between bg-white relative overflow-hidden">
                    {/* Top Brand Gradient Accent */}
                    <div className="h-1.5 w-full bg-blue-gradient shrink-0" />

                    {/* Card Body */}
                    <div className="p-5 sm:p-9 flex-1 flex flex-col justify-between relative z-10">
                      {/* Top: Quote Badge + Google Review Link */}
                      <div className="flex items-center justify-between gap-2 sm:gap-3">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-blue-gradient text-white flex items-center justify-center shadow-[0_4px_14px_rgba(18,59,143,0.22)]">
                          <Quote size={16} />
                        </div>
                        <a
                          href={item.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#F4F7FD] border border-[rgba(18,59,143,0.1)] hover:border-blue-500/40 text-[#123B8F] text-[11px] sm:text-xs font-bold transition-colors"
                        >
                          <span>Google Review · {item.timeframe}</span>
                          <ExternalLink size={11} className="opacity-70 shrink-0" />
                        </a>
                      </div>

                      {/* Middle: Quote Text */}
                      <p className="text-slate-700 text-sm sm:text-[17px] leading-relaxed font-medium line-clamp-5 my-3 sm:my-4">
                        &ldquo;{item.content}&rdquo;
                      </p>

                      {/* Bottom: Author Bar + Clean Gold Stars */}
                      <div className="flex items-center justify-between gap-2 sm:gap-4 pt-3 sm:pt-4 border-t border-slate-100">
                        <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
                          <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#123B8F] to-[#3B82F6] text-white font-heading font-bold text-xs sm:text-sm flex items-center justify-center ring-2 ring-[#123B8F]/15 ring-offset-2 shrink-0 select-none">
                            {item.initials}
                          </div>
                          <div className="min-w-0">
                            <p className="font-bold font-heading text-slate-900 text-sm sm:text-base leading-tight truncate">
                              {item.author}
                            </p>
                            <p className="text-[11px] sm:text-xs font-semibold text-[#3B82F6] mt-0.5 truncate">
                              {item.roleOrCompany}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
                          {[...Array(5)].map((_, idx) => (
                            <Star
                              key={idx}
                              size={14}
                              className={idx < item.rating ? "text-amber-400" : "text-slate-200"}
                              fill={idx < item.rating ? "currentColor" : "none"}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </CardSwap>
          </div>
        </div>
      </div>
    </section>
  );
}
