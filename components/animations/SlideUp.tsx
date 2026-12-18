"use client";

import React from "react";
import { motion } from "motion/react";
import { slideUpVariant } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface SlideUpProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  once?: boolean;
}

export default function SlideUp({
  children,
  delay = 0,
  className,
  once = true,
}: SlideUpProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once }}
      variants={slideUpVariant}
      transition={{ delay }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
