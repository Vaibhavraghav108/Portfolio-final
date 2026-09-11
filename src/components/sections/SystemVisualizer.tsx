"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Cpu,
  Layers,
  Activity,
  Bot,
  Eye,
  Database,
  GitBranch,
  CheckCircle2,
  Terminal,
  ExternalLink,
  ArrowRight,
  Sparkles,
} from "lucide-react";

interface PipelineMode {
  id: "agent" | "multimodal" | "predictive";
  label: string;
  project: string;
  tech: string;
  nodes: {
    title: string;
    sub: string;
    icon: typeof Cpu;
    color: string;
    details: string;
  }[];
  output: {
    status: string;
    metric: string;
    description: string;
  };
}

const PIPELINES: PipelineMode[] = [
  {
    id: "agent",
    label: "Agentic Orchestration",
    project: "Agent Frameworks",
    tech: "LangChain + Ollama + FAISS",
    nodes: [
      {
        title: "Task Planner",
        sub: "Decomposition Graph",
        icon: Bot,
        color: "#FF6B4A",
        details: "Deconstructs complex goals into deterministic sub-tasks.",
      },
      {
        title: "Vector Memory",
        sub: "FAISS Indexing",
        icon: Database,
        color: "#F59E0B",
        details: "Retrieves contextual embeddings and past execution traces.",
      },
      {
        title: "Tool Dispatch",
        sub: "Autonomous Execution",
        icon: GitBranch,
        color: "#06B6D4",
        details: "Dynamic tool invocation with verification and retry loops.",
      },
    ],
    output: {
      status: "Pipeline: ACTIVE",
      metric: "Stateful Loop",
      description: "Autonomous reasoning and multi-agent coordination system.",
    },
  },
  {
    id: "multimodal",
    label: "Multimodal Fusion",
    project: "Speechvision AI",
    tech: "PyTorch + Vision + Audio",
    nodes: [
      {
        title: "Acoustic Stream",
        sub: "Spectrogram Extractor",
        icon: Activity,
        color: "#8B5CF6",
        details: "Transforms audio signals into dense frequency-time tensors.",
      },
      {
        title: "Vision Stream",
        sub: "Visual Feature Backbone",
        icon: Eye,
        color: "#38BDF8",
        details: "Extracts high-dimensional spatial and temporal representations.",
      },
      {
        title: "Cross-Modal Layer",
        sub: "PyTorch Fusion",
        icon: Layers,
        color: "#10B981",
        details: "Aligns heterogeneous modalities into a joint embedding space.",
      },
    ],
    output: {
      status: "Pipeline: SYNCHRONIZED",
      metric: "Dual-Modal Tensor",
      description: "Unified perception uniting speech recognition and computer vision.",
    },
  },
  {
    id: "predictive",
    label: "Predictive Analytics",
    project: "Trait Predictor",
    tech: "Scikit-Learn + NLP",
    nodes: [
      {
        title: "NLP Preprocessor",
        sub: "Token Vectorizer",
        icon: Terminal,
        color: "#EC4899",
        details: "Cleans and vectorizes unstructured text into TF-IDF representations.",
      },
      {
        title: "Feature Pipeline",
        sub: "Automated Engineering",
        icon: Layers,
        color: "#F59E0B",
        details: "Cross-validated feature selection and dimensionality tuning.",
      },
      {
        title: "ML Ensemble",
        sub: "Fine-Tuned Classifier",
        icon: Cpu,
        color: "#10B981",
        details: "High-accuracy classifier evaluated on benchmark trait datasets.",
      },
    ],
    output: {
      status: "Pipeline: VALIDATED",
      metric: "80%+ Accuracy",
      description: "Behavioral and MBTI classification pipeline from text data.",
    },
  },
];

