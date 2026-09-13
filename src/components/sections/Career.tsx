"use client";

import { motion } from "framer-motion";
import { EXPERIENCE_ITEMS } from "@/lib/data";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { Calendar } from "lucide-react";

const Career = () => {
  return (
    <section
      className="relative py-16 sm:py-20 px-6 sm:px-12 lg:px-20 border-t border-[#b74b4b]/15"
      id="experience"
      aria-label="Experience and Career Section"
    >
      <div className="max-w-3xl mx-auto space-y-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-2.5">
          <span className="text-[11px] font-mono tracking-[0.25em] text-[#b74b4b] uppercase px-3 py-1 rounded-full bg-[#b74b4b]/10 border border-[#b74b4b]/30">
            Career Timeline
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Work <span className="text-[#b74b4b]">Experience</span> & Roles
          </h2>
          <p className="text-zinc-400 max-w-lg text-xs sm:text-sm leading-relaxed">
            Machine learning engineering, predictive systems architecture, and production delivery.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative pl-5 sm:pl-7 space-y-5 border-l border-[#b74b4b]/25">
          {EXPERIENCE_ITEMS.map((item, index) => (
            <motion.div
              key={item.company + index}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              className="relative group"
            >
              {/* Glowing Pulse Timeline Node */}
              <div className="absolute -left-[27px] sm:-left-[35px] top-4 w-3 h-3 rounded-full bg-[#050507] border-2 border-[#b74b4b] flex items-center justify-center group-hover:scale-125 transition-transform duration-300 shadow-[0_0_8px_#b74b4b]">
                <div className="w-1 h-1 rounded-full bg-[#b74b4b] group-hover:bg-[#ff4d4d]" />
              </div>

              <SpotlightCard className="p-4 sm:p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 pb-2.5 border-b border-white/5">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#b74b4b] transition-colors">
                        {item.role}
                      </h3>
                      <span className="text-xs text-zinc-500 font-normal">at</span>
                      <span className="text-xs sm:text-sm text-zinc-200 font-semibold">
                        {item.company}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#b74b4b]/10 text-[#b74b4b] border border-[#b74b4b]/20 font-medium ml-1">
                        {item.badge}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-400 bg-black/40 px-2.5 py-0.5 rounded-full border border-white/5 self-start sm:self-auto shrink-0">
                    <Calendar className="w-3 h-3 text-[#b74b4b]" />
                    <span>{item.period}</span>
                  </div>
                </div>

                <ul className="space-y-1.5 pt-2.5">
                  {item.highlights.map((highlight, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-2 text-xs sm:text-[13px] text-zinc-300 leading-normal font-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#b74b4b] mt-1.5 shrink-0 shadow-[0_0_5px_#b74b4b]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-2.5 mt-2.5 border-t border-white/5">
                  {item.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/40 text-zinc-400 border border-white/5 group-hover:border-[#b74b4b]/20 group-hover:text-zinc-200 transition-colors"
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
