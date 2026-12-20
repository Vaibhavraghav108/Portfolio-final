import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { FaGithub, FaProductHunt } from "react-icons/fa6";
import type { FeaturedProject } from "@/lib/content";
import type { LogoSpec } from "@/lib/logo";
import { Reveal, Stagger, StaggerItem } from "./Motion";
import { AutoVideo, FlowDiagram } from "./Media";
import { LogoCover, LogoMark } from "./ProjectLogo";
import SectionHead from "./SectionHead";

export type FeaturedView = FeaturedProject & { logo: LogoSpec; updated: string | null };

/** The visual at the top of a card: video, screenshot, pipeline, or generated cover. */
function ProjectMedia({ p, lead = false }: { p: FeaturedView; lead?: boolean }) {
  const m = p.media;
  const sizes = lead ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 768px) 560px, 100vw";
  if (!m) return <LogoCover spec={p.logo} name={p.name} className="h-full min-h-[220px]" />;
  if (m.kind === "flow") return <FlowDiagram steps={m.steps} caption={m.caption} spec={p.logo} />;
  const frame = "h-auto w-full rounded-xl border-[1.5px] border-ink shadow-[4px_4px_0_#141414] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-1 group-hover:scale-[1.02]";
  return (
    <div
      className="flex h-full items-center justify-center bg-[radial-gradient(rgba(20,20,20,0.13)_1px,transparent_1px)] p-5 [background-size:14px_14px] sm:p-7"
      style={{ backgroundColor: lead ? "#dfe6f0" : "#e9e4d8" }}
    >
      {m.kind === "video" ? (
        <AutoVideo mp4={m.mp4} webm={m.webm} poster={m.poster} alt={m.alt} width={m.width} height={m.height} className={`${frame} ${m.width < m.height * 1.3 ? "max-h-[340px] !w-auto" : ""}`} />
      ) : (
        <Image src={m.src} alt={m.alt} width={m.width} height={m.height} sizes={sizes} className={frame} priority={lead} />
      )}
    </div>
  );
}

function LinkRow({ links }: { links: FeaturedProject["links"] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {links.map((l) => {
        const isGh = l.href.includes("github.com");
        const isPh = l.href.includes("producthunt.com");
        return (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink px-3.5 py-1.5 text-sm font-semibold transition-colors hover:bg-ink hover:text-paper"
          >
            {isGh ? <FaGithub size={15} /> : isPh ? <FaProductHunt size={15} /> : null}
            {l.label}
            <ArrowUpRight size={14} />
          </a>
        );
      })}
    </div>
  );
}

function Title({ p, big = false }: { p: FeaturedView; big?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <LogoMark spec={p.logo} size={big ? 44 : 38} title={`${p.name} logo`} />
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className={`font-display font-bold tracking-tight ${big ? "text-3xl" : "text-2xl"}`}>{p.name}</h3>
          {p.badge && <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold text-white">{p.badge}</span>}
        </div>
        <p className="font-mono text-xs text-muted">
          {p.logo.category} · {p.updated ? `updated ${p.updated}` : p.year}
        </p>
      </div>
    </div>
  );
}

function Highlights({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((h) => (
        <li key={h} className="flex gap-2.5 text-[15px] leading-snug text-ink-2">
          <Check size={17} className="mt-0.5 shrink-0 text-accent" strokeWidth={2.5} />
          {h}
        </li>
      ))}
    </ul>
  );
}

function Stack({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((s) => (
        <span key={s} className="chip">
          {s}
        </span>
      ))}
    </div>
  );
}

function LeadCard({ p, first = false }: { p: FeaturedView; first?: boolean }) {
  return (
    <Reveal>
      <article className="card card-lift group grid overflow-hidden lg:grid-cols-[1.2fr_1fr]">
        <div className="relative overflow-hidden border-b-[1.5px] border-ink lg:border-b-0 lg:border-r-[1.5px]">
          <ProjectMedia p={p} lead={first} />
        </div>
        <div className="flex flex-col gap-5 p-6 md:p-8">
          <Title p={p} big={first} />
          <div>
            <p className="font-display text-xl font-semibold leading-snug tracking-tight md:text-2xl">{p.tagline}</p>
            <p className="mt-3 text-[15.5px] leading-relaxed text-ink-2">{p.summary}</p>
          </div>
          <Highlights items={p.highlights} />
          <div className="mt-auto flex flex-col gap-4 pt-1">
            <Stack items={p.stack} />
            <LinkRow links={p.links} />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function ProjectCard({ p }: { p: FeaturedView }) {
  return (
    <article className="card card-lift group flex h-full flex-col overflow-hidden">
      <div className="aspect-[16/11] overflow-hidden border-b-[1.5px] border-ink">
        <ProjectMedia p={p} />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <Title p={p} />
        <div>
          <p className="font-display text-lg font-semibold leading-snug tracking-tight">{p.tagline}</p>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{p.summary}</p>
        </div>
        <Highlights items={p.highlights.slice(0, 3)} />
        <div className="mt-auto flex flex-col gap-4 pt-1">
          <Stack items={p.stack} />
          <LinkRow links={p.links} />
        </div>
      </div>
    </article>
  );
}

export default function Work({ projects }: { projects: FeaturedView[] }) {
  const [lead, ...others] = projects;
  // With an odd number left, the last one gets a wide card so the grid stays even.
  const wide = others.length % 2 === 1 ? others[others.length - 1] : null;
  const rest = wide ? others.slice(0, -1) : others;
  return (
    <section id="work" className="wrap py-16 md:py-24">
      <SectionHead
        index="01"
        eyebrow="Selected work"
        title="Things I've built and shipped."
        aside="Mostly local-first: speech, models and data stay on the user's machine unless they choose otherwise."
      />
      <div className="flex flex-col gap-5">
        {lead && <LeadCard p={lead} first />}
        <Stagger className="grid gap-5 md:grid-cols-2">
          {rest.map((p) => (
            <StaggerItem key={p.repo} className="h-full">
              <ProjectCard p={p} />
            </StaggerItem>
          ))}
        </Stagger>
        {wide && <LeadCard p={wide} />}
      </div>
    </section>
  );
}
