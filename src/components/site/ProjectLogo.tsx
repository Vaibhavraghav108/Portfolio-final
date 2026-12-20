import { useId } from "react";
import type { Glyph, LogoSpec } from "@/lib/logo";

/** Symbols drawn on a 48×48 grid, centred on (24, 24). */
function GlyphShape({ glyph }: { glyph: Glyph }) {
  switch (glyph) {
    case "spark":
      return <path d="M24 9 L27.6 20.4 L39 24 L27.6 27.6 L24 39 L20.4 27.6 L9 24 L20.4 20.4 Z" fill="currentColor" stroke="none" />;
    case "wave":
      return (
        <g>
          {[
            [12, 7],
            [18, 15],
            [24, 22],
            [30, 13],
            [36, 8],
          ].map(([x, h]) => (
            <line key={x} x1={x} x2={x} y1={24 - h / 2} y2={24 + h / 2} />
          ))}
        </g>
      );
    case "eye":
      return (
        <g>
          <path d="M8 24 C14 14.5, 34 14.5, 40 24 C34 33.5, 14 33.5, 8 24 Z" />
          <circle cx="24" cy="24" r="4.5" fill="currentColor" stroke="none" />
        </g>
      );
    case "chat":
      return (
        <g>
          <path d="M11 14.5 h26 a3 3 0 0 1 3 3 v12 a3 3 0 0 1 -3 3 H21 l-7 5.5 v-5.5 h-3 a3 3 0 0 1 -3 -3 v-12 a3 3 0 0 1 3 -3 Z" />
          <circle cx="18" cy="23.5" r="1.6" fill="currentColor" stroke="none" />
          <circle cx="24" cy="23.5" r="1.6" fill="currentColor" stroke="none" />
          <circle cx="30" cy="23.5" r="1.6" fill="currentColor" stroke="none" />
        </g>
      );
    case "cursor":
      return (
        <g>
          <path d="M15 11 L34 25 L25.5 26.5 L30 36 L26 37.5 L21.5 28 L15 33.5 Z" fill="currentColor" strokeLinejoin="round" />
        </g>
      );
    case "doc":
      return (
        <g>
          <path d="M15 9.5 h13 l7 7 v22 h-20 Z" />
          <line x1="19.5" x2="30.5" y1="23" y2="23" />
          <line x1="19.5" x2="30.5" y1="28.5" y2="28.5" />
          <line x1="19.5" x2="25.5" y1="34" y2="34" />
        </g>
      );
    case "nodes":
      return (
        <g>
          <line x1="24" y1="14" x2="14" y2="33" />
          <line x1="24" y1="14" x2="34" y2="33" />
          <line x1="14" y1="33" x2="34" y2="33" />
          <circle cx="24" cy="14" r="4.5" fill="currentColor" stroke="none" />
          <circle cx="14" cy="33" r="4.5" fill="currentColor" stroke="none" />
          <circle cx="34" cy="33" r="4.5" fill="currentColor" stroke="none" />
        </g>
      );
    case "shield":
      return (
        <g>
          <path d="M24 9 L37 14 V23.5 C37 31, 31.5 36.5, 24 39 C16.5 36.5, 11 31, 11 23.5 V14 Z" />
          <path d="M18.5 24 L22.5 28 L30 20" />
        </g>
      );
    case "hex":
      return (
        <g>
          <path d="M24 9 L37 16.5 V31.5 L24 39 L11 31.5 V16.5 Z" />
          <circle cx="24" cy="24" r="4" fill="currentColor" stroke="none" />
        </g>
      );
    case "cube":
      return (
        <g>
          <path d="M24 9 L37 16.5 V31.5 L24 39 L11 31.5 V16.5 Z" />
          <path d="M11 16.5 L24 24 L37 16.5 M24 24 V39" />
        </g>
      );
    case "tree":
      return (
        <g>
          <line x1="24" y1="15" x2="15" y2="32" />
          <line x1="24" y1="15" x2="33" y2="32" />
          <rect x="19.5" y="10.5" width="9" height="9" rx="2" fill="currentColor" stroke="none" />
          <rect x="10.5" y="28.5" width="9" height="9" rx="2" fill="currentColor" stroke="none" />
          <rect x="28.5" y="28.5" width="9" height="9" rx="2" fill="currentColor" stroke="none" />
        </g>
      );
    case "bars":
      return (
        <g>
          <line x1="14" x2="14" y1="38" y2="29" />
          <line x1="22" x2="22" y1="38" y2="22" />
          <line x1="30" x2="30" y1="38" y2="26" />
          <line x1="38" x2="38" y1="38" y2="15" />
          <path d="M10 22 L20 13 L28 18 L38 9" strokeWidth="2.4" />
        </g>
      );
    default:
      return (
        <g fill="currentColor" stroke="none">
          <circle cx="17" cy="17" r="4.5" />
          <circle cx="31" cy="17" r="4.5" />
          <circle cx="17" cy="31" r="4.5" />
          <circle cx="31" cy="31" r="4.5" opacity="0.45" />
        </g>
      );
  }
}

