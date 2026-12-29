import { useEffect, useState } from "react";
import { ParticleWave } from "./ParticleWave";
import { GithubHub } from "./GithubHub";
import { projects, type Project, type Category } from "./projects";
import "./portfolio-v2.css";

const sections = [
  ["home", "Home"],
  ["work", "Work"],
  ["github", "GitHub"],
  ["engineering", "Engineering"],
  ["about", "About"],
  ["contact", "Contact"],
  ["footer", "Footer"],
] as const;
const categories = ["All", "Full-Stack", "AI & ML", "Creative"] as const;
const github = "https://github.com/LinukaBandara",
  linkedin = "https://www.linkedin.com/in/linukabandara/";
function Icon({ name, size = 16 }: { name: string; size?: number }) {
  const shapes: Record<string, React.ReactNode> = {
    arrow: <path d="M6 18 18 6M7 6h11v11" />,
    download: (
      <>
        <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" />
      </>
    ),
    code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6" />,
    layers: (
      <>
        <path d="m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5" />
      </>
    ),
    brain: (
      <>
        <path d="M12 4v16M12 5C7-1 2 5 5 9 0 11 3 17 6 17c0 5 6 5 6 1m0-13c5-6 10 0 7 4 5 2 2 8-1 8 0 5-6 5-6 1M6 9v4m12-4v4" />
      </>
    ),
    trophy: (
      <>
        <path d="M8 3h8v7a4 4 0 0 1-8 0V3ZM8 5H3v2a5 5 0 0 0 5 5m8-7h5v2a5 5 0 0 1-5 5M12 14v6m-5 1h10" />
      </>
    ),
    box: (
      <>
        <path d="m12 3 9 5v8l-9 5-9-5V8l9-5Z M3 8l9 5 9-5m-9 5v8" />
      </>
    ),
    mouse: (
      <>
        <rect x="7" y="2" width="10" height="20" rx="5" />
        <path d="M12 6v4" />
      </>
    ),
    menu: <path d="M3 7h18M3 12h18M3 17h18" />,
    close: <path d="m5 5 14 14M19 5 5 19" />,
  };
  if (name === "github")
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.75-.24.75-.53v-2.07c-3.08.67-3.73-1.31-3.73-1.31-.5-1.28-1.23-1.62-1.23-1.62-1.01-.68.08-.67.08-.67 1.12.08 1.7 1.15 1.7 1.15.99 1.7 2.6 1.21 3.24.93.1-.72.39-1.21.7-1.48-2.46-.28-5.05-1.23-5.05-5.48 0-1.21.43-2.2 1.14-2.98-.11-.28-.5-1.41.11-2.94 0 0 .93-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.04-1.14 3.04-1.14.62 1.53.23 2.66.12 2.94.71.78 1.14 1.77 1.14 2.98 0 4.26-2.59 5.2-5.06 5.48.4.35.75 1.02.75 2.06v3.12c0 .29.2.64.76.53A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
    );
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shapes[name] ?? shapes.box}
    </svg>
  );
}
function Logo() {
  return (
    <svg width="45" height="30" viewBox="0 0 64 40" aria-hidden="true">
      <path
        fill="#f5f5f5"
        d="M9 4h10L10 30h22l-3 7H0L9 4Zm24 0h17c10 0 14 5 9 12-2 3-5 4-8 5 5 1 6 4 4 8-2 5-8 8-15 8H29l3-7h10c4 0 6-1 7-4s-1-4-5-4H32l3-7h13c3 0 5-1 6-3s-1-3-4-3H31Z"
      />
      <path fill="#ff6709" d="M9 4h11l-3 9H6Z" />
    </svg>
  );
}

