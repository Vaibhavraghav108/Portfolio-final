"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { Sparkles, Bot, BrainCircuit, Terminal, Database, Cloud, Code2, Layers } from "lucide-react";

interface SkillItem {
  name: string;
  category: string;
  tag: string;
}

const TECH_MARQUEE = [
  "PyTorch",
  "LangChain",
  "Llama 3.2",
  "FAISS VectorDB",
  "FastAPI",
  "Scikit-Learn",
  "Computer Vision",
  "RAG Architectures",
  "Docker",
  "Python",
  "Next.js",
  "Streamlit",
];

const SKILL_DOMAINS = [
  {
    id: "genai",
    label: "GenAI & Agents",
    icon: Bot,
    description: "Autonomous reasoning, multi-agent workflows, and vector retrieval",
    skills: [
      { name: "LangChain", tag: "Agent Loops" },
      { name: "Llama 3.2 / Ollama", tag: "Local LLMs" },
      { name: "RAG Pipelines", tag: "Retrieval" },
      { name: "FAISS", tag: "Vector Index" },
      { name: "Prompt Engineering", tag: "Alignment" },
      { name: "Multi-Agent Systems", tag: "Reasoning" },
    ],
  },
  {
    id: "ml-vision",
    label: "Machine Learning & Vision",
    icon: BrainCircuit,
    description: "Deep neural networks, computer vision, and predictive modeling",
    skills: [
      { name: "PyTorch", tag: "Deep Learning" },
      { name: "Scikit-Learn", tag: "Classical ML" },
      { name: "Computer Vision", tag: "Perception" },
      { name: "NLP & Tokenization", tag: "Text Analysis" },
      { name: "Feature Engineering", tag: "Pipelines" },
      { name: "Speech & Audio AI", tag: "Cross-Modal" },
    ],
  },
  {
    id: "engineering",
    label: "Languages & Frameworks",
    icon: Code2,
    description: "Production coding, high-performance async APIs, and UI",
    skills: [
      { name: "Python", tag: "Primary" },
      { name: "FastAPI", tag: "Async APIs" },
      { name: "Flask", tag: "Microservices" },
      { name: "SQL", tag: "Databases" },
      { name: "TypeScript / React", tag: "Full-Stack" },
      { name: "Streamlit", tag: "AI Prototyping" },
    ],
  },
  {
    id: "devops",
    label: "Infrastructure & Tools",
    icon: Cloud,
    description: "Containerization, developer tooling, and environment",
    skills: [
      { name: "Docker", tag: "Containers" },
      { name: "Git & GitHub", tag: "Version Control" },
      { name: "Linux / Bash", tag: "CLI & Scripts" },
      { name: "Jupyter", tag: "Notebooks" },
      { name: "RESTful APIs", tag: "Architecture" },
      { name: "VS Code", tag: "Development" },
    ],
  },
];

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const displayedDomains =
    activeFilter === "all"
      ? SKILL_DOMAINS
      : SKILL_DOMAINS.filter((d) => d.id === activeFilter);

  return (
    <section
      id="skills"
      className="relative py-28 px-6 sm:px-12 lg:px-20 border-t border-[#b74b4b]/15 overflow-hidden"
      aria-label="Technical Skills Section"
    >
      {/* Ambient Section Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[400px] bg-gradient-to-r from-[#b74b4b]/14 via-[#ff4d4d]/08 to-[#b74b4b]/14 rounded-full blur-[150px] pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4">
          <span className="text-xs font-mono tracking-[0.25em] text-[#b74b4b] uppercase px-3.5 py-1.5 rounded-full bg-[#b74b4b]/10 border border-[#b74b4b]/30">
            Skills & Stack
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Technical <span className="text-[#b74b4b]">Arsenal</span>
          </h2>
          <p className="text-zinc-400 max-w-xl text-sm sm:text-base leading-relaxed">
            Production frameworks, deep learning libraries, and architectural toolsets engineered for scalable AI systems.
          </p>
        </div>

        {/* Infinite Moving Marquee Ribbon */}
        <div className="relative w-full overflow-hidden py-3 bg-[#0d0d12]/50 border-y border-white/5 backdrop-blur-md">
          {/* Gradient Edge Masks */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#050507] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#050507] to-transparent z-10 pointer-events-none" />

          <div className="flex w-max animate-marquee gap-8 items-center select-none">
            {[...TECH_MARQUEE, ...TECH_MARQUEE].map((tech, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/10 hover:border-[#b74b4b]/50 text-xs sm:text-sm font-mono text-zinc-300 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#b74b4b] shadow-[0_0_8px_#b74b4b]" />
                <span>{tech}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Minimal Category Filter Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-2 max-w-3xl mx-auto">
          <button
            onClick={() => setActiveFilter("all")}
            className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all duration-300 cursor-pointer ${
              activeFilter === "all"
                ? "bg-[#b74b4b] text-black font-bold shadow-[0_0_15px_#b74b4b]"
                : "bg-white/[0.04] text-zinc-400 hover:text-white border border-white/5 hover:border-[#b74b4b]/40"
            }`}
          >
            All Toolkits
          </button>
          {SKILL_DOMAINS.map((domain) => {
            const isActive = activeFilter === domain.id;
            return (
              <button
                key={domain.id}
                onClick={() => setActiveFilter(domain.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-[#b74b4b] text-black font-bold shadow-[0_0_15px_#b74b4b]"
                    : "bg-white/[0.04] text-zinc-400 hover:text-white border border-white/5 hover:border-[#b74b4b]/40"
                }`}
              >
                {domain.label}
              </button>
            );
          })}
        </div>

        {/* Clean, Aesthetic Skill Domain Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {displayedDomains.map((domain) => {
              const Icon = domain.icon;
              return (
                <motion.div
                  layout
                  key={domain.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <SpotlightCard className="p-7 h-full flex flex-col justify-between group">
                    <div className="space-y-6">
                      {/* Domain Header */}
                      <div className="flex items-center gap-3.5 pb-3 border-b border-white/5">
                        <div className="w-10 h-10 rounded-xl bg-[#b74b4b]/15 border border-[#b74b4b]/30 text-[#b74b4b] flex items-center justify-center group-hover:bg-[#b74b4b] group-hover:text-black group-hover:shadow-[0_0_18px_#b74b4b] transition-all duration-300">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-white tracking-tight">
                            {domain.label}
                          </h3>
                          <p className="text-xs text-zinc-400 font-light">
                            {domain.description}
                          </p>
                        </div>
                      </div>

                      {/* Interactive Skill Chips */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                        {domain.skills.map((skill) => (
                          <div
                            key={skill.name}
                            className="flex flex-col justify-center p-2.5 rounded-xl bg-black/40 border border-white/5 hover:border-[#b74b4b]/50 hover:bg-[#b74b4b]/5 transition-all duration-200 group/chip cursor-default"
                          >
                            <span className="text-xs font-semibold text-zinc-200 group-hover/chip:text-white transition-colors truncate">
                              {skill.name}
                            </span>
                            <span className="text-[10px] font-mono text-[#b74b4b] opacity-80 group-hover/chip:opacity-100 transition-opacity">
                              {skill.tag}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
