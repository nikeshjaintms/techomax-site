import { ServiceCategory } from "@/types";

export const SERVICES_DATA: ServiceCategory[] = [
  {
    id: "web-development",
    title: "Web Development",
    slug: "website-development",
    subtitle: "Custom websites & web applications",
    description:
      "Custom websites and web applications built for performance, scalability, usability, and business growth.",
    features: [
      "Responsive Website Engineering",
      "Enterprise Web & Cloud SaaS",
      "High-Performance CMS Development",
      "Secure API & Backend Systems",
    ],
    benefits: [
      "High-conversion enterprise web portals",
      "Seamless integrations with third-party tools",
      "Scalable infrastructure designed for business growth",
    ],
    gradient: "from-[#2F6BFF] to-[#6EA8FF]",
  },
  {
    id: "mobile-app-development",
    title: "Mobile App Development",
    slug: "mobile-app-development",
    subtitle: "iOS, Android & Cross-Platform",
    description:
      "High-performance mobile applications for iOS, Android, and cross-platform environments.",
    features: [
      "Custom iOS App Development",
      "Scalable Android Applications",
      "Cross-Platform Architecture",
      "Progressive Web Apps (PWA)",
    ],
    benefits: [
      "Smooth performance and intuitive user experiences",
      "Consistent experiences across multiple platforms",
      "Fast, responsive applications optimized for all devices",
    ],
    gradient: "from-[#123B8F] to-[#2F6BFF]",
  },
  {
    id: "product-design",
    title: "Product Design",
    slug: "product-design",
    subtitle: "Human-Centric UI/UX",
    description:
      "User-focused UI/UX and product design that combines intuitive experiences with strong visual systems.",
    features: [
      "User Research & Wireframing",
      "Intuitive UI/UX Design",
      "Interactive Prototyping",
      "Enterprise Design Systems",
    ],
    benefits: [
      "Engaging user experiences that drive conversion",
      "Visual clarity aligned with business objectives",
      "Responsive designs that work across all platforms",
    ],
    gradient: "from-[#081C46] to-[#123B8F]",
  },
  {
    id: "quality-assurance",
    title: "QA & Testing",
    slug: "quality-assurance",
    subtitle: "Comprehensive Software Testing",
    description:
      "Comprehensive software testing focused on functionality, usability, performance, compatibility, and reliability.",
    features: [
      "Functional & Usability Testing",
      "Performance & API Testing",
      "Detailed Manual Testing",
      "Automated Testing Workflows",
    ],
    benefits: [
      "Identify and resolve functional and UI issues",
      "Ensure applications remain stable under workloads",
      "Improve testing efficiency and release confidence",
    ],
    gradient: "from-[#FF8C2A] to-[#FFB347]",
  },
];