// Original geometric letterforms constructed to match the approved hero identity.
const glyphs: Record<string, { w: number; p: string }> = {
  L: { w: 48, p: "M5 3V31H47" },
  I: { w: 14, p: "M7 3V31" },
  N: { w: 58, p: "M5 31V3L53 31V3" },
  U: { w: 57, p: "M5 3V23L13 31H44L52 23V3" },
  K: { w: 57, p: "M5 3V31 M53 3L18 17 53 31 M5 17H18" },
  A: { w: 59, p: "M3 31 29.5 3 56 31 M15 20H44" },
  V: { w: 58, p: "M3 3 29 31 55 3" },
  S: { w: 57, p: "M52 3H12L5 9V13L12 17H45L52 21V25L45 31H5" },
  H: { w: 57, p: "M5 3V31M52 3V31M5 17H52" },
};
function NameLine({ word, className }: { word: string; className?: string }) {
  let x = 0;
  const items = [...word].map((ch, i) => {
    const g = glyphs[ch];
    const start = x;
    x += g.w + 5;
    return <path key={i} d={g.p} transform={`translate(${start} 1)`} />;
  });
  return (
    <svg
      className={className}
      viewBox={`0 0 ${x - 5} 36`}
      fill="none"
      stroke="currentColor"
      strokeWidth="7.4"
      strokeLinejoin="miter"
      strokeLinecap="square"
      aria-hidden="true"
    >
      {items}
    </svg>
  );
}
function Header({ detail = false, active = "home" }: { detail?: boolean; active?: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        document.querySelector<HTMLButtonElement>(".pv-menu")?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  const link = (id: string) => (detail ? "/#" + id : "#" + id);
  return (
    <header className="pv-header">
      <div className="pv-nav">
        <a
          onClick={() => setOpen(false)}
          href={link("home")}
          className="pv-logo"
          aria-label="Linuka Bandara home"
        >
          <Logo />
        </a>
        <nav className={open ? "pv-links pv-links-open" : "pv-links"} aria-label="Main navigation">
          {[
            ["home", "Home"],
            ["work", "Work"],
            ["engineering", "Engineering"],
            ["about", "About"],
          ].map(([id, label]) => (
            <a
              key={id}
              href={link(id)}
              className={active === id ? "pv-active" : ""}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="pv-nav-actions">
          <a href={github} aria-label="GitHub" target="_blank" rel="noreferrer">
            <Icon name="github" size={21} />
          </a>
          <a
            href={linkedin}
            aria-label="LinkedIn"
            target="_blank"
            rel="noreferrer"
            className="pv-linkedin"
          >
            in
          </a>
          <a
            className="pv-btn pv-contact-link"
            onClick={() => setOpen(false)}
            href={link("contact")}
          >
            Get in touch <Icon name="arrow" size={13} />
          </a>
          <button
            type="button"
            className="pv-menu"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <Icon name={open ? "close" : "menu"} size={23} />
          </button>
        </div>
      </div>
    </header>
  );
}
function ProjectMedia({ p, large = false }: { p: Project; large?: boolean }) {
  return (
    <div
      className={`pv-project-media pv-media-${p.slug} pv-${p.imageKind}${large ? " pv-media-large" : ""}`}
      style={{ "--project-color": p.color } as React.CSSProperties}
    >
      <img
        src={p.image.startsWith("/") ? p.image : "/projects/v2/" + p.image}
        alt={p.name + (p.imageKind === "screenshot" ? " interface screenshot" : " project visual")}
        loading={large ? "eager" : "lazy"}
      />
      {p.imageKind !== "screenshot" && p.slug !== "stackpick" ? (
        <span className="pv-media-title">{p.name}</span>
      ) : null}
    </div>
  );
}
function ProjectGrid() {
  const [filter, setFilter] = useState<Category | "All">("All"),
    [expanded, setExpanded] = useState(false);
  const filtered = projects.filter((p) => filter === "All" || p.category === filter);
  const shown = filter === "All" && !expanded ? filtered.slice(0, 8) : filtered;
  return (
    <section id="work" className="pv-section pv-work">
      <div className="pv-wrap">
        <div className="pv-section-head">
          <div>
            <p className="pv-kicker">
              <b>02</b> / FEATURED WORK
            </p>
            <h2>Selected Projects.</h2>
          </div>
          <div className="pv-filters" aria-label="Filter projects">
            {categories.map((c) => (
              <button
                type="button"
                key={c}
                aria-pressed={filter === c}
                className={filter === c ? "pv-filter pv-filter-active" : "pv-filter"}
                onClick={() => {
                  setFilter(c);
                  setExpanded(c !== "All");
                }}
              >
                {c} (
                {c === "All" ? projects.length : projects.filter((p) => p.category === c).length})
              </button>
            ))}
          </div>
        </div>
        <div className="pv-project-grid">
          {shown.map((p) => (
            <a
              href={"/work/" + p.slug}
              className="pv-project-card"
              key={p.slug}
              style={{ "--project-color": p.color } as React.CSSProperties}
            >
              <ProjectMedia p={p} />
              <div className="pv-project-meta">
                <span className="pv-project-icon">
                  <Icon
                    name={
                      p.category === "AI & ML"
                        ? "brain"
                        : p.category === "Creative"
                          ? "layers"
                          : "box"
                    }
                    size={17}
                  />
                </span>
                <span>
                  <strong>{p.name}</strong>
                  <small>{p.subtitle}</small>
                </span>
                <Icon name="arrow" size={17} />
              </div>
            </a>
          ))}
        </div>
        {filter === "All" ? (
          <button
            type="button"
            className="pv-showall"
            onClick={() => {
              if (expanded) document.getElementById("work")?.scrollIntoView();
              setExpanded((v) => !v);
            }}
          >
            {expanded ? "Show featured 8" : `View all ${projects.length} projects`}{" "}
            <span>{expanded ? "↑" : "↓"}</span>
          </button>
        ) : null}
        <span className="pv-sr" role="status">
          {shown.length} projects displayed
        </span>
      </div>
    </section>
  );
}
export function PortfolioV2() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const onScroll = () => {
      let last = "home";
      for (const [id] of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= Math.max(85, window.innerHeight * 0.3))
          last = id;
      }
      setActive(last);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="pv-site">
      <a className="pv-skip" href="#work">
        Skip to projects
      </a>
      <Header active={active} />
      <nav className="pv-rail" aria-label="Section navigation">
        {sections.map(([id, label], i) => (
          <a
            key={id}
            href={"#" + id}
            aria-label={label}
            aria-current={active === id ? "location" : undefined}
            className={active === id ? "pv-rail-active" : ""}
          >
            {String(i + 1).padStart(2, "0")}
          </a>
        ))}
      </nav>
      <main>
        <section id="home" className="pv-hero">
          <ParticleWave />
          <div className="pv-hero-shade" />
          <div className="pv-hero-copy">
            <p className="pv-hero-kicker">
              SOFTWARE ENGINEER &nbsp; / &nbsp; AI &amp; ML ENTHUSIAST
            </p>
            <h1 aria-label="Linuka Kavishan Bandara">
              <NameLine word="LINUKA" className="pv-name-first" />
              <NameLine word="KAVISHAN" className="pv-name-middle" />
              <span className="pv-name-last">
                BANDARA
                <span />
              </span>
            </h1>
            <p className="pv-hero-description">
              Building real-world software, applying intelligence
              <br className="pv-desktop-break" /> and crafting exceptional digital experiences.
            </p>
            <div className="pv-pill-row">
              <span>
                <Icon name="code" /> Full-Stack Development
              </span>
              <span>
                <Icon name="brain" /> AI &amp; Machine Learning
              </span>
              <span>
                <Icon name="layers" /> Creative Engineering
              </span>
            </div>
            <div className="pv-hero-buttons">
              <a className="pv-btn pv-primary" href="#work">
                Explore My Work <Icon name="arrow" />
              </a>
              <a className="pv-btn pv-outline" href="/resume.pdf" target="_blank" rel="noreferrer">
                View Résumé <Icon name="download" />
              </a>
            </div>
          </div>
          <div className="pv-focus">
            <small>// FOCUS</small>
            {["Design.", "Develop.", "Analyze.", "Automate.", "Deliver."].map((name, i) => (
              <div key={name} style={{ "--delay": i * 0.12 + "s" } as React.CSSProperties}>
                {" "}
                &gt; {name}
                {i === 4 ? <i /> : null}
              </div>
            ))}
          </div>
          <div className="pv-hero-stats">
            {[
              ["layers", String(projects.length), "Selected Projects"],
              ["code", "03", "Engineering Fields"],
              ["trophy", "04", "AI & ML Projects"],
            ].map(([icon, value, label]) => (
              <div key={label}>
                <Icon name={icon} size={24} />
                <span>
                  <strong>{value}</strong>
                  <small>{label}</small>
                </span>
              </div>
            ))}
          </div>
          <a className="pv-scrollcue" href="#work">
            <Icon name="mouse" size={24} /> Scroll to explore
          </a>
        </section>
        <ProjectGrid />
        <GithubHub />
        <section className="pv-section pv-lower" id="engineering">
          <div className="pv-wrap">
            <p className="pv-kicker">
              <b>04</b> / TECHNOLOGY
            </p>
            <h2>My engineering ecosystem.</h2>
            <div className="pv-stack-grid">
              {[
                [
                  "code",
                  "Full-stack engineering",
                  "React · TypeScript · Next.js · .NET · REST APIs",
                ],
                ["brain", "Applied AI & ML", "Python · Pandas · scikit-learn · ONNX"],
                ["layers", "Data & infrastructure", "PostgreSQL · SQLite · Supabase · Git"],
                ["box", "Creative engineering", "WebGL · GSAP · Responsive interfaces"],
              ].map(([icon, title, desc]) => (
                <article key={title}>
                  <Icon name={icon} size={26} />
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="pv-section pv-lower" id="about">
          <div className="pv-wrap pv-about-grid">
            <div>
              <p className="pv-kicker">
                <b>05</b> / ABOUT
              </p>
              <h2>The person behind the code.</h2>
            </div>
            <div>
              <p>
                I’m Linuka Kavishan Bandara, a developer building full-stack applications, practical
                machine learning projects and interactive web experiences. My focus is on turning
                ideas into thoughtful software — from data and architecture to the final interface.
              </p>
              <a className="pv-btn pv-outline" href="#work">
                Explore my work <Icon name="arrow" />
              </a>
            </div>
          </div>
        </section>
        <section className="pv-section pv-lower pv-contact" id="contact">
          <div className="pv-wrap">
            <p className="pv-kicker">
              <b>06</b> / CONTACT
            </p>
            <h2>Let’s build something meaningful.</h2>
            <p>Connect with me to discuss software engineering opportunities and projects.</p>
            <div>
              <a className="pv-btn pv-primary" href={linkedin} target="_blank" rel="noreferrer">
                Connect on LinkedIn <Icon name="arrow" />
              </a>
              <a className="pv-btn pv-outline" href={github} target="_blank" rel="noreferrer">
                GitHub <Icon name="github" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
function Footer() {
  return (
    <footer id="footer" className="pv-footer">
      <div className="pv-wrap">
        <div>
          <Logo />
          <span>LINUKA BANDARA</span>
          <a href="/#home">Back to top ↑</a>
        </div>
        <p>
          © {new Date().getFullYear()} Linuka Bandara{" "}
          <span>
            Built by <a href="https://ark-ii.studio">ARK II Studio ↗</a>
          </span>
        </p>
      </div>
    </footer>
  );
}
export function CaseStudy({ p }: { p: Project }) {
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <div className="pv-site pv-detail">
      <Header detail active="work" />
      <main className="pv-wrap pv-case">
        <a className="pv-back" href="/#work">
          ← All projects
        </a>
        <p className="pv-kicker">{p.category}</p>
        <h1>
          {p.name}
          <span>.</span>
        </h1>
        <p className="pv-case-lead">{p.overview}</p>
        <div className="pv-hero-buttons">
          {p.live && (
            <a className="pv-btn pv-primary" href={p.live} target="_blank" rel="noreferrer">
              Visit project <Icon name="arrow" />
            </a>
          )}
          {p.source && (
            <a className="pv-btn pv-outline" href={p.source} target="_blank" rel="noreferrer">
              Source code <Icon name="github" />
            </a>
          )}
        </div>
        <ProjectMedia p={p} large />
        <p className="pv-media-caption">
          {p.imageKind === "screenshot"
            ? "Project interface screenshot"
            : p.imageKind === "brand"
              ? "Project brand asset"
              : "Original project artwork"}
        </p>
        <section className="pv-case-content">
          <div>
            <h2>Engineering focus.</h2>
            <ul>
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Technology stack.</h2>
            <div className="pv-pill-row">
              {p.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            <h3>Scope &amp; limitations</h3>
            <p>{p.note}</p>
          </div>
        </section>
        <a href={"/work/" + next.slug} className="pv-next">
          Next project <strong>{next.name} ↗</strong>
        </a>
      </main>
      <Footer />
    </div>
  );
}
