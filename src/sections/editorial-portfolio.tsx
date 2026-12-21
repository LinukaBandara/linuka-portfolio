import { useEffect, useRef, useState } from "react";
import { featuredProjects } from "../data/projects";
import { skillGroups } from "../data/skills";
import { testimonials } from "../data/testimonials";
import "./editorial-portfolio.css";

const github = "https://github.com/LinukaBandara";
const linkedin = "https://www.linkedin.com/in/linukabandara/";
const navigation = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "github", label: "GitHub" },
];

const strengths = [
  { title: "Software systems", description: "Full-stack applications, reliable APIs and business workflows that solve practical problems.", tools: "C# · .NET · PostgreSQL" },
  { title: "Digital experiences", description: "Responsive websites and product interfaces shaped around clarity, usability and brand identity.", tools: "React · TypeScript · CSS" },
  { title: "From idea to launch", description: "Planning, database design, implementation, testing and deployment as a connected development process.", tools: "Git · Docker · REST APIs" },
];

type Activity = { repos: number | null; stars: number | null; contributions: number | null; levels: number[] };

function ActivityPanel() {
  const [activity, setActivity] = useState<Activity | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    async function read() {
      const results = await Promise.allSettled([
        fetch("https://api.github.com/users/LinukaBandara", { signal: controller.signal }).then(async r => {
          if (!r.ok) throw new Error("GitHub unavailable");
          return await r.json() as { public_repos?: number };
        }),
        fetch("https://api.github.com/users/LinukaBandara/repos?per_page=100", { signal: controller.signal }).then(async r => {
          if (!r.ok) throw new Error("Repository data unavailable");
          return await r.json() as { stargazers_count?: number }[];
        }),
        fetch("https://github-contributions-api.jogruber.de/v4/LinukaBandara?y=last", { signal: controller.signal }).then(async r => {
          if (!r.ok) throw new Error("Contribution data unavailable");
          return await r.json() as { contributions?: { date: string; count: number; level: number }[] };
        }),
      ]);
      if (controller.signal.aborted) return;
      const user = results[0].status === "fulfilled" ? results[0].value : null;
      const repos = results[1].status === "fulfilled" && Array.isArray(results[1].value) ? results[1].value : null;
      const days = results[2].status === "fulfilled" && Array.isArray(results[2].value.contributions)
        ? [...results[2].value.contributions].sort((a, b) => a.date.localeCompare(b.date)) : [];
      setActivity({
        repos: typeof user?.public_repos === "number" ? user.public_repos : null,
        stars: repos ? repos.reduce((sum, repo) => sum + (repo.stargazers_count ?? 0), 0) : null,
        contributions: days.length ? days.reduce((sum, d) => sum + (d.count || 0), 0) : null,
        levels: days.slice(-154).map(d => Number.isFinite(d.level) ? Math.max(0, Math.min(4, d.level)) : 0),
      });
    }
    void read();
    return () => controller.abort();
  }, []);

  return (
    <div className="ep-activity">
      <div>
        <p className="ep-eyebrow">Open source &amp; experiments</p>
        <h2>Building in public.</h2>
        <p>Browse the repositories behind my work, from business systems to interface experiments.</p>
        <a className="ep-button ep-button-light" href={github} target="_blank" rel="noreferrer">Explore GitHub <span aria-hidden="true">↗</span></a>
      </div>
      <div className="ep-activity-panel">
        <div className="ep-activity-head"><strong>@LinukaBandara</strong><span>{activity ? "GitHub activity" : "Loading activity…"}</span></div>
        <div className="ep-activity-stats">
          <div><strong>{activity?.repos ?? "—"}</strong><span>Public repositories</span></div>
          <div><strong>{activity?.stars ?? "—"}</strong><span>Repository stars</span></div>
          <div><strong>{activity?.contributions ?? "—"}</strong><span>Contributions in the past year</span></div>
        </div>
        {activity?.levels.length ? (
          <div className="ep-heatmap" role="img" aria-label="GitHub contribution activity, recent 22 weeks">
            {activity.levels.map((level, index) => <span key={index} data-level={level} />)}
          </div>
        ) : <p className="ep-activity-note" role="status">{activity ? "Live contribution history is temporarily unavailable." : "Retrieving contribution history…"}</p>}
      </div>
    </div>
  );
}

