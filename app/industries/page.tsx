import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import ContactTestimonialSection from "@/components/sections/ContactTestimonialSection";
import IndustriesSection from "@/components/industries/IndustriesSection";

export const metadata: Metadata = constructMetadata({
  title: "Industries We Serve | Techomax Solution",
  description:
    "Explore the industries Techomax Solution serves—Real Estate, E-Commerce, Travel & Hospitality, Education, Logistics, Manufacturing, SaaS, FinTech, Government, and more—with real shipped projects.",
  canonicalUrl: "https://www.techomaxsolution.com/industries",
});

export default function IndustriesPage() {
  return (
    <div className="flex flex-col min-h-screen pt-[80px] lg:pt-[118px] bg-white">
      <IndustriesSection />
      <ContactTestimonialSection />
    </div>
  );
}
