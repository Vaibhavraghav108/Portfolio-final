"use client";

import { motion } from "framer-motion";
import { EXPERIENCE_ITEMS } from "@/lib/data";
import { Briefcase, Calendar, CheckCircle, ArrowUpRight } from "lucide-react";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-28 px-6 sm:px-12 lg:px-20 bg-[#08080a] text-white border-t border-[#b74b4b]/15"
      aria-label="Work Experience and Leadership"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4">
          <span className="text-xs font-mono tracking-[0.25em] text-[#b74b4b] uppercase px-3 py-1 rounded-full bg-[#b74b4b]/10 border border-[#b74b4b]/30">
            Work History
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Practical <span className="text-[#b74b4b]">Experience</span> & Leadership
          </h2>
          <p className="text-zinc-400 max-w-2xl text-base leading-relaxed">
            Engineering production-grade AI pipelines, leading teams, and deploying machine learning solutions.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="max-w-4xl mx-auto space-y-8 relative pl-6 sm:pl-10 border-l-2 border-[#b74b4b]/30">
          {EXPERIENCE_ITEMS.map((item, index) => (
            <motion.div
              key={item.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative group"
            >
              {/* Glowing Crimson Dot */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-4 w-4 h-4 rounded-full bg-[#b74b4b] shadow-[0_0_15px_#b74b4b] group-hover:scale-125 transition-transform" />

              {/* Experience Card */}
              <div className="crimson-card p-6 sm:p-8 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#b74b4b]/20">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#b74b4b] transition-colors">
                      {item.role}
                    </h3>
                    <div className="text-sm font-semibold text-[#b74b4b] flex items-center gap-2 mt-0.5">
                      <Briefcase className="w-4 h-4" />
                      <span>{item.company}</span>
                      <span className="text-zinc-500">•</span>
                      <span className="text-zinc-400 font-mono text-xs">{item.type}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400 bg-white/[0.04] px-3 py-1.5 rounded-full border border-white/5 self-start sm:self-auto">
                    <Calendar className="w-3.5 h-3.5 text-[#b74b4b]" />
                    <span>{item.period}</span>
                  </div>
                </div>

                {/* Highlights */}
                <div className="space-y-2.5">
                  {item.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-zinc-300 font-light leading-relaxed">
                      <CheckCircle className="w-4 h-4 text-[#b74b4b] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Pills */}
                <div className="pt-4 border-t border-white/5 flex flex-wrap gap-2">
                  {item.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono px-2.5 py-1 rounded bg-[#b74b4b]/10 text-[#b74b4b] border border-[#b74b4b]/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
