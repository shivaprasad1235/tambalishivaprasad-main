import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <div className="flex items-center gap-3 text-sm">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">
            TS
          </div>
          <div>
            <div className="font-display font-bold">Tambali Shiva Prasad</div>
            <div className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} · Built with care.
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="https://github.com/shivaprasad1235/"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="grid h-10 w-10 place-items-center rounded-full border border-border text-foreground/70 transition-smooth hover:border-primary hover:text-primary"
          >
            <Github size={16} />
          </a>
          <a
            href="https://www.linkedin.com/in/tambalishivaprasad/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="grid h-10 w-10 place-items-center rounded-full border border-border text-foreground/70 transition-smooth hover:border-primary hover:text-primary"
          >
            <Linkedin size={16} />
          </a>
          <a
            href="mailto:tshivaprasad61@gmail.com"
            aria-label="Email"
            className="grid h-10 w-10 place-items-center rounded-full border border-border text-foreground/70 transition-smooth hover:border-primary hover:text-primary"
          >
            <Mail size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
