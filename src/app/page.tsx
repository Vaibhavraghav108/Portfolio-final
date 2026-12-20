import About from "@/components/site/About";
import Contact from "@/components/site/Contact";
import Experience from "@/components/site/Experience";
import Footer from "@/components/site/Footer";
import Hero from "@/components/site/Hero";
import MoreProjects from "@/components/site/MoreProjects";
import { MotionProvider } from "@/components/site/Motion";
import Nav from "@/components/site/Nav";
import Work, { type FeaturedView } from "@/components/site/Work";
import { FEATURED } from "@/lib/content";
import { logoFor } from "@/lib/logo";
import { getGithubSnapshot } from "@/lib/repos";

// Rebuild the page at most once an hour so new GitHub repos appear on their own.
export const revalidate = 3600;

function timeAgo(iso: string): string {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  const steps: [number, string][] = [
    [60 * 60 * 24 * 365, "year"],
    [60 * 60 * 24 * 30, "month"],
    [60 * 60 * 24 * 7, "week"],
    [60 * 60 * 24, "day"],
    [60 * 60, "hour"],
  ];
  for (const [size, unit] of steps) {
    const n = Math.floor(s / size);
    if (n >= 1) return `${n} ${unit}${n > 1 ? "s" : ""} ago`;
  }
  return "within the last hour";
}

const monthYear = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { month: "short", year: "numeric" });

export default async function Home() {
  const gh = await getGithubSnapshot();

  const featured: FeaturedView[] = FEATURED.map((p) => {
    const live = gh.byName.get(p.repo);
    return {
      ...p,
      updated: live ? monthYear(live.pushed_at) : null,
      logo: logoFor({ name: p.repo, hint: p.logoHint, description: live?.description ?? p.summary, topics: live?.topics, language: live?.language }),
    };
  });

  return (
    <MotionProvider>
      <Nav />
      <main>
        <Hero
          lastPush={gh.lastPush ? { repo: gh.lastPush.repo, ago: timeAgo(gh.lastPush.at) } : null}
          publicRepos={gh.publicRepos}
        />
        <Work projects={featured} />
        <MoreProjects repos={gh.more} />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
    </MotionProvider>
  );
}
