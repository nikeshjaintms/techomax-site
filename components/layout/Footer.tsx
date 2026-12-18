"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  ArrowUp,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { CONTACT_INFO, SITE_NAME } from "@/lib/constants";

const footerLinks = {
  ai: [
    { name: "AI Development Services", href: "/ai-services" },
    { name: "Generative AI Solutions", href: "/ai-services/generative-ai" },
    { name: "Custom LLM Development", href: "/ai-services/llm-development" },
    { name: "AI Copilots & Chatbots", href: "/ai-services/ai-copilots" },
    { name: "Computer Vision", href: "/ai-services/computer-vision" },
    { name: "Hire AI Engineers", href: "/ai-staffing" },
  ],
  services: [
    { name: "Web App Development", href: "/services/website-development" },
    { name: "Mobile App Development", href: "/services/mobile-app-development" },
    { name: "Product Design & UI/UX", href: "/services/product-design" },
    { name: "QA Testing Services", href: "/services/quality-assurance" },
    { name: "DevOps Services", href: "/technology" },
    { name: "Cloud Architecture", href: "/technology" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Industries We Serve", href: "/industries" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Careers", href: "/career", badge: "Hiring" },
    { name: "Technology Stack", href: "/technology" },
    { name: "Services Overview", href: "/services" },
    { name: "Contact Us", href: "/contact" },
  ],
};

