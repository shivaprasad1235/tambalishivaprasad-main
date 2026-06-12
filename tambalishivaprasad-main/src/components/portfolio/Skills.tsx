import { motion } from "motion/react";
import { Code, Layout, Server, Database, Wrench, Brain, BookOpen } from "lucide-react";
import SectionHeader from "./SectionHeader";

const groups = [
  { icon: Code, title: "Programming", items: ["Java", "Kotlin", "Python", "JavaScript", "C"] },
  { icon: Layout, title: "Frontend", items: ["HTML", "CSS", "React", "Thymeleaf", "XML"] },
  { icon: Server, title: "Backend", items: ["Spring Boot", "REST APIs", "Node.js"] },
  { icon: Database, title: "Database", items: ["SQL", "MySQL", "Firebase"] },
  { icon: Wrench, title: "Tools", items: ["Git", "GitHub", "VS Code", "Android Studio"] },
  {
    icon: Brain,
    title: "AI Development",
    items: ["ChatGPT", "Claude", "GitHub Copilot", "Prompt Engineering", "AI-Assisted Development"],
    highlight: true,
  },
  {
    icon: BookOpen,
    title: "Core Concepts",
    items: ["OOP", "Data Structures", "SDLC", "Software Engineering"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 bg-secondary/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Technical Expertise"
          title="A toolbox built for shipping."
          subtitle="From Java backends and Android apps to AI-assisted engineering workflows."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className={`group relative rounded-2xl border border-border bg-card p-6 shadow-card transition-smooth hover:-translate-y-1 hover:border-primary/40 hover:shadow-elegant ${
                g.highlight ? "ring-1 ring-primary/30" : ""
              }`}
            >
              {g.highlight && (
                <span className="absolute right-4 top-4 rounded-full bg-gradient-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
                  Featured
                </span>
              )}
              <div className="mb-4 flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow transition-smooth group-hover:scale-110">
                  <g.icon size={20} />
                </div>
                <h3 className="font-display text-lg font-bold">{g.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <span
                    key={it}
                    className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground/80 transition-smooth hover:border-primary hover:text-primary"
                  >
                    {it}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
