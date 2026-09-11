"use client";

import { ArrowUp } from "lucide-react";
import { IDENTITY } from "@/lib/data";
import { GithubIcon, LinkedinIcon, MailIcon } from "@/components/ui/Icons";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-[#b74b4b]/20 bg-black text-zinc-400 py-12 px-6 sm:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Brand Identity & Location */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-white tracking-tight text-lg">
              {IDENTITY.name}
            </span>
            <span className="text-zinc-600 font-mono">//</span>
            <span className="text-xs font-mono text-[#b74b4b] font-semibold">
              AI Engineer
            </span>
          </div>
          <p className="text-xs text-zinc-400 font-mono">
            B.Tech CSE (AI) • Manipal Institute of Technology Bengaluru
          </p>
        </div>

        {/* Center: Social Links */}
        <div className="flex items-center gap-6 text-xs font-mono">
          <a
            href={IDENTITY.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-zinc-300 hover:text-[#b74b4b] transition-colors"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>
          <a
            href={IDENTITY.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-zinc-300 hover:text-[#b74b4b] transition-colors"
          >
            <LinkedinIcon className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
          </a>
          <a
            href={`mailto:${IDENTITY.email}`}
            className="flex items-center gap-1.5 text-zinc-300 hover:text-[#b74b4b] transition-colors"
          >
            <MailIcon className="w-3.5 h-3.5" />
            <span>Email</span>
          </a>
          <a
            href={IDENTITY.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#b74b4b] hover:text-[#ff4d4d] transition-colors font-semibold"
          >
            Resume (PDF)
          </a>
        </div>

        {/* Right: Back to Top & Copyright */}
        <div className="flex items-center gap-4">
          <span className="text-xs font-mono text-zinc-500">
            © {new Date().getFullYear()} {IDENTITY.name}
          </span>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-full border border-[#b74b4b]/40 bg-black text-[#b74b4b] hover:bg-[#b74b4b] hover:text-black transition-all duration-300 hover:shadow-[0_0_15px_#b74b4b] cursor-pointer"
            aria-label="Scroll back to top of page"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
