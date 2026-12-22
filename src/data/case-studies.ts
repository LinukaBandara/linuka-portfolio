export type CaseStudy = { slug:string; name:string; tagline:string; category:string; classification:string; summary:string; problem:string; solution:string; features:string[]; tech:string[]; architecture:string[]; limits:string; image:string|null; live:string|null; repo:string|null };
export const caseStudies: CaseStudy[] = [
  {
    "slug": "insyx",
    "name": "INSYX",
    "tagline": "Customer intelligence platform",
    "category": "AI & Data Engineering",
    "classification": "Independent product",
    "summary": "Synthetic transaction analytics, RFM segmentation and customer exploration.",
    "problem": "Transactions often sit in disconnected records rather than actionable customer profiles.",
    "solution": "Reproducible analytics and an interactive read-only workspace make patterns inspectable.",
    "features": [
      "Descriptive statistics and cohorts",
      "RFM features and K-means segmentation",
      "Searchable and filterable customer explorer",
      "Held-out model evaluation"
    ],
    "tech": [
      "Python",
      "Pandas",
      "NumPy",
      "scikit-learn",
      "FastAPI",
      "Next.js"
    ],
    "architecture": [
      "Synthetic CSV",
      "Python validation and feature engineering",
      "JSON / FastAPI",
      "Next.js"
    ],
    "limits": "A historical repeat-purchase model underperformed its baseline (ROC-AUC 0.468 vs 0.500); predictive inference is not offered. All displayed transactions are synthetic.",
    "image": "/projects/insyx.jpg",
    "live": null,
    "repo": null
  },
  {
    "slug": "domiq",
    "name": "DOMIQ",
    "tagline": "Property intelligence platform",
    "category": "AI & Data Engineering",
    "classification": "Independent product",
    "summary": "Historical property analytics, comparable records and explainable valuation research.",
    "problem": "Property data needs comparable context and transparent limits before it can inform decisions.",
    "solution": "A local workspace connects historical records to a guarded prediction service.",
    "features": [
      "Historical market analysis",
      "Comparable search",
      "Coverage checks",
      "Grouped model attribution",
      "Printable reports"
    ],
    "tech": [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "scikit-learn",
      "SQLite"
    ],
    "architecture": [
      "Historical dataset",
      "Training-only validation",
      "FastAPI + SQLite",
      "Next.js"
    ],
    "limits": "Uses 2012–2013 Taiwan research data; no current-market or Sri Lankan estimates, calibrated intervals, or public service are claimed. Private release; final simulation browser checks deferred.",
    "image": "/projects/domiq.webp",
    "live": null,
    "repo": null
  },
  {
    "slug": "echo-analytics",
    "name": "Echo Analytics",
    "tagline": "Customer sentiment intelligence",
    "category": "AI & Data Engineering",
    "classification": "Independent product",
    "summary": "Analyze feedback, compare sentiment and surface recurring topics.",
    "problem": "Unstructured feedback is difficult to aggregate consistently across brands and dates.",
    "solution": "A local single-owner analytical workspace brings imports, inference and reporting together.",
    "features": [
      "CSV import and validation",
      "English, Sinhala and code-mixed local sentiment inference",
      "Topic and aspect analysis",
      "Brand comparisons and report exports"
    ],
    "tech": [
      "Python",
      "TF-IDF",
      "Logistic regression",
      "SQLite",
      "React"
    ],
    "architecture": [
      "CSV",
      "Validation",
      "Local classifier + SQLite",
      "Analytics UI"
    ],
    "limits": "Private local release; the browser-only preview is limited to an English bootstrap classifier. No public production or independently validated commercial model is claimed.",
    "image": null,
    "live": null,
    "repo": null
  },
  {
    "slug": "greenscope-ai",
    "name": "GreenScope AI",
    "tagline": "Plant health intelligence",
    "category": "AI & Data Engineering",
    "classification": "Independent product",
    "summary": "Browser-based leaf image classification for tomato, potato and bell pepper.",
    "problem": "Plant images vary considerably between laboratory and field conditions.",
    "solution": "A frozen MobileNetV2 backbone and crop-specific classifiers process uploaded leaf images locally.",
    "features": [
      "Crop-specific supported labels",
      "Browser inference",
      "Uncertain-result flagging",
      "Local scan history",
      "Model and insights views"
    ],
    "tech": [
      "Python",
      "MobileNetV2",
      "ONNX",
      "Logistic regression",
      "Browser ML"
    ],
    "architecture": [
      "Leaf image",
      "Browser preprocessing",
      "MobileNetV2 + crop head",
      "Scores and uncertainty"
    ],
    "limits": "Browser evaluation: 176/200 laboratory and 42/69 field photos correctly labeled before abstention. Field validation is limited; scores are uncalibrated and this is not a plant diagnosis.",
    "image": "/projects/greenscope.webp",
    "live": null,
    "repo": null
  },
  {
    "slug": "black8-pool",
    "name": "Black8 Pool",
    "tagline": "Arena booking and management",
    "category": "Commercial Solutions",
    "classification": "Client project",
    "summary": "Reservation and operational management for a pool and gaming arena.",
    "problem": "Customers need a clear way to request available sessions and staff need a manageable booking workflow.",
    "solution": "A branded booking website and owner workspace support venue operations.",
    "features": [
      "Online reservation requests",
      "Arena management workflow"
    ],
    "tech": [
      "Web application",
      "Booking workflow"
    ],
    "architecture": [
      "Customer interface",
      "Reservation workflow",
      "Owner management"
    ],
    "limits": "Client booking solution; no revenue or utilization improvement has been measured here.",
    "image": null,
    "live": "https://black8-pool.pages.dev",
    "repo": null
  },
  {
    "slug": "suranga-gems",
    "name": "Suranga Gems",
    "tagline": "Premium gemstone brand experience",
    "category": "Commercial Solutions",
    "classification": "Client project",
    "summary": "Responsive brand storytelling and gemstone presentation.",
    "problem": "A gemstone business needs a high-quality online presence that communicates its sourcing and heritage.",
    "solution": "A mobile-first editorial experience organizes collections, brand story and contact.",
    "features": [
      "Responsive navigation",
      "Founder and sourcing story",
      "Gemstone collections",
      "Gallery and journal",
      "Contact form"
    ],
    "tech": [
      "React",
      "Vite",
      "CSS",
      "Formspree"
    ],
    "architecture": [
      "React components",
      "Responsive presentation",
      "Contact integration"
    ],
    "limits": "A brand website, not an e-commerce checkout system.",
    "image": "/projects/suranga-gems.jpg",
    "live": "https://surangagems.com",
    "repo": "https://github.com/LinukaBandara/suranga-gems"
  },
  {
    "slug": "dispatcharc",
    "name": "DispatchArc",
    "tagline": "Field service operations",
    "category": "Independent Products",
    "classification": "Business software",
    "summary": "Job, customer, dispatch, invoice and payment workflows.",
    "problem": "Field-service operations need a consistent lifecycle for jobs and billing.",
    "solution": "A layered application models operational workflows and persistence.",
    "features": [
      "Job scheduling",
      "Customer management",
      "Technician dispatch",
      "Invoice and payment workflows"
    ],
    "tech": [
      "C#",
      "ASP.NET Core",
      "EF Core",
      "PostgreSQL",
      "Docker"
    ],
    "architecture": [
      "API",
      "Application",
      "Domain",
      "Infrastructure / PostgreSQL"
    ],
    "limits": "Deployment and operational readiness depend on the configured environment; no client outcomes are claimed.",
    "image": "/projects/dispatcharc.jpg",
    "live": "https://dispatch-arc-eight.vercel.app/",
    "repo": "https://github.com/LinukaBandara/DispatchArc"
  },
  {
    "slug": "stackpick",
    "name": "StackPick",
    "tagline": "Software comparison platform",
    "category": "Independent Products",
    "classification": "Independent product",
    "summary": "Budget-conscious software comparisons and decision guides.",
    "problem": "Small teams need clear, practical comparisons rather than fragmented vendor information.",
    "solution": "A structured guide directory uses reusable pages, filters and search-oriented metadata.",
    "features": [
      "Guide hub with search and filters",
      "Reusable comparison articles",
      "Per-page metadata",
      "Structured data and sitemap"
    ],
    "tech": [
      "Next.js",
      "TypeScript",
      "Tailwind CSS"
    ],
    "architecture": [
      "Software directory",
      "Reusable comparison components",
      "Search and guide routes"
    ],
    "limits": "Pricing is linked to vendor pages rather than represented as permanently current.",
    "image": null,
    "live": "https://www.stackpick.tech/",
    "repo": "https://github.com/LinukaBandara/StackPick"
  },
  {
    "slug": "arkpos",
    "name": "ArkPOS",
    "tagline": "Retail point-of-sale interface",
    "category": "Independent Products",
    "classification": "Business software",
    "summary": "Product selection, cart and checkout-oriented interface for small retailers.",
    "problem": "Retail operators require a fast, clear interface for product and cart workflows.",
    "solution": "A responsive product-first POS experience keeps the primary workflow focused.",
    "features": [
      "Product selection",
      "Cart workflow",
      "Checkout-oriented interface",
      "Responsive layout"
    ],
    "tech": [
      "React",
      "Vite",
      "JavaScript"
    ],
    "architecture": [
      "Product interface",
      "Cart state",
      "Checkout UI"
    ],
    "limits": "Repository describes a POS interface; no production payment processing or full ERP implementation is claimed.",
    "image": null,
    "live": null,
    "repo": "https://github.com/LinukaBandara/ark-pos"
  },
  {
    "slug": "skillnote",
    "name": "SkillNote",
    "tagline": "Learning management platform",
    "category": "Independent Products",
    "classification": "Independent product",
    "summary": "Structured learning workflows for Sri Lankan A/L students.",
    "problem": "Students and institutes need a centralized view of courses, syllabus progress and assessments.",
    "solution": "A role-aware learning platform brings lessons, assessments and progress together.",
    "features": [
      "Syllabus and topic tracking",
      "Course and lesson delivery",
      "Question bank and mock exams",
      "Study planning and certificates"
    ],
    "tech": [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL"
    ],
    "architecture": [
      "Student / admin UI",
      "Application routes",
      "Supabase Auth and RLS",
      "PostgreSQL"
    ],
    "limits": "Active product build; course content, assessment materials and production configuration are still being refined.",
    "image": null,
    "live": null,
    "repo": "https://github.com/LinukaBandara/skillnote"
  },
  {
    "slug": "arkii-devkit",
    "name": "ARK II DevKit",
    "tagline": "Developer infrastructure toolkit",
    "category": "Developer Infrastructure",
    "classification": "Independent tooling",
    "summary": "Reusable project guidance, scaffolds and engineering quality checks.",
    "problem": "Repeated application builds benefit from consistent, project-scoped quality and release processes.",
    "solution": "A private toolkit combines instruction profiles, runnable starters and evidence collection.",
    "features": [
      "Project profiles",
      "Security and quality checks",
      "Original UI components",
      "Report and handover tooling",
      "Local control center"
    ],
    "tech": [
      "Node.js",
      "JavaScript",
      "Playwright",
      "axe-core",
      "Vitest"
    ],
    "architecture": [
      "Project profile",
      "Scaffold and guidance",
      "Quality gates",
      "Release evidence"
    ],
    "limits": "Private local toolkit. Generated scaffolds are starting points, not production-ready applications.",
    "image": null,
    "live": null,
    "repo": null
  },
  {
    "slug": "bgs-agristock",
    "name": "BGS AgriStock",
    "tagline": "Agricultural inventory management",
    "category": "Commercial Solutions",
    "classification": "Business software",
    "summary": "Inventory management for agricultural retail workflows.",
    "problem": "Manual inventory records make stock balances and product movement difficult to track.",
    "solution": "A full-stack stock workflow centralizes product records, sales, restocking and reporting.",
    "features": [
      "Product management",
      "Stock sales and restocking",
      "Low-stock monitoring",
      "Reports and analytics",
      "JWT-protected API"
    ],
    "tech": [
      "React",
      "Express",
      "MySQL",
      "JWT",
      "bcrypt"
    ],
    "architecture": [
      "React interface",
      "Express API",
      "MySQL"
    ],
    "limits": "Hosted demo is for evaluation with sample data, not operational data.",
    "image": "/projects/bgs-agristock.jpg",
    "live": "https://bgs-agri-stock.vercel.app/",
    "repo": "https://github.com/LinukaBandara/BGS-AgriStock"
  }
];
export const findCaseStudy = (slug:string) => caseStudies.find(project => project.slug === slug);
