import React from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import {
  INDUSTRIES,
  getIndustryBySlug,
  getIndustryProjects,
} from "@/data/industries";
import ContactSection from "@/components/sections/ContactSection";
import FAQ from "@/components/sections/FAQ";
import ParticleNetwork from "@/components/ui/ParticleNetwork";
import SectionTitle from "@/components/common/SectionTitle";
import WaveLinesBackground from "@/components/common/WaveLinesBackground";
import IndustryIcon from "@/components/industries/IndustryIcon";
import IndustryProjectCard from "@/components/industries/IndustryProjectCard";
import { constructMetadata } from "@/lib/metadata";

export async function generateStaticParams() {
  return INDUSTRIES.map((industry) => ({
    slug: industry.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const industry = getIndustryBySlug(resolvedParams.slug);
  if (!industry) return {};

  return constructMetadata({
    title: `${industry.title} Software & AI Solutions | Techomax Solution`,
    description: industry.heroDescription,
    canonicalUrl: `https://www.techomaxsolution.com/industries/${industry.slug}`,
  });
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const industry = getIndustryBySlug(resolvedParams.slug);

  if (!industry) {
    notFound();
  }

  const relatedProjects = getIndustryProjects(industry);
  const otherIndustries = INDUSTRIES.filter(
    (item) => item.slug !== industry.slug
  ).slice(0, 4);

  return (
    <div className="pt-[80px] lg:pt-[118px] bg-white">
      {/* 1. Hero Section */}
      <section className="bg-[#040B16] pt-14 pb-16 lg:pt-24 lg:pb-24 px-4 sm:px-6 lg:px-12 relative overflow-hidden flex items-center min-h-[500px] xl:min-h-[600px]">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-cyan-900/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[120px]" />
        </div>

        <ParticleNetwork />

        <div className="max-w-[1360px] w-full mx-auto relative z-20">
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
            {/* Breadcrumbs */}
            <div className="inline-flex flex-wrap items-center justify-center gap-2 text-sm md:text-base font-medium mb-8 bg-slate-900/50 border border-slate-700/50 backdrop-blur-md px-5 py-2 rounded-full shadow-lg max-w-full">
              <Link
                href="/"
                className="text-cyan-400 hover:text-cyan-300 hover:underline underline-offset-4 transition-all"
              >
                Home
              </Link>
              <span className="text-slate-500">/</span>
              <Link
                href="/industries"
                className="text-cyan-400 hover:text-cyan-300 hover:underline underline-offset-4 transition-all"
              >
                Industries
              </Link>
              <span className="text-slate-500">/</span>
              <span className="text-white drop-shadow-md">{industry.title}</span>
            </div>

            {/* Category & Tagline */}
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/25 text-cyan-300 text-xs font-bold uppercase tracking-[0.18em] mb-5">
              <IndustryIcon name={industry.icon} size={14} />
              <span>{industry.tagline}</span>
            </span>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight tracking-tight font-heading">
              Digital &amp; AI Solutions for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                {industry.title}
              </span>
            </h1>

            {/* Intro */}
            <p className="text-slate-300 text-base sm:text-lg lg:text-xl max-w-3xl leading-relaxed mb-10">
              {industry.heroDescription}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="btn-primary-luxury group"
              >
                <span>Discuss Your Project</span>
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              {relatedProjects.length > 0 && (
                <a
                  href="#industry-projects"
                  className="btn-ghost-white group"
                >
                  <Layers size={17} />
                  <span>
                    View {relatedProjects.length}{" "}
                    {relatedProjects.length === 1 ? "Project" : "Projects"}
                  </span>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. How Techomax Helps + Business Challenges & Impact */}
      <section className="section-spacing bg-white px-4 sm:px-6 lg:px-12">
        <div className="max-w-[1240px] mx-auto">
          <SectionTitle
            subtitle="How Techomax Helps"
            title={
              <>
                Business Challenges &amp;{" "}
                <span className="text-blue-gradient">Our Approach</span>
              </>
            }
            description={industry.howWeHelp}
            align="center"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Challenges */}
            <div className="bg-slate-50/80 rounded-[28px] border border-slate-200/80 p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center border border-rose-100">
                  <ShieldAlert size={20} />
                </div>
                <h3 className="text-2xl font-black text-slate-900 font-heading">
                  Industry Challenges
                </h3>
              </div>
              <div className="space-y-4">
                {industry.challenges.map((challenge, i) => (
                  <div
                    key={challenge.title}
                    className="flex gap-4 p-5 bg-white rounded-2xl border border-slate-200/70 shadow-[0_2px_12px_rgba(15,23,42,0.03)] hover:border-rose-200 transition-colors"
                  >
                    <div className="mt-0.5 shrink-0 w-7 h-7 rounded-full bg-rose-50 text-rose-600 text-xs font-bold flex items-center justify-center">
                      0{i + 1}
                    </div>
                    <div>
                      <h4 className="text-base sm:text-lg font-bold text-slate-900 mb-1">
                        {challenge.title}
                      </h4>
                      <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed">
                        {challenge.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Outcomes & Benefits */}
            <div className="bg-[#F4F7FD]/85 rounded-[28px] border border-[rgba(18,59,143,0.1)] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-blue-100/80 text-[#123B8F] flex items-center justify-center border border-blue-200/60">
                    <CheckCircle2 size={20} />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 font-heading">
                    How We Solve Them
                  </h3>
                </div>
                <div className="space-y-4 mb-6">
                  {industry.benefits.map((benefit) => (
                    <div
                      key={benefit.title}
                      className="flex gap-4 p-5 bg-white rounded-2xl border border-[rgba(18,59,143,0.08)] shadow-[0_4px_16px_rgba(18,59,143,0.04)] hover:border-blue-300 transition-colors"
                    >
                      <div className="mt-0.5 shrink-0 w-7 h-7 rounded-full bg-blue-50 text-[#123B8F] flex items-center justify-center">
                        <CheckCircle2 size={16} />
                      </div>
                      <div>
                        <h4 className="text-base sm:text-lg font-bold text-slate-900 mb-1">
                          {benefit.title}
                        </h4>
                        <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Relevant Techomax Services */}
              <div className="pt-5 border-t border-[rgba(18,59,143,0.1)]">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#123B8F] mb-3">
                  Relevant Techomax Services
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {industry.services.map((service) => (
                    <Link
                      key={service.title}
                      href={service.href}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[rgba(18,59,143,0.12)] text-xs sm:text-sm font-bold text-[#123B8F] hover:bg-[#123B8F] hover:text-white transition-colors"
                    >
                      <span>{service.title}</span>
                      <ArrowRight size={13} />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Related Projects & Case Studies (only when verified projects exist) */}
      {relatedProjects.length > 0 && (
        <section
          id="industry-projects"
          className="section-spacing bg-[#F8FAFC] bg-blueprint-lines px-4 sm:px-6 lg:px-12 border-y border-[rgba(18,59,143,0.08)]"
        >
          <div className="max-w-[1240px] mx-auto">
            <SectionTitle
              subtitle="Shipped Case Studies"
              title={
                <>
                  Projects Delivered in{" "}
                  <span className="text-blue-gradient">{industry.title}</span>
                </>
              }
              description={`Explore verified platforms and software solutions engineered by Techomax for businesses operating in ${industry.title}.`}
              align="center"
            />

            <div
              className={`grid gap-6 lg:gap-8 ${
                relatedProjects.length === 1
                  ? "grid-cols-1 max-w-2xl mx-auto"
                  : relatedProjects.length === 2
                  ? "grid-cols-1 md:grid-cols-2"
                  : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              }`}
            >
              {relatedProjects.map((project) => (
                <IndustryProjectCard
                  key={project.id}
                  project={project}
                  industryLabel={industry.title}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Software & Digital Solutions (Asymmetric 5/7 Split Editorial Showcase) */}
      <section className="section-spacing bg-white px-4 sm:px-6 lg:px-12 relative overflow-hidden">
        <WaveLinesBackground strokeColor="#123B8F" />

        <div className="max-w-[1240px] mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Sticky Narrative Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-32">
              <span className="section-subtitle">
                <span className="w-2 h-2 rounded-full bg-blue-600 inline-block mr-1" />
                Engineering Practices
              </span>
              <h2 className="section-title mb-5">
                Software &amp;{" "}
                <span className="text-blue-gradient">Digital Solutions</span>
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8">
                Scalable, secure, and high-performance systems engineered around
                the exact operational workflows of {industry.title}.
              </p>

              {/* Service Links Panel */}
              <div className="bg-[#F4F7FD]/90 backdrop-blur-sm rounded-[24px] border border-[rgba(18,59,143,0.1)] p-6 mb-8">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#123B8F] mb-4">
                  Core Services Involved
                </p>
                <div className="space-y-3">
                  {industry.services.map((service) => (
                    <Link
                      key={service.title}
                      href={service.href}
                      className="group/svc flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white border border-[rgba(18,59,143,0.08)] hover:border-blue-400/60 hover:shadow-[0_8px_24px_rgba(18,59,143,0.08)] transition-all duration-300"
                    >
                      <div className="min-w-0">
                        <p className="font-heading text-sm font-bold text-slate-900 group-hover/svc:text-[#123B8F] transition-colors">
                          {service.title}
                        </p>
                        <p className="text-xs text-slate-500 truncate">
                          {service.description}
                        </p>
                      </div>
                      <span className="w-8 h-8 rounded-full bg-[#F4F7FD] text-[#123B8F] flex items-center justify-center shrink-0 group-hover/svc:bg-[#123B8F] group-hover/svc:text-white transition-colors">
                        <ArrowRight size={14} />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <Link href="/contact" className="btn-primary-luxury group">
                <span>Scope Your Solution</span>
                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>

            {/* Right Stacked Engineering Cards */}
            <div className="lg:col-span-7 space-y-6">
              {industry.softwareSolutions.map((solution, i) => (
                <div
                  key={solution.title}
                  className="group relative bg-white rounded-[28px] border border-[rgba(18,59,143,0.11)] p-6 sm:p-8 shadow-[0_12px_36px_rgba(18,59,143,0.05)] hover:border-blue-400/60 hover:shadow-[0_22px_48px_rgba(18,59,143,0.11)] hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                >
                  <div className="relative z-10 flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-6">
                    {/* Left Number + Gradient Icon */}
                    <div className="flex sm:flex-col items-center sm:items-start justify-between gap-3 shrink-0">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#123B8F] to-[#3B82F6] text-white flex items-center justify-center shadow-[0_8px_22px_rgba(18,59,143,0.24)] group-hover:scale-105 transition-transform duration-300">
                        <IndustryIcon name={solution.icon} size={26} />
                      </div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F4F7FD] border border-[rgba(18,59,143,0.1)] text-[11px] font-extrabold tracking-widest text-[#123B8F]">
                        0{i + 1}
                      </span>
                    </div>

                    {/* Right Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-[#123B8F] transition-colors">
                          {solution.title}
                        </h3>
                      </div>
                      <p className="text-slate-600 text-[15px] sm:text-base leading-relaxed mb-4">
                        {solution.description}
                      </p>

                      {/* Related stack chips */}
                      <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-slate-100">
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400 mr-1">
                          Built With
                        </span>
                        {industry.technologies
                          .slice(i, i + 3)
                          .concat(
                            industry.technologies.slice(
                              0,
                              Math.max(0, i + 3 - industry.technologies.length)
                            )
                          )
                          .slice(0, 3)
                          .map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-full bg-[#F8FAFC] border border-slate-200/80 text-xs font-semibold text-slate-700"
                            >
                              {tech}
                            </span>
                          ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. AI Solutions Dark Tech Showcase (Matching Techomax AI Pages) */}
      <section className="section-spacing bg-[#040B16] px-4 sm:px-6 lg:px-12 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/4 w-[480px] h-[480px] bg-blue-600/12 rounded-full blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-1/4 w-[460px] h-[460px] bg-cyan-500/10 rounded-full blur-[120px]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:36px_36px] opacity-30 pointer-events-none" />

        <div className="max-w-[1240px] mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/25 text-cyan-300 text-xs font-bold uppercase tracking-[0.18em] mb-4">
              <Sparkles size={14} />
              <span>Intelligent Automation</span>
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight mb-4">
              AI Capabilities for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                {industry.title}
              </span>
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Practical AI automation, predictive insights, and conversational
              assistants embedded directly into your operational workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {industry.aiSolutions.map((solution, i) => (
              <div
                key={solution.title}
                className="group relative rounded-[28px] bg-[#0B1628]/90 backdrop-blur-md border border-white/10 hover:border-cyan-400/45 p-7 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.35)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Hover ambient glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-600/10 pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 flex items-center justify-center shadow-[0_0_24px_rgba(6,182,212,0.18)] group-hover:bg-cyan-400 group-hover:text-[#040B16] group-hover:scale-105 transition-all duration-300">
                      <IndustryIcon name={solution.icon} size={25} />
                    </div>
                    <span className="font-heading text-sm font-black tracking-widest text-cyan-400/80 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                      AI 0{i + 1}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                    {solution.title}
                  </h3>
                  <p className="text-slate-300 text-[15px] leading-relaxed">
                    {solution.description}
                  </p>
                </div>

                <div className="relative z-10 mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.16em] text-cyan-300/80">
                  <span>Workflow Intelligence</span>
                  <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Tech Stack Banner (Clean Light Blueprint Contrast Matching Case Study Detail) */}
      <section className="section-spacing-sm bg-[#F4F7FD] px-4 sm:px-6 lg:px-12 border-y border-[rgba(18,59,143,0.08)]">
        <div className="max-w-[1240px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3.5 shrink-0">
            <div className="w-11 h-11 rounded-2xl bg-[#123B8F] text-white flex items-center justify-center shadow-[0_6px_16px_rgba(18,59,143,0.22)]">
              <Cpu size={21} />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#3B82F6]">
                Core Stack
              </p>
              <h2 className="text-xl lg:text-2xl font-black text-slate-900 font-heading">
                Technologies We Use
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-2.5">
            {industry.technologies.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-full bg-white border border-[rgba(18,59,143,0.12)] text-[#123B8F] text-sm font-semibold shadow-xs hover:border-[#3B82F6] transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Explore Other Industries (Spacious 2-Column Horizontal Directory Cards) */}
      <section className="section-spacing bg-white px-4 sm:px-6 lg:px-12 border-b border-slate-100">
        <div className="max-w-[1240px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-12">
            <div>
              <span className="section-subtitle">
                <span className="w-2 h-2 rounded-full bg-blue-600 inline-block mr-1" />
                More Domains
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                Explore Other{" "}
                <span className="text-blue-gradient">Industries</span>
              </h2>
            </div>
            <Link
              href="/industries"
              className="btn-primary-luxury group w-max"
            >
              <span>View All Industries</span>
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherIndustries.map((other) => (
              <Link
                key={other.id}
                href={`/industries/${other.slug}`}
                className="group bg-[#F8FAFC]/70 hover:bg-white rounded-[24px] border border-[rgba(18,59,143,0.1)] hover:border-blue-400/60 shadow-[0_6px_24px_rgba(18,59,143,0.03)] hover:shadow-[0_18px_42px_rgba(18,59,143,0.1)] hover:-translate-y-1 transition-all duration-300 p-4 sm:p-5 flex flex-col sm:flex-row items-stretch gap-5"
              >
                {/* Clean Unobstructed Visual Frame */}
                <div className="relative w-full sm:w-[200px] lg:w-[220px] aspect-[16/10] sm:aspect-auto sm:min-h-[155px] rounded-[18px] bg-[#F4F7FD] overflow-hidden border border-slate-200/70 shrink-0">
                  <Image
                    src={other.coverImage}
                    alt={other.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 220px"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Right Content */}
                <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-2.5">
                      <div className="inline-flex items-center gap-2 min-w-0">
                        <span className="w-8 h-8 rounded-xl bg-white border border-[rgba(18,59,143,0.12)] text-[#123B8F] flex items-center justify-center shrink-0 group-hover:bg-[#123B8F] group-hover:border-[#123B8F] group-hover:text-white transition-all duration-300">
                          <IndustryIcon name={other.icon} size={16} />
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#3B82F6] truncate">
                          {other.category}
                        </span>
                      </div>

                      <span className="px-2.5 py-1 rounded-full bg-white border border-[rgba(18,59,143,0.1)] text-[#123B8F] text-[11px] font-bold shrink-0">
                        {other.projectIds.length > 0
                          ? `${other.projectIds.length} ${
                              other.projectIds.length === 1
                                ? "Project"
                                : "Projects"
                            }`
                          : "Capability"}
                      </span>
                    </div>

                    <h3 className="font-heading text-lg sm:text-xl font-bold text-slate-900 mb-1.5 group-hover:text-[#123B8F] transition-colors leading-snug">
                      {other.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {other.tagline}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-200/70 flex items-center justify-between">
                    <span className="text-xs font-bold text-[#123B8F] group-hover:text-[#3B82F6]">
                      Explore {other.title}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-white border border-slate-200/80 text-[#123B8F] flex items-center justify-center group-hover:bg-[#123B8F] group-hover:border-[#123B8F] group-hover:text-white transition-all duration-300">
                      <ArrowRight
                        size={14}
                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ & Strong Project Enquiry CTA */}
      <FAQ />
      <ContactSection />
    </div>
  );
}
