import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  MessageSquare,
  Settings,
  Headphones,
  Target,
  Layers,
  Zap,
  ArrowRight,
  ShieldCheck,
  Code,
  Check,
  Sparkles,
} from "lucide-react";
import { PORTFOLIO_ITEMS } from "@/data/portfolio";
import { constructMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = PORTFOLIO_ITEMS.find((p) => p.id === id);

  if (!project) {
    return constructMetadata({
      title: "Case Study Not Found | Techomax Solution",
    });
  }

  return constructMetadata({
    title: `${project.title} | Techomax Solution Case Study`,
    description: project.description,
    canonicalUrl: `https://www.techomaxsolution.com/case-studies/${project.id}`,
  });
}

export default async function CaseStudyDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = PORTFOLIO_ITEMS.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  const featureIcons = [Target, Layers, Zap, Settings, ShieldCheck, Code, CheckCircle2];

  return (
    <div className="flex flex-col bg-white">
      {/* 1. Hero Section (Clean, No Image) */}
      <section
        className="section-spacing px-6 lg:px-12 bg-[#040B16] relative overflow-hidden"
        style={{ paddingTop: "clamp(10rem, 12vw, 12rem)" }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:36px_36px] opacity-25 pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-[420px] h-[420px] bg-blue-600/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[380px] h-[380px] bg-cyan-500/10 rounded-full blur-[110px] pointer-events-none" />

        <div className="max-w-5xl mx-auto relative z-10 flex flex-col items-center text-center">
          <Link
            href="/case-studies"
            className="group inline-flex items-center gap-2 text-cyan-300 hover:text-white transition-colors text-sm font-semibold mb-8 bg-slate-900/70 border border-slate-700/70 backdrop-blur-md px-5 py-2.5 rounded-full"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to Case Studies</span>
          </Link>

          <div className="flex flex-wrap justify-center gap-3 mb-6">
            <span className="px-4 py-1.5 bg-blue-500/15 border border-blue-400/30 text-blue-300 font-bold text-xs rounded-full uppercase tracking-widest">
              {project.industry}
            </span>
            <span className="px-4 py-1.5 bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 font-bold text-xs rounded-full uppercase tracking-widest">
              {project.category}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-heading mb-6 leading-[1.12] tracking-tight text-white">
            {project.title}
          </h1>

          <p className="text-lg lg:text-xl text-slate-300 max-w-3xl leading-relaxed mb-10">
            {project.description}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-sm shadow-[0_10px_28px_rgba(6,182,212,0.28)] hover:-translate-y-0.5 transition-all"
              >
                <span>Visit Live Platform</span>
                <ExternalLink size={16} />
              </a>
            )}
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-sm transition-all"
            >
              <span>Discuss Similar Project</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. About & Metrics */}
      <section className="section-spacing px-6 lg:px-12 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-[1200px] mx-auto bg-white rounded-[2rem] p-8 sm:p-10 lg:p-14 border border-slate-200/80 shadow-[0_12px_40px_rgba(15,23,42,0.05)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: About */}
            <div className="lg:col-span-7">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#3B82F6] mb-3">
                Project Overview
              </span>
              <h2 className="text-3xl lg:text-4xl font-black text-slate-900 font-heading mb-6">
                About {project.client || project.title.split(/\s*[–—]\s*/)[0]}
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
                {project.description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                {project.client && (
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Client</p>
                    <p className="text-sm font-bold text-slate-900">{project.client}</p>
                  </div>
                )}
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Industry</p>
                  <p className="text-sm font-bold text-slate-900">{project.industry}</p>
                </div>
              </div>

              {project.metrics && project.metrics.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-6 pt-6 border-t border-slate-100">
                  {project.metrics.map((metric, i) => (
                    <div
                      key={i}
                      className="bg-[#F4F7FD] rounded-2xl p-4 border border-[rgba(18,59,143,0.1)] flex flex-col justify-center"
                    >
                      <p className="text-xl sm:text-2xl font-black text-[#123B8F] mb-1 font-heading">
                        {metric.value}
                      </p>
                      <p className="text-slate-600 font-bold uppercase tracking-wider text-[11px]">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Project Visual Mockup */}
            {project.image && (
              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-[#F4F7FD] border border-[rgba(18,59,143,0.12)] p-3 overflow-hidden shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto max-h-[380px] object-contain rounded-xl bg-white"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Trust & Perks Bar */}
      <section className="border-b border-slate-200 bg-white py-8">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-wrap justify-center items-center gap-8 sm:gap-14 lg:gap-24">
          <div className="flex items-center gap-3 text-slate-700 font-bold text-sm sm:text-base">
            <MessageSquare className="text-[#123B8F]" size={20} /> Free Consultation
          </div>
          <div className="flex items-center gap-3 text-slate-700 font-bold text-sm sm:text-base">
            <Settings className="text-[#123B8F]" size={20} /> Custom Solutions
          </div>
          <div className="flex items-center gap-3 text-slate-700 font-bold text-sm sm:text-base">
            <Headphones className="text-[#123B8F]" size={20} /> 24/7 Support
          </div>
        </div>
      </section>

      {/* 4. The Challenge Cards */}
      {project.challenges && project.challenges.length > 0 && (
        <section className="section-spacing bg-white px-6 lg:px-12 border-b border-slate-100">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-14">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#3B82F6] mb-3">
                Problem Statement
              </span>
              <h2 className="text-3xl lg:text-5xl font-black text-slate-900 font-heading mb-4">
                The Challenge
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Key operational bottlenecks we needed to solve without compromising speed or reliability.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {project.challenges.map((challenge, i) => {
                const Icon = featureIcons[i % featureIcons.length];
                return (
                  <div
                    key={i}
                    className="relative bg-white rounded-3xl p-7 border border-slate-200/90 shadow-[0_8px_30px_rgba(15,23,42,0.04)] hover:border-blue-300 hover:shadow-[0_18px_40px_rgba(18,59,143,0.1)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden group"
                  >
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#123B8F] via-[#3B82F6] to-cyan-400 opacity-75 group-hover:opacity-100 transition-opacity" />
                    <span className="absolute top-4 right-5 text-4xl font-black font-heading text-slate-200 group-hover:text-blue-100 transition-colors select-none">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="w-13 h-13 bg-gradient-to-br from-[#F4F7FD] to-blue-50 text-[#123B8F] rounded-2xl flex items-center justify-center mb-5 border border-blue-100 shadow-xs group-hover:bg-blue-gradient group-hover:text-white transition-all duration-300 relative z-10">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-slate-900 font-bold text-lg mb-2 font-heading relative z-10">
                      {challenge.title}
                    </h3>
                    <p className="text-slate-600 text-base leading-relaxed relative z-10">
                      {challenge.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 5. Our Solution (Core Features) */}
      {project.features && project.features.length > 0 && (
        <section className="section-spacing bg-[#F8FAFC] px-6 lg:px-12 border-b border-slate-200/70">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-14">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#3B82F6] mb-3">
                What We Built
              </span>
              <h2 className="text-3xl lg:text-5xl font-black text-slate-900 font-heading mb-4">
                Our Solution
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                A centralized digital platform engineered for performance, security, and scale.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.features.map((feature, i) => {
                const Icon = featureIcons[(i + 3) % featureIcons.length];
                const hasColon = feature.includes(":");
                const title = hasColon ? feature.split(":")[0].trim() : `Key Capability ${i + 1}`;
                const desc = hasColon ? feature.split(":").slice(1).join(":").trim() : feature;

                return (
                  <div
                    key={i}
                    className="relative bg-white rounded-3xl p-7 border border-[rgba(18,59,143,0.09)] shadow-[0_6px_24px_rgba(18,59,143,0.04)] hover:border-blue-300 hover:shadow-[0_18px_40px_rgba(18,59,143,0.1)] hover:-translate-y-1 transition-all duration-300 flex items-start gap-4 group overflow-hidden"
                  >
                    <div className="w-12 h-12 shrink-0 bg-gradient-to-br from-[#123B8F] to-[#3B82F6] text-white rounded-2xl flex items-center justify-center shadow-[0_6px_16px_rgba(18,59,143,0.22)] group-hover:scale-105 transition-transform duration-300">
                      <Icon size={22} />
                    </div>
                    <div>
                      <h3 className="text-slate-900 font-bold text-base sm:text-lg mb-1.5 font-heading group-hover:text-[#123B8F] transition-colors">
                        {title}
                      </h3>
                      <p className="text-slate-600 text-base leading-relaxed">{desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 5b. Project Highlights */}
      {project.highlights && project.highlights.length > 0 && (
        <section className="section-spacing bg-[#040B16] px-6 lg:px-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:32px_32px] opacity-25 pointer-events-none" />
          <div className="max-w-[1200px] mx-auto relative z-10">
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 mb-3">
                <Sparkles size={14} />
                Key Deliverables
              </span>
              <h2 className="text-3xl lg:text-4xl font-black text-white font-heading mb-3">
                Project Highlights
              </h2>
              <p className="text-slate-300 max-w-2xl mx-auto">
                Core operational milestones and engineering outcomes achieved in this solution.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.highlights.map((highlight, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 rounded-2xl bg-white/5 border border-white/10 p-5 backdrop-blur-xs"
                >
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 flex items-center justify-center shrink-0">
                    <CheckCircle2 size={18} />
                  </div>
                  <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-medium">
                    {highlight}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Implementation Workflow */}
      {project.workflow && project.workflow.length > 0 && (
        <section className="section-spacing bg-white px-6 lg:px-12">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-14">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#3B82F6] mb-3">
                Execution Process
              </span>
              <h2 className="text-3xl lg:text-5xl font-black text-slate-900 font-heading mb-4">
                Implementation Workflow
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                A structured, step-by-step approach to deliver a reliable and scalable solution.
              </p>
            </div>

            <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {project.workflow.map((step, i) => {
                const cleanStep = step.replace(/^\d+\.\s*/, "");
                const hasColon = cleanStep.includes(":");
                const stepTitle = hasColon ? cleanStep.split(":")[0].trim() : `Step ${i + 1}`;
                const stepDesc = hasColon ? cleanStep.split(":").slice(1).join(":").trim() : cleanStep;

                return (
                  <div
                    key={i}
                    className="relative bg-gradient-to-b from-[#F8FAFC] to-white rounded-3xl border border-[rgba(18,59,143,0.1)] p-8 shadow-[0_8px_28px_rgba(18,59,143,0.04)] hover:border-blue-300 hover:shadow-[0_18px_40px_rgba(18,59,143,0.1)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden group"
                  >
                    <span className="absolute -bottom-3 right-4 text-7xl font-black font-heading text-slate-100/90 group-hover:text-blue-50 transition-colors select-none">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="flex items-center justify-between mb-6 relative z-10">
                      <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-br from-[#123B8F] to-[#3B82F6] text-white font-black text-sm shadow-[0_6px_16px_rgba(18,59,143,0.25)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <CheckCircle2 className="text-[#3B82F6]" size={22} />
                    </div>
                    <h3 className="text-slate-900 font-bold text-xl mb-3 font-heading relative z-10">
                      {stepTitle}
                    </h3>
                    <p className="text-slate-600 text-[15px] leading-relaxed relative z-10">{stepDesc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 7. Tech Stack Banner */}
      {project.technologies && project.technologies.length > 0 && (
        <section className="section-spacing-sm bg-[#F4F7FD] px-6 lg:px-12 border-y border-[rgba(18,59,143,0.08)]">
          <div className="max-w-[1200px] mx-auto">
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-[#123B8F] text-white flex items-center justify-center shrink-0">
                <Code size={20} />
              </div>
              <h3 className="text-xl lg:text-2xl font-black text-slate-900 font-heading">
                Tech Stack
              </h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-3">
              {project.technologies.map((tech, i) => (
                <div
                  key={i}
                  className="min-h-12 flex items-center justify-center text-center px-3 py-2.5 rounded-xl bg-white border border-[rgba(18,59,143,0.12)] text-[#123B8F] font-semibold text-sm shadow-xs"
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Results & Role */}
      <section className="section-spacing bg-white px-6 lg:px-12">
        <div className="max-w-[1000px] mx-auto text-center">
          <div className="bg-[#040B16] rounded-[2.5rem] p-10 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl border border-slate-800">
            <div className="absolute top-0 right-0 w-72 h-72 bg-blue-600/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-500/15 rounded-full blur-[100px] pointer-events-none" />

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white font-heading mb-6 relative z-10 leading-tight italic">
              &ldquo;The solutions contributed to a complete digital transformation.&rdquo;
            </h2>
            {project.impact && (
              <p className="text-base sm:text-lg text-slate-300 mb-10 relative z-10 max-w-3xl mx-auto leading-relaxed">
                {project.impact}
              </p>
            )}

            {project.role && (
              <div className="pt-8 border-t border-white/10 relative z-10">
                <p className="text-cyan-400 text-xs font-black uppercase tracking-widest mb-2">
                  Our Role
                </p>
                <p className="text-white font-semibold text-sm sm:text-base">{project.role}</p>
              </div>
            )}

            {project.liveLink && (
              <div className="mt-10 relative z-10 flex justify-center">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-3.5 rounded-full font-bold text-sm transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-600/30"
                >
                  <span>Visit Live Platform</span>
                  <ExternalLink size={18} />
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 9. Final CTA Block */}
      <section className="section-spacing bg-gradient-to-br from-slate-900 via-[#0B1E3D] to-slate-900 text-white px-6 lg:px-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-30 pointer-events-none" />
        <div className="max-w-[900px] mx-auto text-center relative z-10">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black font-heading text-white mb-6 leading-tight">
            Ready to scale your business with custom tech?
          </h2>
          <p className="text-lg sm:text-xl text-blue-200 mb-10 font-light">
            Let&apos;s build a smart, high-performance digital ecosystem tailored for you.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              href="/contact"
              className="bg-white text-[#0B3A82] hover:bg-slate-50 px-8 py-4 rounded-full font-black flex items-center justify-center gap-3 transition-transform hover:-translate-y-0.5 w-full sm:w-auto"
            >
              <span>Start Your Transformation</span>
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/case-studies"
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-full font-bold transition-colors w-full sm:w-auto"
            >
              View All Case Studies
            </Link>
          </div>

          <div className="flex flex-wrap justify-center gap-6 sm:gap-8 text-xs sm:text-sm font-bold text-blue-200 uppercase tracking-widest">
            <span className="flex items-center gap-2">
              <Check size={16} className="text-cyan-400" /> Free Consultation
            </span>
            <span className="flex items-center gap-2">
              <Check size={16} className="text-cyan-400" /> Global Team
            </span>
            <span className="flex items-center gap-2">
              <Check size={16} className="text-cyan-400" /> Secure Solutions
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
