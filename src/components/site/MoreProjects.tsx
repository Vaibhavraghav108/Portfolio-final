import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/lib/content";
import type { RepoCard } from "@/lib/repos";
import { Reveal } from "./Motion";
import { LogoMark } from "./ProjectLogo";
import SectionHead from "./SectionHead";
import ShowMore from "./ShowMore";

const month = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { month: "short", year: "numeric" });

export default function MoreProjects({ repos }: { repos: RepoCard[] }) {
  if (repos.length === 0) return null;
  return (
    <section id="more" className="wrap py-16 md:py-20">
      <SectionHead
        index="02"
        eyebrow="More on GitHub"
        title="Hackathons and experiments."
        aside="This list updates itself from GitHub, and each project's logo is generated from what it does."
      />
      <Reveal>
      <ShowMore className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {repos.map((r) => (
          <div key={r.repo} className="h-full">
            <a href={r.homepage || r.url} target="_blank" rel="noopener" className="card card-lift group flex h-full flex-col gap-4 p-5">
              <div className="flex items-start justify-between gap-3">
                <LogoMark spec={r.logo} size={44} title={`${r.name} logo`} className="transition-transform duration-500 group-hover:-rotate-6" />
                <ArrowUpRight size={20} className="text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-xl font-bold tracking-tight">{r.name}</h3>
                  {r.hackathon && <span className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent-ink">{r.hackathon}</span>}
                </div>
                <p className="mt-1.5 line-clamp-3 text-[14.5px] leading-relaxed text-ink-2">{r.description}</p>
              </div>
              <p className="mt-auto font-mono text-xs text-muted">
                {[r.logo.category, r.language, month(r.pushedAt)].filter(Boolean).join(" · ")}
              </p>
            </a>
          </div>
        ))}
      </ShowMore>
      </Reveal>
      <Reveal className="mt-8 text-center">
        <a href={PROFILE.github} target="_blank" rel="noopener" className="link-u font-medium">
          Everything else is on GitHub →
        </a>
      </Reveal>
    </section>
  );
}
