import { Reveal } from "./Motion";

export default function SectionHead({
  index,
  eyebrow,
  title,
  aside,
}: {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <Reveal className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="eyebrow">
          <span className="text-accent-ink">{index}</span> / {eyebrow}
        </p>
        <h2 className="mt-3 max-w-[20ch] font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] md:text-5xl">{title}</h2>
      </div>
      {aside && <div className="max-w-[40ch] text-[15px] text-muted md:text-right">{aside}</div>}
    </Reveal>
  );
}
