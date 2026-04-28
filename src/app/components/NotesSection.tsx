import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const notes = [
  {
    id: 6,
    category: "Insights",
    title: "From signals to hypotheses",
    bullets: [],
    paragraph:
      "Built on existing product insights by integrating an LLM that could help analysts generate hypotheses and investigative next steps, turning system output into a more active thinking partner.",
  },
  {
    id: 0,
    category: "AI-augmentation",
    title: "From concept to working product in 3 months",
    bullets: [],
    paragraph:
      "Used AI-assisted workflows to compress research, prototyping, and implementation into a much faster product-building cycle — turning design into a driver of delivery, not just specification.",
  },
  {
    id: 1,
    category: "Cognitive load",
    title: "Multi-entity analysis: designing for analyst cognitive load at scale",
    bullets: [],
    paragraph:
      "Traditional dashboards break when analysts have to follow many entities across time, relationships, and behavior at once. The real challenge is helping users keep a stable mental model while moving between overview and detail, spotting patterns across entities, and staying oriented inside dense historical data. When that balance fails, the interface adds more load than the analysis itself.",
  },
  {
    id: 2,
    category: "Temporal reasoning",
    title: "Temporal data in intelligence platforms: when timelines become a problem",
    bullets: [],
    paragraph:
      "In intelligence products, time is not just a filter — it is the structure analysts think through. Good timeline design has to support both absolute timestamps and relative gaps, handle dense and sparse periods without distortion, and make real-time and historical exploration feel coherent. When it fails, users lose orientation long before they lose data.",
  },
  {
    id: 3,
    category: "Alert fatigue",
    title: "Alert fatigue and the invisible cost of false positives in SOC design",
    bullets: [],
    paragraph:
      "Too many weak alerts change analyst behavior. Over time, urgency drops, trust erodes, and the system trains the wrong instincts. Good SOC design is not only about surfacing severity — it is about making prioritization, grouping, and feedback loops clear enough that analysts can rely on the product without second-guessing it.",
  },
  {
    id: 4,
    category: "Design systems",
    title: "Building a design system for high-stakes data products under constraint",
    bullets: [],
    paragraph:
      "In security products, design systems only matter if they make hard workflows easier to build and use. Visual consistency is not enough — components need to reflect domain logic, support dense interfaces, and work in dark environments where teams spend long hours under pressure. Adoption comes when the system solves painful patterns first, not when it arrives as theory.",
  },
  {
    id: 5,
    category: "UX strategy",
    title: "Why 'good enough' UX fails in high-stakes operational environments",
    bullets: [],
    paragraph:
      "In consumer products, bad UX is frustrating. In intelligence and security products, it affects decisions. When time is tight and consequences are real, ambiguity becomes risk. Users need clarity, fast learnability, deliberate error recovery, and power from the start. These systems must be designed for the hardest moment, not the average one.",
  },
];

const CARD_GAP = 24;

