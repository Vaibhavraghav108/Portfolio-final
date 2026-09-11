"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function AtmosphericBackground() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <div
      className="fixed inset-0 w-full h-full -z-10 overflow-hidden pointer-events-none select-none bg-[#07070a]"
      style={{ transform: "translateZ(0)" }}
      aria-hidden="true"
    >
      {/* 1. Rich Obsidian & Deep Wine Multi-Stop Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,_#170b0e_0%,_#09090e_45%,_#050507_100%)]" />

      {/* 2. Linear / Vercel-Style Architectural Precision Coordinate Grid */}
      <div
        className="absolute inset-0 opacity-[0.14] sm:opacity-[0.18]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(183, 75, 75, 0.25) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(183, 75, 75, 0.25) 1px, transparent 1px)
          `,
          backgroundSize: isMobile ? "36px 36px" : "56px 56px",
          maskImage: "radial-gradient(ellipse at 50% 40%, black 60%, transparent 95%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 40%, black 60%, transparent 95%)",
        }}
      />

      {/* 3. Subtle Hexagonal / Dot Accent Matrix */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
          backgroundSize: isMobile ? "18px 18px" : "28px 28px",
        }}
      />

      {/* 4. Large Glowing Crimson Aurora Nebulas with Soft Radial Pulsing */}
      {/* Top Hero Glow */}
      <div className="absolute -top-[10%] left-1/2 -translate-x-1/2 w-[700px] sm:w-[1000px] h-[450px] sm:h-[600px] bg-gradient-to-b from-[#b74b4b]/22 via-[#8a2525]/14 to-transparent rounded-full blur-[130px] sm:blur-[180px] pointer-events-none" />

      {/* Mid Section Floating Auroras */}
      <div className="absolute top-[25%] -left-[15%] w-[450px] sm:w-[750px] h-[450px] sm:h-[750px] bg-[#9e2d2d]/15 rounded-full blur-[140px] sm:blur-[220px] pointer-events-none" />
      <div className="absolute top-[50%] -right-[15%] w-[400px] sm:w-[700px] h-[400px] sm:h-[700px] bg-[#b74b4b]/16 rounded-full blur-[140px] sm:blur-[220px] pointer-events-none" />
      <div className="absolute top-[75%] left-[10%] w-[450px] sm:w-[800px] h-[450px] sm:h-[800px] bg-[#6d1b1b]/18 rounded-full blur-[150px] sm:blur-[240px] pointer-events-none" />

      {/* 5. Subtle Floating Constellation Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(isMobile ? 8 : 16)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              x: `${(i * 6.8) % 94}%`,
              y: `${(i * 12.7) % 94}%`,
              opacity: 0.2 + (i % 3) * 0.15,
              scale: 0.8 + (i % 3) * 0.3,
            }}
            animate={{
              y: [
                `${(i * 12.7) % 94}%`,
                `${((i * 12.7) % 94) - 10}%`,
                `${(i * 12.7) % 94}%`,
              ],
              opacity: [0.15, 0.45, 0.15],
            }}
            transition={{
              duration: 6 + (i % 4) * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: (i * 0.5) % 3,
            }}
            className="absolute w-1.5 h-1.5 rounded-full bg-[#ff5c5c] shadow-[0_0_12px_#ff4d4d]"
          />
        ))}
      </div>

      {/* 6. Subtle Vignette Border Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_transparent_60%,_rgba(0,0,0,0.6)_100%)] pointer-events-none" />
    </div>
  );
}