export function EditorialPortfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const progress = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0})`;
      frame = 0;
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("keydown", onKey);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  const heroProject = featuredProjects[0];

  return (
    <div className="ep">
      <a href="#work" className="ep-skip">Skip to selected work</a>
      <header className="ep-header">
        <div className="ep-header-inner">
          <a href="#top" className="ep-brand" onClick={() => setMenuOpen(false)}>LB<span>.</span></a>
          <nav aria-label="Main navigation" id="ep-nav" className={menuOpen ? "ep-nav ep-nav-open" : "ep-nav"}>
            {navigation.map(item => <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
            <a href="/resume.pdf" download="Linuka-Bandara-Resume.pdf" onClick={() => setMenuOpen(false)}>Résumé</a>
            <a className="ep-mobile-contact" href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>
          <a className="ep-button ep-header-cta" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
          <button className="ep-menu-toggle" aria-controls="ep-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>{menuOpen ? "Close" : "Menu"}</button>
        </div>
        <div className="ep-progress" aria-hidden="true"><div ref={progress} /></div>
      </header>

      <main id="top">
        <section className="ep-hero">
          <div className="ep-wrap">
            <div className="ep-hero-intro">
              <p className="ep-eyebrow ep-hero-entrance"><span className="ep-dot" /> Linuka Bandara / Full-stack developer</p>
              <h1 className="ep-hero-title ep-hero-entrance">Engineering<br />with <em>intent.</em></h1>
              <div className="ep-hero-aside ep-hero-entrance">
                <p>I build practical software systems and considered digital experiences, from the database to the interface.</p>
                <a href="#work" className="ep-button">View selected work <span aria-hidden="true">↓</span></a>
              </div>
            </div>
            <div className="ep-hero-showcase ep-hero-entrance">
              <div className="ep-hero-image">
                <img src={heroProject.image} alt="DispatchArc application preview" fetchPriority="high" width="1600" height="900" />
              </div>
              <div className="ep-hero-image-secondary">
                <img src={featuredProjects[2].image} alt="Suranga Gems website preview" width="1600" height="900" />
              </div>
              <div className="ep-hero-caption">
                <span>Featured projects</span>
                <span>Software &amp; digital experiences</span>
              </div>
            </div>
            <div className="ep-hero-bottom"><span>Available for opportunities</span><a href="#work">Scroll to explore ↓</a></div>
          </div>
        </section>

        <section id="work" className="ep-section ep-work">
          <div className="ep-wrap">
            <div className="ep-section-heading ep-reveal">
              <div><p className="ep-eyebrow">Selected work</p><h2>Ideas made real.</h2></div>
              <p>Projects spanning business operations, inventory, client websites and independent digital design.</p>
            </div>
            <div className="ep-project-grid">
              {featuredProjects.map((project) => (
                <article key={project.id} className="ep-project ep-reveal">
                  <a className="ep-project-image" href={project.live ?? project.repo} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} project`}>
                    <img src={project.image} alt={`${project.name} interface preview`} loading="lazy" decoding="async" width="1600" height="900" />
                    <span className="ep-project-open" aria-hidden="true">↗</span>
                  </a>
                  <div className="ep-project-copy">
                    <p className="ep-project-tagline">{project.tagline}</p>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <div className="ep-tags">{project.tech.map(t => <span key={t}>{t}</span>)}</div>
                    <div className="ep-project-links">
                      {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live project ↗</a>}
                      <a href={project.repo} target="_blank" rel="noreferrer">Source code ↗</a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <a className="ep-button ep-button-outline ep-all-work" href={github} target="_blank" rel="noreferrer">All repositories <span aria-hidden="true">↗</span></a>
          </div>
        </section>

        <section id="about" className="ep-section ep-about">
          <div className="ep-wrap">
            <div className="ep-section-heading ep-reveal">
              <div><p className="ep-eyebrow">About me</p><h2>Curiosity.<br />Craft. Code.</h2></div>
              <div><p>I'm Linuka, a software engineering student focused on full-stack applications, business systems and responsive design.</p><p>I connect thoughtful interfaces with practical architecture and maintainable implementation.</p></div>
            </div>
            <div className="ep-strengths">
              {strengths.map(s => <article className="ep-strength ep-reveal" key={s.title}><h3>{s.title}</h3><p>{s.description}</p><span>{s.tools}</span></article>)}
            </div>
            <div className="ep-stack ep-reveal">
              <h3>My toolkit</h3>
              <div>{skillGroups.map(group => <div className="ep-stack-row" key={group.label}><strong>{group.label}</strong><div>{group.items.map(item => <span key={item}>{item}</span>)}</div></div>)}</div>
            </div>
          </div>
        </section>

        <section id="education" className="ep-section ep-education">
          <div className="ep-wrap ep-education-layout ep-reveal">
            <div><p className="ep-eyebrow">Education</p><h2>Always learning.<br />Always building.</h2><p>I develop my skills through coursework and real application projects, from the first idea to deployment.</p></div>
            <div className="ep-education-card">
              <p className="ep-eyebrow">2025 – Present</p>
              <h3>Higher Diploma in Computing &amp; Software Engineering</h3>
              <p>ICBT Campus, Colombo</p>
              <div className="ep-tags">{["Software engineering", "Database design", "Web development", "System design", "Data structures"].map(t => <span key={t}>{t}</span>)}</div>
              <a href="/resume.pdf" download="Linuka-Bandara-Resume.pdf" className="ep-button ep-button-outline">Download résumé <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </section>

        {testimonials.length > 0 && <section className="ep-section ep-work"><div className="ep-wrap"><div className="ep-section-heading"><div><p className="ep-eyebrow">Feedback</p><h2>What clients say.</h2></div></div><div className="ep-strengths">{testimonials.map(t => <figure key={t.name} className="ep-strength"><blockquote>{t.quote}</blockquote><figcaption>{t.name} · {t.role}</figcaption></figure>)}</div></div></section>}

        <section id="github" className="ep-section ep-github"><div className="ep-wrap ep-reveal"><ActivityPanel /></div></section>

        <section id="contact" className="ep-contact">
          <div className="ep-wrap">
            <div className="ep-contact-main ep-reveal">
              <div><p className="ep-eyebrow">Let's connect</p><h2>Bring your<br />ideas <em>to life.</em></h2></div>
              <div><p>For software projects, freelance collaborations and professional opportunities, reach out through my existing channels.</p><a className="ep-button" href="mailto:Linukaipad@gmail.com">Send an email <span aria-hidden="true">↗</span></a><a className="ep-button ep-button-light" href={linkedin} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></div>
            </div>
            <footer className="ep-footer">
              <a href="#top" className="ep-brand">LB<span>.</span></a>
              <p>© 2026 Linuka Bandara</p>
              <div><a href={github} target="_blank" rel="noreferrer">GitHub</a><a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href="https://www.instagram.com/_linu_ka" target="_blank" rel="noreferrer">Instagram</a><a href="https://wa.me/94764577717" target="_blank" rel="noreferrer">WhatsApp</a><a href="#top">Back to top ↑</a></div>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}
