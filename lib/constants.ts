import { NavLink } from "@/types";

export const SITE_NAME = "Techomax Solution";
export const SITE_TAGLINE = "Engineering Digital Excellence";
export const SITE_DESCRIPTION =
  "Techomax Solution partners with ambitious startups and global enterprises to design, engineer, and scale custom web platforms, mobile apps, and AI-driven software.";
export const SITE_URL = "https://www.techomaxsolution.com";

export const MAIN_NAV_LINKS: NavLink[] = [
  { name: "Home", href: "/", hasDropdown: false },
  { name: "AI", href: "/ai-services", hasDropdown: true },
  { name: "Services", href: "/services", hasDropdown: true },
  { name: "Industries", href: "/industries", hasDropdown: true },
  { name: "Technology", href: "/technology", hasDropdown: true },
  { name: "Company", href: "/about", hasDropdown: true },
  { name: "Resources", href: "/resources", hasDropdown: true },
];

export const SERVICE_NAV_LINKS = [
  {
    title: "Mobile App Development",
    href: "/services/mobile-app-development",
    description: "iOS, Android, and Flutter high-performance apps",
  },
  {
    title: "Website Development",
    href: "/services/website-development",
    description: "Full-stack web apps, SaaS platforms, and enterprise portals",
  },
  {
    title: "Quality Assurance",
    href: "/services/quality-assurance",
    description: "Automated, functional, and security testing engineering",
  },
  {
    title: "Product Design",
    href: "/services/product-design",
    description: "Human-centric UX/UI design and design systems",
  },
];

export const CONTACT_INFO = {
  email: "info@techomaxsolution.com",
  supportEmail: "support@techomaxsolution.com",
  phone: "+91-8849012113",
  additionalPhone: "+91-7016037525",
  address: "915, 914, Ninth Floor, Golden Square, Bharuch, Gujarat, India - 392001",
  addresses: [
    "915, 914, Ninth Floor, Golden Square, Bharuch, Gujarat, India - 392001",
    "Silicon Oasis - Industrial Area - Dubai",
    "Southlake, Texas & Seattle Greater area, WA, USA",
  ],
  offices: [
    {
      country: "India",
      role: "Headquarters",
      flagCode: "in",
      address:
        "915, 914, Ninth Floor, Golden Square, Bharuch, Gujarat, India - 392001",
    },
    {
      country: "UAE",
      role: "Dubai Office",
      flagCode: "ae",
      address: "Silicon Oasis - Industrial Area - Dubai",
    },
    {
      country: "USA",
      role: "North America",
      flagCode: "us",
      address: "Southlake, Texas & Seattle Greater area, WA, USA",
    },
  ],
  duns: "860386955",
  cin: "U74999GJ2016PTC092785",
};

export const SOCIAL_LINKS = {
  facebook: "https://facebook.com",
  twitter: "https://twitter.com",
  linkedin: "https://linkedin.com",
  instagram: "https://instagram.com",
};
