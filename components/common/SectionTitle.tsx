"use client";
import React from "react";
import { cn } from "@/lib/utils";
import { SectionTitleProps } from "@/types";

export default function SectionTitle({
  title,
  subtitle,
  description,
  align = "center",
  className,
}: SectionTitleProps) {
  const alignmentStyles = {
    left: "text-left items-start",
    center: "text-center items-center mx-auto",
    right: "text-right items-end ml-auto",
  }[align];

  return (
    <div
      className={cn(
        "flex flex-col max-w-3xl mb-10 md:mb-12",
        alignmentStyles,
        className
      )}
    >
      {subtitle && (
        <span className="section-subtitle">
          <span className="w-2 h-2 rounded-full bg-blue-600 inline-block mr-1" />
          {subtitle}
        </span>
      )}
      <h2 className="section-title mb-4">{title}</h2>
      {description && (
        <p className="text-base sm:text-lg text-slate-500 font-normal leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
