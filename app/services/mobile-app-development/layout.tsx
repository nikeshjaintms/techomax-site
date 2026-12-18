import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { getServiceSchema } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Mobile App Development Services (iOS, Android, Flutter) | Techomax",
  description:
    "Enterprise iOS, Android, cross-platform Flutter, and PWA mobile application engineering with native 60fps performance and SOC-2 security.",
  canonicalUrl:
    "https://www.techomaxsolution.com/services/mobile-app-development",
});

export default function MobileAppDevLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const serviceSchema = getServiceSchema({
    name: "Enterprise Mobile App Development",
    description:
      "Native iOS (Swift), Android (Kotlin), cross-platform Flutter, and hybrid mobile application engineering.",
    url: "/services/mobile-app-development",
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
