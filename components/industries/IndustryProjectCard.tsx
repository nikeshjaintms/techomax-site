"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { PortfolioItem } from "@/data/portfolio";

interface IndustryProjectCardProps {
  project: PortfolioItem;
  industryLabel?: string;
}

export default function IndustryProjectCard({
  project,
  industryLabel,
}: IndustryProjectCardProps) {
  const titleParts = project.title.split(/\s*[–—]\s*/);
  const projectName = titleParts[0] || project.title;
  const projectSubtitle = titleParts.slice(1).join(" — ");
  const visibleTechs = project.technologies?.slice(0, 4) ?? [];
  const topMetric = project.metrics?.[0];

  return (
    <article className="group bg-white rounded-[24px] border border-[rgba(18,59,143,0.09)] shadow-[0_6px_28px_rgba(18,59,143,0.04)] hover:border-blue-400/50 hover:shadow-[0_18px_42px_rgba(18,59,143,0.1)] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col h-full">
      {/* Actual Project Visual */}
      <div className="relative aspect-[16/10] w-full bg-[#F4F7FD] overflow-hidden border-b border-slate-100">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/25 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity pointer-events-none" />

        {/* Category / Industry Pill */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#123B8F] text-[11px] font-bold tracking-wide shadow-sm border border-blue-100/80 truncate max-w-[70%]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] shrink-0" />
            <span className="truncate">{industryLabel || project.industry}</span>
          </span>

          {topMetric && (
            <span className="px-2.5 py-1 rounded-full bg-[#040B16]/80 backdrop-blur-md text-white text-[11px] font-bold shrink-0">
              {topMetric.value}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 sm:p-7 flex flex-col flex-1">
        {project.client && (
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#3B82F6] mb-1.5">
            {project.client}
          </p>
        )}

        <h3 className="font-heading text-xl font-bold text-slate-900 leading-snug mb-1 group-hover:text-[#123B8F] transition-colors">
          {projectName}
        </h3>
        {projectSubtitle && (
          <p className="text-xs font-semibold text-slate-500 mb-3">
            {projectSubtitle}
          </p>
        )}

        <p className="text-slate-600 text-sm leading-relaxed mb-5 line-clamp-3 flex-1">
          {project.description}
        </p>

        {/* Verified Tech Pills */}
        {visibleTechs.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {visibleTechs.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-full bg-[#F4F7FD] border border-[rgba(18,59,143,0.08)] text-[#123B8F] text-[11px] font-semibold"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3 mt-auto">
          <Link
            href={`/case-studies/${project.id}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#123B8F] hover:text-[#3B82F6] transition-colors group/link"
          >
            <span>View Case Study</span>
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover/link:translate-x-1"
            />
          </Link>

          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit live project ${projectName}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#123B8F] px-3 py-1.5 rounded-full bg-slate-50 hover:bg-blue-50 border border-slate-200/80 transition-colors"
            >
              <span>Live</span>
              <ExternalLink size={12} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
