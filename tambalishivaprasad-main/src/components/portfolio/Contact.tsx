import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, Github, Linkedin, Send, MapPin } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import SectionHeader from "./SectionHeader";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(80, "Name too long"),
  email: z.string().trim().email("Invalid email").max(160),
  subject: z.string().trim().min(2, "Subject required").max(120),
  message: z.string().trim().min(10, "Message too short").max(1500),
});

export default function Contact() {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries());
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form.");
      return;
    }
    setSubmitting(true);
    const { name, email, subject, message } = parsed.data;
    const body = encodeURIComponent(`Hi Shiva,\n\n${message}\n\n— ${name}\n${email}`);
    const href = `mailto:tshivaprasad61@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    window.location.href = href;
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Opening your email client…");
      form.reset();
    }, 600);
  };

  const details = [
    {
      icon: Mail,
      label: "Email",
      value: "tshivaprasad61@gmail.com",
      href: "mailto:tshivaprasad61@gmail.com",
    },
    { icon: Phone, label: "Phone", value: "+91 9346734835", href: "tel:+919346734835" },
    {
      icon: Github,
      label: "GitHub",
      value: "shivaprasad1235",
      href: "https://github.com/shivaprasad1235/",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "tambalishivaprasad",
      href: "https://www.linkedin.com/in/tambalishivaprasad/",
    },
    { icon: MapPin, label: "Location", value: "India · Open to relocate", href: "#" },
  ];

  return (
    <section id="contact" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Contact"
          title="Let's build something great."
          subtitle="Hiring, collaborating, or just curious — I'd love to hear from you."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-3"
          >
            {details.map((d) => (
              <a
                key={d.label}
                href={d.href}
                target={d.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-card transition-smooth hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-elegant"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-secondary text-primary transition-smooth group-hover:bg-gradient-primary group-hover:text-primary-foreground">
                  <d.icon size={18} />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {d.label}
                  </div>
                  <div className="truncate text-sm font-semibold">{d.value}</div>
                </div>
              </a>
            ))}
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-3xl border border-border bg-card p-6 shadow-elegant sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" name="name" placeholder="Your name" />
              <Field label="Email" name="email" type="email" placeholder="you@company.com" />
            </div>
            <div className="mt-4">
              <Field
                label="Subject"
                name="subject"
                placeholder="Opportunity, project, or question"
              />
            </div>
            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-foreground/70">
                Message
              </label>
              <textarea
                name="message"
                rows={6}
                placeholder="Tell me a bit about what you're working on…"
                className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-smooth placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/15"
                required
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-elegant transition-smooth hover:-translate-y-0.5 hover:shadow-glow disabled:opacity-60"
            >
              <Send size={16} /> {submitting ? "Sending…" : "Send Message"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-foreground/70">
        {label}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required
        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-smooth placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/15"
      />
    </div>
  );
}
