import { useState, useEffect, useCallback } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Header } from "./components/Header";
import { AboutSection } from "./components/AboutSection";
import { NotesSection } from "./components/NotesSection";
import { LeadershipSection } from "./components/LeadershipSection";
import { ResumeSection } from "./components/ResumeSection";
import { ContactSection } from "./components/ContactSection";

const SECTION_IDS = ["about", "notes", "leadership", "resume", "contact"];

export default function App() {
  const [activeSection, setActiveSection] = useState("about");
  const { scrollYProgress } = useScroll();

  // Thin progress line at top
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  // Intersection observer for active section
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        {
          threshold: 0,
          rootMargin: "-40% 0px -55% 0px",
        }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;

    const headerHeight = 160;
    const top = el.getBoundingClientRect().top + window.scrollY - headerHeight;

    window.scrollTo({ top, behavior: "smooth" });
  }, []);

  return (
    <div
      className="relative min-h-screen"
      style={{ backgroundColor: "#0e0e0e" }}
    >
      {/* Scroll progress line */}
      <motion.div
        className="fixed top-0 left-0 z-[60] h-[1px]"
        style={{
          width: progressWidth,
          background: "linear-gradient(90deg, #67a4a2, #8ec9c7)",
          transformOrigin: "left",
        }}
      />

      {/* Fixed Header */}
      <Header activeSection={activeSection} onNav={scrollToSection} />

      {/* Main scroll content */}
      <main>
        <AboutSection />
        <SectionDivider />
        <NotesSection />
        <SectionDivider />
        <LeadershipSection />
        <SectionDivider />
        <ResumeSection />
        <SectionDivider />
        <ContactSection />
      </main>
    </div>
  );
}

function SectionDivider() {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, margin: "-20%" }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      style={{
        height: "1px",
        maxWidth: "896px",
        width: "calc(100% - 48px)",
        background: "rgba(255,255,255,0.04)",
        transformOrigin: "left",
        margin: "0 auto",
      }}
    />
  );
}