import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Download, Mail, Github, Linkedin } from "lucide-react";
import profile from "@/assets/profile.jpg";
import Counter from "./Counter";

const roles = [
  "Java Full Stack Developer",
  "Android Application Developer",
  "AI-Powered Software Engineer",
  "Application Developer",
];

const floatingTech = [
  { label: "Java", className: "left-0 top-[16%]" },
  { label: "Spring Boot", className: "right-0 top-[10%]" },
  { label: "Android", className: "left-0 bottom-[18%]" },
  { label: "Firebase", className: "right-0 bottom-[20%]" },
  { label: "GitHub", className: "-left-4 top-[48%]" },
  { label: "AI", className: "-right-2 top-[45%]" },
];

function useTypewriter(words: string[], speed = 70, pause = 1600) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    const t = setTimeout(
      () => {
        if (!deleting) {
          const next = word.slice(0, text.length + 1);
          setText(next);
          if (next === word) setTimeout(() => setDeleting(true), pause);
        } else {
          const next = word.slice(0, text.length - 1);
          setText(next);
          if (next === "") {
            setDeleting(false);
            setI((p) => p + 1);
          }
        }
      },
      deleting ? speed / 2 : speed,
    );
    return () => clearTimeout(t);
  }, [text, deleting, i, words, speed, pause]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(roles);

  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-hero" />
      <div className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,oklch(0.16_0_0/0.04)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.16_0_0/0.04)_1px,transparent_1px)] [background-size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[1.2fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-4 py-1.5 text-xs font-medium text-foreground/70 shadow-soft backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            Open to Software Engineer roles
          </span>

          <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="text-foreground">Tambali</span>{" "}
            <span className="text-gradient">Shiva Prasad</span>
          </h1>

          <div className="mt-6 flex h-9 items-center text-xl font-semibold text-foreground/80 sm:text-2xl">
            <span className="cursor-blink">{typed}</span>
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Building scalable applications, intelligent solutions, and modern digital experiences
            using Java, Spring Boot, Android, and AI-powered development workflows.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-elegant transition-smooth hover:-translate-y-0.5 hover:shadow-glow"
            >
              View Projects
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground shadow-soft transition-smooth hover:-translate-y-0.5 hover:border-primary hover:text-primary"
            >
              <Download size={16} /> Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-foreground/80 transition-smooth hover:text-primary"
            >
              <Mail size={16} /> Contact Me
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <a
              href="https://github.com/shivaprasad1235/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="grid h-11 w-11 place-items-center rounded-full border border-border bg-background text-foreground/70 shadow-soft transition-smooth hover:-translate-y-0.5 hover:border-primary hover:text-primary"
            >
              <Github size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/tambalishivaprasad/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="grid h-11 w-11 place-items-center rounded-full border border-border bg-background text-foreground/70 shadow-soft transition-smooth hover:-translate-y-0.5 hover:border-primary hover:text-primary"
            >
              <Linkedin size={18} />
            </a>
          </div>

          {/* Stats */}
          <div className="mt-12 grid max-w-xl grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { v: 1, suffix: "+", label: "Hackathons" },
              { v: 3, suffix: "+", label: "Major Projects" },
              { v: 10, suffix: "+", label: "Technologies" },
              { v: 0, label: "AI-Powered", custom: "AI" },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-border bg-background/60 p-4 text-center shadow-soft backdrop-blur transition-smooth hover:border-primary hover:shadow-elegant"
              >
                <div className="font-display text-2xl font-bold text-gradient">
                  {s.custom ? s.custom : <Counter to={s.v} suffix={s.suffix} />}
                </div>
                <div className="mt-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative mx-auto grid h-[340px] w-[340px] place-items-center sm:h-[460px] sm:w-[460px]"
        >
          <div className="absolute inset-8 rounded-full bg-gradient-primary opacity-30 blur-3xl" />
          <div className="relative z-10 h-[280px] w-[280px] rounded-full bg-gradient-primary p-[3px] shadow-elegant sm:h-[380px] sm:w-[380px]">
            <div className="h-full w-full overflow-hidden rounded-full bg-background">
              <img
                src={profile}
                alt="Tambali Shiva Prasad"
                width={760}
                height={760}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {floatingTech.map((tech, idx) => (
            <motion.div
              key={tech.label}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + idx * 0.08, duration: 0.6 }}
              className={`pointer-events-none absolute z-20 hidden md:block ${tech.className}`}
            >
              <div
                className="glass animate-float rounded-2xl px-4 py-2 text-xs font-semibold text-foreground shadow-card"
                style={{ animationDelay: `${idx * 0.6}s` }}
              >
                {tech.label}
              </div>
            </motion.div>
          ))}

          <div className="glass absolute bottom-0 left-1/2 z-20 -translate-x-1/2 rounded-2xl px-4 py-2 text-xs font-semibold shadow-card">
            <span className="text-muted-foreground">Currently:</span>{" "}
            <span className="text-primary">B.Tech CSE, 2026</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
