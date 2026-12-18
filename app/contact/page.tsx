import React from "react";
import type { Metadata } from "next";
import ContactSection from "@/components/sections/ContactSection";
import FAQ from "@/components/sections/FAQ";
import ContactHero from "@/components/contact/ContactHero";
import { constructMetadata } from "@/lib/metadata";
import { getOrganizationSchema } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Contact Us | Techomax Solution - Enterprise Digital Transformation",
  description:
    "Get in touch with Techomax Solution. Partner with our senior engineering teams in India to build high-scale web apps, mobile apps, and AI solutions.",
  canonicalUrl: "https://www.techomaxsolution.com/contact",
});

export default function ContactPage() {
  const orgSchema = getOrganizationSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <div className="min-h-screen bg-white text-[#111827] font-sans antialiased selection:bg-blue-600/20 selection:text-slate-800 overflow-clip">
        <ContactHero />

        <ContactSection />
        <FAQ />
      </div>
    </>
  );
}
