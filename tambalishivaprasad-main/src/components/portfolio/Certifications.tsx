import { motion } from "motion/react";
import { Award, BadgeCheck } from "lucide-react";
import SectionHeader from "./SectionHeader";

const certs = [
  {
    title: "Android Application Development Internship",
    issuer: "Samsung Innovation Campus",
    icon: BadgeCheck,
  },
  {
    title: "Java Full Stack Development",
    issuer: "Professional Training Program",
    icon: Award,
  },
  {
    title: "Programming & Problem Solving Training",
    issuer: "Skill Development Program",
    icon: Award,
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="relative scroll-mt-24 bg-secondary/40 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Certifications"
          title="Continuous Learning"
          subtitle="Industry training and recognized programs that sharpen my craft."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {certs.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="hover-lift relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-card"
            >
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-primary opacity-10 blur-2xl" />
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">
                <c.icon size={22} />
              </div>
              <h3 className="font-display text-base font-bold leading-tight">{c.title}</h3>
              <div className="mt-2 text-sm text-muted-foreground">{c.issuer}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
