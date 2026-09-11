"use client";

import { motion } from "framer-motion";
import { EXPERIENCE_ITEMS } from "@/lib/data";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { Briefcase, Calendar, MapPin, Sparkles } from "lucide-react";

const Career = () => {
  return (
    <section
      className="relative py-28 px-6 sm:px-12 lg:px-20 border-t border-[#b74b4b]/15"
      id="experience"
      aria-label="Experience and Career Section"
    >
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4">
          <span className="text-xs font-mono tracking-[0.25em] text-[#b74b4b] uppercase px-3.5 py-1.5 rounded-full bg-[#b74b4b]/10 border border-[#b74b4b]/30">
            Career Timeline
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Work <span className="text-[#b74b4b]">Experience</span> & Roles
          </h2>
          <p className="text-zinc-400 max-w-2xl text-base leading-relaxed">
            Hands-on machine learning engineering, autonomous systems research, and enterprise project delivery.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative pl-6 md:pl-10 space-y-10 border-l border-[#b74b4b]/30">
          {EXPERIENCE_ITEMS.map((item, index) => (
            <motion.div
              key={item.company + index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative group"
            >
              {/* Glowing Pulse Timeline Node */}
              <div className="absolute -left-[31px] md:-left-[47px] top-6 w-4 h-4 rounded-full bg-[#050507] border-2 border-[#b74b4b] flex items-center justify-center group-hover:scale-125 transition-transform duration-300 shadow-[0_0_12px_#b74b4b]">
                <div className="w-1.5 h-1.5 rounded-full bg-[#b74b4b] group-hover:bg-[#ff4d4d]" />
              </div>

              <SpotlightCard className="p-6 sm:p-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/5">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#b74b4b]/15 text-[#b74b4b] border border-[#b74b4b]/30 font-semibold">
                        {item.type}
                      </span>
                      <span className="text-xs font-mono text-zinc-400">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#b74b4b] transition-colors">
                      {item.role}
                    </h3>
                    <h4 className="text-[#b74b4b] font-medium text-base">
                      {item.company}
                    </h4>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 bg-black/40 px-3.5 py-1.5 rounded-full border border-white/5 self-start md:self-auto">
                    <Calendar className="w-3.5 h-3.5 text-[#b74b4b]" />
                    <span>{item.period}</span>
                  </div>
                </div>

                <div className="space-y-3 pt-4">
                  {item.highlights.map((highlight, hIdx) => (
                    <p key={hIdx} className="text-sm text-zinc-300 leading-relaxed font-light">
                      {highlight}
                    </p>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 pt-6 mt-4 border-t border-white/5">
                  {item.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-black/50 text-zinc-300 border border-white/5 group-hover:border-[#b74b4b]/30 transition-colors"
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
