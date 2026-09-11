export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  fullOverview: string;
  problem: string;
  architecture: string[];
  tech: string[];
  link: string;
  featured?: boolean;
  metrics?: string;
  highlights: string[];
}

export const IDENTITY = {
  name: "Vaibhav Raghav",
  role: "AI Engineer",
  title: "AI Engineer | B.Tech CSE (Artificial Intelligence)",
  degree: "B.Tech CSE (Artificial Intelligence)",
  institution: "Manipal Institute of Technology Bengaluru",
  location: "Bengaluru, India",
  timezone: "IST (UTC +5:30)",
  status: "Open to AI/ML Roles & Collaborations",
  github: "https://github.com/Vaibhavraghav108",
  githubUsername: "Vaibhavraghav108",
  linkedin: "https://www.linkedin.com/in/vaibhav-raghav-768095282/",
  email: "vaibhavraghav108@gmail.com",
  phone: "+91 8076494954",
  resumeUrl: "/resume.pdf",
  prompt: "vaibhav@raghav ~ /portfolio",
};

export const ABOUT_SECTIONS = {
  intro:
    "AI Engineer and B.Tech CSE student specializing in Artificial Intelligence at Manipal Institute of Technology Bengaluru. Passionate about pushing the boundaries of machine intelligence by engineering autonomous agentic workflows, multimodal perception systems, and scalable predictive architectures.",
  focusAreas: [
    {
      title: "Agentic AI & LLM Systems",
      tag: "Autonomous Reasoning",
      description:
        "Architecting multi-agent frameworks, autonomous reasoning loops, retrieval-augmented generation (RAG) with vector indexing (FAISS), and LLM tool orchestration.",
      skills: ["LangChain", "Llama 3.2 / Ollama", "RAG Pipelines", "FAISS VectorDB", "Agentic Workflows"],
    },
    {
      title: "Multimodal Perception & Deep Learning",
      tag: "Vision & Audio Fusion",
      description:
        "Fusing computer vision representations with speech and audio signal processing using PyTorch and deep neural architectures for unified multimodal comprehension.",
      skills: ["PyTorch", "Computer Vision", "Speech Recognition", "Audio Processing", "Deep Learning"],
    },
    {
      title: "Predictive Modeling & MLOps",
      tag: "Production Engineering",
      description:
        "Building end-to-end machine learning pipelines from exploratory data analysis and feature engineering to cross-validation and low-latency REST API deployment.",
      skills: ["Scikit-learn", "FastAPI / Flask", "Streamlit", "Feature Engineering", "Docker"],
    },
  ],
  trajectory:
    "Currently pursuing my B.Tech in CSE (Artificial Intelligence) at MIT Bengaluru (Class of 2027), actively developing production-ready AI solutions with Python, LangChain, and PyTorch while exploring state-of-the-art agentic frameworks.",
};

