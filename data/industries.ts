import { PORTFOLIO_ITEMS, type PortfolioItem } from "./portfolio";

export type IndustryCategory =
  | "Commerce & Consumer"
  | "Enterprise & Industrial"
  | "Public & Regulated";

export interface IndustryServiceLink {
  title: string;
  description: string;
  href: string;
}

export interface IndustryData {
  id: string;
  slug: string;
  title: string;
  category: IndustryCategory;
  tagline: string;
  icon: string;
  coverImage: string;
  shortDescription: string;
  heroDescription: string;
  howWeHelp: string;
  challenges: { title: string; description: string }[];
  aiSolutions: { title: string; description: string; icon: string }[];
  softwareSolutions: { title: string; description: string; icon: string }[];
  services: IndustryServiceLink[];
  benefits: { title: string; description: string }[];
  technologies: string[];
  projectIds: string[];
  featured: boolean;
}

export const INDUSTRY_CATEGORIES: ("All" | IndustryCategory)[] = [
  "All",
  "Commerce & Consumer",
  "Enterprise & Industrial",
  "Public & Regulated",
];

export const INDUSTRIES: IndustryData[] = [
  {
    id: "real-estate",
    slug: "real-estate",
    title: "Real Estate & Property",
    category: "Commerce & Consumer",
    tagline: "From Property Discovery to Digital Closings",
    icon: "Building2",
    coverImage: "/images/case-studies/aalekh-associates-mockup.png",
    shortDescription:
      "Digital property documentation platforms, multi-city rental booking portals, and valuation workflows.",
    heroDescription:
      "Modernize property transactions, legal documentation, and rental booking experiences. From online sale-deed workflows to multi-city apartment reservations, we build dependable PropTech platforms.",
    howWeHelp:
      "Property teams lose days to scattered paperwork, manual verification, and fragmented booking calendars. Techomax engineers unified web platforms that bring document generation, online payments, availability search, and admin oversight into one reliable workflow.",
    challenges: [
      {
        title: "Manual Paperwork & Delays",
        description:
          "Sale deeds, mortgages, and stamp documentation often rely on slow offline forms and physical file handoffs.",
      },
      {
        title: "Fragmented Property Data",
        description:
          "Multi-city listings and availability records across offices quickly fall out of sync without centralized systems.",
      },
      {
        title: "Payment & Status Blind Spots",
        description:
          "Clients and hosts lack clear visibility into reservation confirmations, payment steps, and document readiness.",
      },
    ],
    aiSolutions: [
      {
        title: "Document & Clause Automation",
        description:
          "Smart data validation and structured template generation for property deeds and legal checklists.",
        icon: "Edit3",
      },
      {
        title: "Predictive Pricing Insights",
        description:
          "Data-backed valuation models that assist agents and appraisers with regional market comparables.",
        icon: "TrendingUp",
      },
      {
        title: "Intelligent Lead Qualification",
        description:
          "Automated inquiry routing and buyer intent scoring to connect high-priority prospects with advisors.",
        icon: "UserCheck",
      },
    ],
    softwareSolutions: [
      {
        title: "Digital Documentation Portals",
        description:
          "Online form entry, live document previews, checklist verification, and secure downloadable records.",
        icon: "FileText",
      },
      {
        title: "Property & Rental Booking Engines",
        description:
          "Multi-city availability search, instant reservation flows, and host operations dashboards.",
        icon: "Home",
      },
      {
        title: "Map-First Listing Platforms",
        description:
          "Responsive search interfaces with spatial filtering, saved properties, and direct inquiry capture.",
        icon: "Map",
      },
    ],
    services: [
      {
        title: "Custom Website Development",
        description: "High-speed property portals, booking engines, and admin panels.",
        href: "/services/website-development",
      },
      {
        title: "Product Design & UI/UX",
        description: "Frictionless search, preview, and checkout experiences.",
        href: "/services/product-design",
      },
      {
        title: "Quality Assurance",
        description: "End-to-end validation for payment and document workflows.",
        href: "/services/quality-assurance",
      },
    ],
    benefits: [
      {
        title: "Faster Documentation Cycles",
        description:
          "Replace manual office visits with guided online data entry, document previews, and digital payments.",
      },
      {
        title: "Higher Booking Conversion",
        description:
          "Real-time availability and streamlined mobile-friendly reservation flows keep prospects moving forward.",
      },
    ],
    technologies: ["Laravel", "PHP", "MySQL", "Next.js", "PostgreSQL", "Payment Workflows"],
    projectIds: ["aalekh-associates", "especial-rentals"],
    featured: true,
  },
  {
    id: "ecommerce",
    slug: "retail",
    title: "E-Commerce & Retail",
    category: "Commerce & Consumer",
    tagline: "Direct-to-Consumer Storefronts & On-Demand Delivery",
    icon: "ShoppingBag",
    coverImage: "/images/case-studies/taniic-pets-mockup.png",
    shortDescription:
      "High-converting Shopify, WooCommerce, and multi-app delivery ecosystems built for scale.",
    heroDescription:
      "Launch fast, conversion-focused online stores and full-stack delivery ecosystems. Whether it is a custom Shopify D2C brand, a WooCommerce storefront, or a three-sided mobile delivery app, we engineer retail platforms that convert.",
    howWeHelp:
      "Retailers need more than an attractive catalog—they need fast mobile checkouts, real-time inventory synchronization, bundle builders, and reliable last-mile delivery tracking across web, iOS, and Android.",
    challenges: [
      {
        title: "Mobile Checkout Friction",
        description:
          "Slow product pages and multi-step carts cause high drop-off rates among mobile-first shoppers.",
      },
      {
        title: "Inventory & Delivery Coordination",
        description:
          "Syncing live product availability with delivery slots, drivers, and warehouse stock is complex at scale.",
      },
      {
        title: "Low Average Order Value",
        description:
          "Generic product grids fail to guide customers toward curated bundles, subscriptions, and repeat purchases.",
      },
    ],
    aiSolutions: [
      {
        title: "Personalized Product Discovery",
        description:
          "Smart recommendations and tailored product bundles aligned with shopper preferences.",
        icon: "Star",
      },
      {
        title: "Demand & Stock Forecasting",
        description:
          "Analytics-driven replenishment insights to avoid stockouts on fast-moving SKUs.",
        icon: "TrendingUp",
      },
      {
        title: "AI Shopping Assistants",
        description:
          "Conversational product finders that answer sizing, ingredient, and shipping questions instantly.",
        icon: "MessageSquare",
      },
    ],
    softwareSolutions: [
      {
        title: "Shopify & WooCommerce Stores",
        description:
          "Custom themes, bundle builders, multi-currency checkouts, and retail store locators.",
        icon: "ShoppingCart",
      },
      {
        title: "On-Demand Delivery Ecosystems",
        description:
          "Customer apps, driver GPS apps, and centralized web admin panels for live order fulfillment.",
        icon: "Truck",
      },
      {
        title: "Subscription & Loyalty Workflows",
        description:
          "Recurring order scheduling, smart upsell cart drawers, and customer retention portals.",
        icon: "Package",
      },
    ],
    services: [
      {
        title: "Website Development",
        description: "Shopify, WooCommerce, and headless Next.js storefronts.",
        href: "/services/website-development",
      },
      {
        title: "Mobile App Development",
        description: "Native and cross-platform customer and driver delivery apps.",
        href: "/services/mobile-app-development",
      },
      {
        title: "Product Design & UI/UX",
        description: "Conversion-rate-optimized product and checkout flows.",
        href: "/services/product-design",
      },
    ],
    benefits: [
      {
        title: "Higher Mobile Conversions",
        description:
          "Sub-second storefront performance and streamlined checkout drawers boost completed orders.",
      },
      {
        title: "Unified Order Operations",
        description:
          "Manage inventory, driver assignments, refunds, and payouts from one centralized admin portal.",
      },
    ],
    technologies: ["Shopify", "Liquid", "WooCommerce", "React Native", "Node.js", "REST APIs"],
    projectIds: ["khusal-mobile-selling", "taniic-pets", "mod-fragrances", "modest-beauty", "pitaya-foods"],
    featured: true,
  },
  {
    id: "travel-hospitality",
    slug: "travel-hospitality",
    title: "Travel & Hospitality",
    category: "Commerce & Consumer",
    tagline: "Seamless Bookings, Itineraries & Fleet Operations",
    icon: "Plane",
    coverImage: "/images/case-studies/divya-travels-mockup.png",
    shortDescription:
      "End-to-end travel booking portals, stay marketplaces, and bus & tour management systems.",
    heroDescription:
      "Connect travelers with effortless booking experiences while giving operations teams complete control over itineraries, fleets, and property availability.",
    howWeHelp:
      "Travel businesses juggle third-party booking feeds, multi-city itineraries, corporate transport contracts, and host calendars. Techomax builds unified customer booking portals paired with dedicated firm and admin operations dashboards.",
    challenges: [
      {
        title: "Fragmented Booking Channels",
        description:
          "Customers often have to coordinate flights, hotels, rentals, and ground transport across separate tools.",
      },
      {
        title: "Manual Fleet & Tour Scheduling",
        description:
          "Coordinating corporate staff transport, bus routes, and driver schedules on spreadsheets creates bottlenecks.",
      },
      {
        title: "Peak Season Concurrency",
        description:
          "Holiday rushes demand fast availability search and instant confirmation without downtime.",
      },
    ],
    aiSolutions: [
      {
        title: "Smart Itinerary Assistance",
        description:
          "Conversational trip planners that tailor tour packages to customer dates, group size, and budget.",
        icon: "MessageSquare",
      },
      {
        title: "Dynamic Availability & Pricing",
        description:
          "Automated rate and inventory rules that keep multi-property and tour pricing aligned with demand.",
        icon: "DollarSign",
      },
      {
        title: "Guest Review Intelligence",
        description:
          "Automated feedback categorization to surface service improvements across routes and stays.",
        icon: "Heart",
      },
    ],
    softwareSolutions: [
      {
        title: "Travel & Holiday Booking Portals",
        description:
          "Searchable tour packages, custom itinerary builders, and multi-currency payment workflows.",
        icon: "Globe",
      },
      {
        title: "Stay & Rental Marketplaces",
        description:
          "Map-based discovery, real-time availability calendars, and host CRM dashboards.",
        icon: "Map",
      },
      {
        title: "Bus & Firm Operations Portals",
        description:
          "Authenticated Admin and Firm portals to manage transport fleets, routes, and enquiries.",
        icon: "Navigation",
      },
    ],
    services: [
      {
        title: "Website Development",
        description: "MERN & full-stack travel booking portals and marketplaces.",
        href: "/services/website-development",
      },
      {
        title: "Mobile App Development",
        description: "Traveler booking companions and fleet partner apps.",
        href: "/services/mobile-app-development",
      },
      {
        title: "Quality Assurance",
        description: "Load and booking-flow testing for peak holiday traffic.",
        href: "/services/quality-assurance",
      },
    ],
    benefits: [
      {
        title: "Unified Guest Experience",
        description:
          "Give travelers a single destination to browse stays, customize itineraries, and book with confidence.",
      },
      {
        title: "Organized Fleet & Host Control",
        description:
          "Separate admin and partner portals simplify day-to-day routing, bookings, and customer follow-ups.",
      },
    ],
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "Laravel", "Payment Gateways"],
    projectIds: ["divya-travels-fleet", "aaimark-holidays", "divya-travels", "hipcamp-australia", "especial-rentals"],
    featured: true,
  },
  {
    id: "education",
    slug: "education",
    title: "Education & EdTech",
    category: "Commerce & Consumer",
    tagline: "Hybrid Learning Platforms & School Management Systems",
    icon: "GraduationCap",
    coverImage: "/upload3.jpg",
    shortDescription:
      "Custom e-learning portals, course CMS platforms, and integrated school ERP ecosystems.",
    heroDescription:
      "Empower academies, K-12 schools, and training institutions with digital classrooms, student progress portals, and unified school administration systems.",
    howWeHelp:
      "Educational institutions need technology that works cleanly for teachers, administrators, parents, and students alike. We build custom course CMS platforms, student dashboards, and school management systems that replace manual registers and fee books.",
    challenges: [
      {
        title: "Administrative Overhead",
        description:
          "Attendance, report cards, fee collection, and parent notices consume hours of manual staff effort.",
      },
      {
        title: "Disconnected Learning Tools",
        description:
          "Academies struggle to combine video lessons, study materials, and enrollment payments in one place.",
      },
      {
        title: "Parent-School Communication Gaps",
        description:
          "Without real-time notifications and portals, parents lack timely updates on attendance and grades.",
      },
    ],
    aiSolutions: [
      {
        title: "AI Study & Doubt Assistants",
        description:
          "Contextual tutoring assistants that guide students through curriculum resources between classes.",
        icon: "Bot",
      },
      {
        title: "Adaptive Learning Analytics",
        description:
          "Dashboards highlighting student progress trends and topics requiring instructor attention.",
        icon: "BarChart",
      },
      {
        title: "Automated Assessment Workflows",
        description:
          "Streamlined quiz evaluation and digital report generation for faster academic feedback.",
        icon: "CheckSquare",
      },
    ],
    softwareSolutions: [
      {
        title: "Hybrid E-Learning & Course CMS",
        description:
          "Flexible course publishing, video lesson integration, progress tracking, and online enrollments.",
        icon: "PlayCircle",
      },
      {
        title: "School Management ERP (SIS)",
        description:
          "Centralized student records, digital attendance, online grading, and fee management modules.",
        icon: "Building",
      },
      {
        title: "Parent & Student Portals",
        description:
          "Dedicated notice boards, push notifications, and real-time academic updates.",
        icon: "Smartphone",
      },
    ],
    services: [
      {
        title: "Website Development",
        description: "Custom LMS, student portals, and school ERP web apps.",
        href: "/services/website-development",
      },
      {
        title: "Mobile App Development",
        description: "Parent-teacher communication and mobile learning apps.",
        href: "/services/mobile-app-development",
      },
      {
        title: "AI Solutions",
        description: "Intelligent study assistants and academic analytics.",
        href: "/services/ai-solutions",
      },
    ],
    benefits: [
      {
        title: "Streamlined School Operations",
        description:
          "Eliminate paper registers and unify attendance, grading, and fee collection in one portal.",
      },
      {
        title: "Accessible Hybrid Learning",
        description:
          "Deliver structured video courses and digital resources that scale beyond physical classrooms.",
      },
    ],
    technologies: ["React", "Node.js", "Custom CMS", "Video Streaming", "Push Notifications", "Payment Gateway"],
    projectIds: ["vibration-academy", "atmiya-green-school"],
    featured: true,
  },
  {
    id: "logistics",
    slug: "logistics",
    title: "Logistics & Supply Chain",
    category: "Enterprise & Industrial",
    tagline: "Custom Logistics ERPs & Real-Time Delivery Tracking",
    icon: "Truck",
    coverImage: "/upload6.jpg",
    shortDescription:
      "Enterprise logistics ERPs, inventory synchronization, and GPS-enabled driver delivery apps.",
    heroDescription:
      "Unify warehouse inventory, financial workflows, and last-mile delivery operations in custom-engineered logistics platforms built around your exact dispatch rules.",
    howWeHelp:
      "Off-the-shelf logistics tools rarely match how regional distributors and fleet operators actually run dispatch, billing, and legacy integrations. Techomax designs custom ERPs and GPS-tracked driver apps that eliminate manual data entry.",
    challenges: [
      {
        title: "Siloed Logistics & Finance Data",
        description:
          "Dispatch, warehouse stock, and accounting records living in separate spreadsheets create costly errors.",
      },
      {
        title: "Last-Mile Visibility Gaps",
        description:
          "Coordinators and customers lack live visibility into driver routes, delivery slots, and proof of delivery.",
      },
      {
        title: "Manual Dispatch Coordination",
        description:
          "Assigning orders and reconciling driver payouts manually slows down daily fulfillment.",
      },
    ],
    aiSolutions: [
      {
        title: "Route & Dispatch Optimization",
        description:
          "Intelligent assignment and routing workflows that reduce idle transit time and fuel waste.",
        icon: "Map",
      },
      {
        title: "Demand & Capacity Forecasting",
        description:
          "Operational analytics to anticipate peak shipment windows and warehouse stock needs.",
        icon: "TrendingUp",
      },
      {
        title: "Exception & Delay Alerts",
        description:
          "Automated monitoring to flag overdue deliveries and inventory bottlenecks early.",
        icon: "ShieldAlert",
      },
    ],
    softwareSolutions: [
      {
        title: "Custom Logistics ERP",
        description:
          "Unified inventory, supply chain tracking, financial reporting, and role-based access control.",
        icon: "Database",
      },
      {
        title: "Driver & Field Mobile Apps",
        description:
          "Android and iOS apps with GPS navigation, job acceptance, status updates, and earnings dashboards.",
        icon: "Navigation",
      },
      {
        title: "Legacy System API Bridges",
        description:
          "Secure integrations connecting existing accounting and vendor software into one control tower.",
        icon: "Network",
      },
    ],
    services: [
      {
        title: "Website Development",
        description: "Custom ERP dashboards and dispatch control centers.",
        href: "/services/website-development",
      },
      {
        title: "Mobile App Development",
        description: "GPS-enabled driver and field operations apps.",
        href: "/services/mobile-app-development",
      },
      {
        title: "Digital Transformation",
        description: "Modernizing legacy supply chain and reporting workflows.",
        href: "/services/digital-transformation",
      },
    ],
    benefits: [
      {
        title: "Single Operational Source of Truth",
        description:
          "Connect inventory, finance, and dispatch in one ERP to eliminate duplicate manual entry.",
      },
      {
        title: "Live Fulfillment Accountability",
        description:
          "Track orders from warehouse handoff to doorstep completion with driver mobile workflows.",
      },
    ],
    technologies: ["Node.js", "React", "PostgreSQL", "Android", "iOS", "GPS & Location Services"],
    projectIds: ["vishal-enterprise", "divya-travels-fleet", "qms-inventory", "taniic-pets"],
    featured: true,
  },
  {
    id: "manufacturing",
    slug: "manufacturing",
    title: "Manufacturing & Industrial",
    category: "Enterprise & Industrial",
    tagline: "Batch Traceability, Quality Control & Plant Operations",
    icon: "Factory",
    coverImage: "/upload2.jpg",
    shortDescription:
      "Production batch tracking, quality control workflows, and regulatory compliance web platforms.",
    heroDescription:
      "Digitize plant-floor operations with secure web platforms for batch traceability, raw material tracking, quality assurance inspections, and compliance reporting.",
    howWeHelp:
      "Industrial and specialty chemical manufacturers operate under strict quality and regulatory requirements. Techomax replaces paper batch logs and disconnected QC sheets with role-based operational systems that track every stage from raw material to finished output.",
    challenges: [
      {
        title: "Batch Traceability Gaps",
        description:
          "Tracking raw materials through multi-stage production batches on paper slows audits and root-cause checks.",
      },
      {
        title: "Quality Control Bottlenecks",
        description:
          "Manual QC documentation delays release approvals and increases the risk of compliance errors.",
      },
      {
        title: "Plant-Floor Visibility",
        description:
          "Plant managers and executives lack a real-time view of production stage progress and material waste.",
      },
    ],
    aiSolutions: [
      {
        title: "Automated Quality Inspection",
        description:
          "Computer vision and anomaly detection workflows to flag batch deviations early.",
        icon: "Eye",
      },
      {
        title: "Predictive Maintenance Alerts",
        description:
          "Equipment telemetry analysis to schedule servicing before unplanned downtime occurs.",
        icon: "Wrench",
      },
      {
        title: "Material Yield Optimization",
        description:
          "Production data analytics to identify waste patterns and improve batch consistency.",
        icon: "TrendingUp",
      },
    ],
    softwareSolutions: [
      {
        title: "Production Batch Tracking Systems",
        description:
          "End-to-end traceability of chemical and industrial batches from raw material intake to dispatch.",
        icon: "Database",
      },
      {
        title: "QC & Compliance Reporting Portals",
        description:
          "Automated quality checklists, inspection sign-offs, and audit-ready regulatory reports.",
        icon: "CheckSquare",
      },
      {
        title: "Role-Based Plant Dashboards",
        description:
          "Dedicated operational views for plant managers, QC inspectors, and leadership teams.",
        icon: "Activity",
      },
    ],
    services: [
      {
        title: "Website Development",
        description: "Secure cloud operations and batch tracking web applications.",
        href: "/services/website-development",
      },
      {
        title: "Digital Transformation",
        description: "Replacing paper factory logs with cloud-backed workflows.",
        href: "/services/digital-transformation",
      },
      {
        title: "Quality Assurance",
        description: "Rigorous validation for compliance-critical enterprise systems.",
        href: "/services/quality-assurance",
      },
    ],
    benefits: [
      {
        title: "End-to-End Batch Traceability",
        description:
          "Maintain complete digital records for every production run and quality check.",
      },
      {
        title: "Reduced Production Waste",
        description:
          "Real-time visibility across stages helps teams spot variances early and maintain compliance.",
      },
    ],
    technologies: ["React", "Node.js", "AWS", "Compliance Tracking", "Role-Based Access", "Cloud Backup"],
    projectIds: ["shayona-glass-decor", "vishal-enterprise", "calibration-management", "gayatri-solar", "aspino-speciality-chemicals"],
    featured: true,
  },
  {
    id: "saas",
    slug: "saas",
    title: "Technology & SaaS",
    category: "Enterprise & Industrial",
    tagline: "Multi-Tenant SaaS, Cloud Portals & AI Workflow Platforms",
    icon: "Layers",
    coverImage: "/images/case-studies/digirdp-cloud.png",
    shortDescription:
      "Cloud provisioning platforms, AI-enabled CRM workflows, multi-vendor marketplaces, and ERP portals.",
    heroDescription:
      "Partner with an engineering team that builds production SaaS products—from instant cloud infrastructure provisioning and AI CRM workflows to multi-vendor digital marketplaces.",
    howWeHelp:
      "Software and cloud companies need clean architecture, fast page speeds, automated provisioning, and flexible monetization. Techomax builds Next.js, React, Node.js, and MERN applications designed for reliability and self-serve growth.",
    challenges: [
      {
        title: "Complex Self-Serve Provisioning",
        description:
          "Manual plan configuration and onboarding slow down conversion for cloud and SaaS buyers.",
      },
      {
        title: "Multi-Party Marketplace Payouts",
        description:
          "Digital marketplaces require secure asset delivery, escrow workflows, and automated vendor splits.",
      },
      {
        title: "Disconnected CRM & Operations",
        description:
          "Growing SaaS teams need centralized lead tracking, analytics, and automated internal workflows.",
      },
    ],
    aiSolutions: [
      {
        title: "AI Workflow & CRM Automation",
        description:
          "Embedded intelligent automation for lead routing, ticket triage, and operational summaries.",
        icon: "Sparkles",
      },
      {
        title: "Smart Search & Discovery",
        description:
          "Filter-rich search architectures across large software catalogs and knowledge bases.",
        icon: "Code",
      },
      {
        title: "Conversational Product Copilots",
        description:
          "Custom LLM assistants embedded into enterprise SaaS dashboards.",
        icon: "Bot",
      },
    ],
    softwareSolutions: [
      {
        title: "Cloud & VPS Provisioning Portals",
        description:
          "Interactive server configurators, real-time pricing, and automated deployment workflows.",
        icon: "Server",
      },
      {
        title: "Multi-Vendor Digital Marketplaces",
        description:
          "Seller dashboards, Stripe Connect escrow payouts, and secure digital asset delivery.",
        icon: "Layers",
      },
      {
        title: "Enterprise CRM & ERP Web Platforms",
        description:
          "MERN and Next.js platforms with granular RBAC, analytics reporting, and REST APIs.",
        icon: "Database",
      },
    ],
    services: [
      {
        title: "Website Development",
        description: "Next.js, MERN, and multi-tenant SaaS web engineering.",
        href: "/services/website-development",
      },
      {
        title: "AI Solutions",
        description: "Embedded AI workflows, copilots, and intelligent automation.",
        href: "/services/ai-solutions",
      },
      {
        title: "Product Design & UI/UX",
        description: "SaaS dashboards, configurators, and conversion landing pages.",
        href: "/services/product-design",
      },
    ],
    benefits: [
      {
        title: "High Core Web Vitals & Speed",
        description:
          "Modern React and Next.js architectures deliver sub-second navigation and strong organic SEO.",
      },
      {
        title: "Automated Revenue Operations",
        description:
          "Self-serve configurators, Stripe Connect payouts, and CRM integrations scale without manual ops.",
      },
    ],
    technologies: ["Next.js", "React.js", "Node.js", "MongoDB", "Stripe Connect", "AWS S3"],
    projectIds: ["digirdp-cloud", "iamai-platform", "projectshelve", "foxerp-business"],
    featured: true,
  },
  {
    id: "fintech",
    slug: "fintech",
    title: "FinTech & Banking",
    category: "Public & Regulated",
    tagline: "Card Issuing, Payment Processing & Enterprise Security",
    icon: "Landmark",
    coverImage: "/images/case-studies/marqeta-fintech.png",
    shortDescription:
      "Secure payment processing backends, card issuing workflows, and high-availability financial APIs.",
    heroDescription:
      "Build dependable financial software with strict access controls, real-time transaction workflows, and resilient API architectures engineered for enterprise security.",
    howWeHelp:
      "Financial platforms cannot afford brittle payment logic or slow authorization paths. Techomax engineers clean backend APIs, card program management portals, and automated spend-control workflows built around security and uptime.",
    challenges: [
      {
        title: "Real-Time Transaction Reliability",
        description:
          "Payment authorization and card-issuing workflows demand low latency and consistent audit trails.",
      },
      {
        title: "Security & Access Governance",
        description:
          "Financial data requires strict authentication, encryption, and role-based administrative controls.",
      },
      {
        title: "Program Management Complexity",
        description:
          "Enterprise clients need clear dashboards to configure spend rules and monitor settlement metrics.",
      },
    ],
    aiSolutions: [
      {
        title: "Transaction Anomaly Detection",
        description:
          "Automated monitoring models to flag unusual payment patterns and protect account integrity.",
        icon: "Shield",
      },
      {
        title: "Automated Risk & Underwriting Support",
        description:
          "Structured data scoring workflows to accelerate financial review cycles.",
        icon: "CheckSquare",
      },
      {
        title: "Financial Analytics Assistants",
        description:
          "Natural-language reporting tools for exploring transaction trends and program spend.",
        icon: "PieChart",
      },
    ],
    softwareSolutions: [
      {
        title: "Card Issuing & Payment APIs",
        description:
          "Developer-friendly REST APIs supporting virtual/physical card workflows and dynamic spend controls.",
        icon: "CreditCard",
      },
      {
        title: "Enterprise Program Dashboards",
        description:
          "Real-time analytics, settlement visibility, and user permission controls for finance teams.",
        icon: "BarChart",
      },
      {
        title: "Secure Payment Gateways",
        description:
          "Multi-currency checkout integrations and compliant payment reconciliation pipelines.",
        icon: "Shield",
      },
    ],
    services: [
      {
        title: "Website Development",
        description: "Secure backend architectures, REST APIs, and admin portals.",
        href: "/services/website-development",
      },
      {
        title: "Quality Assurance",
        description: "Regression, security, and API reliability testing.",
        href: "/services/quality-assurance",
      },
      {
        title: "AI Solutions",
        description: "Anomaly detection and intelligent financial automation.",
        href: "/services/ai-solutions",
      },
    ],
    benefits: [
      {
        title: "High-Availability Execution",
        description:
          "Resilient APIs and strict QA processes keep critical payment flows dependable under load.",
      },
      {
        title: "Clear Financial Visibility",
        description:
          "Unified dashboards give enterprise operators immediate insight into spend and authorizations.",
      },
    ],
    technologies: ["Laravel", "PHP", "MySQL", "REST APIs", "Payment Processing", "Enterprise Security"],
    projectIds: ["marqeta-fintech"],
    featured: false,
  },
  {
    id: "government",
    slug: "government",
    title: "Government & Public Sector",
    category: "Public & Regulated",
    tagline: "Transparent Citizen Services & Digital Administration",
    icon: "ShieldCheck",
    coverImage: "/images/case-studies/e-sankalan-mockup.png",
    shortDescription:
      "E-governance web portals, district visitor management systems, and paperless workflow automation.",
    heroDescription:
      "Modernize public administration with transparent, accessible e-governance platforms and digital visitor management systems built for reliability and accountability.",
    howWeHelp:
      "Public offices often manage thousands of citizen visits and administrative records in physical registers. Techomax builds intuitive web portals that digitize visitor check-ins, appointment tracking, and departmental reporting.",
    challenges: [
      {
        title: "Physical Register Bottlenecks",
        description:
          "Paper visitor books make searching historical records, tracking appointments, and auditing slow.",
      },
      {
        title: "Citizen Queue Wait Times",
        description:
          "Manual verification at government offices creates long queues and administrative delays.",
      },
      {
        title: "Delayed Daily Reporting",
        description:
          "Compiling daily visit logs and operational summaries manually consumes valuable staff time.",
      },
    ],
    aiSolutions: [
      {
        title: "Document Digitization & Search",
        description:
          "OCR and structured indexing to convert legacy paper records into searchable digital archives.",
        icon: "FileText",
      },
      {
        title: "Multilingual Citizen Assistance",
        description:
          "Guided self-service assistants that help citizens prepare checklists before office visits.",
        icon: "MessageSquare",
      },
      {
        title: "Operational Queue Analytics",
        description:
          "Visit volume insights that help district offices plan counter staffing during peak hours.",
        icon: "BarChart",
      },
    ],
    softwareSolutions: [
      {
        title: "Visitor Management Systems (VMS)",
        description:
          "Digital visitor registration, appointment tracking, secure admin authentication, and visit history.",
        icon: "UserCheck",
      },
      {
        title: "E-Governance Citizen Portals",
        description:
          "Responsive web platforms simplifying public service access and administrative workflows.",
        icon: "Globe",
      },
      {
        title: "Automated Administrative Reporting",
        description:
          "Instant daily and monthly audit logs replacing manual register compilation.",
        icon: "Database",
      },
    ],
    services: [
      {
        title: "Website Development",
        description: "Accessible e-governance portals and admin dashboards.",
        href: "/services/website-development",
      },
      {
        title: "Digital Transformation",
        description: "Transitioning paper-heavy offices to structured digital systems.",
        href: "/services/digital-transformation",
      },
      {
        title: "Quality Assurance",
        description: "Reliability, security, and cross-browser accessibility testing.",
        href: "/services/quality-assurance",
      },
    ],
    benefits: [
      {
        title: "Faster Citizen Processing",
        description:
          "Digital check-in and appointment verification dramatically reduce office wait times.",
      },
      {
        title: "Transparent Audit Records",
        description:
          "Structured databases ensure accurate, searchable records aligned with Digital India goals.",
      },
    ],
    technologies: ["Custom Web Application", "Database Management", "Authentication", "Admin Dashboard", "Reporting"],
    projectIds: ["e-sankalan-vms"],
    featured: false,
  },
  {
    id: "automotive",
    slug: "automotive",
    title: "Automotive & Mobility",
    category: "Enterprise & Industrial",
    tagline: "Electric Mobility Showcases, Configurators & Dealer Portals",
    icon: "Car",
    coverImage: "/images/case-studies/silence-eco.png",
    shortDescription:
      "Interactive EV & vehicle showcases, specification comparisons, dealer locators, and test-ride booking.",
    heroDescription:
      "Accelerate digital engagement for automotive and clean-mobility brands with interactive vehicle configurators, dealer locators, and localized test-ride booking platforms.",
    howWeHelp:
      "Modern vehicle buyers research specs, compare models, and locate nearby dealers online before ever stepping into a showroom. Techomax builds high-speed multilingual web platforms that turn digital exploration into qualified test-ride leads.",
    challenges: [
      {
        title: "Static Specification Sheets",
        description:
          "PDF brochures fail to communicate electric vehicle range, battery specs, and trim comparisons interactively.",
      },
      {
        title: "Dealer Network Disconnect",
        description:
          "Prospective buyers struggle to locate regional dealers and schedule test rides smoothly.",
      },
      {
        title: "Multi-Market Localization",
        description:
          "Automotive brands operating across regions need fast, consistent multilingual experiences.",
      },
    ],
    aiSolutions: [
      {
        title: "Guided Vehicle Selection",
        description:
          "Interactive recommendation flows matching commute distance and usage needs to ideal vehicle models.",
        icon: "Sparkles",
      },
      {
        title: "Dealer Lead Routing",
        description:
          "Automated matching of test-ride requests to the closest active showroom.",
        icon: "Map",
      },
      {
        title: "Service Interval Reminders",
        description:
          "Smart maintenance notifications integrated into connected ownership portals.",
        icon: "Wrench",
      },
    ],
    softwareSolutions: [
      {
        title: "Interactive Vehicle Configurators",
        description:
          "Responsive model showcases with side-by-side specification comparison and smooth UI motion.",
        icon: "Layout",
      },
      {
        title: "Dealer Locator & Test-Ride Flows",
        description:
          "Location-based dealer discovery paired with streamlined booking and CRM capture.",
        icon: "Navigation",
      },
      {
        title: "Multilingual Brand Platforms",
        description:
          "High-performance React and Next.js websites tailored for regional European and global markets.",
        icon: "Globe",
      },
    ],
    services: [
      {
        title: "Website Development",
        description: "High-speed React & Next.js automotive brand platforms.",
        href: "/services/website-development",
      },
      {
        title: "Product Design & UI/UX",
        description: "Interactive configurators and comparison experiences.",
        href: "/services/product-design",
      },
      {
        title: "Mobile App Development",
        description: "Connected mobility and companion driver apps.",
        href: "/services/mobile-app-development",
      },
    ],
    benefits: [
      {
        title: "Higher Test-Ride Conversions",
        description:
          "Interactive comparisons and seamless dealer booking turn research traffic into showroom visits.",
      },
      {
        title: "High Performance Across Markets",
        description:
          "Optimized frontend architectures keep media-rich vehicle pages fast on mobile and desktop.",
      },
    ],
    technologies: ["React.js", "Next.js", "Node.js", "REST APIs", "Interactive UI"],
    projectIds: ["silence-eco"],
    featured: false,
  },
  {
    id: "business-services",
    slug: "business-services",
    title: "Business & Professional Services",
    category: "Enterprise & Industrial",
    tagline: "Conversion Websites, ERP Portals & Client Workflows",
    icon: "Briefcase",
    coverImage: "/digital-marketing-laptop.png",
    shortDescription:
      "Growth-focused corporate web platforms, B2B lead funnels, and digital client service portals.",
    heroDescription:
      "Equip advisory firms, B2B software vendors, and service businesses with SEO-engineered web platforms, demo pipelines, and digitized client service workflows.",
    howWeHelp:
      "Professional and B2B service firms depend on trust, organic search visibility, and frictionless client onboarding. Techomax builds fast, conversion-focused websites and secure client portals integrated directly with CRM and payment workflows.",
    challenges: [
      {
        title: "Low Search & Funnel Conversion",
        description:
          "Outdated corporate sites with weak technical SEO struggle to capture and qualify B2B leads.",
      },
      {
        title: "Manual Client Onboarding",
        description:
          "Collecting client forms, checklists, and service approvals over email creates avoidable delays.",
      },
      {
        title: "Fragmented Analytics Visibility",
        description:
          "Marketing and sales teams lack clear attribution between landing pages, demo bookings, and CRM.",
      },
    ],
    aiSolutions: [
      {
        title: "AI Lead Qualification Bots",
        description:
          "24/7 conversational intake that captures project scope and routes inquiries to the right specialist.",
        icon: "MessageSquare",
      },
      {
        title: "Content & SEO Intelligence",
        description:
          "Structured metadata and search performance workflows to grow high-intent organic traffic.",
        icon: "TrendingUp",
      },
      {
        title: "Document & Checklist Automation",
        description:
          "Automated client intake forms and validation rules for service engagements.",
        icon: "FileText",
      },
    ],
    softwareSolutions: [
      {
        title: "B2B Lead & Demo Portals",
        description:
          "Conversion-optimized product breakdowns, automated demo scheduling, and CRM integrations.",
        icon: "Layout",
      },
      {
        title: "SEO-Architected Corporate Platforms",
        description:
          "Lightweight Next.js and WordPress platforms with dynamic sitemaps and analytics tracking.",
        icon: "Globe",
      },
      {
        title: "Client Documentation & Payment Portals",
        description:
          "Authenticated client portals for submitting forms, previewing records, and completing payments.",
        icon: "Briefcase",
      },
    ],
    services: [
      {
        title: "Website Development",
        description: "Next.js, WordPress, and custom client portal engineering.",
        href: "/services/website-development",
      },
      {
        title: "Product Design & UI/UX",
        description: "High-converting landing pages and client dashboards.",
        href: "/services/product-design",
      },
      {
        title: "Quality Assurance",
        description: "Cross-device testing, performance, and SEO verification.",
        href: "/services/quality-assurance",
      },
    ],
    benefits: [
      {
        title: "Stronger B2B Lead Generation",
        description:
          "Technical SEO, fast page loads, and clear demo funnels drive higher qualified inquiries.",
      },
      {
        title: "Streamlined Client Delivery",
        description:
          "Move intake forms, document previews, and billing online to save team and client time.",
      },
    ],
    technologies: ["Next.js", "WordPress", "PHP", "SEO Architecture", "CRM Integration", "Analytics"],
    projectIds: ["digidrp", "foxerp-business", "aalekh-associates"],
    featured: false,
  },
  {
    id: "healthcare",
    slug: "healthcare",
    title: "Healthcare & Wellness",
    category: "Public & Regulated",
    tagline: "Telehealth Platforms, Patient Portals & Clinical Workflows",
    icon: "HeartPulse",
    coverImage: "/images/case-studies/wellmi-mobile-ui.jpg",
    shortDescription:
      "Patient portals, appointment & telehealth apps, and compliant digital health systems.",
    heroDescription:
      "Design and engineer reliable digital health applications—from secure patient appointment portals and telemedicine experiences to clinic workflow automation.",
    howWeHelp:
      "Healthcare and wellness providers need intuitive, reliable interfaces for patients alongside strict access controls for clinical staff. Techomax applies its full-stack web, mobile, QA, and AI engineering capabilities to build secure health platforms.",
    challenges: [
      {
        title: "Disconnected Patient Touchpoints",
        description:
          "Appointment scheduling, consultation follow-ups, and records often live across separate tools.",
      },
      {
        title: "Administrative Staff Overload",
        description:
          "Manual intake forms and appointment reminders take time away from patient care.",
      },
      {
        title: "Data Privacy & Access Control",
        description:
          "Health platforms require strong authentication, auditability, and strict role-based permissions.",
      },
    ],
    aiSolutions: [
      {
        title: "Patient Intake & Triage Assistants",
        description:
          "Guided conversational assistants for appointment scheduling and pre-visit questionnaires.",
        icon: "MessageSquare",
      },
      {
        title: "Clinical Summary Support",
        description:
          "Structured workflow tools that organize intake notes and follow-up checklists for care teams.",
        icon: "FileText",
      },
      {
        title: "Predictive Scheduling Insights",
        description:
          "Analytics to reduce missed appointments and balance practitioner availability.",
        icon: "Activity",
      },
    ],
    softwareSolutions: [
      {
        title: "Telemedicine & Video Platforms",
        description:
          "Responsive web and mobile consultation experiences with appointment and reminder workflows.",
        icon: "Video",
      },
      {
        title: "Patient & Wellness Portals",
        description:
          "Mobile-first apps for booking sessions, accessing visit summaries, and managing memberships.",
        icon: "Smartphone",
      },
      {
        title: "Clinic & EHR Management Systems",
        description:
          "Role-based clinical administration, billing workflows, and structured patient records.",
        icon: "Building",
      },
    ],
    services: [
      {
        title: "Mobile App Development",
        description: "iOS, Android, and cross-platform patient and wellness apps.",
        href: "/services/mobile-app-development",
      },
      {
        title: "Website Development",
        description: "Secure patient portals and clinic administration systems.",
        href: "/services/website-development",
      },
      {
        title: "Quality Assurance",
        description: "Security, usability, and reliability testing across devices.",
        href: "/services/quality-assurance",
      },
    ],
    benefits: [
      {
        title: "Simpler Patient Access",
        description:
          "Streamlined booking and portal experiences make care easier to schedule and follow.",
      },
      {
        title: "Reduced Clinic Admin Load",
        description:
          "Digital intake and unified scheduling free staff to focus on patient service.",
      },
    ],
    technologies: ["React Native", "Next.js", "Node.js", "PostgreSQL", "AWS", "Role-Based Auth"],
    projectIds: ["qms-inventory", "wellmi-mobile-app"],
    featured: false,
  },
];

export function getIndustryProjects(industry: IndustryData): PortfolioItem[] {
  if (!industry.projectIds.length) return [];
  const byId = new Map(PORTFOLIO_ITEMS.map((item) => [item.id, item]));
  return industry.projectIds
    .map((id) => byId.get(id))
    .filter((item): item is PortfolioItem => Boolean(item));
}

export function getIndustryBySlug(slug: string): IndustryData | undefined {
  return INDUSTRIES.find((industry) => industry.slug === slug);
}
