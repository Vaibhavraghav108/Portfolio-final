"use client";

import { motion } from "framer-motion";
import { EXPERIENCE_ITEMS } from "@/lib/data";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { Calendar } from "lucide-react";

const Career = () => {
  return (
    <section
      className="relative py-20 px-6 sm:px-12 lg:px-20 border-t border-[#b74b4b]/15"
      id="experience"
      aria-label="Experience and Career Section"
    >
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3">
          <span className="text-xs font-mono tracking-[0.25em] text-[#b74b4b] uppercase px-3 py-1 rounded-full bg-[#b74b4b]/10 border border-[#b74b4b]/30">
            Career Timeline
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Work <span className="text-[#b74b4b]">Experience</span> & Roles
          </h2>
          <p className="text-zinc-400 max-w-xl text-sm leading-relaxed">
            Machine learning engineering, predictive systems architecture, and production delivery.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative pl-6 md:pl-8 space-y-6 border-l border-[#b74b4b]/25">
          {EXPERIENCE_ITEMS.map((item, index) => (
            <motion.div
              key={item.company + index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="relative group"
            >
              {/* Glowing Pulse Timeline Node */}
              <div className="absolute -left-[31px] md:-left-[39px] top-5 w-3.5 h-3.5 rounded-full bg-[#050507] border-2 border-[#b74b4b] flex items-center justify-center group-hover:scale-125 transition-transform duration-300 shadow-[0_0_10px_#b74b4b]">
                <div className="w-1 h-1 rounded-full bg-[#b74b4b] group-hover:bg-[#ff4d4d]" />
              </div>

              <SpotlightCard className="p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/5">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#b74b4b]/10 text-[#b74b4b] border border-[#b74b4b]/25 font-medium">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#b74b4b] transition-colors pt-0.5">
                      {item.role}
                    </h3>
                    <h4 className="text-zinc-300 font-medium text-sm">
                      {item.company}
                    </h4>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400 bg-black/40 px-3 py-1 rounded-full border border-white/5 self-start sm:self-auto shrink-0">
                    <Calendar className="w-3.5 h-3.5 text-[#b74b4b]" />
                    <span>{item.period}</span>
                  </div>
                </div>

                <ul className="space-y-2 pt-3.5">
                  {item.highlights.map((highlight, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 leading-relaxed font-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#b74b4b] mt-1.5 shrink-0 shadow-[0_0_6px_#b74b4b]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-3.5 mt-3.5 border-t border-white/5">
                  {item.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-black/40 text-zinc-400 border border-white/5 group-hover:border-[#b74b4b]/20 group-hover:text-zinc-200 transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Career;
