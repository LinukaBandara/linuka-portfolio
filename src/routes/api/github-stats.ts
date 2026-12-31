import { createFileRoute } from "@tanstack/react-router";
import { TOTAL_REPOSITORIES } from "../../data/github-repository-total";

const USER = "LinukaBandara";
const REFRESH_MS = 5 * 60_000;

type ContributionDay = { date: string; count: number; level: number };
type RepositoryStats = { repos: number; stars: number; updatedAt: string };
type ActivityStats = { totalContributions: number; cells: (ContributionDay | null)[]; updatedAt: string };
type Stats = { repositories: RepositoryStats | null; activity: ActivityStats | null };

let cached: Stats = { repositories: null, activity: null };
let lastSuccess = 0;
let inflight: Promise<Stats> | null = null;

async function request(url: string, accept = "application/json") {
  const res = await fetch(url, {
    headers: { Accept: accept, "User-Agent": "LinukaBandara-Portfolio" },
    signal: AbortSignal.timeout(7500),
  });
  if (!res.ok) throw new Error("Upstream response " + res.status);
  return res;
}

async function repositoryStats(): Promise<RepositoryStats> {
  let stars = 0;
  let page = 1;
  while (true) {
    const res = await request(`https://api.github.com/users/${USER}/repos?type=owner&per_page=100&page=${page}`, "application/vnd.github+json");
    const batch = await res.json() as { private: boolean; stargazers_count: number; owner: { login: string } }[];
    if (!Array.isArray(batch)) throw new Error("Invalid repository response");
    for (const repo of batch) {
      if (repo.private || repo.owner?.login.toLowerCase() !== USER.toLowerCase()) continue;
      if (!Number.isSafeInteger(repo.stargazers_count)) throw new Error("Invalid star count");
      stars += repo.stargazers_count;
    }
    if (!res.headers.get("link")?.includes('rel="next"')) break;
    page++;
  }
  return { repos: TOTAL_REPOSITORIES, stars, updatedAt: new Date().toISOString() };
}

async function activityStats(): Promise<ActivityStats> {
  const res = await request(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`);
  const json = await res.json() as { contributions?: ContributionDay[] };
  const days = json.contributions;
  if (!Array.isArray(days) || days.length < 300 || !days.every(d =>
    /^\d{4}-\d{2}-\d{2}$/.test(d.date) &&
    Number.isSafeInteger(d.count) && d.count >= 0 &&
    Number.isInteger(d.level) && d.level >= 0 && d.level <= 4
  )) throw new Error("Invalid contribution data");
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const last = new Date(sorted[sorted.length - 1].date + "T00:00:00Z");
  // Calendar columns run Sunday through Saturday; leave future days empty.
  const end = new Date(last);
  end.setUTCDate(end.getUTCDate() + 6 - end.getUTCDay());
  const byDate = new Map(sorted.map(day => [day.date, day]));
  const cells = Array.from({ length: 154 }, (_, index) => {
    const date = new Date(end);
    date.setUTCDate(end.getUTCDate() - 153 + index);
    return byDate.get(date.toISOString().slice(0, 10)) ?? null;
  });
  return {
    totalContributions: sorted.reduce((sum, d) => sum + d.count, 0),
    cells,
    updatedAt: new Date().toISOString(),
  };
}

async function refresh() {
  const [repositories, activity] = await Promise.allSettled([repositoryStats(), activityStats()]);
  cached = {
    repositories: repositories.status === "fulfilled" ? repositories.value : cached.repositories,
    activity: activity.status === "fulfilled" ? activity.value : cached.activity,
  };
  // Do not cache a failed source as a successful refresh.
  lastSuccess = repositories.status === "fulfilled" && activity.status === "fulfilled" ? Date.now() : 0;
  return cached;
}

export const Route = createFileRoute("/api/github-stats")({
  server: {
    handlers: {
      GET: async () => {
        if (Date.now() - lastSuccess > REFRESH_MS) {
          inflight ??= refresh().finally(() => { inflight = null; });
          await inflight;
        }
        return Response.json(cached, {
          headers: {
            "Cache-Control": "public, max-age=0, must-revalidate",
            "CDN-Cache-Control": lastSuccess ? "public, s-maxage=300, stale-while-revalidate=60" : "public, s-maxage=30",
          },
        });
      },
    },
  },
});
