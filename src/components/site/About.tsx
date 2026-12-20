import { Award, GraduationCap } from "lucide-react";
import { CERTIFICATIONS, EDUCATION, TOOLS } from "@/lib/content";
import { Reveal, Stagger, StaggerItem } from "./Motion";
import SectionHead from "./SectionHead";
import { TOOL_ICONS } from "./ToolIcon";

const CONCEPTS = ["LLM agents", "RAG", "Speech-to-text", "Computer vision", "NLP", "Model evaluation", "Browser automation", "REST APIs"];

function Marquee() {
  // De-duplicated list, rendered twice so the loop is seamless.
  const seen = new Set<string>();
  const all = TOOLS.flatMap((g) => g.items).filter((t) => (seen.has(t.icon) ? false : (seen.add(t.icon), true)));
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {all.map((t) => {
        const { Icon, color } = TOOL_ICONS[t.icon];
        return (
          <li key={t.icon} className="flex items-center gap-2.5 whitespace-nowrap font-display text-lg font-semibold text-ink-2">
            <Icon size={24} style={{ color }} aria-hidden />
            {t.name}
          </li>
        );
      })}
    </ul>
  );
  return (
    <div className="marquee group relative mb-6 flex overflow-hidden border-y-[1.5px] border-ink py-4 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className="marquee-track flex">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-16 md:py-20">
      <div className="wrap">
        <SectionHead
          index="04"
          eyebrow="Toolbox"
          title="Tools I use."
          aside="Picked from what my projects actually run on, plus the setup I work in every day."
        />
      </div>

      <Reveal>
        <Marquee />
      </Reveal>

      <div className="wrap">
        <Stagger className="grid gap-4 lg:grid-cols-3">
          {TOOLS.map((g) => (
            <StaggerItem key={g.group} className="h-full">
              <div className="card h-full p-6">
                <h3 className="font-display text-lg font-bold tracking-tight">{g.group}</h3>
                <ul className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-3">
                  {g.items.map((t) => {
                    const { Icon, color } = TOOL_ICONS[t.icon];
                    return (
                      <li
                        key={t.name}
                        className="tool group/tool flex flex-col items-center gap-2 rounded-xl border border-line bg-paper px-2 py-3 text-center transition-all duration-300 hover:-translate-y-1 hover:border-ink hover:bg-card"
                        style={{ ["--brand" as string]: color }}
                      >
                        <Icon size={26} className="tool-icon" aria-hidden />
                        <span className="text-[12.5px] font-medium leading-tight text-ink-2">{t.name}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-4">
          <div className="card flex flex-wrap items-center gap-2 p-5">
            <span className="eyebrow mr-2">Also comfortable with</span>
            {CONCEPTS.map((c) => (
              <span key={c} className="chip">
                {c}
              </span>
            ))}
          </div>
        </Reveal>

        <Stagger className="mt-4 grid gap-4 md:grid-cols-2">
          <StaggerItem className="h-full">
            <div className="card flex h-full gap-4 p-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-ink">
                <GraduationCap size={22} />
              </span>
              <div>
                <p className="eyebrow">Education</p>
                <p className="mt-1 font-display text-lg font-bold leading-snug tracking-tight">{EDUCATION.school}</p>
                <p className="text-[15px] text-ink-2">{EDUCATION.degree}</p>
                <p className="mt-1 font-mono text-xs text-muted">{EDUCATION.period}</p>
              </div>
            </div>
          </StaggerItem>
          <StaggerItem className="h-full">
            <div className="card flex h-full gap-4 p-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-ink">
                <Award size={22} />
              </span>
              <div>
                <p className="eyebrow">Certifications</p>
                <ul className="mt-1 space-y-2">
                  {CERTIFICATIONS.map((c) => (
                    <li key={c.title}>
                      <p className="font-semibold leading-snug">{c.title}</p>
                      <p className="font-mono text-xs text-muted">
                        {c.issuer} · {c.year}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
