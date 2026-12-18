"use client";
import React from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
}

export default function Container({
  children,
  className,
  as: Component = "div",
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "max-w-[1400px] w-full mx-auto px-6 md:px-16 lg:px-20",
        className
      )}
    >
      {children}
    </Component>
  );
}
