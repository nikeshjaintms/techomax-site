"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { INDUSTRIES, getIndustryProjects } from "@/data/industries";
import SectionTitle from "@/components/common/SectionTitle";
import IndustryIcon from "./IndustryIcon";
import IndustryProjectCard from "./IndustryProjectCard";

export default function IndustryProjectShowcase() {
  const industriesWithProjects = INDUSTRIES.filter(
    (industry) => industry.projectIds.length > 0
  );

  const [activeSlug, setActiveSlug] = useState<string>(
    industriesWithProjects[0]?.slug ?? "real-estate"
  );

  const activeIndustry =
    industriesWithProjects.find((ind) => ind.slug === activeSlug) ??
    industriesWithProjects[0];

  const projects = activeIndustry ? getIndustryProjects(activeIndustry) : [];

  if (!activeIndustry) return null;

  return (
    <section
      id="industry-projects"
      className="section-spacing px-4 sm:px-6 lg:px-12 bg-[#F8FAFC] bg-blueprint-lines border-y border-[rgba(18,59,143,0.08)] relative overflow-hidden"
    >
      {/* Subtle Ambient Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[8%] w-[420px] h-[420px] rounded-full blur-[120px] opacity-[0.09]"
        style={{
          background: "radial-gradient(circle, #3B82F6 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[6%] w-[380px] h-[380px] rounded-full blur-[120px] opacity-[0.07]"
        style={{
          background: "radial-gradient(circle, #123B8F 0%, transparent 70%)",
        }}
      />

      <div className="max-w-[1360px] mx-auto relative z-10">
        <SectionTitle
          subtitle="Shipped Industry Work"
          title={
            <>
              Real Platforms Built Across{" "}
              <span className="text-blue-gradient">Business Domains</span>
            </>
          }
          description="Select an industry below to inspect the live products, custom ERPs, mobile apps, and web platforms Techomax has engineered for real client operations."
          align="center"
        />

        {/* Industry Selector Pills */}
        <div
          className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-12"
          role="tablist"
          aria-label="Filter projects by industry"
        >
          {industriesWithProjects.map((industry) => {
            const isSelected = industry.slug === activeIndustry.slug;
            return (
              <button
                key={industry.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveSlug(industry.slug)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer border ${
                  isSelected
                    ? "bg-blue-gradient text-white border-transparent shadow-[0_8px_22px_rgba(18,59,143,0.24)]"
                    : "bg-white text-slate-700 border-[rgba(18,59,143,0.1)] hover:border-blue-400/50 hover:text-[#123B8F]"
                }`}
              >
                <IndustryIcon
                  name={industry.icon}
                  size={15}
                  className={isSelected ? "text-white" : "text-[#3B82F6]"}
                />
                <span>{industry.title}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                    isSelected
                      ? "bg-white/20 text-white"
                      : "bg-[#F4F7FD] text-[#123B8F]"
                  }`}
                >
                  {industry.projectIds.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Industry Domain Panel + Projects */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndustry.slug}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {/* Domain Summary Header Card */}
            <div className="bg-white rounded-[24px] border border-[rgba(18,59,143,0.1)] shadow-[0_10px_36px_rgba(18,59,143,0.05)] p-6 sm:p-8 lg:p-10 mb-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3.5 mb-3">
                    <div className="w-12 h-12 rounded-2xl bg-blue-gradient text-white flex items-center justify-center shadow-[0_6px_18px_rgba(18,59,143,0.22)] shrink-0">
                      <IndustryIcon name={activeIndustry.icon} size={22} />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#3B82F6]">
                        {activeIndustry.category}
                      </p>
                      <h3 className="font-heading text-2xl sm:text-3xl font-black text-slate-900">
                        {activeIndustry.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {activeIndustry.howWeHelp}
                  </p>
                </div>

                <div className="lg:col-span-5 lg:border-l lg:border-slate-100 lg:pl-8 flex flex-col gap-3">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                    Key Capabilities Delivered
                  </p>
                  <ul className="space-y-2">
                    {activeIndustry.softwareSolutions.slice(0, 3).map((sol) => (
                      <li
                        key={sol.title}
                        className="flex items-center gap-2.5 text-sm font-semibold text-slate-700"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-[#3B82F6] shrink-0"
                        />
                        <span>{sol.title}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/industries/${activeIndustry.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#123B8F] hover:text-[#3B82F6] transition-colors group"
                    >
                      <span>Explore {activeIndustry.title} Solutions</span>
                      <ArrowRight
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Project Cards Grid */}
            <div
              className={`grid gap-6 lg:gap-8 ${
                projects.length === 1
                  ? "grid-cols-1 max-w-2xl mx-auto"
                  : projects.length === 2
                  ? "grid-cols-1 md:grid-cols-2"
                  : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              }`}
            >
              {projects.map((project) => (
                <IndustryProjectCard
                  key={project.id}
                  project={project}
                  industryLabel={activeIndustry.title}
                />
              ))}
            </div>

            {/* Bottom Strip */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href={`/industries/${activeIndustry.slug}`}
                className="btn-primary-luxury group"
              >
                <Layers size={16} />
                <span>Full {activeIndustry.title} Guide</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
              <Link
                href="/case-studies"
                className="btn-secondary-luxury !py-3.5 !px-7 !text-sm"
              >
                <span>Browse All Case Studies</span>
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
