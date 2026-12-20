import "server-only";
import { FEATURED, HACKATHONS, HIDDEN_REPOS, PROFILE, REPO_FALLBACK_DESCRIPTIONS } from "@/lib/content";
import { logoFor, prettyName, type LogoSpec } from "@/lib/logo";

/**
 * Reads public repos from GitHub on the server.
 *
 * The result is cached for an hour (see `revalidate` below and in app/page.tsx),
 * so a new repo shows up on the live site within an hour without a redeploy,
 * and visitors never hit GitHub's rate limit.
 *
 * Optional: set GITHUB_TOKEN (server-only, NOT NEXT_PUBLIC_) in Vercel to raise
 * the limit. It is never sent to the browser.
 */

type ApiRepo = {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  fork: boolean;
  archived: boolean;
  pushed_at: string;
};

export type RepoCard = {
  repo: string;
  name: string;
  description: string;
  url: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  pushedAt: string;
  logo: LogoSpec;
  hackathon?: string;
};

export type GithubSnapshot = {
  ok: boolean;
  publicRepos: number | null;
  lastPush: { repo: string; at: string } | null;
  byName: Map<string, ApiRepo>;
  more: RepoCard[];
};

/**
 * GitHub descriptions here use decorative Unicode ("𝐀𝐮𝐭𝐨𝐧𝐨𝐦𝐨𝐮𝐬 ⸻ LLMs • ...") and
 * emoji. NFKC turns the maths-bold letters back into plain text, which reads
 * better and works with screen readers.
 */
export function cleanDescription(text: string | null): string {
  if (!text) return "";
  let t = text.normalize("NFKC");
  t = t.replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, "");
  // "Title ⸻ Tech • Tech | Sentence." -> keep the sentence after the bar when present.
  if (t.includes("|")) t = t.split("|").pop() ?? t;
  t = t.replace(/\s+/g, " ").trim();
  if (t && !/[.!?]$/.test(t)) t += ".";
  return t;
}

async function getJson<T>(path: string): Promise<T | null> {
  const token = process.env.GITHUB_TOKEN;
  try {
    const res = await fetch(`https://api.github.com${path}`, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "portfolio-site",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function getGithubSnapshot(): Promise<GithubSnapshot> {
  const user = PROFILE.githubUsername;
  const [repos, profile] = await Promise.all([
    getJson<ApiRepo[]>(`/users/${user}/repos?per_page=100&sort=pushed`),
    getJson<{ public_repos: number }>(`/users/${user}`),
  ]);

  if (!Array.isArray(repos)) {
    return { ok: false, publicRepos: profile?.public_repos ?? null, lastPush: null, byName: new Map(), more: [] };
  }

  const byName = new Map(repos.map((r) => [r.name, r]));
  const featured = new Set(FEATURED.map((p) => p.repo));
  const hidden = new Set(HIDDEN_REPOS);

  const visible = repos.filter((r) => !hidden.has(r.name) && !r.archived);
  const last = visible.filter((r) => !r.fork).sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))[0];

  const more: RepoCard[] = visible
    .filter((r) => !featured.has(r.name))
    .filter((r) => !r.fork || r.name in HACKATHONS)
    .map((r) => {
      const hack = HACKATHONS[r.name];
      const description = hack?.note ?? (cleanDescription(r.description) || REPO_FALLBACK_DESCRIPTIONS[r.name] || `${r.language ?? "Code"} project.`);
      return {
        repo: r.name,
        name: prettyName(r.name),
        description,
        url: r.html_url,
        homepage: r.homepage || null,
        language: r.language,
        stars: r.stargazers_count,
        pushedAt: r.pushed_at,
        hackathon: hack?.event,
        logo: logoFor({ name: r.name, hint: hack ? `${hack.event} ${hack.note}` : undefined, description: r.description, topics: r.topics, language: r.language }),
      };
    })
    // Hackathons first, then most recently worked on.
    .sort((a, b) => Number(!!b.hackathon) - Number(!!a.hackathon) || b.pushedAt.localeCompare(a.pushedAt));

  return {
    ok: true,
    publicRepos: profile?.public_repos ?? null,
    lastPush: last ? { repo: prettyName(last.name), at: last.pushed_at } : null,
    byName,
    more,
  };
}
