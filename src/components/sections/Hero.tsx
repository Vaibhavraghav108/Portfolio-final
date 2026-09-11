"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { IDENTITY } from "@/lib/data";
import { GithubIcon, LinkedinIcon, MailIcon } from "@/components/ui/Icons";
import { FileText, Sparkles, ArrowRight } from "lucide-react";

const ROLES = [
  "AI Engineer",
  "ML Engineer",
  "Agentic Systems Architect",
  "Multimodal AI Developer",
  "Problem Solver",
];

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Dynamic Typewriter Effect
  useEffect(() => {
    const currentWord = ROLES[currentRoleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing characters
        setDisplayText(currentWord.substring(0, displayText.length + 1));
        if (displayText.length + 1 === currentWord.length) {
          // Pause at full word before deleting
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        // Deleting characters
        setDisplayText(currentWord.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % ROLES.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentRoleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center bg-black text-white px-6 sm:px-12 lg:px-20 pt-28 pb-16 overflow-hidden"
      aria-label="Home Hero Section"
    >
      {/* Subtle Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[550px] h-[550px] bg-[#b74b4b]/15 rounded-full blur-[140px] pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center z-10">
        {/* Left Side: Avatar Image with Glowing Red Border */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-5 flex justify-center order-1 lg:order-1"
        >
          <div className="relative group cursor-pointer">
            {/* Animated Crimson Glow Ring */}
            <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-[#b74b4b] to-[#ff4d4d] opacity-75 blur-md group-hover:opacity-100 group-hover:blur-xl transition duration-500 animate-pulse" />
            
            {/* Circular Image Container */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-[3px] border-[#b74b4b] shadow-[0_0_35px_#b74b4b] transition-transform duration-500 group-hover:scale-105 bg-[#0e0e11]">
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

        {/* Right Side: Hero Content */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col items-start gap-5 order-2 lg:order-2"
        >
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#b74b4b]/10 border border-[#b74b4b]/30 text-xs font-mono text-[#b74b4b]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Engineer & Systems Architect</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight">
            Hi, It&apos;s <span className="text-[#b74b4b] drop-shadow-[0_0_20px_rgba(183,75,75,0.7)]">{IDENTITY.name}</span>
          </h1>

          {/* Animated Typing Text */}
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-zinc-100 min-h-[44px] flex items-center">
            I&apos;m a{" "}
            <span className="text-[#b74b4b] ml-2.5 font-extrabold drop-shadow-[0_0_12px_rgba(183,75,75,0.5)]">
              {displayText}
            </span>
            <span className="typing-cursor" />
          </h3>

          {/* Bio Description */}
          <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed max-w-xl">
            Passionate about pushing machine intelligence forward by architecting autonomous agentic workflows, multimodal perception systems, and scalable predictive architectures. Specializing in AI/ML at <span className="text-white font-medium">MIT Bengaluru</span>.
          </p>

          {/* Social Icons with Crimson Glow Effect */}
          <div className="flex items-center gap-4 pt-2">
            <a
              href={IDENTITY.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>

            <a
              href={IDENTITY.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-5 h-5" />
            </a>

            <a
              href={`mailto:${IDENTITY.email}`}
              className="social-icon-btn"
              aria-label="Send Email"
            >
              <MailIcon className="w-5 h-5" />
            </a>

            <a
              href={IDENTITY.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="View Resume"
              title="Resume"
            >
              <FileText className="w-5 h-5" />
            </a>
          </div>

          {/* CTA Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <a
              href="#contact"
              className="btn-crimson"
            >
              <span>Hire me</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-zinc-700 hover:border-[#b74b4b] text-zinc-300 hover:text-white font-medium text-sm transition-all duration-300 hover:bg-[#b74b4b]/10"
            >
              <span>Explore Projects</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
