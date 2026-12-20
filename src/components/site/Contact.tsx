"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, LoaderCircle, Send } from "lucide-react";
import { useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { PROFILE } from "@/lib/content";
import { Reveal } from "./Motion";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/hire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, subject: `Message from ${data.name || "portfolio visitor"}` }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Something went wrong.");
      setStatus({ kind: "sent" });
      form.reset();
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  return (
    <section id="contact" className="wrap py-16 md:py-24">
      <Reveal>
        <div className="card grid overflow-hidden bg-ink text-paper lg:grid-cols-[1fr_1.05fr]">
          <div className="flex flex-col gap-6 p-7 md:p-10">
            <p className="eyebrow !text-[#b9b3a8]">
              <span className="text-accent">05</span> / Contact
            </p>
            <h2 className="font-display text-5xl font-bold leading-[0.95] tracking-[-0.04em] md:text-7xl">
              Let&apos;s
              <br />
              talk<span className="text-accent">.</span>
            </h2>
            <p className="max-w-[42ch] text-lg leading-relaxed text-[#d8d3c9]">
              I&apos;m looking for AI/ML internships and roles. If you&apos;re hiring, or building something with local models, speech or agents, I&apos;d love to hear about it.
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <a href={`mailto:${PROFILE.email}`} className="link-u break-all font-display text-xl font-semibold md:text-2xl">
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#4a4640] px-3 text-sm text-[#d8d3c9] transition-colors hover:border-paper hover:text-paper"
                aria-live="polite"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <div className="mt-auto flex flex-wrap gap-2 pt-2">
              {[
                { href: PROFILE.linkedin, label: "LinkedIn", icon: <FaLinkedinIn size={15} /> },
                { href: PROFILE.github, label: "GitHub", icon: <FaGithub size={15} /> },
              ].map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-paper px-4 py-2 text-sm font-semibold transition-colors hover:bg-paper hover:text-ink"
                >
                  {l.icon}
                  {l.label}
                  <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          </div>

          <div className="bg-card p-7 text-ink md:p-10 lg:border-l-[1.5px] lg:border-ink">
            <AnimatePresence mode="wait">
              {status.kind === "sent" ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex h-full min-h-[360px] flex-col items-center justify-center gap-4 text-center"
                >
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-ok text-white">
                    <Check size={28} strokeWidth={2.5} />
                  </span>
                  <p className="font-display text-2xl font-bold">Message sent</p>
                  <p className="text-ink-2">Thanks! I&apos;ll get back to you within a day or two.</p>
                  <button type="button" className="link-u text-sm font-medium" onClick={() => setStatus({ kind: "idle" })}>
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={onSubmit} className="flex flex-col gap-4">
                  <p className="font-display text-2xl font-bold tracking-tight">Send a message</p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="flex flex-col gap-1.5 text-sm font-medium">
                      Your name
                      <input name="name" required maxLength={100} autoComplete="name" className="field" placeholder="John Carter" />
                    </label>
                    <label className="flex flex-col gap-1.5 text-sm font-medium">
                      Your email
                      <input name="email" type="email" required autoComplete="email" className="field" placeholder="john@company.com" />
                    </label>
                  </div>
                  <label className="flex flex-col gap-1.5 text-sm font-medium">
                    Message
                    <textarea name="message" required rows={6} maxLength={5000} className="field resize-y" placeholder="What role or project do you have in mind?" />
                  </label>
                  {status.kind === "error" && (
                    <p role="alert" className="rounded-xl bg-accent-soft px-4 py-3 text-sm text-accent-ink">
                      {status.message} You can also email me directly at{" "}
                      <a className="font-semibold underline" href={`mailto:${PROFILE.email}`}>
                        {PROFILE.email}
                      </a>
                      .
                    </p>
                  )}
                  <button type="submit" disabled={status.kind === "sending"} className="btn btn-ink mt-1 w-full disabled:opacity-70">
                    {status.kind === "sending" ? (
                      <>
                        <LoaderCircle size={17} className="animate-spin" /> Sending…
                      </>
                    ) : (
                      <>
                        Send message <Send size={16} />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
