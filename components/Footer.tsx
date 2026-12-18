"use client";
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { motion } from 'motion/react';

const footerLinks = {
  column1: ['Features', 'Pricing', 'Login', 'Signup'],
  column2: ['Terms of Use', 'Privacy Policy', 'Legal Notice'],
  column3: ['Feedback', 'Privacy Policy', 'Legal Notice'],
};

export default function Footer() {
  return (
    <footer className="relative w-full pt-32 bg-white overflow-hidden text-[#1f2937]">
      
      {/* Wavy Background Graphic */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none pointer-events-none" style={{ height: '300px' }}>
        <svg 
          viewBox="0 0 1440 320" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="absolute bottom-0 w-full h-auto min-w-[1440px]"
          preserveAspectRatio="none"
        >
          {/* Dashed outer lines (reference image has multiple dashed wave lines) */}
          <path d="M0 160 C 320 250, 420 50, 720 160 C 1020 270, 1120 70, 1440 160" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="6 6" fill="none" />
          <path d="M0 170 C 320 260, 420 60, 720 170 C 1020 280, 1120 80, 1440 170" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="6 6" fill="none" />
          <path d="M0 180 C 320 270, 420 70, 720 180 C 1020 290, 1120 90, 1440 180" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="6 6" fill="none" />
          
          {/* Solid fill wave */}
          <path 
            d="M0 190 C 320 280, 420 80, 720 190 C 1020 300, 1120 100, 1440 190 L 1440 320 L 0 320 Z" 
            fill="#F1F5F9" 
          />
        </svg>
      </div>

      {/* Main Footer Content Background */}
      <div className="relative z-10 bg-slate-100 pb-10 pt-10">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">
            
            {/* Left Brand Column */}
            <div className="md:col-span-5 flex flex-col items-start pr-0 lg:pr-12">
              <h3 className="text-[26px] font-bold text-[#1f2937] tracking-tight mb-5">
                TECHOMAX
              </h3>
              <p className="text-[#374151] leading-relaxed text-[15px] mb-8 font-medium">
                Techomax Solution is a professional software development company building scalable websites, mobile apps, and enterprise solutions that help businesses innovate and grow.
              </p>

              {/* Social Icons */}
              <div className="flex items-center gap-6">
                <a href="#" className="text-[#1f2937] hover:text-[#000] transition-colors"><Facebook size={18} strokeWidth={2.5} /></a>
                <a href="#" className="text-[#1f2937] hover:text-[#000] transition-colors"><Instagram size={18} strokeWidth={2.5} /></a>
                <a href="#" className="text-[#1f2937] hover:text-[#000] transition-colors"><Twitter size={18} strokeWidth={2.5} /></a>
                <a href="#" className="text-[#1f2937] hover:text-[#000] transition-colors"><Linkedin size={18} strokeWidth={2.5} /></a>
              </div>
            </div>

            {/* Right Links Columns */}
            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8 pt-2">
              
              {/* Column 1 */}
              <div className="flex flex-col gap-6">
                {footerLinks.column1.map((link, idx) => (
                  <a key={idx} href="#" className="text-[#374151] hover:text-[#000] text-[16px] font-medium transition-colors">
                    {link}
                  </a>
                ))}
              </div>

              {/* Column 2 */}
              <div className="flex flex-col gap-6">
                {footerLinks.column2.map((link, idx) => (
                  <a key={idx} href="#" className="text-[#374151] hover:text-[#000] text-[16px] font-medium transition-colors">
                    {link}
                  </a>
                ))}
              </div>

              {/* Column 3 */}
              <div className="flex flex-col gap-6">
                {footerLinks.column3.map((link, idx) => (
                  <a key={idx} href="#" className="text-[#374151] hover:text-[#000] text-[16px] font-medium transition-colors">
                    {link}
                  </a>
                ))}
              </div>

            </div>
          </div>

          {/* Copyright */}
          <div className="text-center pt-8">
            <p className="text-[#374151] text-[13px] font-medium">
              Copyright © {new Date().getFullYear()} Techomax Solution. All Rights Reserved.
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}
