"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { FlowStep } from "@/lib/content";
import type { LogoSpec } from "@/lib/logo";

/** Muted looping demo video that plays only while on screen. */
export function AutoVideo({
  mp4,
  webm,
  poster,
  alt,
  width,
  height,
  className = "",
}: {
  mp4: string;
  webm?: string;
  poster: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <video
      ref={ref}
      className={className}
      width={width}
      height={height}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      controls={!!reduce}
      aria-label={alt}
    >
      {webm && <source src={webm} type="video/webm" />}
      <source src={mp4} type="video/mp4" />
    </video>
  );
}

/** A project's pipeline, one step lighting up after another. */
export function FlowDiagram({ steps, caption, spec }: { steps: FlowStep[]; caption: string; spec: LogoSpec }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-15% 0px" });
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const t = setInterval(() => setActive((a) => (a + 1) % (steps.length + 1)), 1100);
    return () => clearInterval(t);
  }, [inView, reduce, steps.length]);

  const lit = reduce ? steps.length - 1 : Math.min(active, steps.length - 1);
  const ink = spec.fg;

  return (
    <div ref={ref} className="relative flex h-full flex-col justify-center overflow-hidden px-6 py-6 sm:px-8" style={{ background: spec.bg, color: ink }}>
      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] opacity-75">{caption}</p>
      <ol className="relative">
        {/* rail */}
        <span className="absolute bottom-4 left-[11px] top-4 w-[2px] rounded-full opacity-30" style={{ background: ink }} aria-hidden />
        {steps.map((s, i) => {
          const on = i <= lit;
          const now = i === lit && !reduce;
          return (
            <li key={s.title} className="relative flex items-start gap-3 py-1.5">
              <motion.span
                className="relative z-10 mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 font-mono text-[11px] font-semibold"
                style={{ borderColor: ink }}
                animate={{
                  backgroundColor: on ? ink : spec.bg,
                  color: on ? spec.bg : ink,
                  scale: now ? 1.15 : 1,
                }}
                transition={{ duration: 0.35 }}
              >
                {i + 1}
              </motion.span>
              <motion.div animate={{ opacity: on ? 1 : 0.55 }} transition={{ duration: 0.35 }} className="min-w-0 leading-snug">
                <span className="font-display text-[15px] font-bold">{s.title}</span>
                <span className="block text-[13px] opacity-85">{s.detail}</span>
              </motion.div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
