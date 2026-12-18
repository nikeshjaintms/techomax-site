import { ReactNode } from "react";

export interface NavLink {
  name: string;
  href: string;
  hasDropdown?: boolean;
}

export interface MetaTagProps {
  title: string;
  description: string;
  keywords?: string[];
  canonicalUrl?: string;
  ogImage?: string;
}

export interface SectionTitleProps {
  title: string | ReactNode;
  subtitle?: string;
  description?: string | ReactNode;
  align?: "left" | "center" | "right";
  className?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar?: string;
  rating?: number;
}
