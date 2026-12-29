import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "./projects";
import "./precision.css";

const mail = "mailto:Linukaipad@gmail.com";
const asset = (p: Project) => (p.image.startsWith("/") ? p.image : "/projects/v2/" + p.image);
function Nav() {
  return (
    <header className="pr-wrap pr-header">
      <a href="/" aria-label="Linuka Bandara home">
        <svg width="56" height="34" viewBox="0 0 68 38" aria-hidden="true">
          <path
            fill="currentColor"
            fillRule="evenodd"
            d="M15 2H29L18 26H33L29 36H0ZM36 2H58C70 2 68 15 58 19C66 25 57 36 47 36H21ZM45 10L42 16H49C54 16 56 10 51 10ZM39 22L36 28H45C50 28 51 22 47 22Z"
          />
        </svg>
      </a>
      <nav aria-label="Primary">
        <a href="/#work">Work</a>
        <a href="/#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}
function Contact() {
  return (
    <footer id="contact">
      <div className="pr-wrap">
        <a className="pr-touch" href={mail}>
          Get in touch ↗
        </a>
        <div className="pr-social">
          <a href="https://github.com/LinukaBandara">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/linukabandara/">LinkedIn ↗</a>
          <a href={mail}>Email me ↗</a>
        </div>
        <small>
          Built by <a href="https://ark-ii.studio">ARK II Studio ↗</a>
        </small>
        <img alt="" loading="lazy" src="/precision/keys.webp" width="800" height="600" />
      </div>
    </footer>
  );
}

const layers = [
  ["base", 50, 23],
  ["board", 34, 16],
  ["glass", 22.5, 12],
  ["fins", 11, 8],
  ["lid", 0, 3],
] as const;
function Processor() {
  const ref = useRef<HTMLButtonElement>(null);
  const [closed, setClosed] = useState(false);
  useEffect(() => {
    const node = ref.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    function draw() {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const ratio = motion.matches
        ? 0
        : Math.min(1, Math.max(0, (innerHeight * 0.1 - rect.top) / (rect.height * 0.52)));
      node.style.setProperty("--assembly", String(ratio * ratio * (3 - 2 * ratio)));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    draw();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <button
      type="button"
      className="pr-cpu"
      ref={ref}
      onClick={() => setClosed((v) => !v)}
      aria-label={closed ? "Separate processor layers" : "Assemble processor"}
      title={closed ? "Separate layers" : "Assemble processor"}
      data-closed={closed}
    >
      {layers.map(([name, y, end]) => (
        <img
          key={name}
          src={"/precision/" + name + ".webp"}
          alt=""
          draggable={false}
          width="980"
          height="680"
          style={
            {
              top: y + "%",
              "--travel": (end - y) * 2 + "%",
              "--manual": (end + 9 - y) * 2 + "%",
            } as React.CSSProperties
          }
        />
      ))}
    </button>
  );
}
function Work() {
  const [all, setAll] = useState(false);
  const [index, setIndex] = useState(1);
  const p = projects[index];
  return (
    <section className="pr-work pr-wrap" id="work">
      <div className="pr-row">
        <h2>Work</h2>
        <button
          aria-expanded={all}
          aria-controls="project-list"
          onClick={() => {
            setAll(!all);
            if (index >= 8) setIndex(1);
          }}
        >
          {all ? "Featured 8 ↑" : "All " + projects.length + " projects ↗"}
        </button>
      </div>
      <div className="pr-projects">
        <div id="project-list">
          {projects.slice(0, all ? projects.length : 8).map((item, i) => (
            <a
              key={item.slug}
              href={"/work/" + item.slug}
              onFocus={() => setIndex(i)}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setIndex(i);
              }}
              data-selected={i === index}
            >
              <span>{String(i + 1).padStart(2, "0")}</span>
              {item.name}
              <span aria-hidden="true">→</span>
            </a>
          ))}
        </div>
        <a
          className="pr-preview"
          href={"/work/" + p.slug}
          aria-label={"View " + p.name + " case study"}
        >
          <div key={p.slug} className={"pr-screen pr-" + p.imageKind}>
            <img src={asset(p)} alt={p.name} loading="lazy" />
          </div>
        </a>
      </div>
    </section>
  );
}
const focus = [
  [
    "Product Engineering",
    "I turn day-to-day tasks like booking a pool table or tracking stock into clear, usable workflows.",
  ],
  [
    "System Design",
    "I map how data moves between the interface, services and database before choosing the tools.",
  ],
  [
    "Performance & Quality",
    "I test loading, keyboard navigation and error states alongside the main user journey.",
  ],
  [
    "Developer Experience",
    "I build reusable components and document setup steps to make the next change easier.",
  ],
];
export function PortfolioV2() {
  return (
    <div className="precision">
      <Nav />
      <main>
        <section className="pr-wrap pr-hero">
          <div>
            <h1>
              Linuka
              <br />
              Bandara.
            </h1>
            <p>Software Engineer</p>
            <a href="#work">Explore work　→</a>
          </div>
          <Processor />
          <i aria-hidden="true" />
          <i aria-hidden="true" />
        </section>
        <Work />
        <section className="pr-wrap pr-about" id="about">
          <div>
            <h2>Engineering</h2>
            {focus.map(([title, body]) => (
              <details key={title}>
                <summary>{title}</summary>
                <p>{body}</p>
              </details>
            ))}
          </div>
          <img src="/precision/module.webp" width="520" height="920" alt="" loading="lazy" />
          <div>
            <h2>About</h2>
            <p>I’m Linuka Bandara, a software engineer based in Sri Lanka.</p>
            <p>
              I build software for businesses and explore machine learning through projects in
              customer analytics, property valuation and plant health.
            </p>
            <a href="/resume.pdf">View résumé ↗</a>
          </div>
        </section>
      </main>
      <Contact />
    </div>
  );
}
export function CaseStudy({ p }: { p: Project }) {
  const next = projects[(projects.findIndex((item) => item.slug === p.slug) + 1) % projects.length];
  return (
    <div className="precision">
      <Nav />
      <main className="pr-wrap pr-detail">
        <a href="/#work">← Work</a>
        <h1>{p.name}</h1>
        <p>{p.overview}</p>
        <div className="pr-social">
          {p.live && <a href={p.live}>Visit project ↗</a>}
          {p.source && <a href={p.source}>Source code ↗</a>}
        </div>
        <figure className={"pr-" + p.imageKind}>
          <img
            src={asset(p)}
            alt={p.name + " " + (p.imageKind === "screenshot" ? "interface" : p.imageKind)}
          />
        </figure>
        <div className="pr-info">
          <div>
            <h2>Engineering</h2>
            {p.features.map((f) => (
              <p key={f}>{f}</p>
            ))}
          </div>
          <div>
            <h2>Technology</h2>
            <p>{p.stack.join(" · ")}</p>
            <p>{p.note}</p>
          </div>
        </div>
        <a className="pr-row" href={"/work/" + next.slug}>
          Next project <strong>{next.name} ↗</strong>
        </a>
      </main>
      <Contact />
    </div>
  );
}
export function Missing() {
  return (
    <div className="precision">
      <Nav />
      <main className="pr-wrap pr-detail">
        <h1>404.</h1>
        <p>We couldn’t find this page.</p>
        <a href="/#work">Explore work →</a>
      </main>
      <Contact />
    </div>
  );
}
