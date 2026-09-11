"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "@/components/styles/Work.css";
import WorkImage from "@/components/ui/WorkImage";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { MAIN_FEATURED_PROJECTS, EXTRA_PROJECTS, ProjectItem } from "@/lib/data";
import ProjectModal from "./ProjectModal";
import { ArrowUpRight, FolderGit2, ChevronDown, Sparkles, Layers } from "lucide-react";

const PROJECT_IMAGES: Record<string, string> = {
  "wicko": "/logos/wicko_logo.png",
  "vakilix": "/logos/vakilix_logo.png",
  "agent-frameworks": "/logos/agent_frameworks_logo.png",
  "speechvision-ai": "/logos/speechvision_logo.png",
  "gestbud": "/logos/gestbud_logo.png",
  "trait-predictor": "/logos/trait_predictor_logo.png",
  "paypredict": "/logos/paypredict_logo.png",
  "algovault": "/logos/algovault_logo.png",
};

export default function Work() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showMore, setShowMore] = useState<boolean>(false);

  return (
    <section className="relative py-28 px-6 sm:px-12 lg:px-20 border-t border-[#b74b4b]/15" id="projects" aria-label="Featured Projects Section">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.25em] text-[#b74b4b] uppercase px-3.5 py-1.5 rounded-full bg-[#b74b4b]/10 border border-[#b74b4b]/30">
            <Sparkles className="w-3.5 h-3.5 text-[#ff4d4d]" />
            <span>03 // Production Implementations</span>
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Featured <span className="text-[#b74b4b]">Projects</span> & Systems
          </h2>
          <p className="text-zinc-400 max-w-2xl text-base leading-relaxed">
            Real-world autonomous AI agents, legal-tech platforms, multimodal vision pipelines, and production architectures.
          </p>
        </div>

        {/* 4 Main Featured Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {MAIN_FEATURED_PROJECTS.map((project, index) => {
            const projectImg = PROJECT_IMAGES[project.id] || "/cinematic/agent_frameworks.jpg";
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="h-full"
              >
                <SpotlightCard className="p-6 sm:p-7 h-full flex flex-col justify-between group rounded-2xl border border-white/10 hover:border-[#b74b4b]/50 transition-all duration-300">
                  <div className="space-y-5">
                    {/* Cinematic Thumbnail Preview */}
                    <div
                      className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-white/10 group-hover:border-[#b74b4b]/60 transition-all cursor-pointer bg-[#09090b] shadow-lg group-hover:shadow-[0_0_30px_rgba(183,75,75,0.25)]"
                      onClick={() => setSelectedProject(project)}
                    >
                      <WorkImage
                        image={projectImg}
                        alt={project.title}
                        onClick={() => setSelectedProject(project)}
                      />
                      <div className="absolute top-3 right-3 z-10">
                        <span className="text-[10px] font-mono font-bold tracking-wider px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md text-[#ff4d4d] border border-[#b74b4b]/40 shadow-sm">
                          CORE PROJECT
                        </span>
                      </div>
                    </div>

                    {/* Header & Category */}
                    <div>
                      <div className="flex items-center justify-between pb-1.5">
                        <span className="text-xs font-mono text-[#b74b4b] tracking-wider uppercase">
                          0{index + 1} // {project.category}
                        </span>
                      </div>

                      <h3
                        className="text-2xl font-bold text-white group-hover:text-[#b74b4b] transition-colors cursor-pointer tracking-tight"
                        onClick={() => setSelectedProject(project)}
                      >
                        {project.title}
                      </h3>
                      <p className="text-xs font-mono text-zinc-400 mt-0.5">
                        {project.subtitle}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-zinc-300 leading-relaxed font-light line-clamp-3">
                      {project.description}
                    </p>

                    {/* Tech stack badges */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-black/60 text-zinc-300 border border-white/10"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer CTAs */}
                  <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[#b74b4b] hover:text-[#ff4d4d] font-semibold transition-colors cursor-pointer group/btn"
                    >
                      <span>View Architecture & Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </button>

                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-lg bg-white/5 hover:bg-[#b74b4b]/20 text-zinc-400 hover:text-white border border-white/5 hover:border-[#b74b4b]/30 transition-all"
                      aria-label="GitHub Repository"
                    >
                      <FolderGit2 className="w-4 h-4" />
                    </a>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* View More / Extra Projects Toggle Button */}
        <div className="flex flex-col items-center justify-center pt-6">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowMore(!showMore)}
            className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#141418] to-[#1d1719] border border-[#b74b4b]/40 text-sm font-mono text-zinc-200 hover:text-white hover:border-[#b74b4b] shadow-[0_0_25px_rgba(183,75,75,0.15)] hover:shadow-[0_0_35px_rgba(183,75,75,0.3)] transition-all cursor-pointer"
          >
            <Layers className="w-4 h-4 text-[#b74b4b]" />
            <span>{showMore ? "Collapse Additional Projects" : `Explore More Projects (+${EXTRA_PROJECTS.length} Systems)`}</span>
            <ChevronDown
              className={`w-4 h-4 text-[#b74b4b] transition-transform duration-300 ${
                showMore ? "rotate-180" : "rotate-0"
              }`}
            />
          </motion.button>
        </div>

        {/* Expandable Extra Projects Section */}
        <AnimatePresence>
          {showMore && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
              className="overflow-hidden space-y-8 pt-4"
            >
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <FolderGit2 className="w-5 h-5 text-[#b74b4b]" />
                <div>
                  <h3 className="text-lg font-bold text-white tracking-tight">
                    Additional Research, Vision & Algorithmic Engines
                  </h3>
                  <p className="text-xs font-mono text-zinc-400">
                    Computer vision tracking, regression forecasting, cognitive NLP, and DSA repositories
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {EXTRA_PROJECTS.map((project, index) => {
                  const projectImg = PROJECT_IMAGES[project.id] || "/cinematic/agent_frameworks.jpg";
                  return (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: index * 0.08 }}
                      className="h-full"
                    >
                      <SpotlightCard className="p-6 h-full flex flex-col justify-between group rounded-2xl border border-white/10 hover:border-[#b74b4b]/40 transition-all duration-300 bg-[#0d0d11]/80">
                        <div className="space-y-4">
                          {/* Thumbnail Preview */}
                          <div
                            className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-white/10 group-hover:border-[#b74b4b]/50 transition-all cursor-pointer bg-[#09090b] shadow-md group-hover:shadow-[0_0_20px_rgba(183,75,75,0.2)]"
                            onClick={() => setSelectedProject(project)}
                          >
                            <WorkImage
                              image={projectImg}
                              alt={project.title}
                              onClick={() => setSelectedProject(project)}
                            />
                            <div className="absolute top-2.5 right-2.5 z-10">
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/80 backdrop-blur-md text-zinc-400 border border-white/10">
                                {project.category}
                              </span>
                            </div>
                          </div>

                          {/* Header & Category */}
                          <div>
                            <span className="text-xs font-mono text-[#b74b4b] uppercase">
                              0{index + 5} // {project.category}
                            </span>
                            <h4
                              className="text-xl font-bold text-white group-hover:text-[#b74b4b] transition-colors cursor-pointer mt-1 tracking-tight"
                              onClick={() => setSelectedProject(project)}
                            >
                              {project.title}
                            </h4>
                            <p className="text-xs font-mono text-zinc-400 mt-0.5">
                              {project.subtitle}
                            </p>
                          </div>

                          {/* Description */}
                          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-light line-clamp-3">
                            {project.description}
                          </p>

                          {/* Tech stack */}
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {project.tech.map((t) => (
                              <span
                                key={t}
                                className="text-[11px] font-mono px-2 py-0.5 rounded bg-black/50 text-zinc-400 border border-white/5"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Footer */}
                        <div className="pt-5 mt-5 border-t border-white/5 flex items-center justify-between">
                          <button
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#b74b4b] hover:text-[#ff4d4d] font-semibold transition-colors cursor-pointer"
                          >
                            <span>View Architecture</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>

                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg bg-white/5 hover:bg-[#b74b4b]/20 text-zinc-400 hover:text-white transition-colors"
                            aria-label="GitHub Repository"
                          >
                            <FolderGit2 className="w-4 h-4" />
                          </a>
                        </div>
                      </SpotlightCard>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Interactive Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

