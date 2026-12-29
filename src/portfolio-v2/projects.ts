export type Category = "Full-Stack" | "AI & ML" | "Creative";
export type Project = {
  slug: string;
  name: string;
  subtitle: string;
  category: Category;
  image: string;
  imageKind: "screenshot" | "artwork" | "brand";
  color: string;
  overview: string;
  features: string[];
  stack: string[];
  note: string;
  live?: string;
  source?: string;
};
export const projects: Project[] = [
  {
    slug: "stackpick",
    name: "StackPick",
    subtitle: "Product Engineering Platform",
    category: "Full-Stack",
    image: "stackpick.png",
    imageKind: "brand",
    color: "#6092ff",
    overview:
      "A software comparison platform that helps freelancers and teams select tools based on their needs and budget.",
    features: [
      "Searchable comparison guides and category filters",
      "Reusable comparison content components",
      "Canonical metadata, structured data and sitemap generation",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    note: "Editorial comparisons and software pricing require ongoing review.",
    live: "https://www.stackpick.tech/",
    source: "https://github.com/LinukaBandara/StackPick",
  },
  {
    slug: "insyx",
    name: "INSYX",
    subtitle: "Customer Intelligence with ML",
    category: "AI & ML",
    image: "insyx.jpg",
    imageKind: "screenshot",
    color: "#40db8c",
    overview:
      "A reproducible customer analytics and segmentation workspace built to apply statistics and machine learning to transaction records.",
    features: [
      "RFM segmentation with scaled K-means features",
      "Interactive cohort and customer exploration",
      "Time-separated logistic regression evaluation against a baseline",
    ],
    stack: ["Python", "Pandas", "scikit-learn", "FastAPI", "Next.js"],
    note: "Uses synthetic records. The experimental supervised model underperformed the baseline (ROC-AUC 0.468 vs 0.500); it is not a production predictor.",
  },
  {
    slug: "black8",
    name: "Black8 Pool",
    subtitle: "Arena Booking & Management",
    category: "Full-Stack",
    image: "black8.webp",
    imageKind: "artwork",
    color: "#5dd9a1",
    overview:
      "A venue reservation experience designed around pool tables, gaming stations and owner-managed bookings.",
    features: [
      "Reservation availability and station selection",
      "Booking management workflow",
      "Responsive venue-facing experience",
    ],
    stack: ["JavaScript", "Responsive web", "Supabase"],
    note: "Client project. The preview uses venue artwork, not a screenshot of the owner dashboard.",
    live: "https://black8-pool.pages.dev/",
  },
  {
    slug: "arkpos",
    name: "ArkPOS ERP",
    subtitle: "Business Management Interface",
    category: "Full-Stack",
    image: "arkpos.png",
    imageKind: "brand",
    color: "#ff9154",
    overview:
      "A point-of-sale interface for small retail businesses with a product-first order experience.",
    features: [
      "Product and cart workflows",
      "Checkout-oriented interface",
      "Responsive operational dashboard",
    ],
    stack: ["React", "Vite", "JavaScript"],
    note: "The repository documents a POS interface, not a complete ERP backend.",
    live: "https://ark-pos.vercel.app/",
    source: "https://github.com/LinukaBandara/ark-pos",
  },
  {
    slug: "dispatch",
    name: "Dispatch Arc",
    subtitle: "Multi-tenant Field Service Platform",
    category: "Full-Stack",
    image: "dispatch.png",
    imageKind: "screenshot",
    color: "#76a7ff",
    overview:
      "A multi-tenant operations platform unifying scheduling, technician assignment, invoicing and payments.",
    features: [
      "Role-based tenant isolation",
      "Conflict-aware technician scheduling",
      "Concurrency-safe invoice payments with integration tests",
    ],
    stack: ["ASP.NET Core", "C#", "EF Core", "PostgreSQL"],
    note: "Public repository includes integration test evidence, including prevention of concurrent invoice overpayment.",
    live: "https://dispatch-arc-eight.vercel.app/",
    source: "https://github.com/LinukaBandara/DispatchArc",
  },
  {
    slug: "bgs-agristock",
    name: "BGS AgriStock",
    subtitle: "Agricultural inventory and sales",
    category: "Full-Stack",
    image: "/projects/bgs-agristock.jpg",
    imageKind: "screenshot",
    color: "#7bbe5a",
    overview:
      "BGS AgriStock brings product records, sales and stock reports into one workspace for agricultural retailers.",
    features: [
      "Manage product records",
      "Record sales and track inventory",
      "Review stock reports",
    ],
    stack: ["JavaScript", "MySQL"],
    note: "The frontend also supports a demonstration mode for reviewing inventory workflows.",
    live: "https://bgs-agri-stock.vercel.app/",
  },
  {
    slug: "suranga-gems",
    name: "Suranga Gems",
    subtitle: "Natural gemstone collection",
    category: "Creative",
    image: "/projects/suranga-gems.jpg",
    imageKind: "screenshot",
    color: "#719aff",
    overview:
      "I designed and built a responsive website for Suranga Gems, taking the project from the client brief through deployment and handover.",
    features: [
      "Gemstone photography",
      "Responsive collection layout",
      "Brand typography and color system",
    ],
    stack: ["React", "CSS"],
    note: "I kept the surrounding interface quiet so visitors could focus on each stone’s color and cut.",
    live: "https://surangagems.com",
  },
  {
    slug: "melt",
    name: "Melt & Blend",
    subtitle: "Interactive Creative Website",
    category: "Creative",
    image: "melt.webp",
    imageKind: "artwork",
    color: "#f9985d",
    overview:
      "A motion-led frozen dessert and smoothie web experience built around expressive product visuals.",
    features: [
      "Original product imagery",
      "Flavor-based visual presentation",
      "Interactive responsive transitions",
    ],
    stack: ["Next.js", "Web development", "Motion"],
    note: "Creative project; the preview shows original product artwork.",
  },
  {
    slug: "greenscope",
    name: "GreenScope AI",
    subtitle: "Agricultural AI & Computer Vision",
    category: "AI & ML",
    image: "greenscope.webp",
    imageKind: "screenshot",
    color: "#67d16a",
    overview:
      "A plant-image analysis application for tomato, potato and bell pepper, with image inference running in the browser.",
    features: [
      "Frozen MobileNetV2 features and crop-specific classifiers",
      "Image upload and condition-score evaluation",
      "Uncertainty handling and local image processing",
    ],
    stack: ["ONNX", "Python", "scikit-learn", "TypeScript"],
    note: "Academic ML application; field validation is limited. Scores are uncalibrated and do not establish a plant diagnosis.",
    live: "https://greenscope-ai.vercel.app/",
  },
  {
    slug: "echo",
    name: "Echo Analytics",
    subtitle: "Data Analytics & Insights",
    category: "AI & ML",
    image: "echo.png",
    imageKind: "brand",
    color: "#a18fff",
    overview:
      "A local customer-feedback analytics workspace for sentiment, topics, trends and reports.",
    features: [
      "Word and character TF-IDF sentiment model",
      "CSV import, filtering and competitor comparison",
      "Held-out evaluation and confusion matrix",
    ],
    stack: ["Python", "scikit-learn", "SQLite", "React"],
    note: "Private, local-first research project. Predictions can be uncertain; no production service or customer data is claimed.",
  },
  {
    slug: "domiq",
    name: "DOMIQ",
    subtitle: "Property Intelligence & Valuation",
    category: "AI & ML",
    image: "domiq.webp",
    imageKind: "screenshot",
    color: "#b7c7a1",
    overview:
      "A property analytics and valuation research platform with comparable records and documented model coverage.",
    features: [
      "Reproducible feature and model pipeline",
      "Coverage-aware valuation exploration",
      "Grouped Shapley model explanations",
    ],
    stack: ["Python", "scikit-learn", "FastAPI", "Next.js"],
    note: "Private research release using historical benchmark and labeled simulation. No individual calibrated interval was available in the published interval study.",
  },
  {
    slug: "fernora",
    name: "Fernora",
    subtitle: "Immersive Botanical Web",
    category: "Creative",
    image: "fernora.webp",
    imageKind: "artwork",
    color: "#80bb76",
    overview:
      "An original botanical storefront concept built around a responsive plant specimen and editorial storytelling.",
    features: [
      "Localized pointer-responsive plant visual",
      "Collection filters and accessible product details",
      "Device-local plant bag",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    note: "Illustrative collection; stock, payments and fulfillment are not connected.",
    live: "https://fernora.vercel.app/",
  },
  {
    slug: "aureform",
    name: "Aureform",
    subtitle: "Interactive Architecture Experience",
    category: "Creative",
    image: "aureform.webp",
    imageKind: "artwork",
    color: "#e2b88d",
    overview:
      "An original architectural experience for an imagined coastal residence with both cinematic and interactive exploration.",
    features: [
      "Scroll-controlled ray-traced walkthrough",
      "WebGL architecture exploration with lighting modes",
      "Canvas fallback and accessible chapter navigation",
    ],
    stack: ["JavaScript", "WebGL", "Blender"],
    note: "Original visual studies, not surveyed or construction-ready drawings.",
    live: "https://aureform.vercel.app/",
  },
];
