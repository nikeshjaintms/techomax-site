"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

import { PORTFOLIO_ITEMS } from "@/data/portfolio";
import SectionTitle from "@/components/common/SectionTitle";
import type { CircularCarouselHandle } from "@/components/ui/CircularCarousel";

const CircularCarousel = dynamic(
  () => import("@/components/ui/CircularCarousel"),
  { ssr: false }
);

export default function PortfolioCarousel() {
  const router = useRouter();
  const carouselRef = useRef<CircularCarouselHandle | null>(null);
  const carouselStageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [cardWidth, setCardWidth] = useState(300);
  const [shouldLoadCarousel, setShouldLoadCarousel] = useState(true);

  useEffect(() => {
    const updateCardWidth = () => {
      if (window.innerWidth < 420) {
        setCardWidth(210);
      } else if (window.innerWidth < 640) {
        setCardWidth(250);
      } else {
        setCardWidth(300);
      }
    };
    updateCardWidth();
    window.addEventListener("resize", updateCardWidth);
    return () => window.removeEventListener("resize", updateCardWidth);
  }, []);

  useEffect(() => {
    const stage = carouselStageRef.current;
    if (!stage) return;
    if (typeof IntersectionObserver === "undefined") {
      setShouldLoadCarousel(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadCarousel(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" }
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const carouselItems = useMemo(
    () =>
      PORTFOLIO_ITEMS.map((project) => ({
        src: `/images/case-studies/carousel/${project.image
          .slice(project.image.lastIndexOf("/") + 1)
          .replace(/\.[^.]+$/, ".webp")}`,
        alt: project.title,
        title: project.title,
        subtitle: project.category,
      })),
    []
  );

  const activeProject = PORTFOLIO_ITEMS[activeIndex] ?? PORTFOLIO_ITEMS[0];
  const topMetrics = activeProject?.metrics?.slice(0, 2) ?? [];
  const topTechs = activeProject?.technologies?.slice(0, 4) ?? [];

  const titleParts = activeProject?.title.split(/\s*[–—]\s*/) ?? [];
  const primaryTitle = titleParts[0] ?? activeProject?.title ?? "";
  const secondaryTitle = titleParts.slice(1).join(" — ");

  return (
    <section className="section-spacing bg-[#F8FAFC] bg-blueprint-lines relative overflow-hidden border-t border-[rgba(18,59,143,0.06)]">
      {/* Subtle Ambient Brand Orbs matching Home Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[8%] w-[420px] h-[420px] rounded-full blur-[120px] opacity-[0.09]"
        style={{ background: "radial-gradient(circle, #3B82F6 0%, transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-[8%] w-[460px] h-[460px] rounded-full blur-[130px] opacity-[0.08]"
        style={{ background: "radial-gradient(circle, #123B8F 0%, transparent 70%)" }}
      />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 mb-4 md:mb-6 relative z-10">
        <SectionTitle
          subtitle="Our Work"
          title={
            <>
              Projects We&apos;ve{" "}
              <span className="text-blue-gradient">Delivered</span>
            </>
          }
          description="Explore our enterprise platforms, web applications, and digital products — spin or click any project to inspect its impact."
          align="center"
          className="mb-0 md:mb-0"
        />
      </div>

      {/* 3D Circular Carousel Stage with Prev/Next Controls */}
      <div ref={carouselStageRef} className="relative max-w-[1440px] mx-auto z-10">
        <div className="relative w-full h-[340px] sm:h-[400px] lg:h-[450px]">
          {shouldLoadCarousel && (
            <CircularCarousel
              ref={carouselRef}
              items={carouselItems}
              preset="cylinder"
              intro="rise"
              autoplay="step"
              interval={4}
              snap
              pauseOnHover
              focusOnClick
              cardWidth={cardWidth}
              aspectRatio={1.35}
              gap={cardWidth < 260 ? 28 : 42}
              tilt={-4}
              depthFade={0.5}
              fadeColor="#F8FAFC"
              innerShade={0.42}
              activeScale={1.2}
              activeLift={10}
              inactiveFade={0.18}
              cornerRadius={18}
              captions={false}
              onChange={setActiveIndex}
              onItemClick={(_, index) => {
                const clicked = PORTFOLIO_ITEMS[index];
                if (clicked && index === activeIndex) {
                  router.push(`/case-studies/${clicked.id}`);
                }
              }}
            />
          )}

          {/* Soft grounded shadow directly beneath the popped-up center card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2 w-[230px] sm:w-[300px] h-6 rounded-full bg-[#123B8F]/12 blur-xl"
          />
        </div>

        {/* Left / Right Step Buttons */}
        <button
          type="button"
          onClick={() => carouselRef.current?.prev()}
          aria-label="Previous project"
          className="group absolute left-3 sm:left-6 lg:left-10 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white border-0 outline-none text-[#123B8F] shadow-[0_6px_20px_rgba(18,59,143,0.1)] flex items-center justify-center transition-all duration-300 hover:bg-[#123B8F] hover:text-white hover:shadow-[0_10px_28px_rgba(18,59,143,0.28)] hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ChevronLeft size={22} strokeWidth={2.5} className="shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => carouselRef.current?.next()}
          aria-label="Next project"
          className="group absolute right-3 sm:right-6 lg:right-10 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white border-0 outline-none text-[#123B8F] shadow-[0_6px_20px_rgba(18,59,143,0.1)] flex items-center justify-center transition-all duration-300 hover:bg-[#123B8F] hover:text-white hover:shadow-[0_10px_28px_rgba(18,59,143,0.28)] hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ChevronRight size={22} strokeWidth={2.5} className="shrink-0" />
        </button>
      </div>

      {/* Connected Active Project Showcase Card (Matched to Techomax Home Theme) */}
      {activeProject && (
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 mt-2 relative z-10">
          <div className="relative bg-white/95 backdrop-blur-xl rounded-[28px] border border-[rgba(18,59,143,0.09)] shadow-[0_16px_48px_rgba(18,59,143,0.08)] overflow-hidden">
            {/* Animated 2-Column Content */}
            <div className="p-6 sm:p-8 lg:px-10 lg:py-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-center"
                >
                  {/* Left: Editorial Project Details */}
                  <div className="lg:col-span-7 text-center lg:text-left">
                    {/* Eyebrow Category + Industry */}
                    <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mb-3">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#3B82F6]">
                        <span className="w-2 h-2 rounded-full bg-[#3B82F6]" />
                        {activeProject.category}
                      </span>
                      <span className="text-slate-300">/</span>
                      <span className="text-xs font-medium text-slate-500">
                        {activeProject.industry}
                      </span>
                    </div>

                    {/* Project Title */}
                    <h3 className="font-heading text-2xl sm:text-[28px] font-black tracking-[-0.02em] leading-[1.15] text-[#3f3f46] mb-3">
                      <span>{primaryTitle}</span>
                      {secondaryTitle && (
                        <span className="block sm:inline text-lg sm:text-xl font-bold text-[#123B8F]/80 sm:ml-2">
                          <span className="hidden sm:inline text-slate-300 mr-2">—</span>
                          {secondaryTitle}
                        </span>
                      )}
                    </h3>

                    {/* Description */}
                    <p className="text-slate-500 text-sm sm:text-[15px] leading-relaxed mb-5">
                      {activeProject.description}
                    </p>

                    {/* Tech Stack Pills (Matched to Technologies Section) */}
                    {topTechs.length > 0 && (
                      <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                        {topTechs.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1.5 rounded-full text-xs font-semibold bg-[#F4F7FD] text-[#123B8F] border border-[rgba(18,59,143,0.09)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right: Brand Metrics + CTA */}
                  <div className="lg:col-span-5 lg:border-l lg:border-[rgba(18,59,143,0.08)] lg:pl-8 flex flex-col gap-5">
                    {topMetrics.length > 0 && (
                      <div className="grid grid-cols-2 gap-3">
                        {topMetrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-2xl bg-gradient-to-br from-[#F4F7FD] to-white border border-[rgba(18,59,143,0.09)] px-4 py-3.5 text-center shadow-[0_2px_10px_rgba(18,59,143,0.03)]"
                          >
                            <div className="font-heading text-2xl sm:text-[26px] font-black text-blue-gradient leading-none mb-1.5">
                              {metric.value}
                            </div>
                            <div className="text-[11px] font-semibold text-slate-500 leading-snug">
                              {metric.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                      <Link
                        href={`/case-studies/${activeProject.id}`}
                        className="group inline-flex items-center gap-3 text-sm font-bold pl-5 pr-2 py-2 rounded-full bg-blue-gradient text-white shadow-[0_8px_24px_rgba(18,59,143,0.22)] transition-all duration-300 hover:shadow-[0_12px_30px_rgba(18,59,143,0.34)] hover:-translate-y-0.5"
                      >
                        <span>View Case Study</span>
                        <span className="w-8 h-8 rounded-full bg-white text-[#123B8F] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                          <ArrowRight
                            size={15}
                            className="transition-transform duration-300 group-hover:translate-x-0.5"
                          />
                        </span>
                      </Link>

                      <Link
                        href="/case-studies"
                        className="inline-flex items-center justify-center text-sm font-semibold px-5 py-2.5 rounded-full bg-white text-[#123B8F] border border-[rgba(18,59,143,0.16)] transition-all duration-300 hover:bg-[#F4F7FD] hover:border-[#3B82F6]"
                      >
                        All Projects
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Integrated Bottom Progress Bar */}
            <div className="px-5 sm:px-8 lg:px-10 py-3.5 bg-[#F8FAFC]/80 border-t border-[rgba(18,59,143,0.07)] rounded-b-[28px] flex flex-wrap items-center justify-center sm:justify-between gap-3 sm:gap-4">
              {/* Clickable Project Indicators */}
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Select project">
                {PORTFOLIO_ITEMS.map((project, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={`Show ${project.title}`}
                      onClick={() => carouselRef.current?.goTo(idx)}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        isCurrent
                          ? "w-8 bg-blue-gradient shadow-[0_2px_8px_rgba(18,59,143,0.28)]"
                          : "w-2 bg-slate-300/90 hover:bg-[#3B82F6]/60"
                      }`}
                    />
                  );
                })}
              </div>

              {/* Live Project Counter */}
              <div className="flex items-center gap-1.5 text-xs font-bold tabular-nums">
                <span className="text-[#123B8F]">
                  {String(activeIndex + 1).padStart(2, "0")}
                </span>
                <span className="text-slate-300">/</span>
                <span className="text-slate-400">
                  {String(PORTFOLIO_ITEMS.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
