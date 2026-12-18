import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { getServiceSchema } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Enterprise Quality Assurance & Automated Testing | Techomax Solution",
  description:
    "Automated QA pipelines, end-to-end regression testing with Playwright & Cypress, security scanning, and load testing for enterprise software.",
  canonicalUrl:
    "https://www.techomaxsolution.com/services/quality-assurance",
});

export default function QALayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const serviceSchema = getServiceSchema({
    name: "Enterprise QA Testing & Automation Services",
    description:
      "Automated testing, security penetration testing, and QA engineering.",
    url: "/services/quality-assurance",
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
