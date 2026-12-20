/**
 * Generates a project logo from what a repo is about.
 *
 * The same input always gives the same logo, so it never changes between
 * visits. The category (and so the symbol and colour) comes from keywords in
 * the hint, name, description, topics and language. A hash of the name picks
 * the background pattern, so two projects in one category still differ.
 */

export type Glyph =
  | "spark"
  | "wave"
  | "eye"
  | "chat"
  | "cursor"
  | "doc"
  | "nodes"
  | "shield"
  | "cube"
  | "hex"
  | "tree"
  | "bars"
  | "dots";

export type LogoSpec = {
  glyph: Glyph;
  category: string;
  bg: string;
  fg: string;
  pattern: 0 | 1 | 2 | 3;
  /** 0–359, turns the pattern so same-category logos look different. */
  turn: number;
  initials: string;
};

export type LogoInput = {
  name: string;
  hint?: string;
  description?: string | null;
  topics?: string[];
  language?: string | null;
};

type Rule = { glyph: Glyph; category: string; bg: string; fg?: string; test: RegExp };

// Checked in order; the first match wins.
const RULES: Rule[] = [
  { glyph: "spark", category: "Learning", bg: "#F0A92E", fg: "#141414", test: /tutor|teach|explain|education|quiz|course/ },
  { glyph: "wave", category: "Voice & audio", bg: "#E0482F", test: /voice|speech|audio|call|meeting|transcri|whisper|sound|lip.?read|avsr/ },
  { glyph: "chat", category: "Chat", bg: "#13996B", test: /whatsapp|chat|\bbot\b|message|conversation|texting/ },
  { glyph: "eye", category: "Vision", bg: "#2D5BE3", test: /vision|gesture|camera|opencv|mediapipe|\bface|webcam|head.?track|image recog/ },
  { glyph: "shield", category: "Reliability", bg: "#3F6E1E", test: /resilien|chaos|reliab|security|safety|fault|monitor/ },
  { glyph: "cursor", category: "Automation", bg: "#6E56CF", test: /automat|desktop control|browser|playwright|\bcontrol(s|led)?\b|macro|workflow/ },
  { glyph: "doc", category: "Documents", bg: "#8B5E34", test: /legal|contract|\blaw|document|\bpdf|clause/ },
  { glyph: "hex", category: "Compute", bg: "#0E7C86", test: /blockchain|decentrali|compute|distributed|monad|web3|crypto/ },
  { glyph: "nodes", category: "Agents", bg: "#F07A2A", fg: "#141414", test: /agent|langgraph|langchain|\bllm|\brag\b|retrieval|orchestr/ },
  { glyph: "cube", category: "Web & 3D", bg: "#C2417A", test: /\b3d\b|three|webgl|frontend|web ?app|\bui\b|\bux\b|website|react|next\.?js/ },
  { glyph: "tree", category: "Algorithms", bg: "#141414", test: /algo|\bdsa\b|leetcode|neetcode|data structure|competitive/ },
  { glyph: "bars", category: "Data & ML", bg: "#2F7D5B", test: /machine.?learning|predict|regress|classif|analytic|\bdata|pandas|finance|forecast|notebook|\bml\b/ },
];

const FALLBACK: Rule = { glyph: "dots", category: "Project", bg: "#141414", test: /.^/ };

/** Lighten (amount > 0) or darken (amount < 0) a hex colour. */
function shade(hex: string, amount: number): string {
  const n = parseInt(hex.slice(1), 16);
  const ch = [n >> 16, (n >> 8) & 255, n & 255].map((c) =>
    Math.round(amount < 0 ? c * (1 + amount) : c + (255 - c) * amount),
  );
  return "#" + ch.map((c) => c.toString(16).padStart(2, "0")).join("");
}

// Projects in the same category get one of these tints, so they don't look identical.
const TINTS = [0, -0.22, 0.16];

/** FNV-1a: a small, stable string hash. */
export function hash(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function classify(text: string): Rule | null {
  const t = text.toLowerCase();
  return RULES.find((r) => r.test.test(t)) ?? null;
}

/** "Titanic-Chatbot" -> "TC", "LIGHT" -> "LI", "Vakilix-" -> "VA" */
export function initialsOf(name: string): string {
  const words = prettyName(name).split(/\s+/).filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return words[0]?.slice(0, 2).toUpperCase() ?? "?";
}

/** "Titanic-Chatbot" -> "Titanic Chatbot", "Speechvision-Ai" -> "Speechvision AI" */
export function prettyName(name: string): string {
  return name
    .replace(/[-_]+$/g, "")
    .replace(/[-_]+/g, " ")
    .replace(/\bAi\b/g, "AI")
    .trim();
}

export function logoFor(input: LogoInput): LogoSpec {
  const words = [input.name, input.description ?? "", ...(input.topics ?? []), input.language ?? ""].join(" ");
  // A hint (set by hand) outranks what the repo text suggests.
  const rule = (input.hint && classify(input.hint)) || classify(words) || FALLBACK;
  const h = hash(input.name.toLowerCase());
  return {
    glyph: rule.glyph,
    category: rule.category,
    // Dark-ink glyphs need a light enough background, so those only get darker tints sparingly.
    bg: shade(rule.bg, TINTS[(h >>> 5) % 3] * (rule.fg ? 0.5 : 1)),
    fg: rule.fg ?? "#FFFDF8",
    pattern: (h % 4) as LogoSpec["pattern"],
    turn: (h >>> 3) % 4 * 90,
    initials: initialsOf(input.name),
  };
}
