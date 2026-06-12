import { motion } from "motion/react";
import { GraduationCap, Wrench } from "lucide-react";
import SectionHeader from "./SectionHeader";

const timeline = [
  {
    icon: GraduationCap,
    period: "2022 — 2026",
    title: "B.Tech, Computer Science",
    org: "Bharath Institute of Higher Education and Research",
    desc: "Specializing in software engineering, full-stack development, and AI-assisted workflows.",
  },
  {
    icon: Wrench,
    period: "Diploma",
    title: "Diploma in Mechanical Engineering",
    org: "Government Polytechnic Mahabubnagar",
    desc: "Foundation in engineering principles, analytical thinking, and problem solving.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-24 bg-secondary/40 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeader
          eyebrow="Education"
          title="Academic Journey"
          subtitle="A blend of engineering discipline and modern computer science."
        />

        <div className="relative mt-16">
          <div className="absolute left-5 top-2 bottom-2 hidden w-px bg-gradient-to-b from-primary via-border to-transparent sm:block" />
          <ol className="space-y-8">
            {timeline.map((t, i) => (
              <motion.li
                key={t.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative grid grid-cols-[auto_1fr] gap-5 sm:gap-8"
              >
                <div className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-elegant ring-4 ring-background">
                  <t.icon size={18} />
                </div>
                <div className="hover-lift rounded-2xl border border-border bg-card p-6 shadow-card">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                    {t.period}
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold sm:text-xl">{t.title}</h3>
                  <div className="mt-1 text-sm font-medium text-foreground/70">{t.org}</div>
                  <p className="mt-3 text-sm text-muted-foreground">{t.desc}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
