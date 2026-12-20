/**
 * Everything the site says lives in this file.
 * Edit text here; the components only lay it out.
 *
 * Projects come from two places:
 *  - FEATURED below: hand-written, shown as large cards in the order listed.
 *  - Every other public repo on GitHub: picked up automatically (see lib/repos.ts),
 *    with a logo generated from its name, description, topics and language.
 */

export const PROFILE = {
  name: "Vaibhav Raghav",
  firstName: "Vaibhav",
  role: "AI Engineer",
  headline: "I build AI assistants that live on your desktop.",
  intro:
    "AI engineering student at MIT Bengaluru. I ship tools people can install and use: a stickman tutor featured on Product Hunt, a real-time meeting copilot, and a voice-controlled automation agent. Most of my work runs locally, with on-device speech and open models.",
  status: "Open to AI/ML internships and roles",
  location: "Bengaluru, India",
  email: "vaibhavraghav108@gmail.com",
  github: "https://github.com/Vaibhavraghav108",
  githubUsername: "Vaibhavraghav108",
  linkedin: "https://www.linkedin.com/in/vaibhav-raghav-768095282/",
  /** Square crop used in the round hero photo. */
  headshot: "/headshot.webp",
};

export type ProjectLink = { label: string; href: string };

export type FlowStep = { title: string; detail: string };

/** What a project card shows at the top. Without media, the generated cover is used. */
export type ProjectMedia =
  | { kind: "image"; src: string; alt: string; width: number; height: number; bg?: string }
  | { kind: "video"; mp4: string; webm?: string; poster: string; alt: string; width: number; height: number; bg?: string }
  | { kind: "flow"; caption: string; steps: FlowStep[] };

export type FeaturedProject = {
  /** Exact GitHub repo name, used to pull live data (stars, last update). */
  repo: string;
  name: string;
  tagline: string;
  summary: string;
  highlights: string[];
  stack: string[];
  year: string;
  links: ProjectLink[];
  badge?: string;
  media?: ProjectMedia;
  /** Extra words that steer the generated logo, e.g. "voice", "vision", "agent". */
  logoHint?: string;
};

const gh = (repo: string) => `https://github.com/Vaibhavraghav108/${repo}`;

