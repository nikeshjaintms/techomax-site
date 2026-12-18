"use client";

import React from "react";
import { motion } from "motion/react";
import { fadeInVariant } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  once?: boolean;
}

export default function FadeIn({
  children,
  delay = 0,
  className,
  once = true,
}: FadeInProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once }}
      variants={fadeInVariant}
      transition={{ delay }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
