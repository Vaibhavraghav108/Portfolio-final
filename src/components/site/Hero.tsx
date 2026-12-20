"use client";

import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { ArrowDown, GitCommitHorizontal, GraduationCap, MapPin } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { EDUCATION, PROFILE } from "@/lib/content";

const EASE = [0.22, 1, 0.36, 1] as const;

type Props = {
  lastPush: { repo: string; ago: string } | null;
  publicRepos: number | null;
};

function Counter({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const value = useMotionValue(0);
  const text = useTransform(value, (v) => v.toFixed(decimals) + suffix);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(value, to, { duration: 1.4, ease: EASE });
    return () => controls.stop();
  }, [inView, to, value]);
  return <motion.span ref={ref}>{text}</motion.span>;
}

export default function Hero({ lastPush, publicRepos }: Props) {
  const words = "I build AI assistants that live on".split(" ");

  return (
    <section id="top" className="wrap pb-14 pt-28 md:pb-20 md:pt-36">
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left: who and what */}
        <div className="lg:col-span-8 lg:pr-6">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-ink bg-card px-3.5 py-1.5 text-sm font-medium"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ok" />
            </span>
            {PROFILE.status}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            className="mt-7 font-display text-xl font-medium text-ink-2 md:text-2xl"
          >
            Hi, I&apos;m {PROFILE.name}.
          </motion.p>

          <h1 className="mt-2 font-display text-[2.6rem] font-bold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[4.6rem]">
            <span className="sr-only">{PROFILE.headline}</span>
            <span aria-hidden>
              {words.map((w, i) => (
                <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "105%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, delay: 0.15 + i * 0.06, ease: EASE }}
                  >
                    {w}&nbsp;
                  </motion.span>
                </span>
              ))}
              <span className="inline-block overflow-hidden pb-1 align-bottom">
                <motion.span
                  className="relative inline-block text-accent"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.15 + words.length * 0.06, ease: EASE }}
                >
                  your desktop.
                  <svg className="absolute -bottom-1 left-0 h-3 w-full" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden>
                    <motion.path
                      d="M2 8 C 60 2, 120 11, 180 6 S 270 3, 298 7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.9, delay: 0.9, ease: EASE }}
                    />
                  </svg>
                </motion.span>
              </span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease: EASE }}
            className="mt-7 max-w-[58ch] text-lg leading-relaxed text-ink-2 md:text-[1.2rem]"
          >
            {PROFILE.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.68, ease: EASE }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a href="#work" className="btn btn-ink">
              See my work <ArrowDown size={17} />
            </a>
            <a href="#contact" className="btn btn-plain">
              Get in touch
            </a>
            <span className="ml-1 flex items-center gap-1">
              <a href={PROFILE.github} target="_blank" rel="noopener" aria-label="GitHub" className="grid h-11 w-11 place-items-center rounded-full text-ink-2 transition-colors hover:bg-card hover:text-ink">
                <FaGithub size={20} />
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-full text-ink-2 transition-colors hover:bg-card hover:text-ink">
                <FaLinkedinIn size={19} />
              </a>
            </span>
          </motion.div>
        </div>

        {/* Right: photo + quick facts */}
        <motion.div
          initial={{ opacity: 0, y: 28, rotate: 1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
          className="lg:col-span-4"
        >
          <div className="card card-lift group overflow-hidden bg-ink text-paper">
            {PROFILE.headshot && (
              <div className="flex justify-center px-5 pb-2 pt-7">
                <div className="relative h-[232px] w-[232px]">
                  {/* rotating text ring */}
                  <svg className="spin-slow absolute inset-0 h-full w-full" viewBox="0 0 232 232" aria-hidden>
                    <defs>
                      <path id="ring" d="M116,116 m-104,0 a104,104 0 1,1 208,0 a104,104 0 1,1 -208,0" />
                    </defs>
                    <text className="fill-[#b9b3a8] font-mono text-[11.5px] uppercase tracking-[0.32em]">
                      <textPath href="#ring">AI Engineer · Open to work · Bengaluru · Local-first AI ·</textPath>
                    </text>
                  </svg>
                  <div className="absolute inset-[26px] overflow-hidden rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-3 group-hover:scale-[1.03]">
                    <Image
                      src={PROFILE.headshot}
                      alt={`Photo of ${PROFILE.name}`}
                      fill
                      priority
                      sizes="180px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            )}
            <ul className="space-y-3 p-5 text-[15px]">
              <li className="flex gap-3">
                <GraduationCap size={18} className="mt-0.5 shrink-0 text-accent" />
                <span>
                  B.Tech CSE (AI), {EDUCATION.school.replace("Manipal Institute of Technology", "MIT")}
                  <span className="block text-[#b9b3a8]">{EDUCATION.period}</span>
                </span>
              </li>
              <li className="flex gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-accent" />
                <span>{PROFILE.location} · open to remote</span>
              </li>
              {lastPush && (
                <li className="flex gap-3">
                  <GitCommitHorizontal size={18} className="mt-0.5 shrink-0 text-accent" />
                  <span>
                    Last pushed to <span className="font-semibold">{lastPush.repo}</span>{" "}
                    <span className="text-[#b9b3a8]">· {lastPush.ago}</span>
                  </span>
                </li>
              )}
            </ul>
          </div>
        </motion.div>
      </div>

      {/* Proof strip */}
      <motion.dl
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8, ease: EASE }}
        className="card mt-5 grid grid-cols-2 divide-line md:grid-cols-4 md:divide-x [&>div]:p-5 md:[&>div]:px-6"
      >
        <div className="border-b border-line md:border-b-0">
          <dt className="eyebrow">Sticky</dt>
          <dd className="mt-1 font-display text-2xl font-bold tracking-tight md:text-3xl">Product Hunt</dd>
          <dd className="text-sm text-muted">featured launch</dd>
        </div>
        <div className="border-b border-l border-line md:border-b-0 md:border-l-0">
          <dt className="eyebrow">Looma</dt>
          <dd className="mt-1 font-display text-2xl font-bold tracking-tight md:text-3xl">
            ~<Counter to={0.7} decimals={1} suffix=" s" />
          </dd>
          <dd className="text-sm text-muted">to the first word of an answer</dd>
        </div>
        <div>
          <dt className="eyebrow">Experience</dt>
          <dd className="mt-1 font-display text-2xl font-bold tracking-tight md:text-3xl">
            <Counter to={2} />
          </dd>
          <dd className="text-sm text-muted">AI internships</dd>
        </div>
        <div className="border-l border-line md:border-l-0">
          <dt className="eyebrow">GitHub</dt>
          <dd className="mt-1 font-display text-2xl font-bold tracking-tight md:text-3xl">
            {publicRepos ? <Counter to={publicRepos} /> : "—"}
          </dd>
          <dd className="text-sm text-muted">public repositories</dd>
        </div>
      </motion.dl>
    </section>
  );
}
