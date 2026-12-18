import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { getServiceSchema } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Enterprise Web App & Full-Stack Development | Techomax Solution",
  description:
    "Custom Next.js, React, Node.js, and cloud-native web application engineering. High performance, SEO-optimized, and secure architectures.",
  canonicalUrl:
    "https://www.techomaxsolution.com/services/website-development",
});

export default function WebsiteDevLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const serviceSchema = getServiceSchema({
    name: "Enterprise Web Application & Full-Stack Development",
    description:
      "Modern Next.js 15, React 19, Node.js, and microservices web development.",
    url: "/services/website-development",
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
