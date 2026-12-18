import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import CategoryFAQ from "@/components/sections/CategoryFAQ";
import ContactTestimonialSection from "@/components/sections/ContactTestimonialSection";

export const metadata: Metadata = constructMetadata({
  title: "Frequently Asked Questions | Techomax Solution",
  description:
    "Find answers to common questions about Techomax's software development services, technologies, project timelines, and engagement models.",
  canonicalUrl: "https://www.techomaxsolution.com/faqs",
});

export default function FAQsPage() {
  return (
    <div className="flex flex-col min-h-screen pt-[80px] lg:pt-[118px] bg-slate-50">
      <CategoryFAQ />
      <ContactTestimonialSection />
    </div>
  );
}
