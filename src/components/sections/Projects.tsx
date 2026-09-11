"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, FolderGit2 } from "lucide-react";
import Image from "next/image";
import { FEATURED_PROJECTS, ProjectItem } from "@/lib/data";
import { GithubIcon } from "@/components/ui/Icons";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const agentProject = FEATURED_PROJECTS.find((p) => p.id === "agent-frameworks") || FEATURED_PROJECTS[0];
  const speechProject = FEATURED_PROJECTS.find((p) => p.id === "speechvision-ai") || FEATURED_PROJECTS[1];
  const otherProjects = FEATURED_PROJECTS.filter((p) => p.id !== "agent-frameworks" && p.id !== "speechvision-ai");

  return (
    <section
      id="projects"
      className="relative py-28 px-6 sm:px-12 lg:px-20 bg-black text-white border-t border-[#b74b4b]/15"
      aria-label="Featured Projects Section"
    >
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4">
          <span className="text-xs font-mono tracking-[0.25em] text-[#b74b4b] uppercase px-3 py-1 rounded-full bg-[#b74b4b]/10 border border-[#b74b4b]/30">
            Portfolio Showcase
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Featured <span className="text-[#b74b4b]">Projects</span> & Systems
          </h2>
          <p className="text-zinc-400 max-w-2xl text-base leading-relaxed">
            Real-world AI implementations, autonomous agent pipelines, and deep neural architectures.
          </p>
        </div>

        {/* Highlight Project 01 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col items-start gap-5">
            <div className="flex items-center gap-3 font-mono text-sm text-[#b74b4b]">
              <span>01 // FEATURED</span>
              <span className="w-12 h-px bg-[#b74b4b]" />
            </div>

            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {agentProject.title}
            </h3>

            <p className="text-base text-zinc-300 leading-relaxed font-light">
              {agentProject.description}
            </p>

            <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
              {agentProject.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full bg-[#b74b4b]/10 text-[#b74b4b] border border-[#b74b4b]/30"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-4 pt-4">
              <button
                onClick={() => setSelectedProject(agentProject)}
                className="btn-crimson"
              >
                <span>View Study</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={agentProject.link}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="GitHub repository"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 relative w-full aspect-[16/10] rounded-3xl overflow-hidden border-2 border-[#b74b4b] shadow-[0_0_35px_rgba(183,75,75,0.35)] group bg-[#0d0d10]">
            <Image
              src="/cinematic/agent_frameworks.jpg"
              alt={agentProject.title}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Highlight Project 02 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-8">
          <div className="lg:col-span-7 relative w-full aspect-[16/10] rounded-3xl overflow-hidden border-2 border-[#b74b4b] shadow-[0_0_35px_rgba(183,75,75,0.35)] group bg-[#0d0d10] order-2 lg:order-1">
            <Image
              src="/cinematic/speechvision_ai.jpg"
              alt={speechProject.title}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
          </div>

          <div className="lg:col-span-5 flex flex-col items-start gap-5 order-1 lg:order-2">
            <div className="flex items-center gap-3 font-mono text-sm text-[#b74b4b]">
              <span>02 // MULTIMODAL</span>
              <span className="w-12 h-px bg-[#b74b4b]" />
            </div>

            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {speechProject.title}
            </h3>

            <p className="text-base text-zinc-300 leading-relaxed font-light">
              {speechProject.description}
            </p>

            <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
              {speechProject.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full bg-[#b74b4b]/10 text-[#b74b4b] border border-[#b74b4b]/30"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-4 pt-4">
              <button
                onClick={() => setSelectedProject(speechProject)}
                className="btn-crimson"
              >
                <span>View Study</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={speechProject.link}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="GitHub repository"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Additional Projects Cards Grid */}
        <div className="pt-16 border-t border-[#b74b4b]/20">
          <div className="flex items-center gap-2 mb-8">
            <FolderGit2 className="w-5 h-5 text-[#b74b4b]" />
            <span className="text-xs font-mono tracking-widest text-[#b74b4b] uppercase">
              Additional Research & Production Repositories
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherProjects.map((p) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="crimson-card p-6 flex flex-col justify-between group"
              >
                <div>
                  <span className="text-xs font-mono text-[#b74b4b] block mb-2">
                    {p.category}
                  </span>
                  <h4 className="text-xl font-bold text-white group-hover:text-[#b74b4b] transition-colors mb-2">
                    {p.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-4 font-light">
                    {p.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedProject(p)}
                    className="text-xs font-mono text-zinc-400 hover:text-[#b74b4b] transition-colors cursor-pointer"
                  >
                    View Details →
                  </button>
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full border border-[#b74b4b]/30 text-[#b74b4b] hover:bg-[#b74b4b] hover:text-black transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
