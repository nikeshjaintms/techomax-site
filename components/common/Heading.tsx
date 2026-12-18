"use client";
import React from "react";
import { cn } from "@/lib/utils";

interface HeadingProps {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  children: React.ReactNode;
  className?: string;
}

export default function Heading({
  level = 2,
  children,
  className,
}: HeadingProps) {
  const Tag = `h${level}` as keyof React.JSX.IntrinsicElements;

  const baseStyles = "font-heading text-slate-800 tracking-tight";

  const sizeStyles = {
    1: "hero-title",
    2: "section-title",
    3: "text-2xl sm:text-3xl font-bold",
    4: "text-xl sm:text-2xl font-bold",
    5: "text-lg sm:text-xl font-semibold",
    6: "text-base sm:text-lg font-semibold",
  }[level];

  return <Tag className={cn(baseStyles, sizeStyles, className)}>{children}</Tag>;
}
