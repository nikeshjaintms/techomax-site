import React from "react";
import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import OurStory from "@/components/about/OurStory";
import MissionAndVision from "@/components/about/MissionAndVision";
import MissionVision from "@/components/about/MissionVision";
import CompanyStoryTimeline from "@/components/about/CompanyStoryTimeline";
import TrustedBy from "@/components/about/TrustedBy";
import LeadershipSection from "@/components/about/LeadershipSection";
import OfficeExperience from "@/components/about/OfficeExperience";
import Testimonials from "@/components/Testimonials";
import AboutCTA from "@/components/about/AboutCTA";
import CompanyAtAGlance from "@/components/about/CompanyAtAGlance";

import { constructMetadata } from "@/lib/metadata";
import { getOrganizationSchema } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "About Techomax | Engineering Digital Excellence Since 2012",
  description:
    "Learn about Techomax Solution, our mission, vision, leadership team, and our decade-long journey of engineering scalable digital products for enterprises globally.",
  canonicalUrl: "https://www.techomaxsolution.com/about",
});

export default function AboutPage() {
  const orgSchema = getOrganizationSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <div className="min-h-screen bg-white text-[#111827] font-sans antialiased selection:bg-slate-800/20 selection:text-slate-800 overflow-clip">
        <AboutHero />
        <OurStory />
        <MissionAndVision />
        <MissionVision />
        <CompanyAtAGlance />

        <CompanyStoryTimeline />
        <TrustedBy />
        <LeadershipSection />
        <OfficeExperience />
        <Testimonials />
        <AboutCTA />
      </div>
    </>
  );
}
