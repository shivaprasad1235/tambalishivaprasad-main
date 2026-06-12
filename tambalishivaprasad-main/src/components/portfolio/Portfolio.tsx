import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import AIWorkflow from "./AIWorkflow";
import Experience from "./Experience";
import Achievements from "./Achievements";
import Certifications from "./Certifications";
import WhyHireMe from "./WhyHireMe";
import Contact from "./Contact";
import Footer from "./Footer";
import BackToTop from "./BackToTop";
import { Toaster } from "@/components/ui/sonner";

function ScrollReveal({ children, index }: { children: ReactNode; index: number }) {
  const reduceMotion = useReducedMotion();
  const offset = index % 2 === 0 ? -28 : 28;

  return (
    <motion.div
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              x: offset,
              y: 52,
              scale: 0.985,
            }
      }
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.7, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Portfolio() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-[60] h-[3px] origin-left bg-gradient-primary"
      />
      <Navbar />
      <main>
        <Hero />
        <ScrollReveal index={0}>
          <About />
        </ScrollReveal>
        <ScrollReveal index={1}>
          <Skills />
        </ScrollReveal>
        <ScrollReveal index={2}>
          <Projects />
        </ScrollReveal>
        <ScrollReveal index={3}>
          <AIWorkflow />
        </ScrollReveal>
        <ScrollReveal index={4}>
          <Experience />
        </ScrollReveal>
        <ScrollReveal index={5}>
          <Achievements />
        </ScrollReveal>
        <ScrollReveal index={6}>
          <Certifications />
        </ScrollReveal>
        <ScrollReveal index={7}>
          <WhyHireMe />
        </ScrollReveal>
        <ScrollReveal index={8}>
          <Contact />
        </ScrollReveal>
      </main>
      <Footer />
      {mounted && <BackToTop />}
      <Toaster position="top-center" richColors />
    </div>
  );
}
