import { motion } from "motion/react";
import { Code2, Smartphone, Sparkles, Rocket } from "lucide-react";
import SectionHeader from "./SectionHeader";

const pillars = [
  { icon: Code2, title: "Full Stack", desc: "Java, Spring Boot, REST APIs, modern frontends." },
  { icon: Smartphone, title: "Android", desc: "Native apps with Kotlin, Java & Firebase." },
  { icon: Sparkles, title: "AI-Assisted", desc: "Faster, cleaner code with modern AI tooling." },
  { icon: Rocket, title: "Ship-Ready", desc: "Production mindset, scalable architecture." },
];

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader eyebrow="About Me" title="Who Am I?" />
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.2fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5 text-base leading-relaxed text-foreground/80 sm:text-lg"
          >
            <p>
              I am a Computer Science graduate passionate about developing
              <span className="font-semibold text-foreground"> intelligent software solutions</span>
              , modern web applications, and mobile applications.
            </p>
            <p>
              My expertise includes{" "}
              <span className="font-semibold text-primary">Java Full Stack Development</span>,
              Android Application Development, REST APIs, Spring Boot, Firebase, and AI-assisted
              software engineering.
            </p>
            <p>
              I leverage modern AI tools to accelerate development, improve productivity, optimize
              code quality, and build real-world solutions faster.
            </p>
            <p>
              My goal is to contribute to innovative teams while continuously learning and creating
              impactful technology.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="hover-lift rounded-2xl border border-border bg-card p-5 shadow-card"
              >
                <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">
                  <p.icon size={18} />
                </div>
                <div className="font-display text-base font-bold">{p.title}</div>
                <div className="mt-1 text-xs text-muted-foreground">{p.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
