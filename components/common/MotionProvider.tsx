"use client";

import React from "react";
import { MotionConfig } from "motion/react";
import { MotionConfig as FramerMotionConfig } from "framer-motion";

export default function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <FramerMotionConfig reducedMotion="user">{children}</FramerMotionConfig>
    </MotionConfig>
  );
}
