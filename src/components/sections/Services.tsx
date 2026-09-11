"use client";

import { motion } from "framer-motion";
import { Bot, Eye, BrainCircuit, Database, Cpu, Sparkles } from "lucide-react";

const SERVICES = [
  {
    icon: Bot,
    title: "Autonomous Agentic AI",
    description:
      "Architecting multi-agent reasoning loops, tool-calling pipelines, RAG retrieval with vector databases (FAISS), and self-healing execution graphs.",
    tags: ["LangChain", "Llama 3.2", "Agent Frameworks", "FAISS"],
  },
  {
    icon: Eye,
    title: "Multimodal AI & Vision",
    description:
      "Fusing computer vision representations with speech and audio signal processing using PyTorch for unified multimodal intelligence and perception.",
    tags: ["PyTorch", "Computer Vision", "Audio Processing", "Cross-Modal"],
  },
  {
    icon: BrainCircuit,
    title: "Machine Learning & MLOps",
    description:
      "End-to-end predictive modeling pipelines from automated feature engineering to cross-validation, hyperparameter tuning, and containerized deployment.",
    tags: ["Scikit-Learn", "NLP", "Feature Engineering", "FastAPI"],
  },
  {
    icon: Database,
    title: "Intelligent Data Solutions",
    description:
      "Conversational data querying engines that translate natural language prompts into analytical queries, dynamic charts, and automated insights.",
    tags: ["Python", "Pandas", "Streamlit", "REST APIs"],
  },
  {
    icon: Cpu,
    title: "Full-Stack AI Integrations",
    description:
      "Building responsive modern web applications with Next.js, TypeScript, and microservice backends that seamlessly host cutting-edge AI models.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Docker"],
  },
  {
    icon: Sparkles,
    title: "AI Research & Prototyping",
    description:
      "Rapid validation and benchmarking of state-of-the-art AI architectures, turning academic papers into production-ready software solutions.",
    tags: ["Research", "Benchmarking", "Optimization", "Python"],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-28 px-6 sm:px-12 lg:px-20 bg-[#08080a] text-white border-t border-[#b74b4b]/15"
      aria-label="Services Section"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4">
          <span className="text-xs font-mono tracking-[0.25em] text-[#b74b4b] uppercase px-3 py-1 rounded-full bg-[#b74b4b]/10 border border-[#b74b4b]/30">
            What I Do
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            My <span className="text-[#b74b4b]">Services</span> & Expertise
          </h2>
          <p className="text-zinc-400 max-w-2xl text-base leading-relaxed">
            Delivering cutting-edge artificial intelligence, machine learning systems, and full-stack engineering.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="crimson-card p-8 flex flex-col justify-between group cursor-default"
              >
                <div className="space-y-4">
                  {/* Icon with crimson glow */}
                  <div className="w-14 h-14 rounded-2xl bg-[#b74b4b]/15 border border-[#b74b4b]/30 text-[#b74b4b] flex items-center justify-center group-hover:bg-[#b74b4b] group-hover:text-black group-hover:shadow-[0_0_20px_#b74b4b] transition-all duration-300">
                    <Icon className="w-7 h-7" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white group-hover:text-[#b74b4b] transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-zinc-300 leading-relaxed font-light">
                    {service.description}
                  </p>
                </div>

                {/* Tech Tags */}
                <div className="pt-6 mt-6 border-t border-white/5 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/[0.04] text-zinc-400 border border-white/5 group-hover:border-[#b74b4b]/30 group-hover:text-zinc-200 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