function IsoCertifiedBadge() {
  return (
    <div className="mt-6 flex items-center">
      <Image
        src="/images/iso-9001-certified.png"
        alt="ISO 9001:2015 Certified"
        width={175}
        height={64}
        className="h-14 w-auto object-contain opacity-95"
      />
    </div>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Unable to subscribe.");
      }
      setStatus("success");
      setFeedback(data.message || "Subscribed successfully!");
      setEmail("");
    } catch (err: unknown) {
      setStatus("error");
      setFeedback(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  };

  return (
    <footer
      className="site-footer text-white pt-14 md:pt-16 relative overflow-hidden rounded-t-[32px] md:rounded-t-[48px] mt-10 shadow-2xl"
      style={{
        background:
          "linear-gradient(145deg, #050b14 0%, #0a1930 50%, #0f2547 100%)",
      }}
    >
      {/* Blueprint dot-pattern overlay */}
      <div className="absolute inset-0 bg-dot-pattern opacity-10 pointer-events-none" />

      {/* Glowing blue blob accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-[#FF8C2A]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="site-footer__container max-w-[1440px] w-full mx-auto px-6 md:px-12 lg:px-16 relative z-10 pb-8">
        {/* Main Grid */}
        <div className="site-footer__grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-10">
          {/* Brand & Contact Column */}
          <div className="site-footer__brand lg:col-span-3 flex flex-col items-start">
            <Link href="/" className="mb-5 inline-flex">
              <Image
                src="/imagies/techomax2.png"
                alt="Techomax Solution"
                width={300}
                height={100}
                className="h-14 md:h-16 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity"
              />
            </Link>
            <p className="text-slate-400 mb-6 leading-relaxed text-[14px] font-light max-w-xs">
              Transforming ambitious businesses with AI, Cloud, and enterprise
              software excellence since 2012.
            </p>

            <div className="mb-6">
              <h4 className="font-semibold mb-3.5 text-xs uppercase tracking-widest text-slate-300">
                Get In Touch
              </h4>
              <div className="space-y-3">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center gap-3 text-slate-400 hover:text-cyan-400 transition-colors text-sm group"
                >
                  <Mail
                    size={17}
                    className="text-slate-500 group-hover:text-cyan-400 transition-colors shrink-0"
                  />
                  <span className="truncate">{CONTACT_INFO.email}</span>
                </a>
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/[^+\d]/g, "")}`}
                  className="flex items-center gap-3 text-slate-400 hover:text-cyan-400 transition-colors text-sm group"
                >
                  <Phone
                    size={17}
                    className="text-slate-500 group-hover:text-cyan-400 transition-colors shrink-0"
                  />
                  <span>{CONTACT_INFO.phone}</span>
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              {[
                { Icon: Facebook, label: "Facebook", href: "https://www.facebook.com" },
                { Icon: Twitter, label: "Twitter", href: "https://twitter.com" },
                { Icon: Linkedin, label: "LinkedIn", href: "https://in.linkedin.com/company/techomax-solution" },
                { Icon: Instagram, label: "Instagram", href: "https://www.instagram.com/techomaxsolution/?hl=en" },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow Techomax on ${label}`}
                  className="w-10 h-10 rounded-full border border-slate-700/50 flex items-center justify-center text-slate-400 hover:bg-cyan-500/10 hover:border-cyan-500/50 hover:text-cyan-400 transition-all duration-300 shadow-[0_0_15px_rgba(34,211,238,0)] hover:shadow-[0_0_15px_rgba(34,211,238,0.2)]"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* AI & Future Tech */}
          <div className="site-footer__column lg:col-span-2">
            <h4 className="font-semibold mb-7 text-xs uppercase tracking-widest text-slate-300">
              AI &amp; Future Tech
            </h4>
            <ul className="space-y-3.5">
              {footerLinks.ai.map((link, i) => (
                <li key={i}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-cyan-400 transition-colors text-[14px] font-medium flex items-center gap-1.5 group"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 text-cyan-400 shrink-0"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services */}
          <div className="site-footer__column lg:col-span-2">
            <h4 className="font-semibold mb-7 text-xs uppercase tracking-widest text-slate-300">
              Core Services
            </h4>
            <ul className="space-y-3.5">
              {footerLinks.services.map((link, i) => (
                <li key={i}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-cyan-400 transition-colors text-[14px] font-medium flex items-center gap-1.5 group"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 text-cyan-400 shrink-0"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="site-footer__column lg:col-span-2">
            <h4 className="font-semibold mb-7 text-xs uppercase tracking-widest text-slate-300">
              Company
            </h4>
            <ul className="space-y-3.5">
              {footerLinks.company.map((link, i) => (
                <li key={i} className="flex items-center gap-2">
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-cyan-400 transition-colors text-[14px] font-medium flex items-center gap-1.5 group"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 text-cyan-400 shrink-0"
                    />
                  </Link>
                  {link.badge && (
                    <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-[10px] px-2 py-0.5 rounded-full font-semibold tracking-wide">
                      {link.badge}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Subscribe To Our Newsletter & ISO Certified */}
          <div className="site-footer__newsletter lg:col-span-3 md:col-span-2">
            <h4 className="font-semibold mb-7 text-xs uppercase tracking-widest text-slate-300">
              Newsletter
            </h4>

            <p className="text-slate-400 text-[14px] font-light leading-relaxed mb-6">
              Engineering custom web, mobile, and AI software for businesses across Gujarat, Dubai, USA, and global markets.
            </p>

            <form
              onSubmit={handleSubscribe}
              className="flex items-center h-11 bg-white/[0.05] border border-slate-700/60 focus-within:border-cyan-400/50 rounded-full overflow-hidden transition-colors max-w-md"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Email"
                aria-label="Your Email"
                className="flex-1 min-w-0 h-full bg-transparent pl-4 sm:pl-5 pr-2 sm:pr-3 text-sm text-white placeholder:text-slate-500 outline-none"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="h-full px-4 sm:px-6 rounded-full bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] hover:from-[#3B82F6] hover:to-[#22D3EE] text-white text-xs font-semibold tracking-wide transition-all cursor-pointer shrink-0 disabled:opacity-60"
              >
                {status === "loading" ? "Sending..." : "Subscribe"}
              </button>
            </form>

            {status === "success" && (
              <p className="mt-2.5 flex items-center gap-1.5 text-xs text-emerald-400">
                <CheckCircle2 size={14} className="shrink-0" />
                <span>{feedback}</span>
              </p>
            )}
            {status === "error" && (
              <p className="mt-2.5 flex items-center gap-1.5 text-xs text-rose-400">
                <AlertCircle size={14} className="shrink-0" />
                <span>{feedback}</span>
              </p>
            )}

            <IsoCertifiedBadge />
          </div>
        </div>

        {/* Global Offices Strip */}
        <div className="site-footer__offices py-7 border-t border-slate-800/60">
          <h4 className="font-semibold mb-4 text-xs uppercase tracking-widest text-slate-300">
            Our Offices
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {CONTACT_INFO.offices.map((office) => (
              <a
                key={office.country}
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col gap-2.5 px-5 py-4 bg-white/[0.025] hover:bg-white/[0.055] rounded-xl border border-slate-800/80 hover:border-cyan-500/35 transition-all duration-300 group cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://flagcdn.com/w40/${office.flagCode}.png`}
                      alt={`${office.country} flag`}
                      className="w-5 h-3.5 rounded-[2px] object-cover shrink-0 ring-1 ring-white/15"
                    />
                    <span className="text-sm font-semibold text-white group-hover:text-cyan-400 transition-colors">
                      {office.country === "UAE" ? "Dubai, UAE" : office.country}
                    </span>
                  </div>
                  <ArrowUpRight
                    size={14}
                    className="text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 shrink-0"
                  />
                </div>

                <div className="flex items-start gap-2.5">
                  <MapPin
                    size={15}
                    className="shrink-0 mt-0.5 text-slate-500 group-hover:text-cyan-400 transition-colors duration-300"
                  />
                  <span className="text-[13px] text-slate-400 group-hover:text-slate-200 leading-relaxed transition-colors duration-300">
                    {office.address}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="site-footer__bottom pt-6 pb-14 sm:pb-0 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 sm:pr-36">
          <p className="text-slate-500 text-[13px] font-medium text-center sm:text-left">
            © {new Date().getFullYear()} {SITE_NAME} Pvt. Ltd. All Rights Reserved.
          </p>
          <p className="text-slate-500 text-[13px] font-medium text-center sm:text-right">
            Bharuch, Gujarat, India · Global Delivery
          </p>
        </div>
      </div>

      {/* Bottom gradient line */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 opacity-50" />

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="absolute bottom-5 right-24 sm:bottom-8 sm:right-28 w-11 h-11 rounded-full bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] hover:from-[#3B82F6] hover:to-[#22D3EE] text-white flex items-center justify-center shadow-lg transition-all duration-300 z-50 group cursor-pointer"
        aria-label="Scroll to top"
      >
        <ArrowUp
          size={19}
          className="group-hover:-translate-y-1 transition-all duration-300"
        />
      </button>
    </footer>
  );
}
