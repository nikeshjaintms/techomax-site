"use client";
import React from "react";
import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
}

export default function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-2xl bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 bg-[length:400%_100%]",
        className
      )}
    />
  );
}
