"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin, CheckCircle2, BookOpen } from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { EDUCATION_ITEMS } from "@/lib/data";

const KEY_COURSEWORK = [
  "Machine Intelligence",
  "Deep Neural Networks",
  "Data Structures & Algorithms",
  "Linear Algebra & Multivariable Calculus",
  "Operating Systems",
  "Database Systems (SQL)",
  "Object-Oriented Programming",
  "Discrete Mathematics",
];

export default function Education() {
  return (
    <section
      id="education"
      className="relative py-28 px-6 sm:px-12 lg:px-20 border-t border-[#b74b4b]/15"
      aria-label="Education and Academic Background"
    >
      <div className="max-w-5xl mx-auto space-y-14">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4">
          <span className="text-xs font-mono tracking-[0.25em] text-[#b74b4b] uppercase px-3.5 py-1.5 rounded-full bg-[#b74b4b]/10 border border-[#b74b4b]/30">
            Academic Foundation
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Formal <span className="text-[#b74b4b]">Education</span>
          </h2>
          <p className="text-zinc-400 max-w-xl text-sm sm:text-base leading-relaxed">
            Rigorous academic grounding in computer science fundamentals, deep learning mathematics, and autonomous machine intelligence.
          </p>
        </div>

        {/* Centered Premium Degree Showcase */}
        {EDUCATION_ITEMS.map((edu) => (
          <motion.div
            key={edu.institution}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="w-full"
          >
            <SpotlightCard className="p-8 sm:p-10 space-y-8">
              {/* Card Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/5">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#b74b4b]/15 border border-[#b74b4b]/30 text-[#b74b4b] flex items-center justify-center shadow-[0_0_20px_rgba(183,75,75,0.3)] shrink-0">
                    <GraduationCap className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-[#b74b4b] uppercase tracking-wider block">
                      UNDERGRADUATE DEGREE
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      {edu.institution}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Enrolled & Active</span>
                </div>
              </div>

              {/* Degree Title & Meta */}
              <div className="space-y-4">
                <div>
                  <h4 className="text-lg sm:text-xl font-semibold text-zinc-100">
                    {edu.degree}
                  </h4>
                  <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono text-zinc-400">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-[#b74b4b]" />
                      {edu.duration}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-[#b74b4b]" />
                      {edu.location}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-zinc-300 leading-relaxed font-light">
                  {edu.focus}
                </p>
              </div>

              {/* Coursework Matrix */}
              <div className="pt-6 border-t border-white/5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                  <BookOpen className="w-3.5 h-3.5 text-[#b74b4b]" />
                  <span>CORE COURSEWORK & FOUNDATIONS:</span>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {KEY_COURSEWORK.map((course) => (
                    <span
                      key={course}
                      className="text-xs font-mono px-3 py-1.5 rounded-lg bg-black/40 text-zinc-300 border border-white/5 hover:border-[#b74b4b]/40 hover:text-white transition-colors"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
