"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useSpring, useMotionValue, useTransform } from "framer-motion";
import { Activity } from "lucide-react";

interface NeuralCompanionProps {
  statusText?: string;
}

export default function NeuralCompanion({
  statusText = "Neural Core v2.4 // Online",
}: NeuralCompanionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [blink, setBlink] = useState(false);
  const [dialogueIndex, setDialogueIndex] = useState(0);

  const DIALOGUES = [
    "Tracking multi-agent architectures & RAG pipelines.",
    "Synchronizing multimodal vision and acoustic streams.",
    "Evaluating Scikit-learn predictive ML ensembles.",
    "Ready for Summer 2026 AI/ML engineering roles.",
  ];

  // Mouse tracking with high-precision spring physics
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 220, mass: 0.4 };
  const smoothEyeX = useSpring(mouseX, springConfig);
  const smoothEyeY = useSpring(mouseY, springConfig);

  // Parallax for inner core depth
  const innerPupilX = useTransform(smoothEyeX, (v) => v * 1.35);
  const innerPupilY = useTransform(smoothEyeY, (v) => v * 1.35);
  const glintX = useTransform(smoothEyeX, (v) => -v * 0.4);
  const glintY = useTransform(smoothEyeY, (v) => -v * 0.4);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = e.clientX - centerX;
      const deltaY = e.clientY - centerY;

      // Calculate radial offset with organic distance dampening
      const maxOffset = 20;
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      const factor = Math.min(distance / 350, 1);

      const angle = Math.atan2(deltaY, deltaX);
      mouseX.set(Math.cos(angle) * maxOffset * factor);
      mouseY.set(Math.sin(angle) * maxOffset * factor);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Periodic organic blink & micro-saccade simulation
    const blinkInterval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 120);
    }, 3800);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearInterval(blinkInterval);
    };
  }, [mouseX, mouseY]);

  const handleEntityClick = () => {
    setDialogueIndex((prev) => (prev + 1) % DIALOGUES.length);
  };

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center justify-center p-3 select-none cursor-pointer group"
      onClick={handleEntityClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="region"
      aria-label="Interactive AI Neural Core Companion"
    >
      {/* Speech Telemetry Chip */}
      <motion.div
        initial={{ opacity: 0, y: 8, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="mb-3 px-3.5 py-1.5 rounded-full bg-black/70 border border-white/10 glass-panel shadow-2xl flex items-center gap-2 text-xs font-mono backdrop-blur-md"
      >
        <span className="w-2 h-2 rounded-full bg-[#FF6B4A] animate-ping" />
        <span className="text-zinc-200">
          {isHovered ? DIALOGUES[dialogueIndex] : statusText}
        </span>
        <span className="text-[10px] text-zinc-400 font-mono hidden sm:inline">
          [Click]
        </span>
      </motion.div>

      {/* Main Ocular Core Structure */}
      <div className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center">
        {/* Outer ambient energy field */}
        <motion.div
          animate={{
            scale: isHovered ? [1, 1.15, 1] : [1, 1.05, 1],
            opacity: isHovered ? 0.45 : 0.25,
          }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#FF6B4A] via-[#F59E0B] to-[#8B5CF6] blur-2xl pointer-events-none"
        />

        {/* Gyroscopic Technical Ring (Slow outer rotation) */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="absolute inset-2 rounded-full border border-dashed border-white/20 pointer-events-none"
        />

        {/* Middle Particle Orbit */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          className="absolute inset-6 rounded-full border border-white/10 pointer-events-none flex items-center justify-between p-1"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-[#FF6B4A] shadow-[0_0_8px_#FF6B4A]" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#06B6D4] shadow-[0_0_8px_#06B6D4]" />
        </motion.div>

        {/* Floating Neural Sphere */}
        <motion.div
          animate={{
            y: [0, -5, 0],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-b from-[#1C2030] via-[#10121C] to-[#08090D] border border-white/25 shadow-2xl flex items-center justify-center overflow-hidden backdrop-blur-md"
        >
          {/* Glass sphere reflections */}
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/[0.03] to-white/[0.18] rounded-full pointer-events-none" />
          <div className="absolute top-2 inset-x-4 h-6 rounded-full bg-white/[0.1] blur-[2px] pointer-events-none" />

          {/* Ocular Iris Base with Mouse Spring Position */}
          <motion.div
            style={{
              x: smoothEyeX,
              y: smoothEyeY,
            }}
            className="relative flex items-center justify-center"
          >
            {/* Outer Iris Aura */}
            <motion.div
              animate={{
                scaleY: blink ? 0.05 : isHovered ? 1.15 : 1,
                scaleX: blink ? 1.1 : isHovered ? 1.15 : 1,
              }}
              transition={{ duration: 0.12 }}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-[#FF6B4A]/50 via-[#F59E0B]/40 to-[#8B5CF6]/50 border-2 border-[#FF6B4A] flex items-center justify-center shadow-[0_0_24px_rgba(255,107,74,0.5)]"
            >
              {/* Inner Optical Lens */}
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#07080B] border border-white/70 flex items-center justify-center relative overflow-hidden shadow-inner">
                {/* Parallax Pupil Core */}
                <motion.div
                  style={{
                    x: innerPupilX,
                    y: innerPupilY,
                  }}
                  animate={{
                    scale: [1, 1.2, 1],
                  }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  className="w-4 h-4 rounded-full bg-gradient-to-br from-[#FF6B4A] to-[#F59E0B] shadow-[0_0_12px_#FF6B4A]"
                />

                {/* Adaptive Pupil Glint */}
                <motion.div
                  style={{
                    x: glintX,
                    y: glintY,
                  }}
                  className="absolute top-1.5 right-2 w-1.5 h-1.5 rounded-full bg-white shadow-sm"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Bottom Telemetry Label */}
          <div className="absolute bottom-2 font-mono text-[8px] text-zinc-400 tracking-widest uppercase">
            NEXUS-CORE
          </div>
        </motion.div>
      </div>

      {/* Gaze Telemetry Pill */}
      <div className="mt-2 flex items-center gap-1.5 text-[11px] font-mono text-zinc-400">
        <Activity className="w-3 h-3 text-emerald-400 animate-pulse" />
        <span>GAZE_TRACKING: ACTIVE</span>
      </div>
    </div>
  );
}
