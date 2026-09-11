"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import "@/components/styles/Navbar.css";
import HoverLinks from "@/components/ui/HoverLinks";
import { IDENTITY } from "@/lib/data";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const NAV_LINKS = [
  { label: "ABOUT", href: "#about" },
  { label: "SERVICES", href: "#services" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "PROJECTS", href: "#projects" },
  { label: "SKILLS", href: "#skills" },
  { label: "EDUCATION", href: "#education" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className={`header ${scrolled ? "header-scrolled" : ""}`}>
        <div className="header-inner">
          {/* Left: Logo */}
          <div className="header-left">
            <a
              href="#landingDiv"
              className="navbar-brand-badge group inline-flex items-center gap-3 p-1.5 pr-3.5 rounded-xl bg-[#0e0e13]/80 border border-[#b74b4b]/30 hover:border-[#b74b4b] shadow-[0_0_20px_rgba(183,75,75,0.2)] hover:shadow-[0_0_25px_rgba(183,75,75,0.45)] transition-all duration-300 backdrop-blur-md"
              data-cursor="disable"
            >
              {/* Stylized VR Monogram Emblem */}
              <div className="relative w-8 h-8 rounded-lg overflow-hidden group-hover:scale-105 transition-transform shadow-[0_0_15px_rgba(183,75,75,0.4)] shrink-0">
                <Image
                  src="/favicon.svg"
                  alt="Vaibhav Raghav Logo"
                  width={32}
                  height={32}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Brand Typography */}
              <div className="flex flex-col text-left">
                <span className="text-sm font-extrabold tracking-tight text-white group-hover:text-[#ff4d4d] transition-colors leading-tight">
                  Vaibhav Raghav
                </span>
                <span className="text-[10px] font-mono tracking-wider text-[#b74b4b] uppercase font-semibold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34d399] animate-pulse shadow-[0_0_6px_#34d399]" />
                  AI Engineer
                </span>
              </div>
            </a>
          </div>

          {/* Center: Navigation Links */}
          <nav className="header-center">
            <ul className="nav-pill-list">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="nav-link-item">
                    <HoverLinks text={link.label} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: CTA / Connect */}
          <div className="header-right">
            <a
              href={`mailto:${IDENTITY.email}`}
              className="navbar-connect"
              data-cursor="disable"
            >
              <span className="status-indicator" />
              <span>Connect</span>
            </a>
          </div>

          {/* Mobile Hamburger Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-toggle md:hidden"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-[#b74b4b]" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed top-20 right-6 left-6 z-50 p-6 bg-[#0e0e12]/95 border border-[#b74b4b]/40 rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.9)] backdrop-blur-2xl"
          >
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-base font-semibold text-zinc-200 hover:text-black hover:bg-[#b74b4b] rounded-lg transition-all"
                >
                  {link.label}
                </a>
              ))}

              <div className="pt-3 mt-2 border-t border-white/10 flex items-center justify-between">
                <a
                  href={IDENTITY.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-[#b74b4b] flex items-center gap-1 font-bold"
                >
                  <span>Resume (PDF)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <span className="text-xs font-mono text-zinc-500">AI Engineer</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
