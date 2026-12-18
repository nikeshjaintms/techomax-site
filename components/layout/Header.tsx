"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ChevronDown, ArrowRight, Mail, Phone, Linkedin, Instagram, Facebook } from "lucide-react";
import ServicesMegaMenu from "@/components/ServicesMegaMenu";
import AiMegaMenu from "@/components/AiMegaMenu";
import TechnologyMegaMenu from "@/components/TechnologyMegaMenu";
import IndustriesMegaMenu from "@/components/IndustriesMegaMenu";
import CompanyMegaMenu from "@/components/CompanyMegaMenu";
import ResourcesMegaMenu from "@/components/ResourcesMegaMenu";
import { MAIN_NAV_LINKS } from "@/lib/constants";
import { INDUSTRIES } from "@/data/industries";

const MOBILE_SUB_LINKS: Record<string, { label: string; href: string }[]> = {
  AI: [
    { label: "All AI Development Services", href: "/ai-services" },
    { label: "AI Strategy & Consulting", href: "/ai-services/ai-strategy-consulting" },
    { label: "Generative AI Solutions", href: "/ai-services/generative-ai" },
    { label: "AI Agent Development", href: "/ai-services/ai-agent-development" },
    { label: "Agentic AI", href: "/ai-services/agentic-ai" },
    { label: "LLM Development", href: "/ai-services/llm-development" },
    { label: "LLM Integration", href: "/ai-services/llm-integration" },
    { label: "AI Copilots & Chatbots", href: "/ai-services/ai-copilots" },
    { label: "RAG & AI Search", href: "/ai-services/ai-search-engines" },
    { label: "Computer Vision", href: "/ai-services/computer-vision" },
    { label: "Workflow Automation", href: "/ai-services/workflow-automation" },
    { label: "AIOps & MLOps", href: "/ai-services/mlops" },
    { label: "Hire AI Engineers (Staffing)", href: "/ai-staffing" },
  ],
  Services: [
    { label: "All Services Overview", href: "/services" },
    { label: "CRM & ERP Systems", href: "/services/digital-transformation" },
    { label: "Web & Web App Development", href: "/services/website-development" },
    { label: "Mobile App Development", href: "/services/mobile-app-development" },
    { label: "UI/UX & Product Design", href: "/services/product-design" },
    { label: "Quality Assurance & Testing", href: "/services/quality-assurance" },
    { label: "AI Solutions", href: "/services/ai-solutions" },
    { label: "Digital Marketing & SEO", href: "/technology#marketing-technologies" },
    { label: "Cloud Infrastructure", href: "/technology#cloud-infrastructure" },
  ],
  Industries: [
    { label: "All Industries We Serve", href: "/industries" },
    ...INDUSTRIES.map((ind) => ({
      label: ind.title,
      href: `/industries/${ind.slug}`,
    })),
  ],
  Technology: [
    { label: "Full Technology Stack", href: "/technology" },
    { label: "Mobile (iOS, Android, Flutter)", href: "/technology#mobile-development" },
    { label: "Frontend (React, Next.js, Vue)", href: "/technology#frontend-technologies" },
    { label: "Backend (Node.js, Python, Laravel)", href: "/technology#backend-technologies" },
    { label: "Databases (PostgreSQL, MongoDB)", href: "/technology#database-technologies" },
    { label: "Cloud & DevOps (AWS, GCP)", href: "/technology#cloud-technologies" },
    { label: "Digital Marketing & SEO", href: "/technology#digital-marketing" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Our Process", href: "/process" },
    { label: "Engagement Models", href: "/engagement-models" },
    { label: "Careers", href: "/career" },
    { label: "Academic MOUs", href: "/mou" },
    { label: "Contact Us", href: "/contact" },
  ],
  Resources: [
    { label: "Case Studies", href: "/case-studies" },
    { label: "Insights & Articles", href: "/resources" },
    { label: "FAQs", href: "/faqs" },
  ],
};

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedMobileMenu, setExpandedMobileMenu] = useState<string | null>(null);
  const [activeMenu, setActiveMenu] = useState<"ai" | "services" | "tech" | "industries" | "company" | "resources" | null>(null);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveMenu(null);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handlePageNavigation = (page: string) => {
    setIsOpen(false);
    setActiveMenu(null);

    const routeMap: Record<string, string> = {
      home: "/",
      services: "/services",
      "service-mobile": "/services/mobile-app-development",
      "service-web": "/services/website-development",
      "service-qa": "/services/quality-assurance",
      "service-design": "/services/product-design",
      "service-ai": "/services/ai-solutions",
      "service-dt": "/services/digital-transformation",
      "service-cloud": "/technology#cloud-infrastructure",
      "service-marketing": "/technology#marketing-technologies",
      solutions: "/industries",
      tech: "/technology",
      company: "/about",
      about: "/about",
      process: "/process",
      career: "/career",
      contact: "/contact",
      resources: "/resources",
      "case-studies": "/case-studies",
      insights: "/resources",
      faqs: "/faqs",
    };

    const targetUrl = routeMap[page] || page;
    router.push(targetUrl);
  };

  return (
    <>
      {/*
        Light Frosted Corporate Navbar (Navbar.gallery / Attio & Stripe Inspired)
      */}
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-xl border-b border-slate-200/90 shadow-[0_12px_36px_-12px_rgba(18,59,143,0.12)]"
            : "bg-white/90 backdrop-blur-lg border-b border-slate-200/70"
        }`}
        onMouseLeave={() => {
          setActiveMenu(null);
          setHoveredNav(null);
        }}
      >
        {/* Slim Top Contact Strip (collapses smoothly on scroll) */}
        <div
          className={`hidden lg:block bg-[#0b192c] text-slate-200 transition-all duration-300 overflow-hidden ${
            isScrolled
              ? "max-h-0 opacity-0 border-b-0"
              : "max-h-10 opacity-100 border-b border-slate-800/70"
          }`}
        >
          <div className="max-w-[1440px] mx-auto px-6 lg:px-10 xl:px-14 h-9 flex justify-between items-center text-[12.5px] font-medium tracking-wide">
            <div className="flex items-center gap-4">
              <a
                href="tel:+918849012113"
                className="inline-flex items-center gap-2 hover:text-sky-300 transition-colors tabular-nums"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://flagcdn.com/w20/in.png"
                  alt="India"
                  className="w-4 h-3 rounded-[2px] object-cover ring-1 ring-white/20 shrink-0"
                />
                <span>+91 88490 12113</span>
              </a>

              <span className="h-3.5 w-px bg-white/15" />

              <a
                href="tel:+917016037525"
                className="inline-flex items-center gap-2 hover:text-sky-300 transition-colors tabular-nums"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://flagcdn.com/w20/in.png"
                  alt="India"
                  className="w-4 h-3 rounded-[2px] object-cover ring-1 ring-white/20 shrink-0"
                />
                <span>+91 70160 37525</span>
              </a>

              <span className="h-3.5 w-px bg-white/15" />

              <a
                href="mailto:info@techomaxsolution.com"
                className="inline-flex items-center gap-2 hover:text-sky-300 transition-colors"
              >
                <Mail size={13.5} className="text-sky-400 shrink-0" />
                <span>info@techomaxsolution.com</span>
              </a>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {[
                  {
                    Icon: Linkedin,
                    label: "LinkedIn",
                    href: "https://in.linkedin.com/company/techomax-solution",
                  },
                  {
                    Icon: Instagram,
                    label: "Instagram",
                    href: "https://www.instagram.com/techomaxsolution/?hl=en",
                  },
                  {
                    Icon: Facebook,
                    label: "Facebook",
                    href: "https://facebook.com",
                  },
                ].map(({ Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-6 h-6 rounded-full bg-white/[0.08] hover:bg-sky-500/25 flex items-center justify-center text-slate-200 hover:text-sky-300 transition-colors"
                  >
                    <Icon size={12.5} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Light Frosted Navbar */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-6 xl:px-14 h-[74px] flex items-center justify-between gap-3 xl:gap-6 w-full">
          {/* Left: Logo + Subtle Vertical Hairline */}
          <div className="flex items-center shrink-0">
            <Link
              href="/"
              className="flex items-center cursor-pointer group"
              onClick={() => {
                setIsOpen(false);
                setActiveMenu(null);
              }}
            >
              <Image
                src="/imagies/techomax 1.png"
                alt="Techomax Solution"
                width={190}
                height={58}
                priority
                className="h-10 sm:h-12 lg:h-[46px] xl:h-[52px] w-auto object-contain group-hover:opacity-90 transition-opacity"
              />
            </Link>
            <div className="hidden xl:block h-6 w-px bg-slate-200 ml-6" />
          </div>

          {/* Center: Clean Links with Soft Blue Spring Pill */}
          <nav
            className="hidden lg:flex items-center gap-0.5 xl:gap-2"
            onMouseLeave={() => setHoveredNav(null)}
          >
            {MAIN_NAV_LINKS.map((item) => {
              const isActive =
                (item.href === "/" && pathname === "/") ||
                (item.href !== "/" && pathname.startsWith(item.href));

              const isDropdownActive =
                (item.name === "AI" && activeMenu === "ai") ||
                (item.name === "Services" && activeMenu === "services") ||
                (item.name === "Technology" && activeMenu === "tech") ||
                (item.name === "Industries" && activeMenu === "industries") ||
                (item.name === "Company" && activeMenu === "company") ||
                (item.name === "Resources" && activeMenu === "resources");

              const isHighlighted =
                hoveredNav === item.name || (!hoveredNav && (isActive || isDropdownActive));

              return (
                <div
                  key={item.name}
                  className="relative flex items-center group"
                  onMouseEnter={() => {
                    setHoveredNav(item.name);
                    if (item.name === "AI") {
                      setActiveMenu("ai");
                    } else if (item.name === "Services") {
                      setActiveMenu("services");
                    } else if (item.name === "Technology") {
                      setActiveMenu("tech");
                    } else if (item.name === "Industries") {
                      setActiveMenu("industries");
                    } else if (item.name === "Company") {
                      setActiveMenu("company");
                    } else if (item.name === "Resources") {
                      setActiveMenu("resources");
                    } else {
                      setActiveMenu(null);
                    }
                  }}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="light-nav-pill"
                      transition={{ type: "spring", stiffness: 440, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#EEF4FF] border border-[#123B8F]/10"
                    />
                  )}
                  <Link
                    href={item.href}
                    onClick={() => setActiveMenu(null)}
                    className={`relative z-10 flex items-center gap-1 xl:gap-1.5 rounded-full px-2.5 xl:px-4 py-2 text-[13px] xl:text-[14px] tracking-[-0.01em] transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                      isActive || isDropdownActive || hoveredNav === item.name
                        ? "text-[#123B8F] font-semibold"
                        : "text-slate-600 font-medium hover:text-[#123B8F]"
                    }`}
                  >
                    {item.name === "AI" && (
                      <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#123B8F] to-[#0EA5E9]" />
                    )}
                    <span>{item.name}</span>
                    {item.hasDropdown && (
                      <ChevronDown
                        size={13.5}
                        className={`transition-transform duration-200 ${
                          isDropdownActive
                            ? "rotate-180 text-[#123B8F]"
                            : "text-slate-400 group-hover:text-[#123B8F]"
                        }`}
                      />
                    )}
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Right Action Cluster (Desktop) */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-4 shrink-0">
            <Link
              href="/contact"
              onClick={() => setActiveMenu(null)}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#123B8F] via-[#2563EB] to-[#0EA5E9] hover:from-[#1646A8] hover:via-[#3B82F6] hover:to-[#22D3EE] px-4 xl:px-5 py-2.5 text-[13px] xl:text-[13.5px] font-semibold text-white whitespace-nowrap shadow-[0_8px_20px_-6px_rgba(18,59,143,0.45)] hover:shadow-[0_12px_26px_-6px_rgba(14,165,233,0.5)] hover:-translate-y-0.5 transition-all duration-300 group"
            >
              <span>Get A Free Quote</span>
              <ArrowRight
                size={15}
                className="group-hover:translate-x-0.5 transition-transform duration-200 shrink-0"
              />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="lg:hidden flex items-center justify-center w-11 h-11 rounded-xl bg-slate-100 border border-slate-200/80 text-slate-800 hover:bg-slate-200/70 transition-colors cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} strokeWidth={2} /> : <Menu size={20} strokeWidth={2} />}
          </button>
        </div>

        {/* Desktop Mega Menu Dropdowns */}
        <div className="absolute top-full left-0 w-full bg-white/98 backdrop-blur-2xl z-40 border-t border-slate-100 border-b border-slate-200/80 shadow-[0_28px_60px_-15px_rgba(18,59,143,0.12)]">
          <AnimatePresence mode="wait">
            {activeMenu === "ai" && (
              <motion.div
                key="ai"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: "easeOut" as const }}
                className="overflow-hidden"
              >
                <AiMegaMenu
                  onSelectService={(page) => handlePageNavigation(page)}
                  onClose={() => setActiveMenu(null)}
                  onConsultation={() => handlePageNavigation("/contact")}
                />
              </motion.div>
            )}
            {activeMenu === "services" && (
              <motion.div
                key="services"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: "easeOut" as const }}
                className="overflow-hidden"
              >
                <ServicesMegaMenu
                  onSelectService={(page) => handlePageNavigation(page)}
                  onClose={() => setActiveMenu(null)}
                  onConsultation={() => handlePageNavigation("/contact")}
                />
              </motion.div>
            )}
            {activeMenu === "industries" && (
              <motion.div
                key="industries"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: "easeOut" as const }}
                className="overflow-hidden"
              >
                <IndustriesMegaMenu
                  onSelectIndustry={(page) => handlePageNavigation(page)}
                  onClose={() => setActiveMenu(null)}
                />
              </motion.div>
            )}
            {activeMenu === "tech" && (
              <motion.div
                key="tech"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: "easeOut" as const }}
                className="overflow-hidden"
              >
                <TechnologyMegaMenu
                  onSelectTechnology={(sectionId) => {
                    setActiveMenu(null);
                    router.push(sectionId ? `/technology#${sectionId}` : "/technology");
                  }}
                  onClose={() => setActiveMenu(null)}
                  onJoinUs={() => handlePageNavigation("/contact")}
                />
              </motion.div>
            )}
            {activeMenu === "company" && (
              <motion.div
                key="company"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: "easeOut" as const }}
                className="overflow-hidden"
              >
                <CompanyMegaMenu
                  onSelectPage={(page) => handlePageNavigation(page)}
                  onClose={() => setActiveMenu(null)}
                />
              </motion.div>
            )}
            {activeMenu === "resources" && (
              <motion.div
                key="resources"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: "easeOut" as const }}
                className="overflow-hidden"
              >
                <ResourcesMegaMenu
                  onSelectPage={(page) => handlePageNavigation(page)}
                  onClose={() => setActiveMenu(null)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Premium Mobile Menu Overlay with 100% Desktop Dropdown Parity */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-0 z-[90] pt-[88px] px-4 sm:px-6 bg-white/98 backdrop-blur-2xl overflow-y-auto lg:hidden"
          >
            <div className="flex flex-col gap-2 pb-16 max-w-md mx-auto">
              {MAIN_NAV_LINKS.map((item, i) => {
                const isActive =
                  (item.href === "/" && pathname === "/") ||
                  (item.href !== "/" && pathname.startsWith(item.href));
                const subLinks = MOBILE_SUB_LINKS[item.name] ?? [];
                const isExpanded = expandedMobileMenu === item.name;

                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.25 }}
                    className="border-b border-slate-100"
                  >
                    <div className="flex items-center justify-between gap-2 py-2.5">
                      <Link
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={`flex-1 text-lg sm:text-xl tracking-tight py-1.5 flex items-center gap-2 transition-colors ${
                          isActive ? "text-[#123B8F] font-bold" : "text-slate-800 font-semibold"
                        }`}
                      >
                        {item.name === "AI" && (
                          <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#123B8F] to-[#0EA5E9]" />
                        )}
                        <span>{item.name}</span>
                      </Link>

                      {subLinks.length > 0 ? (
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedMobileMenu(isExpanded ? null : item.name)
                          }
                          aria-label={`Toggle ${item.name} submenu`}
                          aria-expanded={isExpanded}
                          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                            isExpanded
                              ? "bg-[#EEF4FF] text-[#123B8F]"
                              : "bg-slate-50 text-slate-500 hover:bg-slate-100"
                          }`}
                        >
                          <ChevronDown
                            size={18}
                            className={`transition-transform duration-200 ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          aria-label={`Go to ${item.name}`}
                          className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400"
                        >
                          <ArrowRight size={16} />
                        </Link>
                      )}
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && subLinks.length > 0 && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <div className="pb-3 pt-1 pl-2 grid grid-cols-1 gap-1">
                            {subLinks.map((sub) => (
                              <Link
                                key={sub.href + sub.label}
                                href={sub.href}
                                onClick={() => setIsOpen(false)}
                                className={`text-sm py-2 px-3 rounded-xl flex items-center justify-between transition-colors ${
                                  pathname === sub.href
                                    ? "bg-[#EEF4FF] text-[#123B8F] font-semibold"
                                    : "text-slate-600 hover:bg-slate-50 hover:text-[#123B8F] font-medium"
                                }`}
                              >
                                <span>{sub.label}</span>
                                <ArrowRight size={13} className="text-slate-400 shrink-0" />
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}

              {/* Primary CTA */}
              <motion.div
                className="pt-4"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.25 }}
              >
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#123B8F] via-[#2563EB] to-[#0EA5E9] text-white font-semibold shadow-[0_8px_20px_-6px_rgba(18,59,143,0.45)] flex items-center justify-center gap-2 transition-all"
                >
                  <span>Get A Free Quote</span>
                  <ArrowRight size={17} />
                </Link>
              </motion.div>

              {/* Contact Info & Socials Parity with Desktop Top Strip */}
              <motion.div
                className="mt-4 pt-5 border-t border-slate-100 space-y-3"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.25 }}
              >
                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                  Direct Contact
                </p>
                <div className="grid grid-cols-1 gap-2">
                  <a
                    href="tel:+918849012113"
                    className="flex items-center gap-2.5 text-sm font-medium text-slate-700 hover:text-[#123B8F] bg-slate-50 rounded-xl px-3.5 py-2.5"
                  >
                    <Phone size={15} className="text-[#2563EB] shrink-0" />
                    <span>+91 88490 12113</span>
                  </a>
                  <a
                    href="tel:+917016037525"
                    className="flex items-center gap-2.5 text-sm font-medium text-slate-700 hover:text-[#123B8F] bg-slate-50 rounded-xl px-3.5 py-2.5"
                  >
                    <Phone size={15} className="text-[#2563EB] shrink-0" />
                    <span>+91 70160 37525</span>
                  </a>
                  <a
                    href="mailto:info@techomaxsolution.com"
                    className="flex items-center gap-2.5 text-sm font-medium text-slate-700 hover:text-[#123B8F] bg-slate-50 rounded-xl px-3.5 py-2.5"
                  >
                    <Mail size={15} className="text-[#2563EB] shrink-0" />
                    <span className="truncate">info@techomaxsolution.com</span>
                  </a>
                </div>

                <div className="flex items-center gap-2.5 pt-2">
                  {[
                    {
                      Icon: Linkedin,
                      label: "LinkedIn",
                      href: "https://in.linkedin.com/company/techomax-solution",
                    },
                    {
                      Icon: Instagram,
                      label: "Instagram",
                      href: "https://www.instagram.com/techomaxsolution/?hl=en",
                    },
                    {
                      Icon: Facebook,
                      label: "Facebook",
                      href: "https://facebook.com",
                    },
                  ].map(({ Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="w-10 h-10 rounded-full bg-slate-100 hover:bg-[#EEF4FF] text-slate-600 hover:text-[#123B8F] flex items-center justify-center transition-colors"
                    >
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
