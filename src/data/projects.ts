export type FeaturedProject = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  live: string | null;
  repo: string | null;
  image: string | null;
  cover?: string;
  coverStyle?: "terminal";
  tone: string;
};

export const projects: FeaturedProject[] = [
  {
    id: "01",
    name: "StackPick",
    tagline: "Software discovery and comparison",
    description:
      "Compare software by task, budget and features. Short guides help small teams narrow their options before choosing a tool.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    live: "https://www.stackpick.tech/",
    repo: "https://github.com/LinukaBandara/StackPick",
    image: "/projects/stackpick.jpg",
    cover: "/projects/covers/stackpick-cover.webp",
    tone: "sapphire",
  },
  {
    id: "02",
    name: "INSYX",
    tagline: "Customer intelligence dashboard",
    description:
      "Explore customer segments, monthly revenue and purchasing patterns in a single dashboard. I built INSYX to practice turning transaction data into useful customer insights.",
    tech: ["Python", "Pandas", "scikit-learn", "FastAPI", "Next.js"],
    live: null,
    repo: null,
    image: "/projects/insyx.jpg",
    cover: "/projects/covers/insyx-cover.webp",
    tone: "ember",
  },
  {
    id: "03",
    name: "Black8 Pool",
    tagline: "Pool and gaming arena bookings",
    description:
      "A booking site for a Balangoda gaming arena. Visitors can explore pool tables, gaming PCs and PS5 stations before choosing a session.",
    tech: ["JavaScript", "Supabase"],
    live: "https://black8-pool.pages.dev/",
    repo: null,
    image: "/projects/black8.jpg",
    cover: "/projects/covers/black8-cover.webp",
    tone: "green",
  },
  {
    id: "04",
    name: "ArkPOS ERP",
    tagline: "Retail point of sale",
    description:
      "A retail POS and ERP prototype with a multi-branch owner dashboard, sales analytics, inventory alerts, purchasing and register checkout. The dashboard capture shows sample data; the live demo opens at the PIN entry screen.",
    tech: ["React", "Vite", "JavaScript"],
    live: "https://ark-pos.vercel.app/",
    repo: "https://github.com/LinukaBandara/ark-pos",
    image: "/projects/arkpos.jpg",
    cover: "/projects/covers/arkpos-cover.webp",
    coverStyle: "terminal",
    tone: "sapphire",
  },
  {
    id: "05",
    name: "Suranga Gems",
    tagline: "Premium gemstone brand experience",
    description:
      "A real client website for a natural gemstone business, taking the project from brief and brand direction through responsive development, deployment and handover.",
    tech: ["React", "CSS", "Responsive", "Brand UI", "Deployment"],
    live: "https://surangagems.com",
    repo: "https://github.com/LinukaBandara/suranga-gems",
    image: "/projects/suranga-gems.jpg",
    cover: "/projects/covers/suranga-cover.webp",
    tone: "sapphire",
  },
  {
    id: "06",
    name: "BGS AgriStock",
    tagline: "Agricultural inventory intelligence",
    description:
      "An inventory-management product shaped around the workflow of a local agricultural-products business, with stock updates, reporting, product management and a frontend demo mode.",
    tech: ["JavaScript", "Full Stack", "MySQL", "Inventory", "Dashboard"],
    live: "https://bgs-agri-stock.vercel.app/",
    repo: "https://github.com/LinukaBandara/BGS-AgriStock",
    image: "/projects/bgs-agristock.jpg",
    cover: "/projects/covers/bgs-cover.webp",
    tone: "green",
  },
  {
    id: "07",
    name: "DispatchArc",
    tagline: "Field-service operations platform",
    description:
      "A full-stack operations platform modeled around the lifecycle of jobs, customers, scheduling, dispatch, invoicing and payments, with a PostgreSQL-backed API and tenant-aware workflows.",
    tech: ["ASP.NET Core", "C#", "PostgreSQL", "JWT", "Docker"],
    live: "https://dispatch-arc-eight.vercel.app/",
    repo: "https://github.com/LinukaBandara/DispatchArc",
    image: "/projects/dispatcharc.jpg",
    cover: "/projects/covers/dispatch-cover.webp",
    tone: "mint",
  },
  {
    name: "DOMIQ",
    tagline: "Property intelligence research",
    description:
      "I used historical housing transactions to explore how building age, location and nearby services relate to property prices.",
    tech: ["Python", "scikit-learn", "FastAPI", "Next.js"],
    live: null,
    repo: null,
    image: "/projects/domiq.webp",
    cover: "/projects/covers/domiq-cover.webp",
    tone: "green",
    id: "08",
  },
  {
    id: "09",
    name: "Echo Analytics",
    tagline: "Local customer feedback analysis",
    description:
      "I built Echo Analytics to explore sentiment classification. Import feedback, compare topics and review trends while keeping the data local.",
    tech: ["Python", "scikit-learn", "React"],
    live: null,
    repo: null,
    image: "/projects/echo.png",
    cover: "/projects/covers/echo-cover.webp",
    tone: "mint",
  },
  {
    id: "10",
    name: "Melt & Blend",
    tagline: "Motion-led dessert and smoothie experience",
    description:
      "An original café brand website built around expressive product visuals, flavor-led browsing and cinematic transitions.",
    tech: ["Next.js", "Web animation", "Responsive design"],
    live: null,
    repo: null,
    image: "/projects/melt-blend.jpg",
    cover: "/projects/covers/melt-cover.webp",
    tone: "ember",
  },
  {
    name: "BMW M4 Experience",
    tagline: "Interactive automotive showcase",
    description:
      "A digital study of the BMW M4 that combines an interactive 3D studio with exterior, interior and performance views.",
    tech: ["3D", "Web animation"],
    live: "https://bmw-m-experience-theta.vercel.app/",
    repo: null,
    image: "/projects/bmw.jpg",
    cover: "/projects/covers/bmw-cover.webp",
    tone: "sapphire",
    id: "11",
  },
];
export const featuredProjects = projects.slice(0, 7);
