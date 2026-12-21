"use client";
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';

/* ─────────────────────────────────────────────────────────────────────────────
   Inline SVG: Web Testing Automation
   Single-column layout, all elements fully within 480×380 viewBox.
   Palette matches Techomax: navy #081C46, blue #2F6BFF, cyan #00C2FF.
   ───────────────────────────────────────────────────────────────────────────── */
function WebTestingIllustration() {
  const passTests = [
    "Login Flow",
    "Checkout Form",
    "Payment API",
    "Cross-Browser",
  ];

  return (
    <svg
      viewBox="0 0 480 380"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Web Testing Automation illustration"
      style={{ width: '100%', height: '100%', maxHeight: 340, display: 'block' }}
    >
      <defs>
        <linearGradient id="qa-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EBF3FF" />
          <stop offset="100%" stopColor="#E8F9FF" />
        </linearGradient>
        <linearGradient id="qa-hdr" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#081C46" />
          <stop offset="100%" stopColor="#122d5e" />
        </linearGradient>
        <linearGradient id="qa-bar" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2F6BFF" />
          <stop offset="100%" stopColor="#00C2FF" />
        </linearGradient>
        <linearGradient id="qa-btn" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2F6BFF" />
          <stop offset="100%" stopColor="#00C2FF" />
        </linearGradient>
        <linearGradient id="qa-code-bg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0a1e42" />
          <stop offset="100%" stopColor="#071530" />
        </linearGradient>
        <filter id="qa-shadow">
          <feDropShadow dx="0" dy="3" stdDeviation="6" floodColor="#2F6BFF" floodOpacity="0.14" />
        </filter>
        <filter id="qa-card">
          <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#081C46" floodOpacity="0.10" />
        </filter>
        <clipPath id="qa-browser-clip">
          <rect x="20" y="18" width="440" height="180" rx="12" />
        </clipPath>
      </defs>

      {/* ── Canvas background ── */}
      <rect width="480" height="380" fill="url(#qa-bg)" rx="16" />

      {/* Grid dots */}
      {Array.from({ length: 7 }).map((_, r) =>
        Array.from({ length: 10 }).map((_, c) => (
          <circle key={`d${r}${c}`} cx={24 + c * 48} cy={24 + r * 52}
            r="1.4" fill="#B0C4DE" opacity="0.5" />
        ))
      )}

      {/* Glow accents */}
      <ellipse cx="380" cy="60" rx="80" ry="50" fill="#2F6BFF" opacity="0.06" />
      <ellipse cx="90" cy="330" rx="70" ry="45" fill="#00C2FF" opacity="0.07" />

      {/* ═══════════════════════════════════════════════
          BROWSER WINDOW  (main card, top)
          ═══════════════════════════════════════════════ */}
      <g filter="url(#qa-shadow)">
        <rect x="20" y="18" width="440" height="180" rx="12" fill="white" />
      </g>

      {/* Browser chrome bar */}
      <rect x="20" y="18" width="440" height="36" rx="12" fill="url(#qa-hdr)" clipPath="url(#qa-browser-clip)" />
      <rect x="20" y="42" width="440" height="12" fill="url(#qa-hdr)" />

      {/* Traffic lights */}
      <circle cx="42" cy="36" r="5" fill="#FF5F57" />
      <circle cx="57" cy="36" r="5" fill="#FFBD2E" />
      <circle cx="72" cy="36" r="5" fill="#28C840" />

      {/* URL bar */}
      <rect x="92" y="27" width="240" height="18" rx="5" fill="#0c2550" />
      <text x="104" y="40" fontSize="7.5" fill="#7DB3FF" fontFamily="monospace">https://ci.techomax.io/run/247</text>

      {/* Run button */}
      <rect x="342" y="27" width="52" height="18" rx="5" fill="url(#qa-btn)" />
      <text x="349" y="40" fontSize="7.5" fill="white" fontFamily="sans-serif" fontWeight="bold">▶  Run</text>

      {/* Tab row */}
      <rect x="20" y="54" width="440" height="16" fill="#F1F5F9" />
      <rect x="28" y="54" width="80" height="16" rx="3" fill="white" />
      <text x="38" y="65" fontSize="7" fill="#2F6BFF" fontWeight="700" fontFamily="sans-serif">Test Results</text>
      <rect x="116" y="54" width="72" height="16" fill="transparent" />
      <text x="124" y="65" fontSize="7" fill="#94A3B8" fontFamily="sans-serif">Coverage</text>
      <rect x="196" y="54" width="60" height="16" fill="transparent" />
      <text x="202" y="65" fontSize="7" fill="#94A3B8" fontFamily="sans-serif">Snapshots</text>

      {/* ── Test suite header ── */}
      <text x="34" y="88" fontSize="8.5" fill="#081C46" fontWeight="700" fontFamily="sans-serif">Test Suite — CI Run #247</text>
      <text x="34" y="100" fontSize="7" fill="#64748B" fontFamily="sans-serif">Playwright · Chrome · Safari · Firefox · Edge</text>

      {/* Progress track */}
      <rect x="34" y="107" width="330" height="6" rx="3" fill="#E2E8F0" />
      <rect x="34" y="107" width="275" height="6" rx="3" fill="url(#qa-bar)" />
      <text x="374" y="114" fontSize="7.5" fill="#2F6BFF" fontWeight="700" fontFamily="sans-serif">83%</text>

      {/* Pass / Fail summary chips */}
      <rect x="34" y="119" width="52" height="16" rx="8" fill="#ECFDF5" />
      <text x="42" y="130" fontSize="7.5" fill="#10B981" fontWeight="700" fontFamily="sans-serif">✓ 3,842</text>
      <rect x="92" y="119" width="44" height="16" rx="8" fill="#FEF2F2" />
      <text x="100" y="130" fontSize="7.5" fill="#EF4444" fontWeight="700" fontFamily="sans-serif">✗  158</text>
      <rect x="142" y="119" width="60" height="16" rx="8" fill="#F0F9FF" />
      <text x="150" y="130" fontSize="7.5" fill="#0EA5E9" fontWeight="700" fontFamily="sans-serif">⏱ 2m 47s</text>

      {/* 4 pass rows */}
      {passTests.map((name, i) => (
        <g key={`t${i}`}>
          <rect x="34" y={142 + i * 14} width="330" height="13" rx="3"
            fill={i % 2 === 0 ? "#F8FAFF" : "white"} />
          {/* Green tick circle */}
          <circle cx="44" cy={148 + i * 14} r="4.5" fill="#10B981" />
          <text x="41.5" y={151 + i * 14} fontSize="6" fill="white" fontFamily="sans-serif" fontWeight="bold">✓</text>
          {/* Test name */}
          <text x="54" y={152 + i * 14} fontSize="7" fill="#334155" fontFamily="sans-serif">{name}</text>
          {/* Time */}
          <text x="300" y={152 + i * 14} fontSize="6.5" fill="#94A3B8" fontFamily="sans-serif">0.{12 + i * 7}s</text>
          {/* Dot bar */}
          <rect x="240" y={145 + i * 14} width="55" height="4" rx="2" fill="#E2E8F0" />
          <rect x="240" y={145 + i * 14} width={45 - i * 4} height="4" rx="2" fill="#10B981" opacity="0.6" />
        </g>
      ))}
      {/* Fail row */}
      <g>
        <rect x="34" y={142 + 4 * 14} width="330" height="13" rx="3" fill="#FFF5F5" />
        <circle cx="44" cy={148 + 4 * 14} r="4.5" fill="#EF4444" />
        <text x="41.5" y={151 + 4 * 14} fontSize="6" fill="white" fontFamily="sans-serif" fontWeight="bold">✗</text>
        <text x="54" y={152 + 4 * 14} fontSize="7" fill="#EF4444" fontFamily="sans-serif">Visual Regression · header snapshot diff</text>
        <rect x="240" y={145 + 4 * 14} width="55" height="4" rx="2" fill="#FEE2E2" />
        <rect x="240" y={145 + 4 * 14} width="30" height="4" rx="2" fill="#EF4444" opacity="0.5" />
        <text x="300" y={152 + 4 * 14} fontSize="6.5" fill="#EF4444" fontFamily="sans-serif">FAIL</text>
      </g>

      {/* ═══════════════════════════════════════════════
          BOTTOM ROW: Code panel + CI pipeline + Bug badge
          ═══════════════════════════════════════════════ */}

      {/* ── Code snippet card ── */}
      <g filter="url(#qa-card)">
        <rect x="20" y="208" width="198" height="110" rx="10" fill="url(#qa-code-bg)" />
      </g>
      {/* Code header */}
      <rect x="20" y="208" width="198" height="22" rx="10" fill="#081C46" />
      <rect x="20" y="219" width="198" height="11" fill="#081C46" />
      <circle cx="32" cy="219" r="3.5" fill="#FF5F57" />
      <circle cx="42" cy="219" r="3.5" fill="#FFBD2E" />
      <circle cx="52" cy="219" r="3.5" fill="#28C840" />
      <text x="64" y="223" fontSize="6.5" fill="#7DB3FF" fontFamily="monospace">playwright.spec.ts</text>
      {/* Code lines — carefully kept short to stay within 198px card */}
      {[
        { indent: 0, txt: "test('checkout', async ({page}) => {", c: "#7DD3FC" },
        { indent: 1, txt: "await page.goto('/shop');", c: "#A5F3FC" },
        { indent: 1, txt: "await page.click('#buy-now');", c: "#A5F3FC" },
        { indent: 1, txt: "await page.fill('#card', testCard);", c: "#A5F3FC" },
        { indent: 1, txt: "await expect(page).toHaveURL", c: "#86EFAC" },
        { indent: 2, txt: "('/confirm');", c: "#86EFAC" },
        { indent: 0, txt: "});", c: "#7DD3FC" },
      ].map((l, i) => (
        <text key={`c${i}`}
          x={26 + l.indent * 8} y={237 + i * 11}
          fontSize="6" fill={l.c} fontFamily="monospace">
          {l.txt}
        </text>
      ))}

      {/* ── CI/CD pipeline card ── */}
      <g filter="url(#qa-card)">
        <rect x="228" y="208" width="136" height="110" rx="10" fill="white" />
      </g>
      <text x="242" y="224" fontSize="7.5" fill="#081C46" fontWeight="700" fontFamily="sans-serif">CI / CD Pipeline</text>
      {/* Steps — 4 in a 2×2 grid to stay within 136px */}
      {[
        { label: "Build", color: "#2F6BFF", done: true, x: 248, y: 252 },
        { label: "Lint", color: "#2F6BFF", done: true, x: 306, y: 252 },
        { label: "Test", color: "#00C2FF", done: true, x: 248, y: 290 },
        { label: "Deploy", color: "#10B981", done: false, x: 306, y: 290 },
      ].map((s, i) => (
        <g key={`p${i}`}>
          <circle cx={s.x} cy={s.y} r="16"
            fill={s.done ? s.color : "#F1F5F9"}
            opacity={s.done ? 1 : 0.7} />
          {s.done ? (
            <text x={s.x - 5} y={s.y + 4} fontSize="10" fill="white" fontFamily="sans-serif">✓</text>
          ) : (
            <circle cx={s.x} cy={s.y} r="5" fill="#94A3B8" />
          )}
          <text x={s.x} y={s.y + 25} fontSize="6.5"
            fill={s.done ? "#081C46" : "#94A3B8"}
            fontWeight="600" fontFamily="sans-serif" textAnchor="middle">
            {s.label}
          </text>
        </g>
      ))}
      {/* Connector lines */}
      <line x1="264" y1="252" x2="290" y2="252" stroke="#2F6BFF" strokeWidth="1.5" />
      <line x1="248" y1="268" x2="248" y2="274" stroke="#00C2FF" strokeWidth="1.5" />
      <line x1="264" y1="290" x2="290" y2="290" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3,2" />
      {/* Status pill */}
      <rect x="234" y="302" width="124" height="12" rx="6" fill="#ECFDF5" />
      <text x="242" y="311" fontSize="6.5" fill="#10B981" fontWeight="700" fontFamily="sans-serif">✓ 3 / 4 stages complete</text>

      {/* ── Bug badge card ── */}
      <g filter="url(#qa-card)">
        <rect x="374" y="208" width="86" height="110" rx="10" fill="white" />
      </g>
      <rect x="374" y="208" width="86" height="110" rx="10" fill="white" stroke="#FEE2E2" strokeWidth="1" />
      {/* Bug icon circle */}
      <circle cx="417" cy="238" r="18" fill="#FEF2F2" />
      <text x="406" y="244" fontSize="18" fontFamily="sans-serif">🐛</text>
      <text x="417" y="268" fontSize="7.5" fill="#EF4444" fontWeight="700" fontFamily="sans-serif" textAnchor="middle">Bug Found</text>
      <text x="417" y="280" fontSize="6" fill="#64748B" fontFamily="sans-serif" textAnchor="middle">header.png</text>
      <text x="417" y="291" fontSize="6" fill="#64748B" fontFamily="sans-serif" textAnchor="middle">diff +3.2%</text>
      {/* Auto-file pill */}
      <rect x="381" y="297" width="72" height="14" rx="7" fill="#FEF2F2" />
      <text x="417" y="307" fontSize="6" fill="#EF4444" fontWeight="600" fontFamily="sans-serif" textAnchor="middle">→ Jira #QA-381</text>

      {/* ── Bottom label strip ── */}
      <rect x="120" y="328" width="240" height="20" rx="10" fill="#2F6BFF" opacity="0.08" />
      <text x="240" y="341" fontSize="7.5" fill="#2F6BFF" fontWeight="700"
        fontFamily="sans-serif" textAnchor="middle">
        Playwright · Cypress · GitHub Actions · k6
      </text>
    </svg>
  );
}

