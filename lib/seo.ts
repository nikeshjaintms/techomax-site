import { SITE_NAME, SITE_URL, CONTACT_INFO } from "./constants";

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/imagies/imgo-removebg-preview.png`,
    description:
      "Techomax Solution helps startups, enterprises, and global brands transform ideas into scalable digital products through innovation, design, and cutting-edge technologies.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bharuch",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-8781-345-345",
      contactType: "customer service",
      email: CONTACT_INFO.email,
    },
  };
}

export function getBreadcrumbSchema(
  items: { name: string; item: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.item}`,
    })),
  };
}

export function getServiceSchema({
  name,
  description,
  url,
}: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: name,
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
    },
    description,
    url: `${SITE_URL}${url}`,
  };
}
