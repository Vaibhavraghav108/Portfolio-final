"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  CheckCircle2,
  Terminal,
} from "lucide-react";
import { ProjectItem } from "@/lib/data";
import { GithubIcon } from "@/components/ui/Icons";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
          aria-hidden="true"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="relative w-full max-w-3xl bg-[#111114] p-6 sm:p-8 rounded-3xl border-2 border-[#b74b4b] shadow-[0_0_40px_rgba(183,75,75,0.4)] z-10 my-8 max-h-[90vh] overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between pb-4 border-b border-[#b74b4b]/20">
            <div className="flex items-center gap-2 font-mono text-xs text-[#b74b4b]">
              <Terminal className="w-3.5 h-3.5" />
              <span>CASE_STUDY // {project.category.toUpperCase()}</span>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-[#b74b4b]/20 text-zinc-400 hover:text-white transition-colors"
              aria-label="Close case study modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Title & Subtitle */}
          <div className="my-6">
            <h3 id="modal-title" className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {project.title}
            </h3>
            <p className="text-sm font-mono text-[#b74b4b] mt-1">
              {project.subtitle}
            </p>
          </div>

          {/* Problem Statement */}
          <div className="mb-6 p-4 rounded-xl bg-black/40 border border-white/5">
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-1">
              Problem Context
            </span>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {project.problem}
            </p>
          </div>

          {/* Detailed Overview */}
          <div className="mb-6">
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-2">
              Architectural Overview
            </span>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {project.fullOverview}
            </p>
          </div>

          {/* Architectural Components */}
          <div className="mb-6">
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-3">
              System Architecture & Flow
            </span>
            <div className="space-y-2.5">
              {project.architecture.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 rounded-lg bg-black/40 border border-white/5"
                >
                  <span className="font-mono text-xs text-[#b74b4b] font-bold mt-0.5">
                    0{idx + 1}
                  </span>
                  <span className="text-xs sm:text-sm text-zinc-200">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Highlights */}
          <div className="mb-8">
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-3">
              Engineering Highlights
            </span>
            <ul className="space-y-2">
              {project.highlights.map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-[#b74b4b] mt-0.5 shrink-0" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack & Links Footer */}
          <div className="pt-6 border-t border-[#b74b4b]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-md bg-[#b74b4b]/10 border border-[#b74b4b]/30 text-xs font-mono text-[#b74b4b]"
                >
                  {t}
                </span>
              ))}
            </div>

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#b74b4b] text-black font-bold text-xs shadow-lg shadow-[#b74b4b]/30 hover:scale-105 active:scale-95 transition-all self-stretch sm:self-auto justify-center"
            >
              <GithubIcon className="w-4 h-4" />
              <span>Inspect Code on GitHub</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
