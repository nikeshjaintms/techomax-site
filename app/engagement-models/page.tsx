import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import EngagementModelsSection from "@/components/sections/EngagementModelsSection";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = constructMetadata({
  title: "Engagement Models | Techomax Solution",
  description:
    "Explore Techomax's flexible engagement models including Fixed Price Projects, Dedicated Teams, and Time & Material contracts.",
  canonicalUrl: "https://www.techomaxsolution.com/engagement-models",
});

export default function EngagementModelsPage() {
  return (
    <div className="flex flex-col min-h-screen pt-[80px] lg:pt-[118px] bg-slate-50">
      <EngagementModelsSection />
      <CTASection />
    </div>
  );
}
