"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Cpu,
  Layers,
  ShieldCheck,
} from "lucide-react";
import {
  INDUSTRIES,
  INDUSTRY_CATEGORIES,
  getIndustryProjects,
  type IndustryCategory,
  type IndustryData,
} from "@/data/industries";
import SectionTitle from "@/components/common/SectionTitle";
import WaveLinesBackground from "@/components/common/WaveLinesBackground";
import IndustriesHero from "./IndustriesHero";
import IndustryIcon from "./IndustryIcon";
import IndustryProjectShowcase from "./IndustryProjectShowcase";

const METHODOLOGY_STEPS = [
  {
    step: "01",
    title: "Operational Discovery",
    description:
      "We map your real day-to-day workflows—documentation, dispatch, bookings, or plant batches—before prescribing technology.",
    icon: Compass,
  },
  {
    step: "02",
    title: "Domain-First UX & Architecture",
    description:
      "Interfaces and database schemas are modeled around your industry's compliance rules, user roles, and traffic spikes.",
    icon: Layers,
  },
  {
    step: "03",
    title: "Full-Stack & AI Engineering",
    description:
      "We build fast web portals, native & cross-platform apps, and targeted AI automation that removes manual bottlenecks.",
    icon: Cpu,
  },
  {
    step: "04",
    title: "QA, Security & Long-Term Scale",
    description:
      "Dedicated QA testing, role-based access governance, and post-launch optimization keep production systems dependable.",
    icon: ShieldCheck,
  },
];