interface QualityAssurancePageProps {
  onNavigateToContact?: () => void;
  onNavigateToServices?: () => void;
}

const SECTIONS = [
  {
    title: "Web Testing Automation",
    desc: "With our Quality Assurance (QA) specialists to assist with your web application functionality tests, we handle it better with unparalleled depth, accuracy and speed.\n\nWe code resilient Playwright and Cypress test scripts that run automatically inside GitHub Actions or GitLab CI. Never manually test login, checkout, or form submissions again — every regression is caught before it reaches production.",
    checks: ["Multi-Browser Chrome, Safari, Edge", "Visual Regression Snapshot Diff", "Self-Healing Locators & Retry Logic", "4,000+ Tests in Under 3 Minutes"],
    image: "/2991024.jpg",
    illustration: null,
    align: "left"
  },
  {
    title: "Mobile App Testing",
    desc: "We test your iOS and Android app across 50+ real physical devices including iPhones, iPads, Samsung Galaxy series, and Google Pixels to detect device-specific memory leaks, notch overlaps, and OS edge cases that simulators miss.\n\nUsing Appium and BrowserStack Device Farm, we ensure your app works perfectly across every real-world scenario.",
    checks: ["50+ Real Physical Devices", "iOS 14+ & Android 10+ Coverage", "Memory Leak & Crash Detection", "OS-Specific Edge Case Testing"],
    image: "/Wavy_Tech-27_Single-01.jpg",
    illustration: null,
    align: "right"
  },
  {
    title: "Performance Testing",
    desc: "We simulate 100,000+ simultaneous users hitting your API endpoints and database during flash sales or product launches to ensure zero server crashes and consistent performance under extreme traffic load.\n\nUsing k6 and JMeter load simulation frameworks, we stress-test, spike-test, and soak-test your infrastructure — so your platform never goes down when it matters most.",
    checks: ["100,000+ Concurrent User Simulation", "API Endpoint Stress Tests", "Database Query Optimization", "Black Friday Load Certification"],
    image: "/Wavy_Tech-26_Single-09.jpg",
    illustration: null,
    align: "left"
  },
  {
    title: "API Testing",
    desc: "We test GraphQL and REST API endpoints for SQL injection, JWT token hijacking, rate-limiting bypass, and data leaks before production deployment. Our OWASP Top 10 security audits protect your user credentials, payment data, and cloud APIs from zero-day threats.\n\nPrepare your product for SOC2 Type II, HIPAA, and ISO 27001 enterprise compliance certifications.",
    checks: ["OWASP Top 10 Vulnerability Scans", "JWT Token Hijacking Detection", "SQL Injection & XSS Prevention", "SOC2 & HIPAA Compliance Ready"],
    image: "/7100345.jpg",
    illustration: null,
    align: "right"
  },
  {
    title: "Manual Testing",
    desc: "Our senior QA analysts manually explore user flows, edge-case UI interactions, and accessibility (WCAG 2.1 AA) compliance to polish every interaction that automated tools cannot fully simulate.\n\nHuman-in-the-loop exploratory testing ensures your product feels intuitive, catches logical edge cases, and delivers a flawless experience to every real user.",
    checks: ["WCAG 2.1 AA Accessibility Audit", "Edge-Case User Flow Testing", "UX Friction Point Detection", "Heuristic Expert Review"],
    image: "/Wavy_Bus-04_Single-11.jpg",
    illustration: null,
    align: "left"
  }
];

