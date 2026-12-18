import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { getServiceSchema } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Product Design, UI/UX & Design Systems | Techomax Solution",
  description:
    "Enterprise UX architecture, design tokens, Figma prototyping, and user-centered interface design that converts.",
  canonicalUrl:
    "https://www.techomaxsolution.com/services/product-design",
});

export default function ProductDesignLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const serviceSchema = getServiceSchema({
    name: "Enterprise UI/UX Product Design Services",
    description:
      "Enterprise user experience design, design systems, and visual engineering.",
    url: "/services/product-design",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {children}
    </>
  );
}
