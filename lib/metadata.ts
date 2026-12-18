import type { Metadata } from "next";
import { SITE_NAME, SITE_URL, SITE_DESCRIPTION } from "./constants";

interface GenerateMetadataProps {
  title?: string;
  description?: string;
  keywords?: string[];
  canonicalUrl?: string;
  ogImage?: string;
}

export function constructMetadata({
  title = `${SITE_NAME} — AI-First Digital Solutions`,
  description = SITE_DESCRIPTION,
  keywords = [
    "Techomax",
    "Digital Excellence",
    "Web Development",
    "Mobile App Development",
    "AI Development",
    "Enterprise Software",
    "Product Design",
    "Quality Assurance",
  ],
  canonicalUrl = SITE_URL,
  ogImage = `${SITE_URL}/imagies/imgo-removebg-preview.png`,
}: GenerateMetadataProps = {}): Metadata {
  return {
    title,
    description,
    keywords,
    metadataBase: new URL(SITE_URL),
    icons: {
      icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
      apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
      shortcut: ["/icon.svg"],
    },
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}