export default function QualityAssurancePage({
  onNavigateToContact,
  onNavigateToServices
}: QualityAssurancePageProps) {

  const handleStartProject = () => {
    if (onNavigateToContact) {
      onNavigateToContact();
    } else {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans antialiased selection:bg-blue-600/20 selection:text-blue-600 overflow-clip">

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="relative flex items-center pt-[112px] pb-[64px] md:pt-[165px] md:pb-[96px] overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-[#1e1438] to-slate-900" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem]" />
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-violet-600/20 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-fuchsia-500/15 rounded-full blur-[120px] pointer-events-none" />
        </div>

        <div className="max-w-[1320px] w-full mx-auto px-6 lg:px-12 relative z-10">
          <div className="flex flex-col items-start text-white max-w-[800px]">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 text-[13px] font-medium mb-10 text-slate-400 tracking-wide"
            >
              <Link href="/" className="hover:text-white transition-colors cursor-pointer">Home</Link>
              <ChevronRight size={14} className="opacity-60" />
              {onNavigateToServices ? (
                <button onClick={onNavigateToServices} className="hover:text-white transition-colors cursor-pointer">Services</button>
              ) : (
                <Link href="/services" className="hover:text-white transition-colors cursor-pointer">Services</Link>
              )}
              <ChevronRight size={14} className="opacity-60" />
              <span className="text-white font-semibold">Quality Assurance</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="w-10 h-[2px] bg-gradient-to-r from-violet-500 to-fuchsia-500" />
              <span className="text-[12px] font-bold uppercase tracking-[0.25em] text-violet-400">OUR SERVICES • QA</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-3xl sm:text-5xl md:text-6xl lg:text-[72px] font-black font-heading leading-[1.1] tracking-tight text-white mb-6 sm:mb-8"
            >
              Quality Assurance &<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">Testing</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg md:text-xl text-slate-300 leading-relaxed mb-12 max-w-[640px]"
            >
              Deploy Silicon-Valley calibrated Playwright & Cypress automation suites, API load stress simulation, and SOC2 security audits that guarantee zero production regressions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-5"
            >
              <button
                onClick={handleStartProject}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 hover:from-fuchsia-500 hover:to-violet-600 text-white font-bold text-[15px] shadow-[0_8px_25px_rgba(139,92,246,0.4)] transition-all duration-300 group cursor-pointer border border-violet-500/50"
              >
                <span>Schedule QA Audit</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={onNavigateToServices}
                className="px-8 py-4 rounded-xl bg-slate-800/60 hover:bg-slate-700 text-white font-bold text-[15px] border border-slate-600 transition-all cursor-pointer backdrop-blur-sm"
              >
                View All Services
              </button>
            </motion.div>
          </div>
        </div>
      </section>



      {/* ── SERVICE SECTIONS ─────────────────────────────────────────── */}
      <section className="section-spacing-sm">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 space-y-6 md:space-y-10">
          {SECTIONS.map((sec, idx) => {
            const isRight = sec.align === 'right';
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-[32px] border border-slate-200/80 shadow-sm hover:shadow-[0_16px_40px_rgba(0,194,255,0.07)] transition-all duration-300 overflow-hidden"
              >
                <div className="h-1 bg-gradient-to-r from-violet-600 to-fuchsia-500" />

                <div className={`grid grid-cols-1 lg:grid-cols-2 items-center gap-0`}>
                  {/* Image */}
                  <div className={`relative min-h-[300px] sm:min-h-[400px] lg:min-h-[100%] h-full w-full bg-slate-50 order-1 ${isRight ? 'lg:order-2' : 'lg:order-1'}`}>
                    {sec.illustration ? (
                      <div className="absolute inset-0 w-full h-full flex items-center justify-center p-8 bg-white">
                        {(() => {
                          const Illustration = sec.illustration as any;
                          return <Illustration />;
                        })()}
                      </div>
                    ) : (
                      <Image
                        src={sec.image!}
                        alt={sec.title}
                        onError={(e) => { e.currentTarget.style.opacity = '0.5'; }}
                        fill
                        sizes="(max-width: 1023px) 100vw, 50vw"
                        className="object-cover object-center"
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className={`p-6 sm:p-10 lg:p-14 order-2 ${isRight ? 'lg:order-1' : 'lg:order-2'}`}>
                    <h2 className="text-2xl md:text-3xl font-black font-heading text-slate-800 mb-5 leading-tight">{sec.title}</h2>
                    <div className="space-y-3 text-slate-500 text-base leading-relaxed mb-7">
                      {sec.desc.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
                      {sec.checks.map((c, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                          <CheckCircle2 size={15} className="text-violet-500 flex-shrink-0" />
                          <span>{c}</span>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={handleStartProject}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 hover:from-fuchsia-500 hover:to-violet-600 text-white font-bold text-sm shadow-[0_8px_20px_rgba(139,92,246,0.3)] transition-all duration-300 group cursor-pointer"
                    >
                      <span>Get Started</span>
                      <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ── PREMIUM CTA ──────────────────────────────────────────────── */}
      <section className="section-spacing px-6 lg:px-12">
        <div className="max-w-[1000px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative rounded-[28px] sm:rounded-[40px] overflow-hidden bg-slate-900 p-7 sm:p-12 md:p-20 text-center border border-slate-800 shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#1e1438]/80 via-slate-900 to-slate-900" />
            <div className="absolute top-0 left-1/4 w-80 h-80 bg-violet-600/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 right-1/4 w-60 h-60 bg-fuchsia-500/20 rounded-full blur-[100px]" />
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl lg:text-[52px] font-black font-heading text-white mb-6 leading-[1.15]">
                Ready to Ship Defect-Free<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">Software?</span>
              </h2>
              <p className="text-slate-300 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-12">
                Let Techomax QA engineers embed into your CI/CD pipeline and guarantee zero production regressions across every release.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-5">
                <button
                  onClick={handleStartProject}
                  className="inline-flex items-center gap-3 px-9 py-4 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 hover:from-fuchsia-500 hover:to-violet-600 text-white font-bold text-[15px] shadow-[0_8px_30px_rgba(139,92,246,0.4)] transition-all duration-300 group cursor-pointer border border-violet-500/50"
                >
                  <span>Book Free Consultation</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={onNavigateToServices}
                  className="px-8 py-4 rounded-xl bg-slate-800/60 hover:bg-slate-700 text-white font-bold text-[15px] border border-slate-600 transition-all cursor-pointer backdrop-blur-sm"
                >
                  View All Services
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