export const MAIN_FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "wicko",
    title: "Wicko",
    subtitle: "WhatsApp AI Bot with Local LLM & Safety Gatekeeper",
    category: "Local AI & Automation",
    description:
      "Autonomous WhatsApp agent that auto-replies to whitelisted contacts in your personalized voice using local LLMs, with a safety gatekeeper routing sensitive messages.",
    fullOverview:
      "A local-first, privacy-focused conversational automation system for WhatsApp. Wicko runs lightweight open-source LLMs locally (via Ollama / Llama 3) to reply to whitelisted friends and family in your authentic tone, while implementing an autonomous safety gatekeeper that flags and escalates high-stakes or sensitive messages instead of sending blind automated replies.",
    problem:
      "Most messaging bots use cloud APIs that compromise privacy and generate robotic, generic responses without safety controls for private personal conversations.",
    architecture: [
      "WhatsApp Web event listener & incoming message parser",
      "Dynamic prompt templating fine-tuned on user texting style",
      "Local LLM inference via Ollama / Llama 3 for 100% data privacy",
      "Safety Gatekeeper layer classifying urgency and escalating sensitive queries",
      "Automated response dispatcher with human fallback intervention",
    ],
    tech: ["Python", "Local LLMs", "Ollama / Llama 3", "Safety Gatekeeper", "WhatsApp Automation"],
    link: "https://github.com/Vaibhavraghav108/Wicko",
    featured: true,
    highlights: [
      "Operates 100% offline/locally without sending private chats to external APIs",
      "Built-in autonomous safety gatekeeper prevents hallucinated or inappropriate replies",
      "Fine-tuned context injection mimics authentic colloquial cadence and personality",
    ],
  },
  {
    id: "vakilix",
    title: "Vakilix",
    subtitle: "Legal-Tech Case Management & Workflow Platform",
    category: "Legal Tech & WebApp",
    description:
      "Next-generation legal practice workflow interface and case intelligence system for tracking court hearings, client dossiers, and procedural timelines.",
    fullOverview:
      "A comprehensive digital case management platform architected for modern legal practices. Provides intuitive tracking of litigation proceedings, hearing schedules, automated reminders, and client documentation in a unified high-performance dashboard.",
    problem:
      "Traditional legal practices are burdened with fragmented physical dossiers, missed court hearing dates, and cumbersome legacy software that impedes attorney productivity.",
    architecture: [
      "Responsive component-driven UI for high-density legal workflows",
      "Hearing calendar and deadline scheduling microservice",
      "Case intelligence dossier indexing and client document organization",
      "Client-side caching and low-latency state synchronization",
    ],
    tech: ["JavaScript", "React", "Node.js", "Tailwind CSS", "REST APIs"],
    link: "https://github.com/Vaibhavraghav108/Vakilix-",
    featured: true,
    highlights: [
      "Streamlined case milestone tracking and hearing alert management",
      "Optimized responsive legal practitioner interface with instant search",
      "Engineered modular architecture supporting rapid feature expansion",
    ],
  },
  {
    id: "agent-frameworks",
    title: "Agent Frameworks",
    subtitle: "Autonomous Multi-Agent Systems & Evaluation",
    category: "Autonomous AI",
    description:
      "Experimental implementations, benchmarking, and architectural evaluation of autonomous agentic frameworks and multi-agent collaborative workflows.",
    fullOverview:
      "A deep-dive research and development repository investigating the capabilities, orchestration patterns, and decision-making loops of modern autonomous AI agents. Focuses on task decomposition, tool-use execution, memory management, and inter-agent communication protocols.",
    problem:
      "Single-prompt LLMs struggle with complex multi-step reasoning, tool coordination, and stateful problem-solving in production environments.",
    architecture: [
      "Dynamic task decomposition and delegation graph",
      "LangChain & custom prompt orchestration engine",
      "State persistence and memory layer for multi-turn execution",
      "Benchmarking harness for evaluation across deterministic tasks",
    ],
    tech: ["Python", "LangChain", "LLMs", "Multi-Agent Systems", "Prompt Engineering"],
    link: "https://github.com/Vaibhavraghav108/Agent-Frameworks",
    featured: true,
    highlights: [
      "Implemented modular agent architectures with custom tool bindings",
      "Evaluated execution latency, failure recovery, and reasoning accuracy",
      "Explored autonomous task routing and verification loops",
    ],
  },
  {
    id: "speechvision-ai",
    title: "Speechvision AI",
    subtitle: "Multimodal Audio-Visual Intelligence Engine",
    category: "Multimodal AI",
    description:
      "Deep learning multimodal perception engine synchronizing real-time acoustic signal processing with computer vision pipelines for unified scene understanding.",
    fullOverview:
      "A multimodal deep learning system engineered to process, align, and cross-reference audio streams and visual inputs simultaneously. Bridges speech recognition and visual scene understanding into a coherent inference pipeline.",
    problem:
      "Real-world data is inherently multimodal, yet conventional models often process audio and vision in isolated silos without shared contextual embeddings.",
    architecture: [
      "Audio preprocessing & spectrogram feature extraction",
      "Computer vision feature representation backbone",
      "Cross-modal embedding alignment in PyTorch",
      "Synchronized classification and inference output module",
    ],
    tech: ["Python", "PyTorch", "Computer Vision", "Speech Recognition", "Deep Learning"],
    link: "https://github.com/Vaibhavraghav108/Speechvision-Ai",
    featured: true,
    highlights: [
      "Engineered synchronized feature ingestion for both audio waveforms and video frames",
      "Built with PyTorch for extensible deep learning experiments",
      "Designed for cross-modal context awareness",
    ],
  },
];

