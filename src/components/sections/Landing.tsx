"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import "@/components/styles/Landing.css";
import { IDENTITY } from "@/lib/data";
import { ArrowRight, Sparkles, FileText, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

const ROLES = [
  "AI Engineer",
  "ML Engineer",
  "Agentic Systems Architect",
  "Multimodal AI Researcher",
  "Full Stack Developer",
];

const Landing = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = ROLES[roleIndex];
    const speed = isDeleting ? 35 : 70;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentWord.substring(0, displayText.length + 1));
        if (displayText.length + 1 === currentWord.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(currentWord.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % ROLES.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section className="landing-hero-section" id="landingDiv">
      {/* Background Crimson Atmosphere */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#b74b4b]/12 rounded-full blur-[150px] pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center z-10 my-auto">
        {/* Left Side: Editorial Typography & Bio */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col items-start gap-6 order-2 lg:order-1"
        >
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#b74b4b]/10 border border-[#b74b4b]/30 text-xs font-mono text-[#b74b4b]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Engineer // Autonomous Systems</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight">
            HELLO! I&apos;M <br />
            <span className="text-[#b74b4b] drop-shadow-[0_0_25px_rgba(183,75,75,0.7)]">
              {IDENTITY.name}
            </span>
          </h1>

          {/* Dynamic Typewriter */}
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-zinc-100 min-h-[44px] flex items-center flex-wrap">
            <span>I&apos;m an </span>
            <span className="text-[#b74b4b] ml-2.5 font-extrabold drop-shadow-[0_0_12px_rgba(183,75,75,0.6)]">
              {displayText}
            </span>
            <span className="typing-cursor" />
          </h3>

          {/* Bio text */}
          <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed max-w-xl">
            Architecting autonomous multi-agent reasoning loops, deep neural perception systems, and scalable predictive ML architectures for real-world production systems.
          </p>

          {/* Circular Social Buttons */}
          <div className="flex items-center gap-4 pt-1">
            <a
              href={IDENTITY.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>

            <a
              href={IDENTITY.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="GitHub"
            >
              <GithubIcon className="w-5 h-5" />
            </a>

            <a
              href={`mailto:${IDENTITY.email}`}
              className="social-icon-btn"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>

            <a
              href={IDENTITY.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="Resume"
              title="Resume"
            >
              <FileText className="w-5 h-5" />
            </a>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-3">
            <a href="#projects" className="btn-crimson">
              <span>Explore Work</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-zinc-700 hover:border-[#b74b4b] text-zinc-300 hover:text-white font-medium text-sm transition-all duration-300 hover:bg-[#b74b4b]/10"
            >
              <span>Hire Me</span>
            </a>
          </div>
        </motion.div>

        {/* Right Side: Glowing Red Moon Anime Portrait Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-5 flex justify-center order-1 lg:order-2"
        >
          <div className="relative group cursor-pointer">
            {/* Pulsing Crimson Glow Ring */}
            <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-[#b74b4b] to-[#ff4d4d] opacity-70 blur-xl group-hover:opacity-100 group-hover:blur-2xl transition duration-500 animate-pulse" />

            {/* Circular Image Container */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-[3px] border-[#b74b4b] shadow-[0_0_40px_#b74b4b] transition-transform duration-500 group-hover:scale-105 bg-[#0e0e11]">
              <Image
                src="/main.jpg"
                alt={IDENTITY.name}
                fill
                priority
                sizes="(max-width: 768px) 256px, 384px"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Landing;
