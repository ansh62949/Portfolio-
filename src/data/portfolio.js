export const projectOrder = ["herride", "safeshare-ai", "prsense-ai", "flowinbox-ai", "nutrify"];

export const featuredSlugs = projectOrder.slice(0, 4);

export const projectEvidence = {
  herride: { focus: "Backend engineering", outcome: "Redis GEO + Kafka", note: "Driver discovery and event-driven trip workflows." },
  "safeshare-ai": { focus: "Local AI & data security", outcome: "191 ms average", note: "Recognized intents on a seven-command synthetic suite." },
  "prsense-ai": { focus: "Agentic AI & RAG", outcome: "4 core + up to 8 specialist agents", note: "Repository-aware review with concurrent analysis." },
  "flowinbox-ai": { focus: "LLM workflows", outcome: "Human-approved actions", note: "Hybrid retrieval and email/calendar drafting." },
  nutrify: { focus: "Multimodal ML", outcome: "29.6% → 56.0%", note: "QLoRA experiment on a 125-image, 40-class holdout." },
};

export function sortProjects(works) {
  const rank = (slug) => {
    const index = projectOrder.indexOf(slug);
    return index === -1 ? projectOrder.length : index;
  };
  return [...works].sort((a, b) => rank(a.data.slug) - rank(b.data.slug) || a.data.title.localeCompare(b.data.title));
}

export const skills = [
  { title: "AI & LLM engineering", items: ["Python", "LangGraph", "RAG", "MCP", "Ollama", "Embeddings"] },
  { title: "Backend engineering", items: ["Java", "FastAPI", "Spring Boot", "REST APIs", "Spring Security"] },
  { title: "Data & infrastructure", items: ["PostgreSQL", "pgvector", "Qdrant", "Redis GEO", "Kafka", "Docker", "GitHub Actions"] },
  { title: "Model experimentation", items: ["PyTorch", "Transformers", "PEFT", "LoRA / QLoRA", "CLIP", "Qwen2.5-VL"] },
];

export const achievements = [
  ["400+ DSA problems solved", "LeetCode and Codeforces"],
  ["Hack the Globe", "Selected for Round 2 · GlobalSpark"],
  ["Hugging Face Agents Course", "Certificate of Excellence · Sep 2026"],
  ["Claude Code in Action", "Claude Academy · Sep 2026"],
  ["Network Security Fundamentals", "Palo Alto Networks Cybersecurity Academy · Mar 2026"],
  ["Advanced Software Engineering Job Simulation", "Walmart Global Tech / Forage · Feb 2025"],
  ["Software Engineering Job Simulation", "Hewlett Packard Enterprise / Forage · Feb 2025"],
];
