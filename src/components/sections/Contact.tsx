"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Copy, Check, Send, Sparkles, MapPin, Phone, ArrowUpRight } from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { IDENTITY } from "@/lib/data";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMsg, setStatusMsg] = useState("");

  const copyEmail = () => {
    navigator.clipboard.writeText(IDENTITY.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setStatusMsg("");

    try {
      const res = await fetch("/api/hire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setStatusMsg("✓ Message delivered directly to Vaibhav's Gmail inbox! I will respond within 24 hours.");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
        setStatusMsg(data.error || "Failed to deliver message via server.");
      }
    } catch {
      setStatus("error");
      setStatusMsg("Connection error while transmitting message.");
    }
  };

  return (
    <section
      id="contact"
      className="relative py-28 px-6 sm:px-12 lg:px-20 border-t border-[#b74b4b]/15"
      aria-label="Contact Section"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4">
          <span className="text-xs font-mono tracking-[0.25em] text-[#b74b4b] uppercase px-3.5 py-1.5 rounded-full bg-[#b74b4b]/10 border border-[#b74b4b]/30">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Contact <span className="text-[#b74b4b]">Me</span> & Let&apos;s Build
          </h2>
          <p className="text-zinc-400 max-w-2xl text-base leading-relaxed">
            Have an opportunity, an AI project in mind, or want to discuss machine learning architectures? Send a message below!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Info & Quick Action */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <SpotlightCard className="p-8 space-y-6">
              <div className="flex items-center gap-3 text-[#b74b4b]">
                <Sparkles className="w-6 h-6" />
                <h3 className="text-2xl font-bold text-white">Let&apos;s Collaborate</h3>
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed font-light">
                I am open to AI/ML engineering internships, research collaborations, and production machine learning projects.
              </p>

              {/* Direct Info List */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-3.5 text-sm text-zinc-300">
                  <div className="w-10 h-10 rounded-xl bg-[#b74b4b]/15 border border-[#b74b4b]/30 text-[#b74b4b] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] text-zinc-400 font-mono uppercase">EMAIL</div>
                    <div className="font-medium text-white select-all">{IDENTITY.email}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 text-sm text-zinc-300">
                  <div className="w-10 h-10 rounded-xl bg-[#b74b4b]/15 border border-[#b74b4b]/30 text-[#b74b4b] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] text-zinc-400 font-mono uppercase">LOCATION</div>
                    <div className="font-medium text-white">{IDENTITY.location}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 text-sm text-zinc-300">
                  <div className="w-10 h-10 rounded-xl bg-[#b74b4b]/15 border border-[#b74b4b]/30 text-[#b74b4b] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] text-zinc-400 font-mono uppercase">PHONE</div>
                    <div className="font-medium text-white">{IDENTITY.phone}</div>
                  </div>
                </div>
              </div>

              {/* Email Copy Button */}
              <div className="pt-4 border-t border-white/5 space-y-3">
                <button
                  onClick={copyEmail}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full border-2 border-[#b74b4b] text-[#b74b4b] hover:bg-[#b74b4b] hover:text-black font-semibold text-sm transition-all duration-300 shadow-[0_0_15px_rgba(183,75,75,0.3)] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-black" />
                      <span>Email Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Email Address</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${IDENTITY.email}?subject=Collaboration%20Inquiry`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#b74b4b] text-black font-bold text-sm hover:bg-[#ff4d4d] transition-all shadow-[0_0_20px_rgba(183,75,75,0.4)] cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  <span>Mail Me Direct</span>
                </a>
              </div>

              {/* Social Buttons */}
              <div className="flex items-center justify-center gap-4 pt-2">
                <a
                  href={IDENTITY.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>

                <a
                  href={IDENTITY.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  aria-label="GitHub"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>

                <a
                  href={IDENTITY.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  aria-label="Resume"
                >
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right Column: Interactive Send Message Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="p-8 sm:p-10">
              <h3 className="text-2xl font-bold text-white mb-2">
                Send a Direct <span className="text-[#b74b4b]">Message</span>
              </h3>
              <p className="text-xs text-zinc-400 font-mono mb-6">
                I usually respond within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-zinc-400">YOUR NAME</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Alex Morgan"
                      className="w-full px-4 py-3 rounded-xl bg-black/60 border border-zinc-800 focus:border-[#b74b4b] text-white text-sm focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-zinc-400">YOUR EMAIL</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-black/60 border border-zinc-800 focus:border-[#b74b4b] text-white text-sm focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-zinc-400">SUBJECT</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="AI Project / Internship Opportunity"
                    className="w-full px-4 py-3 rounded-xl bg-black/60 border border-zinc-800 focus:border-[#b74b4b] text-white text-sm focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-zinc-400">MESSAGE</label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hello Vaibhav, I would love to connect with you regarding..."
                    className="w-full px-4 py-3 rounded-xl bg-black/60 border border-zinc-800 focus:border-[#b74b4b] text-white text-sm focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full btn-crimson-solid justify-center py-3.5 text-sm font-bold disabled:opacity-60 disabled:cursor-not-allowed transition-all"
                >
                  {status === "loading" ? (
                    <>
                      <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      <span>Transmitting to Inbox...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Direct Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>

                {status === "success" && (
                  <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-1">
                    <p className="text-xs font-mono font-bold text-emerald-400">
                      {statusMsg}
                    </p>
                  </div>
                )}

                {status === "error" && (
                  <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-center space-y-2">
                    <p className="text-xs font-mono text-red-400">
                      {statusMsg}
                    </p>
                    <a
                      href={`mailto:${IDENTITY.email}?subject=${encodeURIComponent(
                        formData.subject || `Inquiry from ${formData.name}`
                      )}&body=${encodeURIComponent(
                        `From: ${formData.name} (${formData.email})\n\nMessage:\n${formData.message}`
                      )}`}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[#ff4d4d] underline hover:text-white"
                    >
                      <span>Send via your default mail client instead &rarr;</span>
                    </a>
                  </div>
                )}
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