export const FEATURED: FeaturedProject[] = [
  {
    repo: "Sticky",
    name: "Sticky",
    tagline: "A stickman tutor that lives on your desktop",
    summary:
      "Ask about anything on your screen. Sticky answers in a short card beside him and, when it helps, teaches it step by step: drawing diagrams, maths, or a 3D model you can turn and cut open.",
    highlights: [
      "Featured on Product Hunt",
      "Circle part of the screen and only that region is sent to the model",
      "Guide mode highlights each click in another app, one step at a time",
      "Speech-to-text runs on your computer",
    ],
    stack: ["Electron", "JavaScript", "Claude / OpenAI / Gemini", "Local speech-to-text"],
    year: "2026",
    badge: "Product Hunt",
    links: [
      { label: "Code", href: gh("Sticky") },
      { label: "Product Hunt", href: "https://www.producthunt.com/posts/sticky-the-stickman-tutor" },
    ],
    media: {
      kind: "video",
      mp4: "/projects/sticky/circle.mp4",
      poster: "/projects/sticky/circle-poster.webp",
      alt: "Sticky's Circle it feature: a sentence on a web page is circled, and the stickman points at it and explains it in a speech bubble",
      width: 720,
      height: 404,
      bg: "#8d929b",
    },
    logoHint: "tutor learn explain",
  },
  {
    repo: "Looma",
    name: "Looma",
    tagline: "A real-time AI copilot for calls and meetings",
    summary:
      "Looma listens to the call, notices when you are asked a question, and streams an answer into a small always-on-top overlay. Transcription runs offline on the CPU, so audio never leaves your machine.",
    highlights: [
      "First words on screen in about 0.7 s",
      "Offline speech-to-text with Parakeet-TDT and Silero VAD",
      "Answers in your voice, using your résumé and the job description",
      "Windows, macOS and Linux installers built in CI",
    ],
    stack: ["Electron", "Node.js", "sherpa-onnx", "Claude Code / Codex CLI"],
    year: "2026",
    links: [{ label: "Code", href: gh("Looma") }],
    media: {
      kind: "video",
      mp4: "/projects/looma/looma.mp4",
      webm: "/projects/looma/looma.webm",
      poster: "/projects/looma/looma-poster.webp",
      alt: "Looma's overlay: the other person's question appears in the live transcript and an answer streams in below it",
      width: 760,
      height: 700,
      bg: "#141826",
    },
    logoHint: "voice speech meeting",
  },
  {
    repo: "LIGHT",
    name: "LIGHT",
    tagline: "Voice-controlled desktop and browser automation",
    summary:
      "Turns continuous speech into actions on your computer. Common commands take a fast deterministic path; harder requests go to a local Qwen3 model or a provider you choose, and open-ended web tasks go to an isolated browser agent.",
    highlights: [
      "Local-first by default: Qwen3 1.7B through Ollama",
      "Verifies each browser action actually landed before moving on",
      "A spoken STOP jumps the queue and cancels the running plan",
      "Tested in CI on Windows and macOS",
    ],
    stack: ["Python", "Playwright", "Ollama", "Browser Use"],
    year: "2026",
    links: [{ label: "Code", href: gh("LIGHT") }],
    media: {
      kind: "flow",
      caption: "What happens when you speak",
      steps: [
        { title: "You speak", detail: "Local speech-to-text turns it into a transcript" },
        { title: "Queue", detail: "Commands line up; STOP always jumps the line" },
        { title: "Plan", detail: "Known command → instant plan. Otherwise → Qwen3 on Ollama" },
        { title: "Act", detail: "Desktop controls, Playwright, or an isolated browser agent" },
        { title: "Verify", detail: "Checks the action really landed before the next step" },
      ],
    },
    logoHint: "automation desktop control",
  },
  {
    repo: "Wicko",
    name: "Wicko",
    tagline: "A WhatsApp bot that texts like you, with a safety check",
    summary:
      "Auto-replies to a whitelist of close contacts in your own Hinglish texting style, using a local LLM. A second model call reviews every draft and escalates anything sensitive to you instead of sending it.",
    highlights: [
      "Gatekeeper model classifies each draft as send or escalate",
      "Kill switch, per-contact rate limits and human-like delays",
      "Runs on your machine: Ollama, FastAPI and Postgres in Docker",
    ],
    stack: ["Python", "FastAPI", "Ollama", "PostgreSQL", "Docker"],
    year: "2026",
    links: [{ label: "Code", href: gh("Wicko") }],
    media: {
      kind: "flow",
      caption: "What happens when a message arrives",
      steps: [
        { title: "Message in", detail: "WhatsApp → WAHA webhook → FastAPI" },
        { title: "Checks", detail: "Whitelist, rate limit, kill switch; groups ignored" },
        { title: "Draft", detail: "Local LLM writes a reply in your style, with recent history from Postgres" },
        { title: "Gatekeeper", detail: "A second model call decides: send, or escalate to you" },
        { title: "Reply", detail: "Sent after a human-like delay, or forwarded to you with the draft" },
      ],
    },
    logoHint: "chat bot message",
  },
  {
    repo: "Vakilix-",
    name: "Vakilix++",
    tagline: "Contract analysis in Indian languages",
    summary:
      "Upload a contract and get a clause-by-clause risk heatmap, a side-by-side comparison, and voice Q&A in Hindi or Tamil. Three agents (yours, theirs, and a mediator) negotiate the riskiest clause and propose a rewrite.",
    highlights: [
      "Multi-agent negotiation that rewrites a clause",
      "Risk heatmap across the whole document",
      "Voice questions and answers in Indian languages",
    ],
    stack: ["React", "FastAPI", "Gemini", "Tailwind"],
    year: "2026",
    badge: "Gemini 3 Hackathon",
    links: [{ label: "Code", href: gh("Vakilix-") }],
    media: {
      kind: "image",
      src: "/projects/vakilix/home.webp",
      alt: "Vakilix home page: 'Understand your contracts with AI', with tabs for analysis, scan, negotiate, compare and voice",
      width: 1280,
      height: 800,
    },
    logoHint: "legal contract document",
  },
  {
    repo: "Speechvision-Ai",
    name: "Speechvision AI",
    tagline: "Lip reading: turns silent video into text",
    summary:
      "A lip-reading app built on the Auto-AVSR model. Upload a video and it transcribes speech from lip movement alone, with no audio needed. I built the inference pipeline, the web interface, and setup scripts that pick the right PyTorch build for the machine.",
    highlights: [
      "Reproduces the published ~36% word error rate on the LRS3 benchmark",
      "ResNet-18 visual frontend feeding a 12-layer Transformer encoder-decoder",
      "Streamlit app: upload a video, get the transcript",
      "Setup picks CPU or GPU PyTorch builds; test scripts check the pipeline end to end",
    ],
    stack: ["Python", "PyTorch", "OpenCV", "FFmpeg", "Streamlit"],
    year: "2026",
    links: [{ label: "Code", href: gh("Speechvision-Ai") }],
    media: {
      kind: "flow",
      caption: "From video to text",
      steps: [
        { title: "Video in", detail: "Upload a clip in the Streamlit app" },
        { title: "Mouth crop", detail: "Frames are prepared and cropped around the lips" },
        { title: "See", detail: "ResNet-18 with 3D convolutions reads lip movement" },
        { title: "Decode", detail: "A 12-layer Transformer turns it into words" },
        { title: "Transcript", detail: "Text from lips alone, no audio track needed" },
      ],
    },
    logoHint: "vision camera video",
  },
];

