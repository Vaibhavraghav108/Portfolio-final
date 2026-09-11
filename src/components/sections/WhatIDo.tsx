"use client";

import { motion } from "framer-motion";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { Bot, Eye, BrainCircuit, Sparkles } from "lucide-react";

const SERVICES = [
  {
    icon: Bot,
    title: "Autonomous Agentic AI",
    category: "LLM Systems & Multi-Agent",
    description:
      "Architecting multi-agent reasoning loops, tool-calling pipelines, retrieval-augmented generation (RAG) with vector indexing (FAISS), and stateful memory persistence.",
    skills: ["LangChain", "Llama 3.2", "RAG Pipelines", "FAISS", "Multi-Agent Loops", "Prompt Alignment"],
  },
  {
    icon: Eye,
    title: "Multimodal Deep Learning",
    category: "Vision & Audio Fusion",
    description:
      "Fusing computer vision representations with speech recognition and audio signal processing using PyTorch for unified, synchronized multimodal perception.",
    skills: ["PyTorch", "Computer Vision", "Speech Recognition", "Audio AI", "Cross-Modal Alignment"],
  },
  {
    icon: BrainCircuit,
    title: "Predictive ML & MLOps",
    category: "Production Pipelines",
    description:
      "Building end-to-end machine learning pipelines from feature engineering and multi-class cross-validation to high-throughput containerized REST API endpoints.",
    skills: ["Scikit-Learn", "FastAPI", "Streamlit", "Feature Engineering", "Docker", "REST APIs"],
  },
];

export default function WhatIDo() {
  return (
    <section id="services" className="relative py-28 px-6 sm:px-12 lg:px-20 border-t border-[#b74b4b]/15 overflow-hidden" aria-label="Services and What I Do Section">
      {/* Ambient Section Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] bg-gradient-to-r from-[#b74b4b]/14 via-[#ff4d4d]/10 to-[#b74b4b]/14 rounded-full blur-[140px] pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4">
          <span className="text-xs font-mono tracking-[0.25em] text-[#b74b4b] uppercase px-3.5 py-1.5 rounded-full bg-[#b74b4b]/10 border border-[#b74b4b]/30">
            What I Do
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Core <span className="text-[#b74b4b]">Capabilities</span> & Domains
          </h2>
          <p className="text-zinc-400 max-w-2xl text-base leading-relaxed">
            Specialized in engineering production-grade artificial intelligence, autonomous workflows, and machine learning systems.
          </p>
        </div>

        {/* 3 Large Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="h-full"
              >
                <SpotlightCard className="p-8 h-full flex flex-col justify-between group">
                  <div className="space-y-5">
                    {/* Icon & Category */}
                    <div className="flex items-center justify-between">
                      <div className="w-14 h-14 rounded-2xl bg-[#b74b4b]/15 border border-[#b74b4b]/30 text-[#b74b4b] flex items-center justify-center group-hover:bg-[#b74b4b] group-hover:text-black group-hover:shadow-[0_0_25px_#b74b4b] transition-all duration-300">
                        <Icon className="w-7 h-7" />
                      </div>
                      <span className="text-xs font-mono text-[#b74b4b]">
                        0{index + 1}
                      </span>
                    </div>

                    <div>
                      <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-1">
                        {service.category}
                      </span>
                      <h3 className="text-2xl font-bold text-white group-hover:text-[#b74b4b] transition-colors">
                        {service.title}
                      </h3>
                    </div>

                    <p className="text-sm text-zinc-300 leading-relaxed font-light">
                      {service.description}
                    </p>
                  </div>

                  {/* Tech Pills */}
                  <div className="pt-6 mt-6 border-t border-white/5">
                    <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block mb-3">
                      Key Tech & Tools
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {service.skills.map((s) => (
                        <span
                          key={s}
                          className="text-xs font-mono px-2.5 py-1 rounded-md bg-black/50 text-zinc-300 border border-white/5 group-hover:border-[#b74b4b]/30 transition-colors"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
