import { EXPERIENCE } from "@/lib/content";
import { Reveal } from "./Motion";
import SectionHead from "./SectionHead";

export default function Experience() {
  return (
    <section id="experience" className="wrap py-16 md:py-20">
      <SectionHead index="03" eyebrow="Experience" title="Where I've worked." />
      <div className="card divide-y-[1.5px] divide-ink overflow-hidden">
        {EXPERIENCE.map((e, i) => (
          <Reveal key={e.company} delay={i * 0.08} className="grid gap-4 p-6 md:grid-cols-[220px_1fr] md:gap-8 md:p-8">
            <div>
              <p className="font-mono text-sm text-muted">{e.period}</p>
              <p className="mt-1 font-display text-2xl font-bold tracking-tight">{e.company}</p>
              <p className="text-ink-2">{e.role}</p>
            </div>
            <div className="flex flex-col gap-4">
              <ul className="space-y-2">
                {e.points.map((pt) => (
                  <li key={pt} className="relative pl-5 text-[15.5px] leading-relaxed text-ink-2 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent">
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1.5">
                {e.stack.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
