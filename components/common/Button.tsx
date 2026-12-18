"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "accent" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export default function Button({
  variant = "primary",
  size = "md",
  href,
  icon,
  children,
  className,
  ...props
}: ButtonProps) {
  const variantClass = {
    primary: "btn-primary-luxury",
    secondary: "btn-secondary-luxury",
    accent: "btn-accent-luxury",
    ghost: "btn-ghost-white",
  }[variant];

  const sizeClass = {
    sm: "py-2 px-5 text-xs rounded-[16px]",
    md: "py-3.5 px-8 text-sm sm:text-base rounded-[20px]",
    lg: "py-4 px-9 text-base sm:text-lg rounded-[22px]",
  }[size];

  const combinedClasses = cn(
    variantClass,
    sizeClass,
    "group inline-flex items-center justify-center font-bold cursor-pointer transition-all duration-300",
    className
  );

  if (href) {
    return (
      <Link href={href} className={combinedClasses}>
        <span>{children}</span>
        {icon && <span className="ml-2">{icon}</span>}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      <span>{children}</span>
      {icon && <span className="ml-2">{icon}</span>}
    </button>
  );
}
