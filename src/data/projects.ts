export type FeaturedProject = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  live: string | null;
  repo: string | null;
  image: string;
  tone: string;
};

export const featuredProjects: FeaturedProject[] = [
  {
    id: "01",
    name: "DispatchArc",
    tagline: "Field-service operations platform",
    description:
      "A full-stack operations platform modeled around the lifecycle of jobs, customers, scheduling, dispatch, invoicing and payments, with a PostgreSQL-backed API and tenant-aware workflows.",
    tech: ["ASP.NET Core", "C#", "PostgreSQL", "JWT", "Docker"],
    live: "https://dispatch-arc-eight.vercel.app/",
    repo: "https://github.com/LinukaBandara/DispatchArc",
    image: "/projects/dispatcharc.jpg",
    tone: "mint",
  },
  {
    id: "02",
    name: "BGS AgriStock",
    tagline: "Agricultural inventory intelligence",
    description:
      "An inventory-management product shaped around the workflow of a local agricultural-products business, with stock updates, reporting, product management and a frontend demo mode.",
    tech: ["JavaScript", "Full Stack", "MySQL", "Inventory", "Dashboard"],
    live: "https://bgs-agri-stock.vercel.app/",
    repo: "https://github.com/LinukaBandara/BGS-AgriStock",
    image: "/projects/bgs-agristock.jpg",
    tone: "green",
  },
  {
    id: "03",
    name: "Suranga Gems",
    tagline: "Premium gemstone brand experience",
    description:
      "A real client website for a natural gemstone business, taking the project from brief and brand direction through responsive development, deployment and handover.",
    tech: ["React", "CSS", "Responsive", "Brand UI", "Deployment"],
    live: "https://surangagems.com",
    repo: "https://github.com/LinukaBandara/suranga-gems",
    image: "/projects/suranga-gems.jpg",
    tone: "sapphire",
  },
  {
    id: "04",
    name: "ARK II",
    tagline: "Independent digital studio",
    description:
      "The studio platform behind this body of work. A self-directed experiment in typography-led layout, scroll-driven motion, responsive systems and premium digital presentation.",
    tech: ["React", "Vite", "Motion", "Lenis", "JavaScript"],
    live: "https://ark-ii.studio",
    repo: "https://github.com/LinukaBandara/ark-ii",
    image: "/projects/ark-ii.jpg",
    tone: "ember",
  },
  {
    id: "05",
    name: "StackPick",
    tagline: "Software discovery and comparison",
    description:
      "Compare software by task, budget and features. Short guides help small teams narrow their options before choosing a tool.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    live: "https://www.stackpick.tech/",
    repo: "https://github.com/LinukaBandara/StackPick",
    image: "/projects/stackpick.jpg",
    tone: "sapphire",
  },
  {
    id: "06",
    name: "Black8 Pool",
    tagline: "Pool and gaming arena bookings",
    description:
      "A booking site for a Balangoda gaming arena. Visitors can explore pool tables, gaming PCs and PS5 stations before choosing a session.",
    tech: ["JavaScript", "Supabase"],
    live: "https://black8-pool.pages.dev/",
    repo: null,
    image: "/projects/black8.jpg",
    tone: "green",
  },
  {
    id: "07",
    name: "INSYX",
    tagline: "Customer intelligence dashboard",
    description:
      "Explore customer segments, monthly revenue and purchasing patterns in a single dashboard. I built INSYX to practice turning transaction data into useful customer insights.",
    tech: ["Python", "Pandas", "scikit-learn", "FastAPI", "Next.js"],
    live: "https://insyx.vercel.app/",
    repo: null,
    image: "/projects/insyx.jpg",
    tone: "ember",
  },
  {
    id: "08",
    name: "GreenScope AI",
    tagline: "Plant health analysis",
    description:
      "A computer vision project for exploring plant health. Users can upload a leaf photo or use their camera to review possible conditions and confidence scores.",
    tech: ["ONNX", "Python", "TypeScript"],
    live: "https://greenscope-ai.vercel.app/",
    repo: null,
    image: "/projects/greenscope.jpg",
    tone: "green",
  },
  {
    id: "09",
    name: "Aureform",
    tagline: "Interactive architecture portfolio",
    description:
      "An architectural showcase that pairs full-screen photography with interactive spatial studies, lighting controls and chapter navigation.",
    tech: ["JavaScript", "WebGL", "Blender"],
    live: "https://aureform.vercel.app/",
    repo: null,
    image: "/projects/aureform.jpg",
    tone: "ember",
  },
  {
    id: "10",
    name: "Fernora",
    tagline: "Interactive plant collection",
    description:
      "A botanical storefront that invites visitors to browse indoor plants, explore varieties and learn how to care for them.",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://fernora.vercel.app/",
    repo: null,
    image: "/projects/fernora.jpg",
    tone: "mint",
  },
  {
    id: "11",
    name: "ArkPOS ERP",
    tagline: "Retail point of sale",
    description:
      "A retail workspace with PIN-based staff access. The public preview shows the sign-in screen, keeping store operations behind authentication.",
    tech: ["React", "Vite", "JavaScript"],
    live: "https://ark-pos.vercel.app/",
    repo: "https://github.com/LinukaBandara/ark-pos",
    image: "/projects/arkpos.jpg",
    tone: "sapphire",
  },
  {
    id: "12",
    name: "Echo Analytics",
    tagline: "Local customer feedback analysis",
    description:
      "I built Echo Analytics to explore sentiment classification. Import feedback, compare topics and review trends while keeping the data local.",
    tech: ["Python", "scikit-learn", "React"],
    live: null,
    repo: null,
    image: "/projects/echo.png",
    tone: "mint",
  },
];