export function NotesSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const total = notes.length;
  const containerRef = useRef<HTMLDivElement>(null);
  const [slideWidth, setSlideWidth] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSlideWidth(el.clientWidth));
    ro.observe(el);
    setSlideWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  const go = (dir: number) => {
    const next = current + dir;
    if (next < 0 || next >= total) return;
    setDirection(dir);
    setCurrent(next);
  };

  return (
    <section
      id="notes"
      className="flex flex-col px-6 md:px-16"
      style={{ paddingTop: "120px", paddingBottom: "96px", overflowX: "clip" }}
    >
      <div ref={containerRef} className="w-full max-w-5xl mx-auto flex-1 flex flex-col">

        {/* Top row: label left, buttons right */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-8"
        >
          {/* Left: section label */}
          <div>
            <p
              className="text-[#67a4a2] mb-3"
              style={{
                fontFamily: "'Google Sans Flex', 'Google Sans', sans-serif",
                fontSize: "clamp(11px, 1vw, 13px)",
                letterSpacing: "0.12em",
                fontWeight: 500,
                textTransform: "uppercase",
              }}
            >
              Notes
            </p>
            <h2
              className="text-[#e0e0e0]"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(28px, 3.5vw, 48px)",
                letterSpacing: "-0.03em",
                fontWeight: 400,
                lineHeight: 1.1,
              }}
            >
              Challenges I solved
            </h2>
          </div>

          {/* Right: counter + nav buttons */}
          <div className="flex items-center gap-4">
            {/* Counter */}
            <span
              className="text-[#595959] tabular-nums"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(12px, 1vw, 14px)",
                letterSpacing: "0.04em",
                fontWeight: 400,
              }}
            >
              {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>

            {/* Prev button */}
            <button
              onClick={() => go(-1)}
              disabled={current === 0}
              className="flex items-center justify-center transition-all duration-200"
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                border: `1px solid ${current === 0 ? "rgba(255,255,255,0.08)" : "rgba(103,164,162,0.4)"}`,
                background: "transparent",
                color: current === 0 ? "#3a3a3a" : "#67a4a2",
                cursor: current === 0 ? "default" : "pointer",
              }}
              aria-label="Previous"
            >
              <ArrowLeft size={16} />
            </button>

            {/* Next button */}
            <button
              onClick={() => go(1)}
              disabled={current === total - 1}
              className="flex items-center justify-center transition-all duration-200"
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                border: `1px solid ${current === total - 1 ? "rgba(255,255,255,0.08)" : "rgba(103,164,162,0.4)"}`,
                background: "transparent",
                color: current === total - 1 ? "#3a3a3a" : "#67a4a2",
                cursor: current === total - 1 ? "default" : "pointer",
              }}
              aria-label="Next"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </motion.div>

        {/* Card carousel — sliding track, overflows container to right for peek */}
        <div className="relative">
          <motion.div
            className="flex items-stretch"
            style={{ gap: CARD_GAP }}
            animate={{ x: slideWidth > 0 ? -(current * (slideWidth + CARD_GAP)) : 0 }}
            transition={{ duration: 0.55, ease: [0.32, 0, 0.16, 1] }}
          >
            {notes.map((note) => (
              <div
                key={note.id}
                className="shrink-0"
                style={{ width: slideWidth > 0 ? slideWidth : "100%" }}
              >
                <NoteCard note={note} />
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}

function NoteCard({ note }: { note: typeof notes[0] }) {
  return (
    <div
      className="h-full w-full flex flex-col"
      style={{
        background: "#141414",
        borderRadius: 12,
        padding: "clamp(24px, 3vw, 48px)",
        boxSizing: "border-box",
      }}
    >
      {/* Category */}
      <p
        className="text-[#67a4a2] mb-6"
        style={{
          fontFamily: "'Google Sans Flex', 'Google Sans', sans-serif",
          fontSize: "clamp(11px, 0.9vw, 13px)",
          letterSpacing: "0.1em",
          fontWeight: 500,
          textTransform: "uppercase",
        }}
      >
        {note.category}
      </p>

      {/* Title */}
      <h3
        className="text-[#e0e0e0] mb-8"
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "clamp(20px, 2.2vw, 32px)",
          letterSpacing: "-0.03em",
          fontWeight: 400,
          lineHeight: 1.2,
          maxWidth: "80%",
        }}
      >
        {note.title}
      </h3>

      {"paragraph" in note && note.paragraph ? (
        <p
          className="text-[#8c8c8c] flex-1"
          style={{
            fontFamily: "'Google Sans Flex', 'Google Sans', sans-serif",
            fontSize: "clamp(13px, 1.1vw, 16px)",
            letterSpacing: "-0.01em",
            fontWeight: 400,
            lineHeight: 1.6,
            fontVariationSettings: "'GRAD' 0, 'ROND' 0, 'wdth' 100",
          }}
        >
          {note.paragraph}
        </p>
      ) : (
        <ul
          className="flex flex-col gap-4 flex-1"
          style={{ listStyle: "none", padding: 0, margin: 0 }}
        >
          {note.bullets.map((bullet, i) => (
            <li
              key={i}
              className="flex items-start gap-4"
            >
              {/* Bullet dot */}
              <span
                className="shrink-0 mt-2"
                style={{
                  width: 4,
                  height: 4,
                  borderRadius: "50%",
                  background: "#8c8c8c",
                  display: "block",
                }}
              />
              <span
                className="text-[#8c8c8c]"
                style={{
                  fontFamily: "'Google Sans Flex', 'Google Sans', sans-serif",
                  fontSize: "clamp(13px, 1.1vw, 16px)",
                  letterSpacing: "-0.01em",
                  fontWeight: 400,
                  lineHeight: 1.6,
                  fontVariationSettings: "'GRAD' 0, 'ROND' 0, 'wdth' 100",
                }}
              >
                {bullet}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}