/**
 * Hackathon work that lives in a team repository (forked to this account).
 * Forks are hidden from the automatic list unless named here.
 */
export const HACKATHONS: Record<string, { event: string; note: string }> = {
  ResiliencePilot: {
    event: "Bosch Hackathon 2026",
    note: "Shows a fleet API can return HTTP 200 while vehicle telemetry is frozen, injects faults under a safety controller, and verifies recovery.",
  },
  Parallax: {
    event: "Monad hackathon",
    note: "AI splits a large job into small paid tasks, workers claim them in parallel, and the AI grades each result against its acceptance criteria.",
  },
};

/** Repos never shown in the automatic list. */
export const HIDDEN_REPOS = ["Vaibhavraghav108", "Portfolio-final", "neetcode-submissions-ebebukbt"];

/** Short descriptions for repos whose GitHub description is empty. */
export const REPO_FALLBACK_DESCRIPTIONS: Record<string, string> = {
  Langgraph: "Notebooks building stateful agents with LangGraph.",
  "Machine-Learning": "Machine learning notebooks: models, experiments and notes.",
  AlgoVault: "Data structures and algorithm solutions in Python.",
};

export const EXPERIENCE = [
  {
    role: "AI Intern",
    company: "InternPro",
    period: "Jun – Jul 2025",
    points: [
      "Built an MBTI personality classifier from social media text (TF-IDF + logistic regression), reaching 80%+ accuracy.",
      "Shipped it as a Streamlit app for live predictions.",
    ],
    stack: ["Python", "scikit-learn", "NLTK", "Streamlit"],
  },
  {
    role: "AI Intern",
    company: "Edunet Foundation",
    period: "Jun – Jul 2025",
    points: [
      "Built a real-estate price prediction model with scikit-learn, covering cleaning, feature engineering and cross-validation.",
      "Served predictions through a Flask REST API.",
    ],
    stack: ["Python", "scikit-learn", "Flask", "Pandas"],
  },
];

/**
 * Tools, grouped. `icon` is a key in components/site/ToolIcon.tsx.
 * Taken from the projects above and the setup I work in every day.
 */
export const TOOLS: { group: string; items: { name: string; icon: string }[] }[] = [
  {
    group: "AI & models",
    items: [
      { name: "PyTorch", icon: "pytorch" },
      { name: "scikit-learn", icon: "sklearn" },
      { name: "LangChain", icon: "langchain" },
      { name: "Ollama", icon: "ollama" },
      { name: "Claude", icon: "claude" },
      { name: "OpenAI", icon: "openai" },
      { name: "Gemini", icon: "gemini" },
      { name: "OpenCV", icon: "opencv" },
      { name: "MediaPipe", icon: "mediapipe" },
      { name: "Pandas", icon: "pandas" },
      { name: "NumPy", icon: "numpy" },
    ],
  },
  {
    group: "Build & ship",
    items: [
      { name: "Python", icon: "python" },
      { name: "TypeScript", icon: "typescript" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "Flask", icon: "flask" },
      { name: "Streamlit", icon: "streamlit" },
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Electron", icon: "electron" },
      { name: "Tailwind", icon: "tailwind" },
      { name: "PostgreSQL", icon: "postgres" },
      { name: "Docker", icon: "docker" },
      { name: "GitHub Actions", icon: "actions" },
    ],
  },
  {
    group: "Every day",
    items: [
      { name: "Ubuntu", icon: "ubuntu" },
      { name: "VS Code", icon: "vscode" },
      { name: "Claude Code", icon: "claude" },
      { name: "Codex CLI", icon: "openai" },
      { name: "Git & GitHub", icon: "github" },
      { name: "uv", icon: "uv" },
      { name: "Jupyter", icon: "jupyter" },
    ],
  },
];

export const SKILLS = [
  {
    group: "AI & LLMs",
    items: ["LLM apps & agents", "RAG with FAISS", "LangChain / LangGraph", "Ollama & local models", "Claude, OpenAI, Gemini APIs"],
  },
  {
    group: "Speech & vision",
    items: ["Speech-to-text (Parakeet, VAD)", "OpenCV & MediaPipe", "PyTorch", "Audio-visual speech recognition"],
  },
  {
    group: "ML & data",
    items: ["scikit-learn", "Pandas", "NLP & text classification", "Model evaluation"],
  },
  {
    group: "Building & shipping",
    items: ["Python, JavaScript, TypeScript", "FastAPI, Flask", "Electron, React, Next.js", "Docker, Postgres, Playwright, CI"],
  },
];

export const EDUCATION = {
  degree: "B.Tech, Computer Science & Engineering (Artificial Intelligence)",
  school: "Manipal Institute of Technology Bengaluru",
  period: "Graduating July 2027",
};

export const CERTIFICATIONS = [
  { title: "AI For Everyone", issuer: "DeepLearning.AI", year: "2025" },
  { title: "Mathematics for Machine Learning: Linear Algebra", issuer: "Imperial College London", year: "2025" },
];
