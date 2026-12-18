import { TechnologyCategory } from "@/types";

export const TECHNOLOGY_DATA: TechnologyCategory[] = [
  {
    id: "frontend-technologies",
    title: "Frontend Technologies",
    subtitle: "Modern User Interfaces",
    description: "Responsive, ultra-fast, and accessible frontend architectures.",
    technologies: [
      { id: "react", name: "React.js", category: "Frontend", description: "Build scalable and interactive web applications using reusable components." },
      { id: "vue", name: "Vue.js", category: "Frontend", description: "Progressive JavaScript framework for building modern user interfaces." },
      { id: "angular", name: "Angular.js", category: "Frontend", description: "Robust structural framework for dynamic single-page web apps." },
      { id: "javascript", name: "JavaScript", category: "Frontend", description: "Versatile scripting language for interactive web experiences." },
      { id: "html5", name: "HTML5", category: "Frontend", description: "Standard markup language for creating web pages and applications." },
      { id: "css3", name: "CSS3", category: "Frontend", description: "Style sheet language used for describing the presentation of documents." },
    ],
  },
  {
    id: "backend-technologies",
    title: "Backend Technologies",
    subtitle: "Scalable Infrastructure",
    description: "High-throughput APIs and robust backend logic.",
    technologies: [
      { id: "nodejs", name: "Node.js", category: "Backend", description: "Develop scalable and high-performance backend applications." },
      { id: "python", name: "Python", category: "Backend", description: "Build versatile web, automation, data-driven software solutions." },
      { id: "java", name: "Java", category: "Backend", description: "Robust and secure backend logic for enterprise-scale applications." },
      { id: "laravel", name: "Laravel", category: "Backend", description: "Elegant PHP web framework for building modern backend systems." },
      { id: "codeigniter", name: "CodeIgniter", category: "Backend", description: "Powerful PHP framework with a very small footprint." },
      { id: "aspnet", name: ".NET / ASP.NET", category: "Backend", description: "Framework for building secure, robust web apps and services." },
    ],
  },
  {
    id: "database-technologies",
    title: "Database Technologies",
    subtitle: "Reliable Data Management",
    description: "Secure and scalable database solutions for modern applications.",
    technologies: [
      { id: "mysql", name: "MySQL", category: "Database", description: "Reliable relational database management system for structured data." },
      { id: "mongodb", name: "MongoDB", category: "Database", description: "Flexible NoSQL document database for modern, scalable applications." },
      { id: "postgresql", name: "PostgreSQL", category: "Database", description: "Advanced open-source relational database with strong reliability." },
      { id: "firebase", name: "Firebase", category: "Database", description: "Real-time database platform for rapid app development." },
    ],
  },
  {
    id: "mobile-development",
    title: "Mobile Technologies",
    subtitle: "Native & Cross-Platform",
    description: "High-performance frameworks for mobile application development.",
    technologies: [
      { id: "ios", name: "iOS", category: "Mobile", description: "Native development for Apple's high-performance ecosystem." },
      { id: "android", name: "Android", category: "Mobile", description: "Scalable native app development for Android devices." },
      { id: "flutter", name: "Flutter", category: "Mobile", description: "UI toolkit for building natively compiled cross-platform apps." },
    ],
  },
  {
    id: "cloud-technologies",
    title: "Cloud Technologies",
    subtitle: "Scalable Deployment",
    description: "Reliable cloud infrastructure for deployment and hosting.",
    technologies: [
      { id: "aws", name: "Amazon Web Services (AWS)", category: "Cloud", description: "Comprehensive cloud platform for scalable infrastructure." },
      { id: "gcp", name: "Google Cloud Platform (GCP)", category: "Cloud", description: "Suite of cloud computing services for enterprise solutions." },
    ],
  },
];
