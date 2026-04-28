import { motion } from "motion/react";

const experience = [
  {
    id: 1,
    company: "Cognyte",
    role: "Product Design Leader",
    period: "2024 — present",
    category: "intelligence analytics",
    description:
      "Lead product design for Cognyte's core investigation platform, shaping complex analytical workflows for law enforcement, intelligence, and national security teams across 100+ countries. My scope spans AI-driven product vision, enterprise UX transformation, design system governance, talent strategy, and executive alignment across product and engineering.",
  },
  {
    id: 2,
    company: "VIAVI Solutions",
    role: "Product Design Leader",
    period: "2019 — 2023",
    category: "telecom analytics",
    description:
      "Led post-acquisition UX transformation at VIAVI, modernizing enterprise analytics and analytic tools for operations teams, scaling design across global teams, and grounding decisions in accessibility, compliance, eye-tracking, and behavioral validation.",
  },
  {
    id: 3,
    company: "Endava",
    role: "UX Discipline Founder",
    period: "2016 — 2019",
    category: "enterprise platforms",
    description:
      "Built the UX practice in Endava Bucharest, establishing design governance, mentoring talent, and shaping client-facing product strategy across enterprise logistics and financial systems.",
  },
  {
    id: 4,
    company: "Bitdefender",
    role: "UX Designer",
    period: "2010 — 2015",
    category: "cybersecurity",
    description:
      "Built my early product design foundation at Bitdefender, applying usability testing, working with personas, and contributing to consumer and enterprise security products.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export function ResumeSection() {
  return (
    <section
      id="resume"
      className="min-h-screen flex flex-col items-center px-6 md:px-16"
      style={{ paddingTop: "120px", paddingBottom: "96px" }}
    >
      <div className="w-full max-w-5xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-24"
        >
          <div>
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
              Resume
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
              Experience &amp;
              <br />
              expertise.
            </h2>
          </div>
        </motion.div>

        {/* Experience */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-5%" }}
          className="flex flex-col mb-16 md:mb-24"
        >
          {experience.map((job) => (
            <motion.div
              key={job.id}
              variants={childVariants}
              className="flex flex-col md:flex-row gap-4 md:gap-8 py-8 border-t"
              style={{
                borderTopColor: "rgba(255,255,255,0.06)",
              }}
            >
              {/* Period */}
              <div className="shrink-0 md:w-40">
                <span
                  className="text-[#595959]"
                  style={{
                    fontFamily: "'Google Sans Flex', 'Google Sans', sans-serif",
                    fontSize: "clamp(11px, 1vw, 13px)",
                    letterSpacing: "0.02em",
                    fontWeight: 400,
                  }}
                >
                  {job.period}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex flex-wrap items-baseline gap-3 mb-2">
                  <h3
                    className="text-[#e0e0e0]"
                    style={{
                      fontFamily: "'Google Sans Flex', 'Google Sans', sans-serif",
                      fontSize: "clamp(16px, 1.5vw, 20px)",
                      letterSpacing: "-0.02em",
                      fontWeight: 500,
                      fontVariationSettings: "'GRAD' 0, 'ROND' 0, 'wdth' 100",
                    }}
                  >
                    {job.role}
                  </h3>
                  <span
                    className="text-[#8c8c8c]"
                    style={{
                      fontFamily: "'Google Sans Flex', 'Google Sans', sans-serif",
                      fontSize: "clamp(14px, 1.2vw, 16px)",
                      letterSpacing: "-0.01em",
                      fontWeight: 400,
                    }}
                  >
                    {job.company}
                  </span>
                </div>
                <span
                  className="inline-block mb-3 px-2 py-0.5 rounded-sm"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    color: "#595959",
                    fontFamily: "'Google Sans Flex', 'Google Sans', sans-serif",
                    fontSize: "11px",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  {job.category}
                </span>
                <p
                  className="text-[#8c8c8c] mt-2"
                  style={{
                    fontFamily: "'Google Sans Flex', 'Google Sans', sans-serif",
                    fontSize: "clamp(13px, 1.1vw, 15px)",
                    letterSpacing: "-0.01em",
                    fontWeight: 400,
                    lineHeight: 1.65,
                    fontVariationSettings: "'GRAD' 0, 'ROND' 0, 'wdth' 100",
                  }}
                >
                  {job.description}
                </p>
              </div>
            </motion.div>
          ))}
          <div
            className="h-px"
            style={{ background: "rgba(255,255,255,0.06)" }}
          />
        </motion.div>

      </div>
    </section>
  );
}
