import { motion } from "motion/react";

const principles = [
  {
    id: 1,
    number: "01",
    title: "Clarity before elegance.",
    description:
      "In security and intelligence products, confusion has operational cost. I lead teams to make meaning obvious first, then refine the experience around it.",
  },
  {
    id: 2,
    number: "02",
    title: "Design close to the domain.",
    description:
      "I embed design teams within product and engineering squads, not alongside them. Designers who understand the threat model build better products than those who interpret requirements.",
  },
  {
    id: 3,
    number: "03",
    title: "Build to validate.",
    description:
      "A working prototype exposes what static screens hide. I use functional fidelity early to validate product behavior before investing in polish.",
  },
  {
    id: 4,
    number: "04",
    title: "Ownership at every level.",
    description:
      "Every designer on my teams owns a surface end to end—from problem definition to shipped product. That ownership builds judgment you cannot train in a classroom.",
  },
  {
    id: 5,
    number: "05",
    title: "AI multiplies designers who already have judgment.",
    description:
      "AI tools amplify whatever the designer brings to them. A designer with product instincts uses AI to ship more of their judgment. A designer without them uses AI to ship more of nothing. I lead teams where AI tooling is an accelerator for senior thinking, not a substitute for it.",
  },
  {
    id: 6,
    number: "06",
    title: "Critique sharpens product.",
    description:
      "Strong critique is the most underused tool in design teams. I build a culture where work is challenged early and often—not to break it, but to test whether it holds up under pressure.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="min-h-screen flex flex-col items-center justify-center px-6 md:px-16"
      style={{ paddingTop: "120px", paddingBottom: "96px" }}
    >
      <div className="w-full max-w-5xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 md:mb-24"
        >
          <p
            className="text-[#67a4a2] mb-4"
            style={{
              fontFamily: "'Google Sans Flex', 'Google Sans', sans-serif",
              fontSize: "clamp(11px, 1vw, 13px)",
              letterSpacing: "0.12em",
              fontWeight: 500,
              textTransform: "uppercase",
            }}
          >
            Leadership
          </p>
          <h2
            className="text-[#e0e0e0]"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(32px, 4vw, 56px)",
              letterSpacing: "-0.03em",
              fontWeight: 400,
              lineHeight: 1.1,
            }}
          >
            How I lead design
            <br />
            in complex domains.
          </h2>
        </motion.div>

        {/* Principles */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-5%" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {principles.map((p) => (
            <motion.div
              key={p.id}
              variants={childVariants}
              className="flex flex-col gap-4 p-8 rounded-sm"
              style={{
                background: "rgba(255,255,255,0.025)",
              }}
            >
              <span
                className="text-[#67a4a2]"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "clamp(11px, 1vw, 13px)",
                  letterSpacing: "0.08em",
                  fontWeight: 500,
                }}
              >
                {p.number}
              </span>
              <h3
                className="text-[#e0e0e0]"
                style={{
                  fontFamily: "'Google Sans Flex', 'Google Sans', sans-serif",
                  fontSize: "clamp(18px, 1.6vw, 24px)",
                  letterSpacing: "-0.02em",
                  fontWeight: 500,
                  lineHeight: 1.3,
                  fontVariationSettings: "'GRAD' 0, 'ROND' 0, 'wdth' 100",
                }}
              >
                {p.title}
              </h3>
              <p
                className="text-[#8c8c8c]"
                style={{
                  fontFamily: "'Google Sans Flex', 'Google Sans', sans-serif",
                  fontSize: "clamp(13px, 1.1vw, 16px)",
                  letterSpacing: "-0.01em",
                  fontWeight: 400,
                  lineHeight: 1.65,
                  fontVariationSettings: "'GRAD' 0, 'ROND' 0, 'wdth' 100",
                }}
              >
                {p.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}