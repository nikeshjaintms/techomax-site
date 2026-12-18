"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ChevronDown, Sparkles } from "lucide-react";
import ServicesMegaMenu from "./ServicesMegaMenu";
import TechnologyMegaMenu from "./TechnologyMegaMenu";
import HireResourcesMegaMenu from "./HireResourcesMegaMenu";

export type AppPage = 'home' | 'about' | 'services' | 'service-mobile' | 'service-web' | 'service-qa' | 'service-design' | 'tech' | 'career' | 'hire';

interface NavbarProps {
  activePage?: AppPage;
  onPageChange?: (page: AppPage) => void;
}

export default function Navbar({ activePage = 'services', onPageChange }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<'services' | 'tech' | 'hire' | null>(null);

  const navLinks = [
    { name: "Home", id: "home" as const, hasDropdown: false },
    { name: "About Us", id: "about" as const, hasDropdown: false },
    { name: "Services", id: "services" as const, hasDropdown: true },
    { name: "Hire Resources", id: "hire" as const, hasDropdown: true },
    { name: "Technology", id: "tech" as const, hasDropdown: true },
    { name: "Career", id: "career" as const, hasDropdown: false },
    { name: "Gallery", id: "gallery" as const, hasDropdown: false },
    { name: "Contact Us", id: "contact" as const, hasDropdown: false },
  ];

  const handleNavClick = (pageId: string) => {
    if (
      pageId === 'home' ||
      pageId === 'about' ||
      pageId === 'services' ||
      pageId === 'service-mobile' ||
      pageId === 'service-web' ||
      pageId === 'service-qa' ||
      pageId === 'service-design' ||
      pageId === 'tech' ||
      pageId === 'career' ||
      pageId === 'hire'
    ) {
      if (onPageChange) onPageChange(pageId as AppPage);
    }
    setIsOpen(false);
    setActiveMenu(null);
  };

  const isServicesActive =
    activePage === 'services' ||
    activePage === 'service-mobile' ||
    activePage === 'service-web' ||
    activePage === 'service-qa' ||
    activePage === 'service-design';

  return (
    <>
      <nav
        className="fixed top-0 left-0 w-full z-50 py-4 sm:py-5 bg-white/85 backdrop-blur-xl border-b border-[rgba(41,98,255,0.08)] shadow-[0_4px_25px_rgba(41,98,255,0.03)] transition-all"
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8 flex items-center justify-between w-full relative">
          {/* Left: Logo */}
          <div
            className="flex items-center cursor-pointer group"
            onClick={() => handleNavClick('home')}
          >
            <img
              src="/imagies/imgo-removebg-preview.png"
              alt="Techomax Solution"
              className="h-12 sm:h-14 lg:h-16 w-auto object-contain drop-shadow-sm group-hover:scale-[1.02] transition-transform"
            />
          </div>

          {/* Center: Navigation Links */}
          <div className="hidden lg:flex items-center gap-7 xl:gap-9">
            {navLinks.map((item) => {
              const isActive =
                (item.id === 'about' && activePage === 'about') ||
                (item.id === 'home' && activePage === 'home') ||
                (item.id === 'tech' && activePage === 'tech') ||
                (item.id === 'career' && activePage === 'career') ||
                (item.id === 'hire' && activePage === 'hire') ||
                (item.id === 'services' && isServicesActive);

              return (
                <div
                  key={item.name}
                  className="relative py-2"
                  onMouseEnter={() => {
                    if (item.id === 'services') {
                      setActiveMenu('services');
                    } else if (item.id === 'tech') {
                      setActiveMenu('tech');
                    } else if (item.id === 'hire') {
                      setActiveMenu('hire');
                    } else {
                      setActiveMenu(null);
                    }
                  }}
                >
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`relative flex items-center gap-1.5 text-[15px] font-semibold transition-colors cursor-pointer ${
                      isActive ? 'text-blue-600 font-bold' : 'text-[#111827] hover:text-blue-600'
                    }`}
                  >
                    {item.name}
                    {item.hasDropdown && (
                      <ChevronDown
                        size={15}
                        className={`text-[#111827]/60 stroke-[2.5] transition-transform duration-200 ${
                          (item.id === 'services' && activeMenu === 'services') ||
                          (item.id === 'tech' && activeMenu === 'tech') ||
                          (item.id === 'hire' && activeMenu === 'hire')
                            ? 'rotate-180 text-blue-600'
                            : ''
                        }`}
                      />
                    )}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        className="absolute -bottom-2 left-0 right-0 h-[2.5px] bg-blue-600 rounded-full shadow-[0_0_8px_#2962FF]"
                      />
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right Action CTA (Desktop) */}
          <div className="hidden lg:flex items-center gap-4 scale-90 origin-right">
            <button
              onClick={() => handleNavClick('services')}
              className="btn-primary-luxury"
            >
              <Sparkles size={14} />
              <span>Explore Techomax</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full bg-blue-600/10 text-blue-600"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Desktop Mega Menu Dropdowns */}
        <AnimatePresence>
          {activeMenu === 'services' && (
            <ServicesMegaMenu
              onSelectService={(page) => handleNavClick(page)}
              onClose={() => setActiveMenu(null)}
              onConsultation={() => handleNavClick('services')}
            />
          )}
          {activeMenu === 'tech' && (
            <TechnologyMegaMenu
              onSelectTechnology={(sectionId) => {
                handleNavClick('tech');
                if (sectionId) {
                  setTimeout(() => {
                    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
                  }, 150);
                }
              }}
              onClose={() => setActiveMenu(null)}
              onJoinUs={() => handleNavClick('contact')}
            />
          )}
          {activeMenu === 'hire' && (
            <HireResourcesMegaMenu
              onSelectResource={(page) => handleNavClick('hire')}
              onClose={() => setActiveMenu(null)}
            />
          )}
        </AnimatePresence>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-0 left-0 w-full h-screen bg-white/95 backdrop-blur-2xl z-40 pt-28 px-6 flex flex-col gap-6 lg:hidden overflow-y-auto"
          >
            {navLinks.map((item) => (
              <div key={item.name} className="flex flex-col">
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left text-2xl font-bold font-heading transition-colors cursor-pointer flex items-center justify-between ${
                    (item.id === 'about' && activePage === 'about') ||
                    (item.id === 'home' && activePage === 'home') ||
                    (item.id === 'tech' && activePage === 'tech') ||
                    (item.id === 'career' && activePage === 'career') ||
                    (item.id === 'hire' && activePage === 'hire') ||
                    (item.id === 'services' && isServicesActive)
                      ? 'text-blue-600'
                      : 'text-[#111827] hover:text-blue-600'
                  }`}
                >
                  <span>{item.name}</span>
                </button>
                {/* Show quick service sub-links on mobile */}
                {item.id === 'services' && (
                  <div className="mt-3 ml-4 flex flex-col gap-2.5 pl-3 border-l-2 border-blue-600/30">
                    <button
                      onClick={() => handleNavClick('service-mobile')}
                      className="text-left text-base font-semibold text-slate-500 hover:text-blue-600"
                    >
                      • Mobile App Development
                    </button>
                    <button
                      onClick={() => handleNavClick('service-web')}
                      className="text-left text-base font-semibold text-slate-500 hover:text-blue-600"
                    >
                      • Web And CMS Development
                    </button>
                    <button
                      onClick={() => handleNavClick('service-web')}
                      className="text-left text-base font-semibold text-slate-500 hover:text-blue-600"
                    >
                      • eCommerce Development
                    </button>
                    <button
                      onClick={() => handleNavClick('service-ai')}
                      className="text-left text-base font-semibold text-slate-500 hover:text-blue-600"
                    >
                      • AI & ML
                    </button>
                    <button
                      onClick={() => handleNavClick('service-cloud')}
                      className="text-left text-base font-semibold text-slate-500 hover:text-blue-600"
                    >
                      • Cloud Technologies
                    </button>
                  </div>
                )}
                {/* Show quick hire sub-links on mobile */}
                {item.id === 'hire' && (
                  <div className="mt-3 ml-4 flex flex-col gap-2.5 pl-3 border-l-2 border-blue-600/30">
                    <button
                      onClick={() => handleNavClick('hire')}
                      className="text-left text-base font-semibold text-slate-500 hover:text-blue-600"
                    >
                      • Hire App Developers
                    </button>
                    <button
                      onClick={() => handleNavClick('hire')}
                      className="text-left text-base font-semibold text-slate-500 hover:text-blue-600"
                    >
                      • Hire Frontend Developers
                    </button>
                    <button
                      onClick={() => handleNavClick('hire')}
                      className="text-left text-base font-semibold text-slate-500 hover:text-blue-600"
                    >
                      • Hire Backend Developers
                    </button>
                    <button
                      onClick={() => handleNavClick('hire')}
                      className="text-left text-base font-semibold text-slate-500 hover:text-blue-600"
                    >
                      • Hire eCommerce Developers
                    </button>
                  </div>
                )}
                {/* Show quick technology sub-links on mobile */}
                {item.id === 'tech' && (
                  <div className="mt-3 ml-4 flex flex-col gap-2.5 pl-3 border-l-2 border-blue-600/30">
                    <button
                      onClick={() => {
                        handleNavClick('tech');
                        setTimeout(() => {
                          document.getElementById('mobile-development')?.scrollIntoView({ behavior: 'smooth' });
                        }, 150);
                      }}
                      className="text-left text-base font-semibold text-slate-500 hover:text-blue-600"
                    >
                      • Mobile
                    </button>
                    <button
                      onClick={() => {
                        handleNavClick('tech');
                        setTimeout(() => {
                          document.getElementById('cloud-technologies')?.scrollIntoView({ behavior: 'smooth' });
                        }, 150);
                      }}
                      className="text-left text-base font-semibold text-slate-500 hover:text-blue-600"
                    >
                      • Cloud Services
                    </button>
                    <button
                      onClick={() => {
                        handleNavClick('tech');
                        setTimeout(() => {
                          document.getElementById('digital-marketing')?.scrollIntoView({ behavior: 'smooth' });
                        }, 150);
                      }}
                      className="text-left text-base font-semibold text-slate-500 hover:text-blue-600"
                    >
                      • Digital Marketing
                    </button>
                    <button
                      onClick={() => {
                        handleNavClick('tech');
                        setTimeout(() => {
                          document.getElementById('frontend-technologies')?.scrollIntoView({ behavior: 'smooth' });
                        }, 150);
                      }}
                      className="text-left text-base font-semibold text-slate-500 hover:text-blue-600"
                    >
                      • Frontend
                    </button>
                    <button
                      onClick={() => {
                        handleNavClick('tech');
                        setTimeout(() => {
                          document.getElementById('backend-technologies')?.scrollIntoView({ behavior: 'smooth' });
                        }, 150);
                      }}
                      className="text-left text-base font-semibold text-slate-500 hover:text-blue-600"
                    >
                      • Backend
                    </button>
                    <button
                      onClick={() => {
                        handleNavClick('tech');
                        setTimeout(() => {
                          document.getElementById('database-technologies')?.scrollIntoView({ behavior: 'smooth' });
                        }, 150);
                      }}
                      className="text-left text-base font-semibold text-slate-500 hover:text-blue-600"
                    >
                      • Database
                    </button>
                  </div>
                )}
              </div>
            ))}
            <div className="mt-4 pt-6 border-t border-[rgba(41,98,255,0.08)] flex justify-center pb-10">
              <button onClick={() => handleNavClick('services')} className="btn-primary-luxury w-full">
                Let&apos;s Build Together
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
