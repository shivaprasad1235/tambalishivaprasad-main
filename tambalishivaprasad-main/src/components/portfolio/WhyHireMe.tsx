import { motion } from "motion/react";
import {
  CheckCircle2,
  Coffee,
  Smartphone,
  Brain,
  Lightbulb,
  GraduationCap,
  Users,
  Workflow,
} from "lucide-react";
import SectionHeader from "./SectionHeader";

const strengths = [
  { icon: Coffee, title: "Strong Java Foundation", desc: "OOP, collections, concurrency, Spring." },
  { icon: Workflow, title: "Full Stack Skills", desc: "Frontend, REST APIs, persistence layer." },
  { icon: Smartphone, title: "Android Experience", desc: "Native development with Firebase." },
  { icon: Brain, title: "AI-Assisted Engineering", desc: "Faster delivery, higher quality." },
  { icon: Lightbulb, title: "Problem Solving", desc: "Breaking complex problems into solutions." },
  { icon: GraduationCap, title: "Rapid Learning", desc: "Pick up tools and frameworks quickly." },
  { icon: Users, title: "Team Collaboration", desc: "Hackathons, code reviews, pair programming." },
  { icon: CheckCircle2, title: "Modern Practices", desc: "Git, CI mindset, clean architecture." },
];

export default function WhyHireMe() {
  return (
    <section className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Why Hire Me"
          title="Ready to ship from day one."
          subtitle="A focused entry-level engineer who blends fundamentals with modern AI workflows."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {strengths.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-card transition-smooth hover:-translate-y-1 hover:border-primary/40 hover:shadow-elegant"
            >
              <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-primary transition-transform duration-500 group-hover:scale-x-100" />
              <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-secondary text-primary transition-smooth group-hover:bg-gradient-primary group-hover:text-primary-foreground">
                <s.icon size={18} />
              </div>
              <div className="font-display text-sm font-bold">{s.title}</div>
              <p className="mt-1 text-xs text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