export default function SystemVisualizer() {
  const [activeTab, setActiveTab] = useState<"agent" | "multimodal" | "predictive">("agent");
  const [selectedNodeIndex, setSelectedNodeIndex] = useState(0);

  const currentPipeline = PIPELINES.find((p) => p.id === activeTab) || PIPELINES[0];
  const activeNode = currentPipeline.nodes[selectedNodeIndex];

  return (
    <div className="w-full rounded-2xl glass-panel p-5 sm:p-6 border border-white/10 shadow-2xl relative overflow-hidden group">
      {/* Ambient background glow */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#FF6B4A]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-[#06B6D4]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header & Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10 relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-mono font-medium text-zinc-300">
            SYSTEM_ARCHITECTURE_LAB
          </span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-zinc-400 border border-white/5">
            Interactive
          </span>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 bg-white/[0.04] p-1 rounded-xl border border-white/5">
          {PIPELINES.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                setActiveTab(p.id);
                setSelectedNodeIndex(0);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all ${
                activeTab === p.id
                  ? "bg-white/15 text-white font-semibold shadow-sm"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {p.label.split(" ")[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Project Meta Bar */}
      <div className="py-3 flex flex-wrap items-center justify-between gap-2 text-xs relative z-10">
        <div className="flex items-center gap-2">
          <span className="text-zinc-400">Target System:</span>
          <span className="font-semibold text-white font-mono">
            {currentPipeline.project}
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#FF6B4A]">
          <Sparkles className="w-3 h-3" />
          <span>{currentPipeline.tech}</span>
        </div>
      </div>

      {/* Interactive Pipeline Canvas */}
      <div className="my-3 p-4 rounded-xl bg-black/40 border border-white/5 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {currentPipeline.nodes.map((node, index) => {
            const Icon = node.icon;
            const isSelected = selectedNodeIndex === index;

            return (
              <button
                key={node.title}
                onClick={() => setSelectedNodeIndex(index)}
                className={`flex flex-col p-3.5 rounded-xl text-left transition-all relative ${
                  isSelected
                    ? "bg-white/[0.08] border border-white/25 shadow-lg scale-[1.02]"
                    : "bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-white/10"
                }`}
                aria-pressed={isSelected}
              >
                {/* Node indicator */}
                <div className="flex items-center justify-between mb-2">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${node.color}20` }}
                  >
                    <Icon className="w-4 h-4" style={{ color: node.color }} />
                  </div>
                  <span className="font-mono text-[10px] text-zinc-400">
                    0{index + 1}
                  </span>
                </div>

                <div className="font-semibold text-xs text-white tracking-tight">
                  {node.title}
                </div>
                <div className="text-[11px] text-zinc-400 font-mono mt-0.5">
                  {node.sub}
                </div>

                {isSelected && (
                  <motion.div
                    layoutId="nodeGlow"
                    className="absolute inset-0 rounded-xl border border-[#FF6B4A]/50 pointer-events-none"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Node Detail Readout */}
        <div className="mt-4 p-3.5 rounded-lg bg-white/[0.03] border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-2 h-2 rounded-full bg-[#FF6B4A]" />
            <div className="text-xs text-zinc-300">
              <span className="font-semibold text-white font-mono">
                {activeNode.title}:{" "}
              </span>
              <span>{activeNode.details}</span>
            </div>
          </div>
          <span className="font-mono text-[11px] text-zinc-400 shrink-0">
            Click nodes to inspect
          </span>
        </div>
      </div>

      {/* Live System Output Bar */}
      <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs relative z-10">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span className="text-zinc-300 font-mono text-[11px]">
            {currentPipeline.output.status}
          </span>
          <span className="text-zinc-400">•</span>
          <span className="text-zinc-400 text-[11px]">
            {currentPipeline.output.description}
          </span>
        </div>

        <a
          href="#work"
          className="flex items-center gap-1.5 text-xs font-medium text-[#FF6B4A] hover:text-[#F59E0B] transition-colors group/link"
        >
          <span>View in Case Studies</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 transition-transform" />
        </a>
      </div>
    </div>
  );
}
