"use client";

import { motion } from "framer-motion";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { Bot, Eye, BrainCircuit, Sparkles, Terminal, CheckCircle2, ArrowRight } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="relative py-28 px-6 sm:px-12 lg:px-20 border-t border-[#b74b4b]/15 overflow-hidden" aria-label="About Section">
      {/* Ambient Section Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] sm:w-[850px] h-[350px] bg-gradient-to-r from-[#b74b4b]/16 via-[#8a2525]/12 to-[#b74b4b]/16 rounded-full blur-[140px] pointer-events-none -z-0" />
      
      <div className="max-w-6xl mx-auto space-y-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3">
          <span className="text-xs font-mono tracking-[0.25em] text-[#b74b4b] uppercase px-3.5 py-1.5 rounded-full bg-[#b74b4b]/10 border border-[#b74b4b]/30">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Engineering <span className="text-[#b74b4b]">Autonomous Intelligence</span>
          </h2>
        </div>

        {/* 2-Column Professional Bento Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Core Narrative & Focus Areas */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <SpotlightCard className="p-8 sm:p-10 h-full flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-[#b74b4b]">
                  <Terminal className="w-4 h-4" />
                  <span>AI_ENGINEER // PHILOSOPHY</span>
                </div>

                <p className="text-base sm:text-lg text-zinc-200 font-light leading-relaxed">
                  I specialize in architecting <span className="text-white font-semibold">autonomous multi-agent reasoning loops</span>, <span className="text-white font-semibold">multimodal perception systems</span>, and <span className="text-[#b74b4b] font-semibold">production-grade predictive ML pipelines</span>.
                </p>

                <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
                  My work bridges the gap between state-of-the-art foundation models and deterministic software engineering—prioritizing reproducible accuracy, low inference latency, and robust state persistence.
                </p>
              </div>

              {/* 3 Value Points */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/5">
                <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                    <Bot className="w-3.5 h-3.5 text-[#b74b4b]" />
                    <span>Agentic AI</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 font-light">Tool loops & RAG</p>
                </div>

                <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                    <Eye className="w-3.5 h-3.5 text-[#b74b4b]" />
                    <span>Multimodal</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 font-light">Vision & Audio</p>
                </div>

                <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                    <BrainCircuit className="w-3.5 h-3.5 text-[#b74b4b]" />
                    <span>MLOps</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 font-light">FastAPI & Docker</p>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right Column: Engineering System Matrix */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <SpotlightCard className="p-8 h-full flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-white/5">
                  <span className="text-xs font-mono text-[#b74b4b] uppercase tracking-wider">
                    SYSTEM MATRIX
                  </span>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>AVAILABLE</span>
                  </div>
                </div>

                <div className="space-y-4 pt-4 text-xs font-mono">
                  <div className="flex items-start justify-between py-2 border-b border-white/5">
                    <span className="text-zinc-500 uppercase">Primary Focus</span>
                    <span className="text-zinc-200 text-right font-medium">Agentic AI & Multimodal</span>
                  </div>

                  <div className="flex items-start justify-between py-2 border-b border-white/5">
                    <span className="text-zinc-500 uppercase">Core Frameworks</span>
                    <span className="text-zinc-200 text-right font-medium">PyTorch • LangChain • FAISS</span>
                  </div>

                  <div className="flex items-start justify-between py-2 border-b border-white/5">
                    <span className="text-zinc-500 uppercase">Architecture</span>
                    <span className="text-zinc-200 text-right font-medium">Async Microservices & RAG</span>
                  </div>

                  <div className="flex items-start justify-between py-2 border-b border-white/5">
                    <span className="text-zinc-500 uppercase">Target Roles</span>
                    <span className="text-[#b74b4b] text-right font-bold">AI / ML Engineer</span>
                  </div>
                </div>
              </div>

              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-[#b74b4b]/15 hover:bg-[#b74b4b] border border-[#b74b4b]/40 text-[#b74b4b] hover:text-black font-semibold text-xs transition-all duration-300 shadow-[0_0_15px_rgba(183,75,75,0.2)]"
              >
                <span>View Verified Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