function FeaturedIndustryCard({ industry }: { industry: IndustryData }) {
  const projects = getIndustryProjects(industry);
  const firstProject = projects[0];
  const topSolutions = industry.softwareSolutions.slice(0, 2);

  return (
    <Link
      href={`/industries/${industry.slug}`}
      className="group bg-white rounded-[28px] border border-[rgba(18,59,143,0.1)] shadow-[0_10px_36px_rgba(18,59,143,0.05)] hover:border-blue-400/60 hover:shadow-[0_22px_50px_rgba(18,59,143,0.12)] hover:-translate-y-1 transition-all duration-300 overflow-hidden grid grid-cols-1 md:grid-cols-12 h-full"
    >
      {/* Visual Half */}
      <div className="md:col-span-5 relative min-h-[220px] md:min-h-full bg-[#F4F7FD] overflow-hidden">
        <Image
          src={industry.coverImage}
          alt={`${industry.title} software platform`}
          fill
          sizes="(max-width: 768px) 100vw, 42vw"
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040B16]/55 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#123B8F] text-[11px] font-bold shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
            {projects.length} Shipped {projects.length === 1 ? "Project" : "Projects"}
          </span>
        </div>
      </div>

      {/* Content Half */}
      <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-2xl bg-[#F4F7FD] border border-[rgba(18,59,143,0.1)] text-[#123B8F] flex items-center justify-center group-hover:bg-[#123B8F] group-hover:border-[#123B8F] group-hover:text-white transition-all duration-300 shrink-0">
              <IndustryIcon name={industry.icon} size={21} />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#3B82F6] block">
                {industry.category}
              </span>
              <h3 className="font-heading text-xl sm:text-2xl font-black text-slate-900 group-hover:text-[#123B8F] transition-colors leading-tight">
                {industry.title}
              </h3>
            </div>
          </div>

          <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed mb-5">
            {industry.shortDescription}
          </p>

          <div className="flex flex-wrap gap-2 mb-5">
            {topSolutions.map((sol) => (
              <span
                key={sol.title}
                className="px-3 py-1 rounded-full bg-[#F8FAFC] border border-slate-200/80 text-slate-700 text-xs font-semibold"
              >
                {sol.title}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <span className="text-xs font-semibold text-slate-500 truncate">
            {firstProject
              ? `Featured: ${firstProject.title.split(/\s*[–—]\s*/)[0]}`
              : industry.tagline}
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#123B8F] group-hover:text-[#3B82F6] shrink-0">
            <span>Explore</span>
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}

function IndustryCard({ industry }: { industry: IndustryData }) {
  const projects = getIndustryProjects(industry);
  const topSolutions = industry.softwareSolutions.slice(0, 2);

  return (
    <Link
      href={`/industries/${industry.slug}`}
      id={industry.id}
      className="group bg-white rounded-[24px] border border-[rgba(18,59,143,0.09)] shadow-[0_6px_24px_rgba(18,59,143,0.04)] hover:border-blue-400/55 hover:shadow-[0_18px_40px_rgba(18,59,143,0.1)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col h-full"
    >
      {/* Visual Preview */}
      <div className="relative aspect-[16/10] w-full bg-[#F4F7FD] overflow-hidden border-b border-slate-100">
        <Image
          src={industry.coverImage}
          alt={industry.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent" />

        {/* Top-left Icon */}
        <div className="absolute top-3.5 left-3.5 w-10 h-10 rounded-xl bg-white/95 backdrop-blur-md border border-blue-100 text-[#123B8F] flex items-center justify-center shadow-sm group-hover:bg-[#123B8F] group-hover:border-[#123B8F] group-hover:text-white transition-all duration-300">
          <IndustryIcon name={industry.icon} size={19} />
        </div>

        {/* Top-right Project Proof Badge */}
        <div className="absolute top-3.5 right-3.5">
          {projects.length > 0 ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#123B8F] text-[11px] font-bold shadow-sm border border-blue-100">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              {projects.length} {projects.length === 1 ? "Project" : "Projects"}
            </span>
          ) : (
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-slate-600 text-[11px] font-bold shadow-sm border border-slate-200/80">
              Core Capability
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-1">
        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#3B82F6] mb-1.5">
          {industry.category}
        </span>

        <h3 className="font-heading text-xl font-bold text-slate-900 mb-2 group-hover:text-[#123B8F] transition-colors leading-snug">
          {industry.title}
        </h3>

        <p className="text-slate-600 text-sm leading-relaxed mb-5 flex-1">
          {industry.shortDescription}
        </p>

        {/* Solutions Pills */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {topSolutions.map((sol) => (
            <span
              key={sol.title}
              className="px-2.5 py-1 rounded-full bg-[#F4F7FD] border border-[rgba(18,59,143,0.08)] text-[#123B8F] text-[11px] font-semibold"
            >
              {sol.title}
            </span>
          ))}
        </div>

        {/* Action Row */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2 mt-auto">
          <span className="text-xs font-medium text-slate-500 truncate">
            {projects.length > 0
              ? projects
                  .slice(0, 2)
                  .map((p) => p.title.split(/\s*[–—]\s*/)[0])
                  .join(" · ")
              : industry.tagline}
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#123B8F] group-hover:text-[#3B82F6] shrink-0">
            <span>Explore</span>
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function IndustriesSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | IndustryCategory
  >("All");
  const [onlyWithProjects, setOnlyWithProjects] = useState(false);

  const filteredIndustries = useMemo(() => {
    return INDUSTRIES.filter((ind) => {
      const matchesCat =
        selectedCategory === "All" || ind.category === selectedCategory;
      const matchesProof = !onlyWithProjects || ind.projectIds.length > 0;
      return matchesCat && matchesProof;
    });
  }, [selectedCategory, onlyWithProjects]);

  const showSpotlightRow =
    selectedCategory === "All" &&
    !onlyWithProjects &&
    filteredIndustries.length >= 2;

  const spotlightIndustries = showSpotlightRow
    ? filteredIndustries.slice(0, 2)
    : [];
  const gridIndustries = showSpotlightRow
    ? filteredIndustries.slice(2)
    : filteredIndustries;

  return (
    <div className="bg-white">
      {/* 1. Hero Section */}
      <IndustriesHero />

      {/* 2. Industries Showcase Grid */}
      <section className="section-spacing px-4 sm:px-6 lg:px-12 bg-white relative">
        <div className="max-w-[1360px] mx-auto">
          <SectionTitle
            subtitle="Sector Expertise"
            title={
              <>
                Digital Solutions Tailored To{" "}
                <span className="text-blue-gradient">Your Industry</span>
              </>
            }
            description="Select any sector to explore common operational challenges, how Techomax engineers software around them, and the real platforms we have delivered."
            align="center"
            className="mb-10 md:mb-12"
          />

          {/* Filter & View Controls */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12 pb-6 border-b border-slate-100">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {INDUSTRY_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer border ${
                      isActive
                        ? "bg-blue-gradient text-white border-transparent shadow-[0_6px_18px_rgba(18,59,143,0.22)]"
                        : "bg-[#F8FAFC] text-slate-600 border-slate-200/80 hover:border-blue-300 hover:text-[#123B8F]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setOnlyWithProjects((prev) => !prev)}
              aria-pressed={onlyWithProjects}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                onlyWithProjects
                  ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                  : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"
              }`}
            >
              <CheckCircle2
                size={15}
                className={
                  onlyWithProjects ? "text-emerald-600" : "text-slate-400"
                }
              />
              <span>With Shipped Case Studies</span>
            </button>
          </div>

          {/* Asymmetric Spotlight Row (when showing All) */}
          {spotlightIndustries.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-8">
              {spotlightIndustries.map((industry) => (
                <FeaturedIndustryCard key={industry.id} industry={industry} />
              ))}
            </div>
          )}

          {/* Standard Responsive Industry Cards Grid */}
          <AnimatePresence mode="popLayout">
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
            >
              {gridIndustries.map((industry) => (
                <motion.div
                  key={industry.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                >
                  <IndustryCard industry={industry} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 3. Interactive Industry-Specific Project Showcase */}
      <IndustryProjectShowcase />

      {/* 4. Domain Engineering Methodology & CTA */}
      <section className="section-spacing px-4 sm:px-6 lg:px-12 bg-white relative overflow-hidden">
        <WaveLinesBackground strokeColor="#123B8F" />

        <div className="max-w-[1360px] mx-auto relative z-10">
          <SectionTitle
            subtitle="How We Deliver"
            title={
              <>
                From Industry Bottleneck To{" "}
                <span className="text-blue-gradient">Production Software</span>
              </>
            }
            description="Every sector has its own compliance checks, operational edge cases, and user expectations. Our engineering process adapts around your business domain."
            align="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-14">
            {METHODOLOGY_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="bg-[#F8FAFC]/90 backdrop-blur-sm rounded-[24px] border border-[rgba(18,59,143,0.09)] p-7 hover:bg-white hover:border-blue-300 hover:shadow-[0_16px_36px_rgba(18,59,143,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-blue-gradient text-white flex items-center justify-center shadow-[0_6px_18px_rgba(18,59,143,0.22)]">
                      <Icon size={22} />
                    </div>
                    <span className="font-heading text-3xl font-black text-slate-200 select-none">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-slate-900 mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Domain Consultation Banner */}
          <div className="rounded-[28px] bg-[#040B16] text-white p-8 sm:p-10 lg:p-12 relative overflow-hidden border border-slate-800 shadow-2xl">
            <div className="absolute top-0 right-0 w-72 h-72 bg-blue-600/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/15 rounded-full blur-[90px] pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 mb-2.5">
                  Custom Domain Engineering
                </p>
                <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-black text-white mb-3 leading-tight">
                  Don&apos;t see your exact niche listed?
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Tell us about your operational workflow, compliance needs, and
                  business goals. Our engineering team will scope a tailored web,
                  mobile, or AI architecture around your sector.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <Link
                  href="/contact"
                  className="btn-primary-luxury group"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
                <Link
                  href="/case-studies"
                  className="btn-ghost-white group"
                >
                  <span>View Portfolio</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
