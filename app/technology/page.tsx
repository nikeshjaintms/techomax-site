import React from "react";
import type { Metadata } from "next";
import TechHero from "@/components/technology/TechHero";
import TechMobileSection from "@/components/technology/TechMobileSection";
import TechFrontendSection from "@/components/technology/TechFrontendSection";
import TechBackendSection from "@/components/technology/TechBackendSection";
import TechDatabaseSection from "@/components/technology/TechDatabaseSection";
import TechCloudSection from "@/components/technology/TechCloudSection";
import TechMarketingSection from "@/components/technology/TechMarketingSection";
import CompanyAtAGlance from "@/components/about/CompanyAtAGlance";
import { constructMetadata } from "@/lib/metadata";

export const metadata: Metadata = constructMetadata({
  title: "Enterprise Technology Stack & Architecture | Techomax Solution",
  description:
    "Explore Techomax Solution's enterprise technology stack: iOS, Android, Flutter, React, Next.js, Node.js, Python, AWS, Google Cloud, and AI engineering.",
  canonicalUrl: "https://www.techomaxsolution.com/technology",
});

export default function TechnologyPage() {
  return (
    <div className="min-h-screen bg-white text-[#111827] font-sans antialiased selection:bg-blue-600/20 selection:text-slate-800 overflow-clip">
      <TechHero />
      <TechMobileSection />
      <TechFrontendSection />
      <TechBackendSection />
      <TechDatabaseSection />
      <TechCloudSection />
      <TechMarketingSection />
      <CompanyAtAGlance />
    </div>
  );
}
