export interface PortfolioItem {
  id: string;
  title: string;
  client?: string;
  industry: string;
  category: string;
  categories?: string[];
  image: string; // Fallback / thumbnail
  heroVisual?: {
    type: "browser" | "mobile" | "composition-dual-browser" | "composition-taniic" | "image";
    source: any;
  };
  supportingVisuals?: {
    title: string;
    description?: string;
    image: string;
    type: "browser" | "mobile" | "image";
  }[];
  customImages?: string[];
  description: string;
  featured?: boolean;
  technologies?: string[];
  features?: string[];
  highlights?: string[];
  workflow?: string[];
  challenges?: { title: string; description: string }[];
  impact?: string;
  role?: string;
  liveLink?: string;
  metrics?: { label: string; value: string }[];
}

export const PORTFOLIO_CATEGORIES = [
  "All",
  "Website",
  "Mobile App",
  "Figma Design",
  "CRM & ERP Systems",
  "E-Commerce",
  "AI & SaaS"
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "shayona-glass-decor",
    title: "Shayona Glass Decor – Glass Decor & Printing ERP Management System",
    client: "Shayona Glass Decor",
    industry: "Glass Decor & Printing",
    category: "CRM & ERP Systems",
    categories: ["CRM & ERP Systems"],
    featured: true,
    image: "/images/case-studies/shayona-glass-erp.jpg",
    description: "A comprehensive, full-stack ERP system developed for the glass decor and printing industry. It centralizes inventory management, coating and printing production planning, stock tracking, dispatch, employee payroll, and business operations within a single platform.",
    technologies: [
      "React.js",
      "Vite",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "REST APIs",
      "JWT",
      "CASL",
      "Google Vision OCR",
      "ExcelJS",
      "XLSX"
    ],
    features: [
      "Dashboard: Centralized business overview and operational statistics.",
      "Master Management: Companies, brands, bottles, variants, coating shades, printing colors, and packaging specifications.",
      "Inventory Management: Incoming bottles, washing, live stock, connected bottles, and historical stock tracking.",
      "Production Management: Lacquer, coating, and printing production planning with automated stock calculations.",
      "Dispatch Management: Ready-to-Dispatch, delivery challans, pending quantities, and stock deductions.",
      "Payroll Management: Employee records, attendance, salary calculations, deductions, and payroll processing (included in project scope; specific implemented features have not been verified).",
      "Excel Integration: Bulk data import, validation, and formatted Excel report generation.",
      "User Management: Secure authentication, role-based access control, and permission management.",
      "Performance Optimization: API optimization, database query reduction, caching, pagination, and concurrent request management."
    ],
    highlights: [
      "End-to-end manufacturing workflow from incoming bottles to final dispatch.",
      "Automated inventory tracking, production planning, and stock reconciliation.",
      "Dynamic role-based permissions and secure data management.",
      "Advanced caching, database optimization, and concurrent request handling.",
      "Printing Plan Export response time reduced by approximately 86%."
    ],
    workflow: [
      "1. Master & Incoming Intake: Configure companies, brands, bottle variants, coating shades, and printing colors while logging incoming and washed bottle stock.",
      "2. Production & Stock Reconciliation: Plan lacquer, coating, and printing runs with automated stock calculations and real-time inventory reconciliation.",
      "3. Dispatch & Reporting: Track Ready-to-Dispatch items, issue delivery challans with automated stock deductions, and export high-speed Excel printing plans."
    ],
    challenges: [
      {
        title: "Manual Manufacturing Workflows",
        description: "End-to-end operations from incoming bottles to final dispatch needed to be digitized to minimize manual work."
      },
      {
        title: "Inventory & Stock Accuracy",
        description: "Coordinating washing, live stock, connected bottles, historical stock, and pending dispatch quantities required automated reconciliation."
      },
      {
        title: "Heavy Query & Export Load",
        description: "Large production datasets and Excel printing plan exports demanded database query reduction, caching, and concurrent request handling."
      },
      {
        title: "Granular Role Permissions",
        description: "Securing operational data across departments required dynamic role-based access control and authentication."
      }
    ],
    impact: "Digitized manufacturing operations from incoming bottles to final dispatch, minimizing manual work, improving inventory accuracy, and streamlining production planning, stock reconciliation, payroll scope, and business management through a centralized ERP platform. Advanced caching, database optimization, and concurrent request handling reduced Printing Plan Export response time by approximately 86%.",
    role: "Full-Stack MERN Development • ERP System Architecture • Inventory & Production Workflows • JWT & CASL RBAC • ExcelJS/XLSX & Google Vision OCR • Performance Optimization",
    metrics: [
      { label: "Printing Plan Export", value: "~86% Faster" },
      { label: "Core ERP Modules", value: "9" },
      { label: "Workflow Coverage", value: "End-to-End" }
    ]
  },
  {
    id: "khusal-mobile-selling",
    title: "Kusal Mobile Selling – Mobile Sales & Stock Management App",
    client: "Kusal Mobile Selling",
    industry: "Mobile Sales & Distribution",
    category: "Mobile App",
    categories: ["Mobile App", "CRM & ERP Systems"],
    featured: true,
    image: "/images/case-studies/khusal-mobile-selling.jpg",
    description: "Mobile sales management application featuring live stock tracking, on-the-spot invoice generation, sales and order management, issue/return tracking, and cash collection management.",
    technologies: [
      "Mobile Application",
      "Live Stock Sync",
      "On-the-Spot Invoicing",
      "Order Management",
      "Issue/Return Tracking",
      "Cash Collection",
      "REST APIs"
    ],
    features: [
      "Live Stock Tracking: Real-time inventory visibility across mobile devices for accurate on-field order commitments.",
      "On-the-Spot Invoice Generation: Instant digital billing and invoice generation directly during customer visits.",
      "Sales & Order Management: End-to-end mobile order capture, sales tracking, and fulfillment updates.",
      "Issue & Return Tracking: Structured logging and tracking of product issues, returns, and adjustments.",
      "Cash Collection Management: Real-time recording and reconciliation of field cash collections."
    ],
    highlights: [
      "Real-time mobile stock tracking across field sales operations.",
      "Instant on-the-spot invoice generation at customer locations.",
      "Unified sales, order, issue/return, and cash collection tracking."
    ],
    workflow: [
      "1. Live Stock Verification: Field representatives check live product stock availability directly on mobile.",
      "2. Order & On-the-Spot Invoicing: Capture sales orders, process any issues or returns, and generate instant invoices.",
      "3. Cash Collection & Sync: Record field cash collections for streamlined daily reconciliation."
    ],
    challenges: [
      {
        title: "Outdated Stock Visibility",
        description: "Sales representatives lacked live stock numbers while closing orders in the field."
      },
      {
        title: "Manual Field Billing",
        description: "Paper-based invoicing slowed down customer handoffs and introduced billing errors."
      },
      {
        title: "Issue & Return Tracking",
        description: "Tracking product issues and returns manually made inventory reconciliation unreliable."
      },
      {
        title: "Cash Collection Reconciliation",
        description: "Daily field cash collections needed accurate digital logging tied to sales orders."
      }
    ],
    impact: "Streamlined mobile field sales operations by unifying live stock tracking, on-the-spot invoice generation, sales and order management, issue/return tracking, and cash collection management in one mobile application.",
    role: "Mobile App Development • UI/UX Design • Live Inventory & Order Workflows • Invoicing & Cash Collection System",
    metrics: [
      { label: "Core Workflows", value: "5 Modules" },
      { label: "Billing Mode", value: "On-the-Spot" },
      { label: "Stock Visibility", value: "Live Sync" }
    ]
  },
  {
    id: "vishal-enterprise",
    title: "Vishal Fabrication ERP – Fabrication & Engineering Operations ERP",
    client: "Vishal Fabrication",
    industry: "Fabrication, Engineering & Manufacturing",
    category: "CRM & ERP Systems",
    categories: ["CRM & ERP Systems"],
    featured: true,
    image: "/upload6.jpg",
    description: "A comprehensive, customized ERP solution developed to streamline and manage end-to-end fabrication and engineering operations—covering structural and piping project management, Material Take-Off (MTO), procurement workflows, material inventory, production, QA/QC inspections, and payroll.",
    technologies: [
      "Custom ERP",
      "Structural & Piping MTO",
      "Procurement Workflows",
      "Inventory & Allocation",
      "QA/QC & Inspection",
      "Payroll Management",
      "Role-Based Access"
    ],
    features: [
      "Structural & Piping Project Management: Centralized tracking and execution control for fabrication structures and piping projects.",
      "MTO & Procurement Workflows: Material Take-Off (MTO), material requisitions, purchase requests, purchase orders, and procurement tracking.",
      "Material Inventory & Allocation: Stock tracking, material inward and outward records, and project-wise material allocation.",
      "Production, QC/QA & Inspection: Management of production activities, quality control (QC), quality assurance (QA), inspection processes, and testing records.",
      "Payroll & Workforce Management: Integrated payroll and employee management functionalities for salary processing and workforce operations.",
      "Multi-Department Control: Centralized platform improving coordination between engineering, stores, procurement, QA/QC, and management."
    ],
    highlights: [
      "End-to-end structural and piping project management with Material Take-Off (MTO).",
      "Complete procurement flow from material requisitions and purchase requests to purchase orders.",
      "Accurate inward/outward material inventory and cross-project stock allocation.",
      "Integrated production activities, QA/QC inspections, testing records, and payroll."
    ],
    workflow: [
      "1. Project & MTO Planning: Define structural and piping project scopes, Material Take-Off (MTO), and material requisitions.",
      "2. Procurement & Stock Allocation: Process purchase requests and purchase orders, log inward/outward stock, and allocate materials across projects.",
      "3. Production, QA/QC & Payroll: Monitor production, record QA/QC inspection and testing records, and process workforce payroll."
    ],
    challenges: [
      {
        title: "Fragmented MTO & Procurement",
        description: "Managing Material Take-Offs, requisitions, purchase requests, and POs across spreadsheets caused procurement bottlenecks."
      },
      {
        title: "Project Material Tracking",
        description: "Tracking material inward/outward records and allocating stock accurately across multiple projects lacked visibility."
      },
      {
        title: "QA/QC & Inspection Traceability",
        description: "Maintaining structured quality control, quality assurance, inspection processes, and testing records was manual."
      },
      {
        title: "Cross-Department Coordination",
        description: "Engineering, procurement, production, stores, and payroll teams needed one centralized operational system."
      }
    ],
    impact: "Provided centralized control over multiple fabrication and engineering departments, improving coordination between teams, ensuring accurate material tracking, and helping management monitor project progress, procurement activities, production, QA/QC, and workforce operations efficiently.",
    role: "Custom ERP Architecture • Fabrication & MTO Workflows • Inventory & Procurement Modules • QA/QC & Payroll Integration",
    metrics: [
      { label: "Operations Scope", value: "End-to-End" },
      { label: "Unified Modules", value: "6+ Depts" },
      { label: "Material Control", value: "Project-Wise" }
    ]
  },
  {
    id: "divya-travels-fleet",
    title: "Divya Travels – Fuel & Fleet Management System",
    client: "Divya Travels",
    industry: "Travel, Fleet & Transportation",
    category: "CRM & ERP Systems",
    categories: ["CRM & ERP Systems", "Website"],
    featured: true,
    image: "/images/case-studies/divya-fleet-erp.jpg",
    description: "A comprehensive management solution designed to track vehicle fuel consumption, fuel filling records, and overall fleet operations—featuring automated maintenance reminders, financial accounting, employee management, and automated salary slip generation.",
    technologies: [
      "Fleet Management ERP",
      "Fuel Consumption Tracking",
      "Automated Reminders",
      "Financial Accounting",
      "Payroll & Salary Slips",
      "Web Application"
    ],
    features: [
      "Fuel Consumption & Filling Records: Detailed fuel transaction logs and per-vehicle fuel usage monitoring across the fleet.",
      "Automated Compliance & Service Reminders: Proactive alerts for vehicle servicing, maintenance, insurance, and document renewals.",
      "Accounting & Financial Management: Centralized tracking of income, expenses, and fleet financial transactions.",
      "Employee & Payroll Management: Workforce management, salary processing, and automated salary slip generation.",
      "Centralized Fleet Operations: Unified platform streamlining daily travel business operations, finances, and staff workflows."
    ],
    highlights: [
      "Detailed fuel transaction logs and per-vehicle fuel consumption monitoring.",
      "Automated reminders for servicing, maintenance, insurance, and document renewals.",
      "Integrated income, expense, and financial transaction accounting.",
      "Employee management with salary processing and automated salary slip generation."
    ],
    workflow: [
      "1. Fuel & Fleet Logging: Record fuel filling transactions and track fuel usage for individual vehicles.",
      "2. Automated Fleet Reminders: Receive timely alerts for upcoming servicing, maintenance, insurance, and document renewals.",
      "3. Accounting & Salary Slips: Manage income and expenses, process employee salaries, and auto-generate salary slips."
    ],
    challenges: [
      {
        title: "Fuel Usage Blind Spots",
        description: "Tracking fuel filling records and monitoring individual vehicle fuel consumption manually risked cost leakage."
      },
      {
        title: "Missed Maintenance & Renewals",
        description: "Relying on manual calendars risked missing critical servicing, maintenance, insurance, and document renewals."
      },
      {
        title: "Scattered Financial Records",
        description: "Tracking fleet income, daily expenses, and financial transactions across separate ledgers slowed reporting."
      },
      {
        title: "Manual Payroll & Slips",
        description: "Processing driver and staff salaries and generating monthly salary slips took significant manual effort."
      }
    ],
    impact: "Streamlined day-to-day travel business operations, financial activities, and workforce management through a single centralized platform—bringing accuracy to fuel tracking, fleet maintenance compliance, accounting, and automated salary slip generation.",
    role: "Fleet ERP Architecture • Fuel & Maintenance Tracking • Accounting Module • Payroll & Salary Slip Automation",
    metrics: [
      { label: "Fuel Tracking", value: "Per-Vehicle" },
      { label: "Renewal Alerts", value: "Automated" },
      { label: "Salary Slips", value: "Auto-Generated" }
    ]
  },
  {
    id: "qms-inventory",
    title: "QMS Inventory Management System – Pharmaceutical & International Trade ERP",
    client: "QMS",
    industry: "Pharmaceutical & International Trade",
    category: "CRM & ERP Systems",
    categories: ["CRM & ERP Systems"],
    featured: true,
    image: "/images/case-studies/qms-inventory-erp.jpg",
    description: "A comprehensive inventory and business management solution specifically designed for the pharmaceutical industry, supporting international business operations—managing product inventories, stock availability, purchase and sales transactions, quotations, invoices, and financials.",
    technologies: [
      "Inventory ERP",
      "Quotation & Invoicing",
      "Stock & Material Tracking",
      "Pricing Management",
      "Financial Ledger",
      "Web Platform"
    ],
    features: [
      "Pharmaceutical Product & Stock Control: Manage product details, stock availability, and real-time stock movements.",
      "Purchase & Sales Transactions: Structured management of domestic and international purchase and sales workflows.",
      "Quotation & Invoice Generation: Streamlined quotation creation, customer order management, and commercial invoice generation.",
      "Customer & Pricing Management: Centralized customer information, pricing structures, and accurate transaction records.",
      "Financial Transaction Management: Unified tracking of commercial financials alongside inventory movements."
    ],
    highlights: [
      "Purpose-built for pharmaceutical inventory and international business operations.",
      "Centralized control over product details, pricing, customer records, and stock availability.",
      "Streamlined quotation generation, customer order processing, and invoicing.",
      "Accurate synchronization of stock movements and financial transactions."
    ],
    workflow: [
      "1. Product & Stock Setup: Maintain pharmaceutical product details, pricing tiers, and live stock availability.",
      "2. Quotations & Customer Orders: Generate quotations, manage customer orders, and convert deals into invoices.",
      "3. Purchase, Sales & Financials: Track material movements and maintain accurate commercial and financial transaction records."
    ],
    challenges: [
      {
        title: "International Operations Complexity",
        description: "Supporting pharmaceutical trade across international operations demanded strict accuracy in stock and commercial records."
      },
      {
        title: "Stock Availability Tracking",
        description: "Tracking product inventories, stock availability, and material movements across purchase and sales cycles was fragmented."
      },
      {
        title: "Quotation & Invoicing Delays",
        description: "Preparing quotations and invoices manually slowed customer order turnaround and risked pricing errors."
      },
      {
        title: "Commercial & Financial Sync",
        description: "Customer details, pricing, stock movements, and financial transactions needed centralized control."
      }
    ],
    impact: "Delivered centralized control over pharmaceutical inventory and international commercial operations—improving accuracy and efficiency across stock tracking, quotations, invoicing, customer order management, and financial transactions.",
    role: "Inventory ERP Development • Quotation & Invoicing Workflows • Pharmaceutical Stock Tracking • Commercial & Financial Modules",
    metrics: [
      { label: "Domain", value: "Pharma Trade" },
      { label: "Sales Flow", value: "Quote-to-Invoice" },
      { label: "Control", value: "Centralized" }
    ]
  },
  {
    id: "gayatri-solar",
    title: "Gayatri Solar – Solar Project & Service Management System",
    client: "Gayatri Solar",
    industry: "Renewable Energy & Solar EPC",
    category: "CRM & ERP Systems",
    categories: ["CRM & ERP Systems", "Mobile App"],
    featured: true,
    image: "/images/case-studies/gayatri-solar-crm.jpg",
    description: "An all-in-one solar business management solution designed to manage the complete lifecycle of solar projects—from initial customer inquiries and site surveys to installation, after-sales services, and real-time live location tracking of service personnel.",
    technologies: [
      "Solar Project CRM",
      "Live GPS Location Tracking",
      "Site Survey Management",
      "Service Ticketing",
      "Task Assignment",
      "Mobile & Web Platform"
    ],
    features: [
      "Complete Solar Project Lifecycle: Manage initial customer inquiries, site surveys, project specifications, and installation details.",
      "Centralized Records & Documentation: Store customer records, project documentation, and full service history in one platform.",
      "Real-Time Live Location Tracking: Monitor service employees' live locations, field movements, and on-site activities.",
      "Service Requests & Task Assignment: Track service requests, assign field tasks, and monitor real-time work progress.",
      "Customer Follow-Up Management: Coordinate follow-ups seamlessly across sales, survey, installation, and service teams."
    ],
    highlights: [
      "End-to-end solar lifecycle from inquiry and site survey to installation and after-sales service.",
      "Real-time live GPS location tracking for field service personnel.",
      "Centralized site survey data, installation specifications, documentation, and service history.",
      "Streamlined service request assignment, progress monitoring, and customer follow-ups."
    ],
    workflow: [
      "1. Inquiry & Site Survey: Capture customer inquiries and record detailed site survey information and project specifications.",
      "2. Installation & Documentation: Manage installation execution and store complete documentation and customer records.",
      "3. Live Field Service & Follow-Ups: Assign service tasks, track technicians via live GPS location, and manage customer follow-ups."
    ],
    challenges: [
      {
        title: "Disconnected Project Stages",
        description: "Customer inquiries, site surveys, installation specs, and service histories were tracked in separate tools."
      },
      {
        title: "Field Technician Visibility",
        description: "Management lacked real-time live location tracking to monitor field service employees' movements and activities."
      },
      {
        title: "Service Request Coordination",
        description: "Assigning after-sales service tasks and monitoring work progress relied on manual calls and follow-ups."
      },
      {
        title: "Cross-Team Alignment",
        description: "Sales, survey, installation, and service teams needed shared visibility into customer records and follow-ups."
      }
    ],
    impact: "Provided complete operational visibility and stronger coordination across sales, site survey, installation, and after-sales service operations through centralized project records and real-time live location tracking of service personnel.",
    role: "CRM & Field Service Architecture • Live GPS Tracking • Site Survey & Installation Workflows • Service Ticketing System",
    metrics: [
      { label: "Field Visibility", value: "Live GPS" },
      { label: "Project Scope", value: "Survey-to-Service" },
      { label: "Coordination", value: "4 Teams Unified" }
    ]
  },
  {
    id: "calibration-management",
    title: "Calibration Management System – Industrial Equipment Servicing & Certification",
    client: "Calibration & Maintenance Operations",
    industry: "Industrial Machinery, Calibration & QA",
    category: "CRM & ERP Systems",
    categories: ["CRM & ERP Systems"],
    featured: true,
    image: "/images/case-studies/calibration-management-erp.jpg",
    description: "A comprehensive calibration and maintenance management solution designed to manage the complete servicing lifecycle of industrial machinery and equipment—tracking servicing tasks, spare parts consumed, testing verification, and automated calibration certificate generation.",
    technologies: [
      "Calibration Management ERP",
      "Equipment Lifecycle Tracking",
      "Spare Parts Inventory",
      "Maintenance Scheduling",
      "Certificate Generation",
      "Audit Traceability"
    ],
    features: [
      "Equipment & Service History Records: Maintain detailed equipment profiles, service history, and preventive maintenance schedules.",
      "Servicing Activity Tracking: Track oil filling, machinery parts replacement, component repairs, and equipment testing.",
      "Material & Spare Parts Consumption: Record exact materials and spare parts consumed during each service activity for full accountability.",
      "Testing & Verification Records: Capture calibration testing metrics and verification outcomes before sign-off.",
      "Calibration & Service Certificates: Generate official calibration and service certificates with equipment details, test results, and certification info."
    ],
    highlights: [
      "Complete servicing lifecycle covering oil filling, parts replacement, component repairs, and testing.",
      "Per-service tracking of materials and spare parts consumed for full accountability.",
      "Automated generation of calibration and service certificates after testing verification.",
      "Accurate maintenance records, equipment performance monitoring, and full calibration traceability."
    ],
    workflow: [
      "1. Equipment & Schedule Registration: Maintain equipment records and configure recurring maintenance and calibration schedules.",
      "2. Servicing & Parts Consumption: Log oil filling, component repairs, parts replacement, and spare parts consumed per job.",
      "3. Testing & Certificate Generation: Verify test results and automatically issue calibration and service certificates."
    ],
    challenges: [
      {
        title: "Fragmented Maintenance History",
        description: "Tracking equipment servicing histories and maintenance schedules across industrial machinery was difficult manually."
      },
      {
        title: "Spare Parts Accountability",
        description: "Recording materials and spare parts consumed during oil filling, repairs, and replacements lacked precision."
      },
      {
        title: "Manual Certificate Generation",
        description: "Preparing calibration and service certificates with equipment details and test results was slow and error-prone."
      },
      {
        title: "Calibration Traceability",
        description: "Compliance and equipment performance monitoring required verifiable audit documentation for every calibration."
      }
    ],
    impact: "Streamlined industrial service operations by maintaining accurate maintenance records, tracking spare parts accountability, monitoring equipment performance, and ensuring complete documentation and traceability with generated calibration and service certificates.",
    role: "Calibration System Architecture • Maintenance & Spare Parts Workflows • Testing Verification • Automated Certificate Generation",
    metrics: [
      { label: "Certificates", value: "Auto-Generated" },
      { label: "Traceability", value: "100% Audit" },
      { label: "Parts Tracking", value: "Per-Service" }
    ]
  },
  {
    id: "aaimark-holidays",
    title: "AAIMARK – Tours & Travel Management CRM",
    client: "AAIMARK",
    industry: "Tours, Travel & Hospitality",
    category: "CRM & ERP Systems",
    categories: ["CRM & ERP Systems", "Website"],
    featured: true,
    image: "/images/case-studies/aaimark-travel-crm.jpg",
    description: "A comprehensive tours and travel management solution designed to streamline the complete travel business lifecycle—from customer inquiries, lead management, quotations, and itinerary planning to bookings, payment tracking, invoice generation, and operational reporting.",
    technologies: [
      "Travel CRM",
      "Lead & Inquiry Pipeline",
      "Itinerary Planner",
      "Booking & Payment Tracking",
      "Invoice Generation",
      "Business Reporting"
    ],
    features: [
      "CRM & Lead Management: Manage customer information, travel inquiries, follow-ups, quotations, and sales conversions.",
      "Package & Itinerary Planning: Support travel package management, detailed itinerary planning, and hotel and transportation arrangements.",
      "Bookings, Payments & Invoices: Handle booking management, payment tracking, invoice generation, and customer communication.",
      "Operations & Expense Management: Manage operational activities, employee responsibilities, expenses, and business reports.",
      "Cross-Team Travel Coordination: Centralized platform aligning sales, customer support, and travel operations teams."
    ],
    highlights: [
      "Complete travel business lifecycle from customer inquiry to booking and trip completion.",
      "Integrated CRM for inquiries, follow-ups, quotations, and sales conversions.",
      "End-to-end itinerary planning, hotel/transport coordination, payment tracking, and invoicing.",
      "Centralized employee responsibility tracking, expense logs, and business reports."
    ],
    workflow: [
      "1. Inquiry & Quotation CRM: Capture customer inquiries, schedule follow-ups, and send customized travel quotations.",
      "2. Itinerary & Booking Coordination: Build travel packages, organize hotel and transport arrangements, and confirm bookings.",
      "3. Payments, Invoicing & Reporting: Track payments, generate customer invoices, log expenses, and review business reports."
    ],
    challenges: [
      {
        title: "Inquiry & Follow-Up Gaps",
        description: "Managing customer inquiries, quotations, and follow-ups across disconnected tools hurt sales conversions."
      },
      {
        title: "Multi-Vendor Trip Planning",
        description: "Coordinating itineraries, hotel arrangements, and transportation bookings required centralized workflows."
      },
      {
        title: "Payment & Invoice Tracking",
        description: "Tracking customer payments, invoices, and operational trip expenses manually created billing delays."
      },
      {
        title: "Sales & Ops Alignment",
        description: "Sales, customer support, and travel operations lacked unified visibility into employee responsibilities and reports."
      }
    ],
    impact: "Enabled seamless coordination between sales, customer support, and travel operations by centralizing lead management, itinerary planning, hotel and transportation arrangements, payment tracking, invoice generation, expenses, and business reports.",
    role: "Travel CRM Architecture • Lead & Quotation Workflows • Itinerary & Booking Management • Invoicing & Operations Reporting",
    metrics: [
      { label: "Travel Lifecycle", value: "Lead-to-Trip" },
      { label: "Billing Flow", value: "Quotes & Invoices" },
      { label: "Team Alignment", value: "Sales & Ops" }
    ]
  },
  {
    id: "aalekh-associates",
    title: "Aalekh Associates – Digital Property Documentation Platform",
    client: "Aalekh Associates, Gujarat",
    industry: "Property Registration & Legal Documentation",
    category: "Website",
    categories: ["Website"],
    image: "/images/case-studies/aalekh-associates-real.jpg",
    description: "A complete web platform that modernizes traditional property documentation into a seamless digital experience with online payments and secure document generation.",
    technologies: [
      "Responsive Web Application", "Custom Web Development", "Online Forms", 
      "Document Generation", "Authentication", "Payment Workflow", 
      "Admin Management", "Database Management"
    ],
    features: [
      "Online property documentation platform for sale deeds & mortgage documents.",
      "Property valuation and stamp vendor services.",
      "Document and form management with online data entry.",
      "Document preview before finalization and seamless online payment workflow.",
      "Secure document download with a necessary document checklist.",
      "User login, authentication, and comprehensive Admin dashboard management.",
      "Responsive website design for desktop and mobile users."
    ],
    workflow: [
      "1. Document Collection: Users collect and provide required property/identity documents.",
      "2. Online Data Entry: Users enter information through the platform to generate documentation.",
      "3. Preview & Payment: Review the generated document, make corrections, complete payment, and download."
    ],
    challenges: [
      { title: "Manual Processes", description: "Property documentation involved heavy manual paperwork and slow processing times." },
      { title: "Data Inconsistency", description: "Information was scattered across multiple physical files leading to errors." },
      { title: "Payment Bottlenecks", description: "Traditional payment methods for stamp duties caused significant delays." },
      { title: "Lack of Tracking", description: "Clients had no visibility into the status of their property documents." }
    ],
    impact: "The platform helped Aalekh Associates modernize its documentation workflow and provide a more convenient digital experience to its customers. By moving key processes online, the system helps reduce manual paperwork, improve operational efficiency, and make property documentation faster and more accessible. The result is a complete digital property documentation ecosystem that combines industry experience with modern technology.",
    role: "UI/UX Design • Web Development • Custom Software Development • Admin Dashboard • Document Workflow • Payment Integration • Authentication • Database Management",
    liveLink: "https://aalekhassociates.com",
    metrics: [
      { label: "Increase in Efficiency", value: "40%" },
      { label: "Daily Transactions", value: "500+" },
      { label: "User Satisfaction", value: "99%" }
    ]
  },
  {
    id: "wellmi-mobile-app",
    title: "WellMi – Health & Wellness Mobile App UI",
    client: "WellMi",
    industry: "Healthcare & Wellness",
    category: "Figma Design",
    categories: ["Figma Design", "Mobile App"],
    image: "/images/case-studies/wellmi-mobile-ui.jpg",
    description: "A complete health and wellness mobile application UI/UX design crafted in Figma by Techomax Solution, combining clean clinical-blue branding with intuitive daily wellness tracking flows.",
    technologies: [
      "Figma", "UI/UX Design", "Mobile App UI", "Design System", "Interactive Prototyping"
    ],
    features: [
      "Clean healthcare and wellness visual language with accessible typography and iconography.",
      "Structured mobile onboarding, daily wellness check-ins, and personalized user journeys.",
      "Reusable Figma component library and responsive mobile screen system for iOS and Android."
    ],
    impact: "Delivered a cohesive, developer-ready Figma design system and mobile UI flow tailored for rapid iOS and Android implementation.",
    role: "UI/UX Design • Brand Identity • Mobile App UI • Design System • Interactive Prototype"
  },
  {
    id: "social-365",
    title: "Social 365 – Mobile Social Discovery & Chat App UI",
    client: "Social 365",
    industry: "Social Networking & Mobile",
    category: "Figma Design",
    categories: ["Figma Design", "Mobile App"],
    image: "/images/case-studies/social-365-ui.png",
    description: "A full-cycle mobile social discovery and messaging app UI designed in Figma, featuring guided profile setup, interest preference sliders, swipe-based matching, nearby discovery, and real-time chat.",
    technologies: [
      "Figma", "UI/UX Design", "Mobile App UI", "Component Library", "Prototyping"
    ],
    features: [
      "Guided user onboarding, photo upload, and multi-criteria preference range sliders.",
      "Interactive profile discovery cards, nearby radar circle view, and detailed profile views.",
      "Real-time chat threads, account settings, and Social 365 Plus subscription tier screens."
    ],
    impact: "Produced an end-to-end mobile UI specification covering onboarding, matching, messaging, and monetization flows ready for engineering handoff.",
    role: "UI/UX Design • Mobile App UI • User Flow Architecture • Design System"
  },
  {
    id: "beautysku-ui",
    title: "BeautySKU – Cosmetic Discovery & Barcode Scanner App UI",
    client: "BeautySKU",
    industry: "Beauty & Retail Tech",
    category: "Figma Design",
    categories: ["Figma Design", "Mobile App", "E-Commerce"],
    image: "/images/case-studies/beautysku-ui.webp",
    description: "A modern beauty and cosmetics mobile UI designed in Figma, featuring barcode/SKU camera scanning, product & shade breakdown screens, curated look feeds, and brand discovery flows.",
    technologies: [
      "Figma", "UI/UX Design", "Mobile App UI", "Design System", "Prototyping"
    ],
    features: [
      "Camera-based SKU and barcode scanner interface for instant product lookup.",
      "Clean cosmetic product detail views with ingredient, shade, and list organization.",
      "Editorial onboarding, brand profile feeds, and reusable mobile component library."
    ],
    impact: "Created a cohesive mobile UI/UX blueprint streamlining cosmetic product discovery and barcode-driven shopping workflows.",
    role: "UI/UX Design • Mobile App UI • Component System • Interactive Prototype"
  },
  {
    id: "all-flooring-ui",
    title: "All Flooring – Responsive Flooring & Home Retail Web UI",
    client: "All Flooring",
    industry: "Home Improvement & Retail",
    category: "Figma Design",
    categories: ["Figma Design", "Website", "E-Commerce"],
    image: "/images/case-studies/all-flooring-ui.png",
    description: "A responsive desktop and mobile web UI system designed in Figma for a flooring retailer, showcasing product collections, gallery inspirations, comparison tables, and quote inquiry flows.",
    technologies: [
      "Figma", "UI/UX Design", "Responsive Web Design", "Design System", "Style Guide"
    ],
    features: [
      "Desktop and mobile-responsive storefront layouts for hardwood, tile, and carpet collections.",
      "Structured product comparison grids, project inspiration galleries, and quote request flows.",
      "Unified typography, color palette tokens, and reusable Figma web components."
    ],
    impact: "Established a complete multi-viewport Figma design system ready for responsive web and e-commerce implementation.",
    role: "UI/UX Design • Responsive Web UI • Design System • Style Guide"
  },
  {
    id: "e-sankalan-vms",
    title: "E-Sankalan & Visitor Management System",
    client: "Government of Gujarat / Collector Office, Bharuch",
    industry: "Government & Public Sector",
    category: "CRM & ERP Systems",
    categories: ["CRM & ERP Systems", "Website"],
    image: "/images/case-studies/e-sankalan-mockup.png",
    description: "Digital platforms designed to improve government transparency and operational efficiency, featuring a comprehensive Visitor Management System for district administrations.",
    technologies: [
      "Custom Web Application", "Database Management", "Authentication", 
      "Admin Dashboard", "Reporting", "Responsive UI", "Digital Workflow Management"
    ],
    features: [
      "E-Sankalan: Digital platform to simplify government-related processes and improve citizen accessibility.",
      "VMS: Digitized visitor registration and management for the Collector Office, Bharuch.",
      "Digital visitor registration and visitor information management.",
      "Appointment and visit tracking with digital record management.",
      "Secure login, authentication, and Admin dashboard.",
      "Visitor history and reporting for streamlined government-office workflows.",
      "Improved transparency, monitoring, and responsive web-based interface."
    ],
    workflow: [
      "Approach: Create simple, reliable, and scalable solutions for government operations.",
      "Process: Reduce paperwork, organize information digitally, and make day-to-day administration efficient.",
      "Execution: Digitize visitor registration, track appointments, and automate manual administrative workflows."
    ],
    challenges: [
      { title: "Manual Registers", description: "Visitor information was maintained in physical books, making it hard to search." },
      { title: "Long Wait Times", description: "Citizens faced long queues due to inefficient appointment verification." },
      { title: "Security Risks", description: "Lack of digital authentication made it difficult to track authorized visitors." },
      { title: "Reporting Delays", description: "Generating daily visitor reports took hours of manual compilation." }
    ],
    customImages: [
      "/images/case-studies/esankalan-inner-1.jpg",
      "/images/case-studies/esankalan-inner-2.jpg",
      "/images/case-studies/esankalan-inner-3.jpg"
    ],
    impact: "The solutions contributed to the digital transformation of government workflows by replacing manual processes with structured digital systems. They helped improve record management, transparency, accessibility, and operational efficiency within the administration. The project was also aligned with the broader Digital India vision of using technology to deliver more transparent government services.",
    role: "UI/UX Design • Custom Software Development • Web Application Development • Database Architecture • Admin Panel • Workflow Automation • Testing & Deployment",
    metrics: [
      { label: "Visitors Managed", value: "10k+" },
      { label: "Process Speed", value: "2x Faster" },
      { label: "Data Accuracy", value: "100%" }
    ]
  },
  {
    id: "divya-travels",
    title: "Divya Travels – Travel Management & Booking Platform",
    client: "NEO DIVYA Tours and Travels Pvt. Ltd.",
    industry: "Travel, Tourism & Transportation",
    category: "Website",
    categories: ["Website", "CRM & ERP Systems"],
    image: "/images/case-studies/divya-travels-mockup.png",
    description: "A complete digital travel ecosystem combining a modern customer-facing booking website with a dedicated management portal for bus and tour operations.",
    technologies: [
      "Custom Web Development", "Responsive UI/UX", "Authentication", 
      "Database Management", "Admin/Firm Portal", "Travel Management", 
      "Booking Workflow", "Bus Operations Management"
    ],
    features: [
      "Staff Transport: Reliable transportation solutions for companies and organizations.",
      "Tour Packages: Curated travel experiences including pilgrimage, leisure, and destination tours.",
      "Customized Itineraries: Personalized travel planning based on customer preferences, schedule, and budget.",
      "Taxi & Maxi Cab Rentals: Daily and monthly vehicle rental options for individual and corporate requirements.",
      "Flight, hotel & train ticket booking services.",
      "Management Portal: Authenticated access for managing bus operations, with separate login options for Admin and Firm users.",
      "Customer enquiry and contact management with a secure, mobile-friendly interface."
    ],
    workflow: [
      "Customer: Browse Services → View Tour Packages/Itineraries → Submit Enquiry / Book Service",
      "Admin/Firm: Secure Login → Manage Bus Operations → Respond to Enquiries → Track Travel Services"
    ],
    challenges: [
      { title: "Fragmented Booking", description: "Customers had to visit different platforms for buses, hotels, and flights." },
      { title: "Operational Overhead", description: "Managing fleet operations and driver schedules required significant manual effort." },
      { title: "Poor Visibility", description: "Customers lacked real-time updates on their customized tour packages." },
      { title: "Scalability Issues", description: "The legacy system struggled to handle high traffic during peak holiday seasons." }
    ],
    impact: "The digital platform helps NEO DIVYA Tours and Travels present its complete range of services online while creating a more organized approach to managing transportation operations. The website also strengthens the company's digital presence and provides customers with a single destination to explore travel, transportation, and holiday services.",
    role: "UI/UX Design • Website Development • Custom Software Development • Admin Portal • Authentication • Database Development • Travel Management System • Bus Operations Portal • Deployment & Support",
    liveLink: "https://divyatoursandtravel.com",
    metrics: [
      { label: "Bookings Increase", value: "65%" },
      { label: "Active Routes", value: "120+" },
      { label: "Happy Customers", value: "50k+" }
    ]
  },
  {
    id: "taniic-pets",
    title: "Taniic Pets – Multi-Platform Pet Food Delivery Ecosystem",
    client: "Taniic Pets",
    industry: "Pet Food, E-Commerce & On-Demand Delivery",
    category: "Mobile App",
    categories: ["Mobile App", "E-Commerce"],
    image: "/images/case-studies/taniic-pets-mockup.png",
    description: "A centralized digital ecosystem connecting pet owners, delivery drivers, and administrators across Android, iOS, and web platforms for seamless pet food delivery.",
    technologies: [
      "Android", "iOS", "Cross-platform Mobile", "REST APIs", "Node.js Backend",
      "Database Management", "Payment Processing", "GPS & Location Services", "Web Admin Panel"
    ],
    features: [
      "Customer App (Android/iOS): Browse products, live pet food, toys, and supplements.",
      "Customer App (Android/iOS): Delivery slot selection, online payments, subscriptions, and real-time order tracking.",
      "Driver App (Android/iOS): Accept/reject delivery jobs, GPS navigation, route planning, and real-time tracking.",
      "Driver App (Android/iOS): Update delivery status, earnings dashboard, payout tracking, and tips/bonuses.",
      "Admin Panel (Web): Centralized dashboard to oversee business overview, revenue, and performance monitoring.",
      "Admin Panel (Web): Product management including pricing, live food inventory, and categories.",
      "Admin Panel (Web): Complete Order Management with driver assignment, cancellation, and refund workflows.",
      "Admin Panel (Web): Customer and Driver profile management, verification, and rating monitoring."
    ],
    workflow: [
      "Customer: Browse Products → Checkout → Select Delivery Slot → Track Delivery",
      "Driver: Login → Accept Delivery → GPS Navigation → Update Status → Earnings",
      "Admin: Dashboard → Manage Products/Orders → Assign Drivers → Manage Payments"
    ],
    challenges: [
      { title: "Live Tracking", description: "Customers had no visibility into their live pet food deliveries." },
      { title: "Driver Management", description: "Coordinating a fleet of delivery drivers manually led to missed orders." },
      { title: "Inventory Syncing", description: "Pet food stock wasn't syncing in real-time, causing overselling issues." },
      { title: "Complex Logistics", description: "Balancing multiple delivery slots and dynamic routes was highly inefficient." }
    ],
    customImages: [
      "/images/case-studies/taniic-inner-1.png",
      "/images/case-studies/taniic-inner-2.png",
      "/images/case-studies/taniic-inner-3.png"
    ],
    impact: "The platform creates a complete digital ecosystem for pet-product commerce and delivery. For Customers: Easy product discovery, ordering, secure payment, delivery-slot selection, and real-time tracking. For Drivers: Centralized delivery management, navigation, order updates, and earnings tracking. For Business Owners: Complete control over products, customers, orders, drivers, payments, and delivery operations through one centralized Admin Panel.",
    role: "UI/UX Design • Android App Development • iOS App Development • Driver App Development • Admin Panel Development • Backend/API Development • Database Development • Payment Integration • GPS & Location Services • Order Management • Delivery Management • Testing & Deployment",
    liveLink: "https://play.google.com/store/apps/details?id=com.petstaniic.customer",
    metrics: [
      { label: "App Downloads", value: "100k+" },
      { label: "Daily Deliveries", value: "2000+" },
      { label: "Vendor Partners", value: "50+" }
    ]
  },
  // --- Earlier Portfolio Items ---
  {
    id: "aspino-speciality-chemicals",
    title: "Aspino Speciality Chemicals – Manufacturing Operations Platform",
    industry: "Chemicals & Manufacturing",
    category: "CRM & ERP Systems",
    categories: ["CRM & ERP Systems", "Website"],
    image: "/upload2.jpg",
    description: "A secure web application for tracking production batches, ensuring quality control, and maintaining strict compliance in chemical manufacturing.",
    technologies: ["Web Application", "React", "Node.js", "Operations Management", "Compliance Tracking", "AWS"],
    features: [
      "Specialized production batch tracking and raw material inventory management.",
      "Automated quality control (QC) and regulatory compliance reporting.",
      "Real-time monitoring of chemical production stages and equipment status.",
      "Role-based access control for plant managers, QC inspectors, and executives.",
      "Secure cloud database with automated daily backups and data redundancy."
    ],
    workflow: [
      "1. Requirements Gathering: Understanding chemical production and compliance needs.",
      "2. System Design: Architecting a secure platform for tracking sensitive manufacturing data.",
      "3. Implementation: Developing batch tracking and quality control modules.",
      "4. Testing & Launch: Rigorous testing against compliance standards before full deployment."
    ],
    impact: "The platform digitalized manufacturing operations, ensuring complete traceability of chemical production from raw material to finished product, resulting in a 15% reduction in production waste and ensuring 100% compliance with industry standards.",
    role: "Full-Stack Development • UI/UX Design • Operations Management Systems • API Integration • Quality Assurance",
    metrics: [
      { label: "Production Output", value: "+25%" },
      { label: "Compliance Rate", value: "100%" },
      { label: "Waste Reduction", value: "15%" }
    ]
  },
  // --- EdTech & Digital Platforms ---
  {
    id: "vibration-academy",
    title: "Vibration Academy – Hybrid E-Learning Platform",
    industry: "Education",
    category: "Website",
    categories: ["Website"],
    image: "/upload3.jpg",
    description: "A hybrid e-learning platform and custom CMS allowing students to access courses, track progress, and interact with online learning modules.",
    technologies: ["Web Design", "Custom CMS", "Frontend Development", "Video Streaming Integration", "Payment Gateway"],
    features: [
      "Custom Content Management System (CMS) for seamless course and curriculum management.",
      "Integrated student portal with personalized progress tracking and analytics.",
      "Secure online payment gateway for course enrollments and subscription management.",
      "Interactive learning modules, video lessons, and a comprehensive resource library.",
      "Automated email notifications for assignments, exams, and course updates."
    ],
    workflow: [
      "1. Platform Strategy: Defining the learning experience for students and instructors.",
      "2. CMS Development: Building a flexible backend for easy course content uploading.",
      "3. Frontend Integration: Creating an intuitive student dashboard and secure payment flow.",
      "4. Launch & Scaling: Successfully migrating students to the new digital platform."
    ],
    impact: "The platform transformed a traditional academy into a modern hybrid learning environment, making quality education accessible to a significantly wider audience while providing powerful digital tools for educators.",
    role: "Web Design • Frontend Development • CMS Integration • Payment Gateway • E-Learning Architecture",
    metrics: [
      { label: "Student Enrollments", value: "+50%" },
      { label: "Course Completion", value: "85%" },
      { label: "Platform Uptime", value: "99.9%" }
    ]
  },
  {
    id: "atmiya-green-school",
    title: "Atmiya Green School – Integrated School Management System",
    industry: "Education",
    category: "CRM & ERP Systems",
    categories: ["CRM & ERP Systems"],
    image: "/upload7.jpg",
    description: "An integrated School Management System centralizing administrative tasks and improving communication between staff, students, and parents.",
    technologies: ["EdTech", "School Management System", "React", "Node.js", "Push Notifications", "Database Management"],
    features: [
      "Comprehensive Student Information System (SIS) for managing academic records.",
      "Digital attendance tracking system with automated SMS/email notifications for parents.",
      "Online grading portal and automated digital report card generation.",
      "Dedicated parent-teacher communication portal and notice board.",
      "Online fee collection and financial management module for the administration."
    ],
    workflow: [
      "1. Needs Assessment: Analyzing the administrative bottlenecks of the school.",
      "2. System Architecture: Designing a centralized database for students, staff, and parents.",
      "3. Module Development: Building attendance, grading, and fee management systems.",
      "4. Staff Training: Educating the administration and teaching staff on using the new platform."
    ],
    impact: "The system modernized school administration by replacing slow, paper-based processes with an integrated, accessible digital ecosystem. It saved significant administrative time and drastically improved engagement and transparency with parents.",
    role: "EdTech Architecture • School Management System • UI/UX Design • Backend Development • Staff Training",
    metrics: [
      { label: "Admin Time Saved", value: "40%" },
      { label: "Parent Engagement", value: "90%" },
      { label: "Active Students", value: "2000+" }
    ]
  },
  {
    id: "projectshelve",
    title: "ProjectShelve – Software Asset Marketplace",
    industry: "Software & IT",
    category: "E-Commerce",
    categories: ["E-Commerce", "AI & SaaS"],
    image: "/upload1.jpg",
    description: "A scalable, multi-vendor marketplace with secure digital delivery and advanced escrow payment workflows for software projects and digital assets.",
    technologies: ["E-Commerce", "Multi-Vendor Marketplace", "Next.js", "Stripe Connect", "AWS S3", "Digital Delivery"],
    features: [
      "Multi-vendor marketplace architecture with dedicated seller dashboards.",
      "Secure digital product delivery system with automated download links post-purchase.",
      "Integrated escrow payment system and automated dispute resolution workflows.",
      "Advanced search engine with filtering by tech stack, category, and price.",
      "Review and rating system to ensure asset quality and build vendor trust."
    ],
    workflow: [
      "1. Platform Architecture: Designing a scalable database schema for users, products, and transactions.",
      "2. Marketplace Development: Implementing vendor onboarding and product listing workflows.",
      "3. Payment Integration: Setting up secure Stripe Connect for complex multi-party payouts.",
      "4. Beta Testing & Launch: Stress-testing digital delivery systems before public release."
    ],
    impact: "The platform created a highly secure and scalable ecosystem for developers to monetize their software, successfully bridging the gap between digital creators and buyers while ensuring fast, reliable payouts.",
    role: "E-Commerce Development • Marketplace Architecture • Next.js Frontend • Payment Workflows • Digital Delivery Integration",
    metrics: [
      { label: "Listed Projects", value: "10k+" },
      { label: "Monthly Transactions", value: "$500k+" },
      { label: "Creator Payouts", value: "Fast" }
    ]
  },
  {
    id: "digidrp",
    title: "Digidrp – Growth-Optimized Digital Presence",
    industry: "Web Development & Marketing",
    category: "Website",
    categories: ["Website"],
    image: "/digital-marketing-laptop.png",
    description: "A high-performance, conversion-optimized web platform integrated with advanced SEO and marketing analytics to drive growth and lead generation.",
    technologies: ["Web Design", "SEO Architecture", "Marketing Tech", "Next.js", "Analytics Integration"],
    features: [
      "High-performance, mobile-first responsive design for optimal user experience.",
      "Conversion-optimized landing pages and strategic marketing funnels.",
      "Advanced SEO architecture, dynamic sitemaps, and automated metadata management.",
      "Deep integration with marketing analytics, heatmaps, and conversion tracking tools.",
      "Fast-loading lightweight pages to ensure maximum retention and lower bounce rates."
    ],
    workflow: [
      "1. Strategy & Audit: Analyzing target audience and defining conversion goals.",
      "2. UI/UX Design: Creating wireframes focused on maximizing user engagement.",
      "3. Development & SEO: Building the platform with best-in-class technical SEO standards.",
      "4. Analytics Setup: Integrating tracking tools to monitor post-launch performance."
    ],
    impact: "The tailored platform delivered a high-converting digital presence that significantly boosted organic traffic, lowered bounce rates by 20%, and drastically improved the company's lead generation capabilities.",
    role: "Web Design • SEO Strategy • Performance Optimization • Frontend Development • Analytics Integration",
    metrics: [
      { label: "Organic Traffic", value: "3x" },
      { label: "Bounce Rate", value: "-20%" },
      { label: "Lead Conversion", value: "12%" }
    ]
  },
  // --- Laravel (Max 2) ---
  {
    id: "marqeta-fintech",
    title: "Marqeta – Enterprise Card Issuing & Payment Processing",
    client: "Marqeta",
    industry: "FinTech & Payments",
    category: "Website",
    categories: ["Website", "AI & SaaS"],
    image: "/images/case-studies/marqeta-fintech.png",
    description: "Enterprise-grade modern card issuing and payment processing platform enabling businesses to build, manage, and scale custom payment card programs.",
    technologies: ["Laravel", "PHP", "REST APIs", "MySQL", "Payment Processing", "Enterprise Security"],
    features: [
      "Dynamic spend controls and real-time transaction authorization.",
      "Developer-friendly APIs for instant virtual and physical card issuing.",
      "Comprehensive enterprise dashboard for program management and analytics."
    ],
    impact: "Enabled rapid deployment of custom card programs with high reliability and real-time financial visibility.",
    role: "Backend Architecture • Laravel Development • API Integration • Security",
    liveLink: "https://www.marqeta.com/",
    metrics: [
      { label: "Uptime", value: "99.99%" },
      { label: "Processing Speed", value: "<100ms" },
      { label: "Enterprise Clients", value: "Global" }
    ]
  },
  {
    id: "especial-rentals",
    title: "Especial Rentals – Luxury Apartment & Property Booking",
    client: "Especial Rentals",
    industry: "Real Estate & Hospitality",
    category: "Website",
    categories: ["Website"],
    image: "/images/case-studies/especial-rentals.png",
    description: "Curated short-term and corporate apartment rental platform operating across Dublin, London, and Paris with seamless online booking.",
    technologies: ["Laravel", "PHP", "MySQL", "Responsive UI", "Booking Engine"],
    features: [
      "Multi-city property search with real-time availability filtering.",
      "Integrated online reservation and secure payment workflow.",
      "Property management dashboard for hosts and operations teams."
    ],
    impact: "Streamlined international apartment bookings across major European hubs with an intuitive user experience.",
    role: "Full-Stack Laravel Development • Booking Engine • UI/UX",
    liveLink: "https://www.especialrentals.com/",
    metrics: [
      { label: "Cities Covered", value: "3+" },
      { label: "Booking Conversion", value: "+35%" },
      { label: "Guest Rating", value: "4.9/5" }
    ]
  },
  // --- Shopify (Max 2) ---
  {
    id: "mod-fragrances",
    title: "Mod Fragrances – Direct-to-Consumer Perfume Store",
    client: "Mod Fragrances",
    industry: "E-Commerce & Beauty",
    category: "E-Commerce",
    categories: ["E-Commerce", "Website"],
    image: "/images/case-studies/mod-fragrances.png",
    description: "High-converting Shopify e-commerce storefront offering designer-inspired fragrances with custom bundle builders and fast checkout.",
    technologies: ["Shopify", "Liquid", "JavaScript", "E-Commerce", "Conversion Optimization"],
    features: [
      "Custom scent discovery and bundle-builder experience.",
      "Optimized mobile-first product pages with high-speed checkout.",
      "Automated inventory, reviews, and loyalty program integration."
    ],
    impact: "Delivered a fast, engaging shopping experience that boosted average order value and repeat purchases.",
    role: "Shopify Development • Custom Theme • CRO",
    liveLink: "https://modfragrances.com/",
    metrics: [
      { label: "Page Speed", value: "95+" },
      { label: "AOV Growth", value: "+28%" },
      { label: "Mobile Traffic", value: "78%" }
    ]
  },
  {
    id: "modest-beauty",
    title: "ModestBeauty – Fashion & Beauty E-Commerce",
    client: "ModestBeauty",
    industry: "E-Commerce & Fashion",
    category: "E-Commerce",
    categories: ["E-Commerce", "Website"],
    image: "/images/case-studies/modest-beauty.png",
    description: "Modern Shopify storefront blending modest fashion and beauty with curated collections, lookbooks, and seamless global shipping.",
    technologies: ["Shopify", "Liquid", "Tailwind CSS", "Payment Gateway", "SEO"],
    features: [
      "Editorial lookbook layouts integrated directly with shoppable products.",
      "Multi-currency support and localized shipping calculations.",
      "Streamlined cart drawer with smart upsell recommendations."
    ],
    impact: "Elevated brand identity online and improved mobile checkout completion rates.",
    role: "Shopify Storefront • UI/UX Design • App Integration",
    liveLink: "https://modestbeauty.com/",
    metrics: [
      { label: "Checkout Speed", value: "2x" },
      { label: "Repeat Customers", value: "42%" },
      { label: "Customer Rating", value: "4.8/5" }
    ]
  },
  // --- React.js / Node.js / Next.js (Max 2) ---
  {
    id: "digirdp-cloud",
    title: "DigiRDP – Cloud VPS & Secure RDP Platform",
    client: "DigiRDP",
    industry: "Cloud Infrastructure & SaaS",
    category: "AI & SaaS",
    categories: ["AI & SaaS", "Website"],
    image: "/images/case-studies/digirdp-cloud.png",
    description: "High-performance web platform for provisioning secure RDP and Cloud VPS solutions with instant deployment and plan customization.",
    technologies: ["React.js", "Next.js", "Node.js", "Cloud APIs", "Tailwind CSS"],
    features: [
      "Interactive server plan configurator with real-time pricing.",
      "Automated provisioning workflow and client management portal.",
      "SEO-optimized architecture with sub-second page transitions."
    ],
    impact: "Simplified cloud server ordering and improved organic search visibility for enterprise hosting.",
    role: "Next.js & Node.js Development • UI/UX • Performance",
    liveLink: "https://digirdp.com/",
    metrics: [
      { label: "Provisioning", value: "Instant" },
      { label: "Core Web Vitals", value: "98/100" },
      { label: "Uptime SLA", value: "99.9%" }
    ]
  },
  {
    id: "silence-eco",
    title: "Silence – Electric Vehicle & Urban Mobility Platform",
    client: "Silence",
    industry: "Automotive & CleanTech",
    category: "Website",
    categories: ["Website"],
    image: "/images/case-studies/silence-eco.png",
    description: "Interactive digital platform showcasing electric scooters and urban mobility solutions with vehicle configurators and dealer locators.",
    technologies: ["React.js", "Next.js", "Node.js", "Interactive UI", "REST APIs"],
    features: [
      "Interactive electric vehicle showcase and specification comparison.",
      "Dealer network locator and test-ride booking workflow.",
      "Multilingual support with smooth animations and responsive design."
    ],
    impact: "Enhanced digital customer engagement and streamlined test-ride lead generation across Europe.",
    role: "Frontend Architecture • React/Next.js • API Integration",
    liveLink: "https://www.silence.eco/es",
    metrics: [
      { label: "Lead Generation", value: "+45%" },
      { label: "Performance", value: "96/100" },
      { label: "Markets", value: "EU-Wide" }
    ]
  },
  // --- ERP / CRM - MERN Stack (Max 2) ---
  {
    id: "hipcamp-australia",
    title: "Hipcamp Australia – Outdoor Stays & Booking Platform",
    client: "Hipcamp",
    industry: "Travel & Hospitality",
    category: "Website",
    categories: ["Website"],
    image: "/images/case-studies/hipcamp-australia.png",
    description: "Large-scale marketplace and booking management system connecting travelers with camping, caravan parks, cabins, and glamping stays.",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "MERN Stack"],
    features: [
      "Map-based property discovery with real-time availability calendars.",
      "Host CRM and booking management dashboard for landowners.",
      "Secure payment processing and automated guest communication."
    ],
    impact: "Scaled outdoor accommodation bookings across Australia with a reliable, high-traffic MERN architecture.",
    role: "MERN Stack Engineering • Marketplace & CRM Workflows",
    liveLink: "https://www.hipcamp.com/en-AU",
    metrics: [
      { label: "Listings", value: "10,000+" },
      { label: "Search Speed", value: "<150ms" },
      { label: "User Rating", value: "4.9/5" }
    ]
  },
  {
    id: "iamai-platform",
    title: "IAMAI – Enterprise AI & CRM Workflow Platform",
    client: "IAMAI",
    industry: "AI & Enterprise SaaS",
    category: "AI & SaaS",
    categories: ["AI & SaaS", "CRM & ERP Systems"],
    image: "/images/case-studies/iamai-platform.png",
    description: "Full-stack MERN platform delivering intelligent automation, customer relationship workflows, and centralized data management.",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "AI Integration"],
    features: [
      "Unified CRM dashboard for lead tracking and workflow automation.",
      "Role-based access control and real-time analytics reporting.",
      "Scalable RESTful APIs built on Node.js and MongoDB."
    ],
    impact: "Reduced manual operational overhead and centralized customer data for faster decision-making.",
    role: "MERN Stack Development • CRM Architecture • UI/UX",
    liveLink: "https://iamai.co/",
    metrics: [
      { label: "Efficiency Gain", value: "+50%" },
      { label: "API Latency", value: "<80ms" },
      { label: "Adoption", value: "98%" }
    ]
  },
  // --- WordPress (Max 2) ---
  {
    id: "pitaya-foods",
    title: "Pitaya Foods – Superfood Brand & WooCommerce Store",
    client: "Pitaya Foods",
    industry: "Food & Beverage",
    category: "E-Commerce",
    categories: ["E-Commerce", "Website"],
    image: "/images/case-studies/pitaya-foods.png",
    description: "Vibrant WordPress and WooCommerce digital presence for a leading superfruit brand featuring store locators and online ordering.",
    technologies: ["WordPress", "WooCommerce", "PHP", "Custom Theme", "SEO"],
    features: [
      "Custom-designed product showcase with nutritional and recipe hubs.",
      "Interactive retail store locator across nationwide grocery chains.",
      "WooCommerce integration for direct-to-consumer frozen fruit orders."
    ],
    impact: "Strengthened brand storytelling and drove both online sales and retail store foot traffic.",
    role: "WordPress Development • Custom Theme • WooCommerce",
    liveLink: "https://www.pitayafoods.com/",
    metrics: [
      { label: "Retail Locations", value: "15,000+" },
      { label: "Organic Traffic", value: "+65%" },
      { label: "Page Speed", value: "92/100" }
    ]
  },
  {
    id: "foxerp-business",
    title: "FoxERP – Enterprise Resource Planning Portal",
    client: "FoxERP",
    industry: "Enterprise Software",
    category: "CRM & ERP Systems",
    categories: ["CRM & ERP Systems", "AI & SaaS", "Website"],
    image: "/images/case-studies/foxerp-business.png",
    description: "Corporate WordPress platform for an enterprise ERP solution, featuring module breakdowns, demo scheduling, and lead capture.",
    technologies: ["WordPress", "PHP", "Elementor/Custom Blocks", "CRM Integration", "SEO"],
    features: [
      "Structured product pages detailing finance, HR, and inventory modules.",
      "Automated demo request forms integrated with sales CRM.",
      "Technical SEO optimization for high-intent enterprise keywords."
    ],
    impact: "Increased qualified B2B demo requests and positioned FoxERP as a modern enterprise solution.",
    role: "WordPress Engineering • B2B Lead Funnel • SEO",
    liveLink: "https://www.foxerp.com/",
    metrics: [
      { label: "Demo Leads", value: "+40%" },
      { label: "Bounce Rate", value: "-22%" },
      { label: "Uptime", value: "99.9%" }
    ]
  }
];
