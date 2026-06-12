import { motion } from "motion/react";
import { Compass, FileSearch, Zap, Code2, Bug, FileText, TestTube2, Gauge } from "lucide-react";

const apps = [
  { icon: Compass, label: "Architecture Planning" },
  { icon: FileSearch, label: "Requirement Analysis" },
  { icon: Zap, label: "Rapid Prototyping" },
  { icon: Code2, label: "Code Generation" },
  { icon: Bug, label: "Debugging Assistance" },
  { icon: FileText, label: "Documentation" },
  { icon: TestTube2, label: "Testing Support" },
  { icon: Gauge, label: "Productivity Optimization" },
];

const tools = ["ChatGPT", "Claude", "GitHub Copilot", "Prompt Engineering Frameworks"];

export default function AIWorkflow() {
  return (
    <section className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-foreground p-10 text-background shadow-elegant sm:p-16">
          <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-gradient-primary opacity-40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-primary opacity-20 blur-3xl" />

          <div className="relative grid items-start gap-12 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-background/20 bg-background/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-glow backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                AI Experience
              </div>
              <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                AI-Powered{" "}
                <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                  Development Workflow
                </span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-background/70 sm:text-lg">
                I actively use Artificial Intelligence tools throughout the software development
                lifecycle — from idea to deployment.
              </p>

              <div className="mt-8">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-background/50">
                  Tools I Use
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {tools.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-background/20 bg-background/10 px-4 py-1.5 text-sm font-semibold text-background backdrop-blur transition-smooth hover:border-primary hover:text-primary-glow"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {apps.map((a, i) => (
                <motion.div
                  key={a.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group flex items-center gap-3 rounded-2xl border border-background/15 bg-background/5 p-4 backdrop-blur transition-smooth hover:border-primary/50 hover:bg-background/10"
                >
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow transition-smooth group-hover:scale-110">
                    <a.icon size={18} />
                  </div>
                  <span className="text-sm font-semibold">{a.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
