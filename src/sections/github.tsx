import { useEffect, useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { TOTAL_REPOSITORIES } from "@/data/github-repository-total";

const GITHUB_USERNAME = "LinukaBandara";
const CACHE_KEY = "linuka-github-stats-v3";
const REFRESH_MS = 5 * 60_000;

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface GithubStatsData {
  repositories: { repos: number; stars: number; updatedAt: string } | null;
  activity: { totalContributions: number; cells: (ContributionDay | null)[]; updatedAt: string } | null;
}

const EMPTY_STATS: GithubStatsData = { repositories: null, activity: null };

export function GithubStats() {
  const [data, setData] = useState<GithubStatsData>(EMPTY_STATS);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    let lastRequest = 0;
    let controller: AbortController | null = null;
    let snapshot = EMPTY_STATS;
    try {
      const saved = localStorage.getItem(CACHE_KEY);
      if (saved) {
        const value = JSON.parse(saved) as GithubStatsData;
        if (value && ("repositories" in value) && ("activity" in value)) {
          snapshot = value;
          setData(snapshot);
        }
      }
    } catch { /* Storage may be disabled. */ }

    async function update() {
      if (!active || controller || Date.now() - lastRequest < 60_000) return;
      lastRequest = Date.now();
      controller = new AbortController();
      const timeout = window.setTimeout(() => controller?.abort(), 18000);
      try {
        const res = await fetch("/api/github-stats", { signal: controller.signal });
        if (!res.ok) throw new Error("GitHub data unavailable");
        const next = await res.json() as GithubStatsData;
        if (!active) return;
        snapshot = {
          repositories: next.repositories ?? snapshot.repositories,
          activity: next.activity ?? snapshot.activity,
        };
        setData(snapshot);
        setFailed(!next.repositories || !next.activity ||
          Date.now() - Date.parse(next.repositories?.updatedAt ?? "") > 12 * 60_000 ||
          Date.now() - Date.parse(next.activity?.updatedAt ?? "") > 12 * 60_000);
        try { localStorage.setItem(CACHE_KEY, JSON.stringify(snapshot)); } catch { /* Optional cache. */ }
      } catch {
        if (active) setFailed(true);
      } finally {
        window.clearTimeout(timeout);
        controller = null;
        if (active) setLoading(false);
      }
    }

    const onVisible = () => {
      if (document.visibilityState === "visible") void update();
    };
    void update();
    const timer = window.setInterval(onVisible, REFRESH_MS);
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", onVisible);
    return () => {
      active = false;
      controller?.abort();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", onVisible);
    };
  }, []);

  const cells = data.activity?.cells ?? Array.from({ length: 154 }, () => null);
  const activityTotal = data.activity?.totalContributions;
  const statusLabel = activityTotal != null
    ? `${activityTotal.toLocaleString("en-US")} in the last year${failed ? " · cached" : ""}`
    : loading ? "Loading live data…" : "Activity temporarily unavailable";
  const repoStatus = data.repositories
    ? failed ? "Last available GitHub data" : "Total repositories · GitHub activity live"
    : loading ? "Connecting to GitHub…" : "Repository data unavailable";

  return (
    <section
      id="github"
      className="section-shell scroll-mt-24 border-t border-white/[0.055]"
    >
      <div className="mx-auto max-w-[1120px]">
        <p className="section-kicker">My GitHub stats</p>

        <h2 className="section-title">
          <span className="block">Commits, projects</span>
          <span className="block">and activity.</span>
        </h2>

        <Reveal
          as="a"
          href={`https://github.com/${GITHUB_USERNAME}`}
          target="_blank"
          rel="noreferrer"
          className="github-card mt-12 block"
        >
          <div className="grid gap-8 lg:grid-cols-[.38fr_.62fr] lg:items-center">
            <div>
              <div className="flex items-center gap-3">
                <div className="rounded-full border border-white/10 bg-white/[0.04] p-3">
                  <Github size={20} />
                </div>

                <div>
                  <p className="font-display text-lg font-semibold text-white">
                    @{GITHUB_USERNAME}
                  </p>
                  <p className="text-xs text-zinc-600">{repoStatus}</p>
                </div>
              </div>

              <p className="mt-6 text-sm leading-6 text-zinc-500">
                Public work across full-stack systems, APIs, client websites
                and experiments.
              </p>

              <div className="mt-6 flex gap-8">
                <div>
                  <strong className="block font-display text-2xl text-white">
                    {data.repositories?.repos ?? TOTAL_REPOSITORIES}
                  </strong>
                  <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-zinc-600">
                    Total repos
                  </span>
                </div>

                <div>
                  <strong className="block font-display text-2xl text-white">
                    {data.repositories?.stars ?? "–"}
                  </strong>
                  <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-zinc-600">
                    Stars
                  </span>
                </div>

                <div>
                  <ArrowUpRight className="mt-1 text-zinc-600" size={18} />
                </div>
              </div>
            </div>

            <div>
              <div className="mb-3 flex justify-between gap-4 font-mono text-[8px] uppercase tracking-[0.12em] text-zinc-700">
                <span>Contribution graph</span>
                <span className="text-right">{statusLabel}</span>
              </div>

              <div className="contribution-scroll" >
                <div
                  className="contribution-grid"
                  aria-label="GitHub contribution activity, most recent 22 calendar weeks" role="img"
                >
                  {cells.map((cell, index) => (
                    <span
                      key={index}
                      title={cell ? `${cell.date}: ${cell.count} contributions` : undefined}
                      className={`contribution-cell ${cell ? `level-${cell.level}` : "contribution-empty"}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
