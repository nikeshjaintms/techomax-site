"use client";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";

const KEYWORDS = [
  "Move Businesses Forward",
  "Drive Innovation",
  "Accelerate Growth",
  "Improve Efficiency",
  "Create Lasting Value",
];

// Utility to split text for staggered animation
const AnimatedText = ({ text }: { text: string }) => {
  const shouldReduceMotion = useReducedMotion();

  const wordVariants = {
    hidden: { filter: shouldReduceMotion ? "blur(0px)" : "blur(8px)", opacity: 0, y: 15, scale: 0.96 },
    visible: {
      filter: "blur(0px)",
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: "easeOut" as const }
    }
  };

  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <span key={i} className="inline-block whitespace-pre">
          <motion.span variants={wordVariants} className="inline-block">
            {word}
          </motion.span>
          {i !== words.length - 1 && " "}
        </span>
      ))}
    </>
  );
};

export default function Hero() {
  const [keywordIdx, setKeywordIdx] = useState(0);
  const [posterLoaded, setPosterLoaded] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const interval = setInterval(() => {
      setKeywordIdx((prev) => (prev + 1) % KEYWORDS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Track scroll position relative to this section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax effect: Move the robot up significantly as we scroll down
  const robotY = useTransform(scrollYProgress, [0, 1], [0, -300]);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.04 } }
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100vh] w-full flex flex-col items-center justify-start overflow-hidden bg-white"
    >
      {/* Full-Section Unified Animation Overlay (Rendered OVER the video to cover the entire section) */}
      <div className="absolute inset-0 z-[5] pointer-events-none overflow-hidden">
        {/* Animated Hexagon Pattern overlay */}
        <motion.div
          className="absolute inset-0 w-[200%] h-[200%] opacity-[0.15]"
          animate={shouldReduceMotion ? undefined : { x: ["0%", "-25%"], y: ["0%", "-25%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='103.92304845413264' viewBox='0 0 60 103.92304845413264' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 103.92304845413264L60 86.60254037844386 60 51.96152422706632 30 34.64101615137754 0 51.96152422706632 0 86.60254037844386 30 103.92304845413264zm0-69.2820323027551L60 17.320508075688775 60-17.320508075688775 30-34.64101615137754 0-17.320508075688775 0 17.320508075688775 30 34.64101615137754z' fill-rule='evenodd' stroke='%232F6BFF' stroke-width='1' fill='none'/%3E%3C/svg%3E")`,
            backgroundSize: "60px 104px"
          }}
        />

        {/* Large Floating Glowing Orbs for Depth (Overlaying the whole section) */}
        <motion.div
          className="absolute top-[15%] left-[10%] w-[400px] h-[400px] rounded-full blur-[100px] opacity-[0.15] mix-blend-multiply"
          style={{ background: "radial-gradient(circle, #2F6BFF 0%, transparent 70%)" }}
          animate={shouldReduceMotion ? undefined : { scale: [1, 1.3, 1], x: [0, 80, 0], y: [0, 40, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[10%] right-[5%] w-[500px] h-[500px] rounded-full blur-[120px] opacity-[0.12] mix-blend-multiply"
          style={{ background: "radial-gradient(circle, #123B8F 0%, transparent 70%)" }}
          animate={shouldReduceMotion ? undefined : { scale: [1, 1.2, 1], x: [0, -60, 0], y: [0, -30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-[40%] right-[20%] w-[350px] h-[350px] rounded-full blur-[90px] opacity-[0.1] mix-blend-multiply"
          style={{ background: "radial-gradient(circle, #8BB2FF 0%, transparent 70%)" }}
          animate={shouldReduceMotion ? undefined : { scale: [1, 1.4, 1], x: [0, -40, 0], y: [0, 60, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />


      </div>

      {/* Background Video Container with Parallax & Entrance Animation */}
      <motion.div
        className="absolute bottom-0 left-0 w-full h-[80vh] lg:h-[85vh] z-0 pointer-events-none flex items-end"
      >
        {/* Floating Idle Animation after entrance */}
        <motion.div
          animate={{ y: shouldReduceMotion ? 0 : [-10, 10, -10] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -inset-10"
        >
          <Image
            src="/images/home-hero-poster.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            unoptimized
            onLoad={() => setPosterLoaded(true)}
            className={`object-cover object-bottom mix-blend-multiply ${videoReady ? "opacity-0" : "opacity-100"}`}
            style={{
              WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, transparent 25%, black 50%, black 100%)',
              maskImage: 'linear-gradient(to bottom, transparent 0%, transparent 25%, black 50%, black 100%)'
            }}
          />
          <video
            autoPlay={!shouldReduceMotion && posterLoaded}
            loop
            muted
            playsInline
            preload={shouldReduceMotion || !posterLoaded ? "none" : "metadata"}
            poster="/images/home-hero-poster.webp"
            onLoadedData={() => setVideoReady(true)}
            className={`w-full h-full object-cover object-bottom transition-opacity duration-200 mix-blend-multiply ${videoReady ? "opacity-100" : "opacity-0"}`}
            style={{
              WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, transparent 25%, black 50%, black 100%)',
              maskImage: 'linear-gradient(to bottom, transparent 0%, transparent 25%, black 50%, black 100%)'
            }}
            src={!shouldReduceMotion && posterLoaded ? "/home-hero.mp4" : undefined}
          />
        </motion.div>
      </motion.div>

      {/* Hero Content Alignment */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 md:px-16 lg:px-20 relative z-10 flex flex-col items-center text-center pt-[112px] sm:pt-[15vh] lg:pt-[18vh]">

        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="font-heading text-[28px] min-[375px]:text-[32px] sm:text-[50px] md:text-[58px] lg:text-[72px] xl:text-[84px] leading-[1.08] font-black tracking-[-0.03em] flex flex-col items-center justify-center w-full gap-y-2 z-20"
        >
          {/* Static First Line */}
          <motion.div
            variants={containerVariants}
            className="flex flex-wrap items-center justify-center text-[#3f3f46]"
          >
            <AnimatedText text="Building Solutions That" />
          </motion.div>

          {/* Dynamic Rotating Line */}
          <div className="relative flex items-center justify-center mt-2 w-full min-h-[84px] sm:h-[75px] lg:h-[95px] overflow-visible">
            <AnimatePresence mode="popLayout">
              <motion.span
                key={keywordIdx}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6, ease: "easeOut" as const }}
                className="absolute inset-x-0 text-center text-transparent bg-clip-text whitespace-normal sm:whitespace-nowrap leading-tight"
                style={{
                  backgroundImage: "linear-gradient(90deg, #1D4ED8, #0EA5E9, #1D4ED8)",
                  backgroundSize: "200% auto",
                }}
              >
                {/* Inner animate to shift gradient */}
                <motion.span
                  animate={shouldReduceMotion ? undefined : { backgroundPosition: ["0% center", "200% center"] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="text-transparent bg-clip-text px-2 inline-block"
                  style={{
                    backgroundImage: "inherit",
                    backgroundSize: "inherit"
                  }}
                >
                  {KEYWORDS[keywordIdx]}
                </motion.span>
              </motion.span>
            </AnimatePresence>
          </div>
        </motion.h1>

      </div>
    </section>
  );
}
