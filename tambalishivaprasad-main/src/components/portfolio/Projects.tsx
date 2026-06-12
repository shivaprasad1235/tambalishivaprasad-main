import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Github, Sparkles, Smartphone, Globe } from "lucide-react";
import SectionHeader from "./SectionHeader";

type Project = {
  title: string;
  category: string;
  description: string;
  features: string[];
  tech: string[];
  highlight?: string;
  live?: string;
  type: "ai" | "web" | "android";
  icon: typeof Sparkles;
};

const projects: Project[] = [
  {
    title: "Prompt Coach",
    category: "AI-Powered Prompt Engineering Platform",
    description:
      "A full-stack Spring Boot application designed to analyze, score, improve, and optimize prompts using structured prompt engineering techniques.",
    features: [
      "Prompt Analysis",
      "Prompt Scoring",
      "Prompt Improvement",
      "Framework Generation",
      "Challenge-Based Learning",
      "REST API Architecture",
    ],
    tech: ["Java 17", "Spring Boot", "Thymeleaf", "Maven", "REST APIs"],
    highlight: "Built as a scalable AI productivity platform.",
    live: "https://prompttech.lovable.app",
    type: "ai",
    icon: Sparkles,
  },
  {
    title: "Knit AI Dream",
    category: "AI Integrated Web Application",
    description:
      "An AI-powered modern web platform focused on intelligent user experiences, interactive workflows, responsive architecture, and modern frontend engineering.",
    features: [
      "AI Integration",
      "Interactive UI",
      "Responsive Design",
      "Component Architecture",
      "Modern User Experience",
    ],
    tech: ["React", "AI APIs", "Modern Frontend"],
    type: "web",
    icon: Globe,
  },
  {
    title: "Dustin",
    category: "Android Productivity Application",
    description:
      "Smart productivity and task management application built using Android technologies and Firebase real-time synchronization.",
    features: [
      "Task Management",
      "Smart Reminders",
      "Real-Time Sync",
      "Productivity Tracking",
      "Firebase Integration",
    ],
    tech: ["Kotlin", "Java", "Android SDK", "Firebase"],
    type: "android",
    icon: Smartphone,
  },
];

const filters = [
  { key: "all", label: "All" },
  { key: "ai", label: "AI" },
  { key: "web", label: "Web" },
  { key: "android", label: "Android" },
] as const;

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]["key"]>("all");
  const filtered = filter === "all" ? projects : projects.filter((p) => p.type === filter);

  return (
    <section id="projects" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Things I've built."
          subtitle="Real applications spanning AI, web, and mobile."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`rounded-full border px-5 py-2 text-sm font-semibold transition-smooth ${
                filter === f.key
                  ? "border-transparent bg-gradient-primary text-primary-foreground shadow-elegant"
                  : "border-border bg-background text-foreground/70 hover:border-primary hover:text-primary"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.article
                key={p.title}
                layout
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-smooth hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-elegant"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-secondary to-background">
                  <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(circle_at_20%_20%,oklch(0.58_0.23_27/0.18),transparent_50%),radial-gradient(circle_at_80%_60%,oklch(0.48_0.2_27/0.14),transparent_55%)]" />
                  <div className="relative grid h-full place-items-center">
                    <div className="grid h-20 w-20 place-items-center rounded-3xl bg-gradient-primary text-primary-foreground shadow-elegant transition-smooth group-hover:scale-110 group-hover:rotate-3">
                      <p.icon size={36} />
                    </div>
                  </div>
                  <div className="absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary shadow-soft backdrop-blur">
                    {p.type}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                    {p.category}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>

                  <ul className="mt-4 grid grid-cols-2 gap-1.5">
                    {p.features.slice(0, 6).map((f) => (
                      <li key={f} className="flex items-center gap-1.5 text-xs text-foreground/75">
                        <span className="h-1 w-1 shrink-0 rounded-full bg-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-border bg-secondary px-2 py-0.5 font-mono text-[10px] font-medium text-foreground/80"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {p.highlight && (
                    <div className="mt-4 rounded-xl bg-secondary px-3 py-2 text-xs italic text-foreground/70">
                      "{p.highlight}"
                    </div>
                  )}

                  <div className="mt-auto flex gap-2 pt-5">
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gradient-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-soft transition-smooth hover:shadow-glow"
                      >
                        <ExternalLink size={13} /> Live Demo
                      </a>
                    )}
                    <a
                      href="https://github.com/shivaprasad1235/"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground/80 transition-smooth hover:border-primary hover:text-primary"
                    >
                      <Github size={13} /> Code
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
