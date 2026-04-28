import { motion } from "motion/react";
import svgPaths from "../../imports/Frame5549/svg-xmcp4cldvn";
import { imgGroup } from "../../imports/Frame5549/svg-c1uhi";

function BitdefenderLogo() {
  return (
    <svg
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      viewBox="0 0 259 38"
      style={{ width: "100%", height: "100%", maxWidth: 200, maxHeight: 38 }}
    >
      <path d={svgPaths.p28da1b00} fill="#E0E0E0" />
    </svg>
  );
}

function EndavaLogo() {
  return (
    <svg
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      viewBox="0 0 223.556 38.0001"
      style={{ width: "100%", height: "100%", maxWidth: 200, maxHeight: 38 }}
    >
      <path d={svgPaths.p45a4900} fill="#E0E0E0" />
      <path d={svgPaths.p8658500} fill="#E0E0E0" />
      <path d={svgPaths.p3a5fbc00} fill="#E0E0E0" />
      <path d={svgPaths.p1d88d810} fill="#E0E0E0" />
      <path d={svgPaths.p2945e780} fill="#E0E0E0" />
      <path d={svgPaths.p349c3000} fill="#E0E0E0" />
      <path d={svgPaths.p2b50a900} fill="#E0E0E0" />
      <path d={svgPaths.p14def740} fill="#E0E0E0" />
    </svg>
  );
}

function ViaviLogo() {
  return (
    <div
      className="relative"
      style={{
        width: "100%",
        maxWidth: 160,
        height: 38,
        maskImage: `url('${imgGroup}')`,
        maskRepeat: "no-repeat",
        maskSize: "contain",
        maskPosition: "center",
      }}
    >
      <svg
        fill="none"
        preserveAspectRatio="xMidYMid meet"
        viewBox="0 0 194.868 38.0103"
        style={{ width: "100%", height: "100%" }}
      >
        <path d={svgPaths.p2f45c800} fill="#E0E0E0" />
        <path d={svgPaths.p2a37f70} fill="#E0E0E0" />
        <path d={svgPaths.p781e830} fill="#E0E0E0" />
        <path d={svgPaths.p16cfeb00} fill="#E0E0E0" />
        <path d={svgPaths.p31ed8e80} fill="#E0E0E0" />
        <path d={svgPaths.p2627d500} fill="#E0E0E0" />
        <path d={svgPaths.p19910e80} fill="#E0E0E0" />
        <path d={svgPaths.p3ef87400} fill="#E0E0E0" />
      </svg>
    </div>
  );
}

function CognyteLogo() {
  return (
    <svg
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      viewBox="0 0 147.793 38"
      style={{ width: "100%", height: "100%", maxWidth: 140, maxHeight: 38 }}
    >
      <path d={svgPaths.p3807aa30} fill="#E0E0E0" />
      <path d={svgPaths.p194d500} fill="#E0E0E0" />
      <path d={svgPaths.p15410580} fill="#E0E0E0" />
      <path d={svgPaths.p37791980} fill="#E0E0E0" />
      <path d={svgPaths.p311559f0} fill="#E0E0E0" />
      <path d={svgPaths.p1828a800} fill="#E0E0E0" />
      <path d={svgPaths.p1c236b80} fill="#E0E0E0" />
      <path d={svgPaths.p1321d870} fill="#E0E0E0" />
    </svg>
  );
}

const companies = [
  {
    id: "bitdefender",
    Logo: BitdefenderLogo,
    category: "cybersecurity",
    duration: "5 years",
  },
  {
    id: "endava",
    Logo: EndavaLogo,
    category: "enterprise platforms",
    duration: "3 years",
  },
  {
    id: "viavi",
    Logo: ViaviLogo,
    category: "telecom analytics",
    duration: "5 years",
  },
  {
    id: "cognyte",
    Logo: CognyteLogo,
    category: "intelligence analytics",
    duration: "current",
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

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center px-6 md:px-16"
      style={{ paddingTop: "200px", paddingBottom: "96px" }}
    >
      {/* Hero Text */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-15%" }}
        className="flex-1 flex items-center justify-center w-full"
      >
        <motion.p
          variants={childVariants}
          className="text-[#e0e0e0] text-center w-full max-w-5xl"
          style={{
            fontFamily: "'Google Sans Flex', 'Google Sans', sans-serif",
            fontSize: "clamp(28px, 5vw, 72px)",
            letterSpacing: "-0.03em",
            lineHeight: 1.15,
            fontWeight: 400,
            fontVariationSettings: "'GRAD' 0, 'ROND' 0, 'wdth' 100",
            position: "relative",
            top: "-64px",
          }}
        >
          Product Design for cybersecurity and intelligence platforms. Building
          real products, not just screens.
        </motion.p>
      </motion.div>

      {/* Company Logos */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }}
        className="flex flex-wrap justify-center gap-x-16 gap-y-12 mt-auto w-full max-w-5xl"
      >
        {companies.map(({ id, Logo, category, duration }) => (
          <motion.div
            key={id}
            variants={childVariants}
            className="flex flex-col items-center gap-2"
            style={{ minWidth: 160 }}
          >
            {/* Logo */}
            <div
              className="flex items-center justify-center"
              style={{ height: 38, width: 180 }}
            >
              <Logo />
            </div>
            {/* Category */}
            <p
              className="text-[#8c8c8c]"
              style={{
                fontFamily: "'Google Sans Flex', 'Google Sans', sans-serif",
                fontSize: "clamp(13px, 1.2vw, 18px)",
                letterSpacing: "-0.03em",
                fontWeight: 400,
                fontVariationSettings: "'GRAD' 0, 'ROND' 0, 'wdth' 100",
              }}
            >
              {category}
            </p>
            {/* Duration */}
            <p
              className="text-[#67a4a2]"
              style={{
                fontFamily: "'Google Sans Flex', 'Google Sans', sans-serif",
                fontSize: "clamp(12px, 1.1vw, 16px)",
                letterSpacing: "-0.03em",
                fontWeight: 400,
                fontVariationSettings: "'GRAD' 0, 'ROND' 0, 'wdth' 100",
              }}
            >
              {duration}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}