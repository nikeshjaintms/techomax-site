import React from "react";
import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import PortfolioCarousel from "@/components/PortfolioCarousel";
import WhyChooseUs from "@/components/WhyChooseUs";
import ProcessTimeline from "@/components/ProcessTimeline";
import FAQ from "@/components/sections/FAQ";
import Technologies from "@/components/Technologies";
import HomeIndustriesSection from "@/components/HomeIndustriesSection";
import Testimonials from "@/components/Testimonials";
import ContactTestimonialSection from "@/components/sections/ContactTestimonialSection";
import { constructMetadata } from "@/lib/metadata";
import { getServiceSchema } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Techomax Solution | Enterprise Software, AI & Product Engineering",
  description:
    "Techomax Solution partners with startups and global enterprises to design, build, and scale custom web platforms, mobile apps, AI solutions, and dedicated QA systems.",
});

export default function HomePage() {
  const serviceSchema = getServiceSchema({
    name: "Enterprise Custom Software Engineering & Digital Transformation",
    description:
      "Full-cycle web development, mobile app development, artificial intelligence, and cloud engineering services.",
    url: "/",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <div className="flex flex-col">
        <Hero />
        <Services />
        <PortfolioCarousel />
        <WhyChooseUs />
        <ProcessTimeline />
        <Technologies />
        <HomeIndustriesSection />
        <Testimonials />
        <FAQ />
        <ContactTestimonialSection />
      </div>
    </>
  );
}
