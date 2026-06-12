import { motion } from "motion/react";
import { Trophy, Users, Lightbulb, Code } from "lucide-react";
import SectionHeader from "./SectionHeader";

const demonstrated = [
  { icon: Users, label: "Team Collaboration" },
  { icon: Lightbulb, label: "Problem Solving" },
  { icon: Code, label: "Software Development" },
  { icon: Trophy, label: "Innovation Mindset" },
];

export default function Achievements() {
  return (
    <section id="achievements" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader eyebrow="Achievements" title="Hackathons & Impact" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 overflow-hidden rounded-3xl border border-border bg-card shadow-elegant"
        >
          <div className="grid items-stretch md:grid-cols-[1.1fr_1fr]">
            <div className="p-8 sm:p-12">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary">
                <Trophy size={12} /> RIFT'26 — Bengaluru
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
                RIFT'26 Hackathon Participant
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Successfully participated in the RIFT'26 Hackathon held in Bengaluru as a team
                member under <span className="font-semibold text-foreground">Code Crakerz</span>,
                building solutions under time pressure with a cross-functional team.
              </p>

              <div className="mt-6">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Demonstrated
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {demonstrated.map((d) => (
                    <div
                      key={d.label}
                      className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold text-foreground/80"
                    >
                      <d.icon size={14} className="text-primary" />
                      {d.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative grid place-items-center overflow-hidden bg-gradient-to-br from-secondary to-background p-8 sm:p-12">
              <div className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(circle_at_30%_30%,oklch(0.58_0.23_27/0.22),transparent_55%)]" />
              <div className="relative w-full max-w-sm rounded-2xl border-2 border-dashed border-primary/40 bg-background/80 p-8 text-center shadow-card backdrop-blur">
                <Trophy size={48} className="mx-auto text-primary" />
                <div className="mt-4 font-display text-lg font-bold">
                  Certificate of Participation
                </div>
                <div className="mt-1 text-xs text-muted-foreground">RIFT'26 · Bengaluru</div>
                <div className="mt-4 text-[10px] font-semibold uppercase tracking-widest text-primary">
                  Team · Code Crakerz
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
