export interface ServiceCategory {
  id: string;
  title: string;
  slug: string;
  subtitle: string;
  description: string;
  icon?: string;
  features: string[];
  benefits?: string[];
  technologies?: string[];
  gradient?: string;
}

export interface ServiceDetail {
  id: string;
  title: string;
  slug: string;
  heroSubtitle: string;
  heroDescription: string;
  overview: string;
  capabilities: {
    title: string;
    description: string;
    icon?: string;
  }[];
  process: {
    step: string;
    title: string;
    description: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}