export const EXTRA_PROJECTS: ProjectItem[] = [
  {
    id: "gestbud",
    title: "Gestbud",
    subtitle: "Real-Time Hand Gesture Interaction & Tracking",
    category: "Computer Vision",
    description:
      "High-precision computer vision pipeline tracking 21 3D hand landmarks in real-time, mapping custom gestures to interactive system commands.",
    fullOverview:
      "An advanced computer vision and spatial interaction engine utilizing MediaPipe and OpenCV. Tracks 21 distinct hand landmarks per hand in 3D coordinates, applies geometric kinematics algorithms to classify complex dynamic gestures, and triggers system-level controls without physical touch.",
    problem:
      "Touchless human-computer interaction requires ultra-low latency landmark tracking and robust gesture classification under varying lighting conditions.",
    architecture: [
      "Real-time video frame capture and preprocessing with OpenCV",
      "MediaPipe Hands 21-point 3D landmark coordinate extraction",
      "Vector angle and Euclidean distance gesture classification heuristics",
      "System command trigger pipeline with anti-jitter debouncing",
    ],
    tech: ["Python", "OpenCV", "MediaPipe", "Computer Vision", "Real-Time Tracking"],
    link: "https://github.com/Vaibhavraghav108/Gestbud",
    featured: false,
    highlights: [
      "Real-time 60 FPS 21-landmark tracking with minimal CPU/GPU overhead",
      "Robust geometric gesture classification with temporal smoothing",
      "Touchless OS control mapping for accessibility and interactive displays",
    ],
  },
  {
    id: "trait-predictor",
    title: "Trait Predictor",
    subtitle: "MBTI Behavioral & Personality Analytics Pipeline",
    category: "Predictive Analytics",
    description:
      "Machine learning classification pipeline engineered to predict user behavioral characteristics and MBTI personality traits with 80%+ accuracy.",
    fullOverview:
      "An end-to-end predictive modeling system that processes text data, performs automated feature engineering and NLP vectorization, and predicts behavioral traits using fine-tuned machine learning classifiers.",
    problem:
      "Unstructured textual input contains high-dimensional noise, requiring robust feature extraction and classifier tuning to reliably infer behavioral traits.",
    architecture: [
      "Text preprocessing and TF-IDF / NLP token vectorization",
      "Scikit-learn classification ensemble with hyperparameter tuning",
      "Model evaluation pipeline using multi-class cross-validation",
    ],
    tech: ["Python", "Scikit-Learn", "NLP", "Data Science", "Streamlit"],
    link: "https://github.com/Vaibhavraghav108/Trait-Predictor",
    featured: false,
    metrics: "80%+ prediction accuracy on MBTI classification benchmarks",
    highlights: [
      "Engineered automated feature extraction pipeline from unstructured text",
      "Achieved 80%+ accuracy on MBTI personality classification",
      "Implemented interactive visualization dashboard for model outputs",
    ],
  },
  {
    id: "paypredict",
    title: "PayPredict",
    subtitle: "Compensation & Salary Analytics Engine",
    category: "Financial Analytics",
    description:
      "Machine learning regression engine forecasting market compensation metrics and salary benchmarks using multi-variable econometric modeling.",
    fullOverview:
      "A data-driven salary prediction system that ingests historical compensation benchmarks, developer skill matrices, and regional market indices to generate accurate salary estimates and compensation curves with quantifiable confidence intervals.",
    problem:
      "Compensation estimation often relies on fragmented self-reported numbers without rigorous multi-variable econometric regression modeling.",
    architecture: [
      "Automated data cleaning and outlier detection pipeline with Pandas",
      "Multi-feature regression modeling and residual analysis",
      "Market trend adjustment and confidence interval calculation",
      "Interactive analytics dashboard for dynamic compensation exploration",
    ],
    tech: ["Python", "Pandas", "Scikit-Learn", "Regression Analysis", "Data Science"],
    link: "https://github.com/Vaibhavraghav108/PayPredict",
    featured: false,
    highlights: [
      "Multi-variable regression model with strong predictive fit",
      "Automated data transformation and outlier pruning algorithms",
      "Interactive feature importance and salary distribution visualization",
    ],
  },
  {
    id: "algovault",
    title: "AlgoVault",
    subtitle: "Data Structures & Algorithmic Problem Solving",
    category: "Algorithms & Systems",
    description:
      "Curated repository of optimized data structures, algorithmic implementations, and competitive programming solutions with formal asymptotic analysis.",
    fullOverview:
      "A structured engineering repository dedicated to algorithmic efficiency, computational complexity, and low-level data structure optimizations. Covers advanced graph theory, dynamic programming, tree traversals, and greedy heuristics.",
    problem:
      "Complex algorithmic problems require robust, battle-tested reference implementations with formal asymptotic time and space proofs.",
    architecture: [
      "Modular data structure implementations with unit test suites",
      "Time and space complexity profiling benchmarks",
      "Graph algorithms (Dijkstra, BFS/DFS, Topological Sort, Union-Find)",
      "Dynamic programming and backtracking paradigms",
    ],
    tech: ["Python", "Algorithms", "Data Structures", "Complexity Analysis", "DSA"],
    link: "https://github.com/Vaibhavraghav108/AlgoVault",
    featured: false,
    highlights: [
      "100+ cleanly documented algorithm and data structure modules",
      "Rigorous asymptotic Big-O analysis and edge case test suites",
      "Covers advanced tree, graph, and dynamic programming patterns",
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [...MAIN_FEATURED_PROJECTS, ...EXTRA_PROJECTS];

export const SKILL_CATEGORIES = [
  {
    category: "GenAI & LLM Systems",
    description: "Architectures for autonomous reasoning and knowledge retrieval",
    skills: [
      { name: "LangChain", level: "Core", tag: "Orchestration" },
      { name: "Llama 3.2 / Ollama", level: "Core", tag: "Local Inference" },
      { name: "RAG Systems", level: "Core", tag: "Retrieval" },
      { name: "VectorDBs (FAISS)", level: "Advanced", tag: "Embeddings" },
      { name: "Prompt Engineering", level: "Advanced", tag: "Alignment" },
    ],
  },
  {
    category: "Machine Learning & Vision",
    description: "Deep learning models, predictive pipelines, and computer vision",
    skills: [
      { name: "PyTorch", level: "Core", tag: "Deep Learning" },
      { name: "Scikit-learn", level: "Core", tag: "Classical ML" },
      { name: "Natural Language Processing (NLP)", level: "Advanced", tag: "Text" },
      { name: "Computer Vision", level: "Advanced", tag: "Perception" },
      { name: "MLOps", level: "Proficient", tag: "Pipelines" },
    ],
  },
  {
    category: "Programming Languages",
    description: "Strong algorithmic foundations and polyglot coding",
    skills: [
      { name: "Python", level: "Expert", tag: "Primary" },
      { name: "SQL", level: "Advanced", tag: "Databases" },
      { name: "C", level: "Proficient", tag: "Systems" },
      { name: "Java", level: "Proficient", tag: "OOP" },
      { name: "TypeScript / JavaScript", level: "Advanced", tag: "Web & UI" },
    ],
  },
  {
    category: "Backend & Web Frameworks",
    description: "High-performance APIs, microservices, and interactive dashboards",
    skills: [
      { name: "FastAPI", level: "Core", tag: "Async APIs" },
      { name: "Flask", level: "Advanced", tag: "Microservices" },
      { name: "Streamlit", level: "Advanced", tag: "AI Prototyping" },
      { name: "Next.js & React", level: "Advanced", tag: "Frontend" },
      { name: "RESTful API Design", level: "Core", tag: "Architecture" },
    ],
  },
  {
    category: "Tools, Cloud & Environment",
    description: "Modern developer workflow, containerization, and version control",
    skills: [
      { name: "Docker", level: "Proficient", tag: "Containers" },
      { name: "Git & GitHub", level: "Core", tag: "VCS" },
      { name: "VS Code", level: "Core", tag: "Editor" },
      { name: "Jupyter Notebooks", level: "Core", tag: "Experimentation" },
      { name: "Linux / Shell", level: "Proficient", tag: "CLI" },
    ],
  },
];

export const EXPERIENCE_ITEMS = [
  {
    role: "AI Intern (Team Lead)",
    company: "InternPro",
    period: "Jun 2025 – Jul 2025",
    duration: "Jun 2025 – Jul 2025",
    type: "Remote",
    badge: "Leadership & Core ML",
    highlights: [
      "Spearheaded a cross-functional engineering team to architect an MBTI Personality Prediction System utilizing Advanced NLP and Machine Learning, achieving 80%+ prediction accuracy.",
      "Engineered a real-time deployment pipeline using Streamlit, enabling seamless user interaction, dynamic input parsing, and instant model inference.",
      "Optimized model performance through rigorous feature engineering, tokenization tuning, and hyperparameter optimization of NLP classifiers.",
    ],
    tech: ["Python", "NLP", "Machine Learning", "Streamlit", "Scikit-Learn"],
  },
  {
    role: "AI Intern",
    company: "Edunet Foundation",
    period: "Jun 2025 – Jul 2025",
    duration: "Jun 2025 – Jul 2025",
    type: "In-person",
    badge: "ML Pipelines & APIs",
    highlights: [
      "Developed a high-performance Real Estate Price Prediction engine using Scikit-learn and Flask, streamlining data-driven property valuation.",
      "Implemented a comprehensive end-to-end ML pipeline encompassing automated data cleaning, feature engineering, and cross-validation to ensure model robustness.",
      "Integrated a RESTful API using Flask to serve model predictions, facilitating dynamic user-input processing and real-time visualization.",
    ],
    tech: ["Python", "Scikit-learn", "Flask", "Data Preprocessing", "REST APIs"],
  },
];

export const EDUCATION_ITEMS = [
  {
    institution: "Manipal Institute of Technology Bengaluru",
    location: "Bengaluru, India",
    degree: "B.Tech. in Computer Science & Engineering (Artificial Intelligence)",
    duration: "Expected Graduation: Jul 2027",
    focus: "Specialization in Machine Intelligence, Deep Neural Networks, Data Structures & Algorithms, and Distributed Computing.",
  },
];

export const CERTIFICATIONS = [
  {
    title: "AI For Everyone",
    issuer: "DeepLearning.AI (Coursera)",
    year: "2025",
    description: "Foundational strategies for AI product lifecycle, neural network principles, and AI business application.",
  },
  {
    title: "Mathematics for Machine Learning: Linear Algebra",
    issuer: "Imperial College London (Coursera)",
    year: "2025",
    description: "Vector spaces, eigenvalues, eigenvectors, matrix decompositions, and geometric foundations of machine learning.",
  },
];

// Backwards compatibility legacy exports for any older helper components
export const ABOUT = [
  {
    title: `About ${IDENTITY.name}`,
    paragraphs: [ABOUT_SECTIONS.intro],
  },
  {
    title: "What I do",
    paragraphs: [
      "I specialize in Generative AI, Computer Vision, and Predictive Modeling.",
      "From developing sophisticated RAG systems to engineering high-accuracy machine learning models, my work sits at the intersection of data science, backend engineering, and MLOps.",
    ],
  },
  {
    title: "Current trajectory",
    paragraphs: [ABOUT_SECTIONS.trajectory],
  },
];

export const EDUCATION = EDUCATION_ITEMS;
export const EXPERIENCE = EXPERIENCE_ITEMS;
export const CONTACT = {
  email: IDENTITY.email,
  phone: IDENTITY.phone,
  linkedin: IDENTITY.linkedin,
  github: IDENTITY.github,
};
export const SKILLS = {
  "Programming Languages": [
    { name: "Python", pct: 95 },
    { name: "SQL", pct: 85 },
    { name: "C", pct: 80 },
    { name: "Java", pct: 75 },
  ],
  "GenAI & LLMs": [
    { name: "LangChain", pct: 92 },
    { name: "Ollama / Llama 3.2", pct: 90 },
    { name: "RAG Systems", pct: 94 },
    { name: "VectorDBs (FAISS)", pct: 88 },
  ],
  "Machine Learning": [
    { name: "PyTorch", pct: 85 },
    { name: "Scikit-learn", pct: 95 },
    { name: "NLP", pct: 90 },
    { name: "MLOps", pct: 75 },
  ],
};
