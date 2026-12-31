import { createFileRoute } from "@tanstack/react-router";
import { Projects } from "@/sections/projects";
import { Grain } from "@/components/grain";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Project gallery | Linuka Bandara" },
      {
        name: "description",
        content:
          "Explore software systems, client websites and machine learning projects by Linuka Bandara.",
      },
    ],
  }),
  component: Gallery,
});
function Gallery() {
  return (
    <main className="min-h-svh bg-black text-white">
      <Grain />
      <nav className="px-3 pt-4 sm:px-6" aria-label="Gallery navigation">
        <div className="nav-shell">
          <a className="nav-brand" href="/">
            <img src="/brand/lb-logo.png?v=emerald" alt="Linuka Bandara" width={46} height={34} className="lb-brand-logo" />
          </a>
          <a className="nav-cta" href="/#work">
            ← Featured work
          </a>
        </div>
      </nav>
      <Projects gallery />
    </main>
  );
}