/** Faint background texture, chosen by the name's hash. */
function Pattern({ spec, w, h }: { spec: LogoSpec; w: number; h: number }) {
  const op = 0.16;
  const cx = w / 2;
  const cy = h / 2;
  const transform = `rotate(${spec.turn} ${cx} ${cy})`;
  const span = Math.max(w, h) * 1.5;
  switch (spec.pattern) {
    case 0:
      return (
        <g transform={transform} stroke="currentColor" fill="none" strokeWidth={1.2} opacity={op}>
          {[0.3, 0.52, 0.74, 0.96, 1.18].map((k) => (
            <circle key={k} cx={w} cy={h} r={Math.max(w, h) * k} />
          ))}
        </g>
      );
    case 1: {
      const lines = [];
      for (let x = -span; x < span; x += 7) lines.push(<line key={x} x1={x} y1={-span / 2} x2={x + span} y2={span} />);
      return (
        <g transform={transform} stroke="currentColor" strokeWidth={1.1} opacity={op * 0.8}>
          {lines}
        </g>
      );
    }
    case 2: {
      const dots = [];
      for (let x = 4; x < w; x += 8) for (let y = 4; y < h; y += 8) dots.push(<circle key={`${x}-${y}`} cx={x} cy={y} r={0.9} />);
      return (
        <g fill="currentColor" opacity={op * 1.3}>
          {dots}
        </g>
      );
    }
    default:
      return (
        <g transform={transform} fill="currentColor" opacity={op * 0.8}>
          <circle cx={w * 0.92} cy={h * 0.08} r={Math.min(w, h) * 0.42} />
        </g>
      );
  }
}

/** Square logo tile. */
export function LogoMark({ spec, size = 48, className = "", title }: { spec: LogoSpec; size?: number; className?: string; title?: string }) {
  const clipId = `logo-clip-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      className={className}
      role="img"
      aria-label={title ?? `${spec.category} logo`}
      style={{ color: spec.fg, flexShrink: 0 }}
    >
      <defs>
        <clipPath id={clipId}>
          <rect width="48" height="48" rx="11" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect width="48" height="48" fill={spec.bg} />
        <Pattern spec={spec} w={48} h={48} />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round">
        <GlyphShape glyph={spec.glyph} />
      </g>
    </svg>
  );
}

/** Wide cover art for project cards without a screenshot. */
export function LogoCover({ spec, name, className = "" }: { spec: LogoSpec; name: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: spec.bg, color: spec.fg }}>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <Pattern spec={spec} w={160} h={90} />
      </svg>
      <svg
        className="cover-glyph absolute right-[6%] top-1/2 h-[78%] -translate-y-1/2"
        viewBox="0 0 48 48"
        aria-hidden
        fill="none"
        stroke="currentColor"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <GlyphShape glyph={spec.glyph} />
      </svg>
      <span className="sr-only">{name}</span>
    </div>
  );
}
