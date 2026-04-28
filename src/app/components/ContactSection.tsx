import { motion } from "motion/react";
import { Copy, Check } from "lucide-react";
import { useState } from "react";

const links = [
  {
    id: "email",
    label: "Email",
    value: "cezar.darac@gmail.com",
    href: "mailto:cezar.darac@gmail.com",
    copyValue: "cezar.darac@gmail.com",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/cezardarac",
    href: "https://www.linkedin.com/in/cezardarac/",
    copyValue: "https://www.linkedin.com/in/cezardarac/",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const childVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

/** Stand-alone row — no interactive element nested inside another */
function LinkRow({ label, value, href, copyValue }: (typeof links)[number]) {
  const [copied, setCopied] = useState(false);

  function handleCopy(e: React.MouseEvent) {
    e.stopPropagation();
    e.preventDefault();
    const showCopied = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };
    const fallback = () => {
      const ta = document.createElement("textarea");
      ta.value = copyValue;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showCopied();
      } catch {}
      document.body.removeChild(ta);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(copyValue).then(showCopied).catch(fallback);
    } else {
      fallback();
    }
  }

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        paddingTop: 32,
        paddingBottom: 32,
      }}
    >
      {/* Left: label + value + copy button — all siblings at this level */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {/* Label */}
        <span
          style={{
            fontFamily: "'Google Sans Flex', 'Google Sans', sans-serif",
            fontSize: "clamp(11px, 1vw, 13px)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            fontWeight: 400,
            color: "#595959",
          }}
        >
          {label}
        </span>

        {/* Value row: text + copy button as flex siblings */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            style={{
              fontFamily: "'Google Sans Flex', 'Google Sans', sans-serif",
              fontSize: "clamp(18px, 2vw, 28px)",
              letterSpacing: "-0.02em",
              fontWeight: 500,
              color: "#e0e0e0",
              textDecoration: "none",
            }}
          >
            {value}
          </a>

          {/* Copy button — sibling of <a>, NOT nested inside it */}
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy to clipboard"
            title={copied ? "Copied!" : "Copy to clipboard"}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(103,164,162,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
            }}
            style={{
              width: 44,
              height: 44,
              flexShrink: 0,
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "50%",
              background: "transparent",
              border: "none",
              transition: "background 0.3s",
              padding: 0,
              color: "#67a4a2",
            }}
          >
            {copied ? (
              <Check size={20} strokeWidth={3} />
            ) : (
              <Copy size={18} strokeWidth={2.5} />
            )}
          </button>
        </div>
      </div>

    </div>
  );
}

export function ContactSection() {
  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col items-center px-6 md:px-16"
      style={{ paddingTop: 120, paddingBottom: 96 }}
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
            style={{
              fontFamily: "'Google Sans Flex', 'Google Sans', sans-serif",
              fontSize: "clamp(11px, 1vw, 13px)",
              letterSpacing: "0.12em",
              fontWeight: 500,
              textTransform: "uppercase",
              color: "#67a4a2",
              marginBottom: 16,
            }}
          >
            Contact
          </p>
          <h2
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(32px, 5vw, 72px)",
              letterSpacing: "-0.03em",
              fontWeight: 400,
              lineHeight: 1.05,
              color: "#e0e0e0",
              margin: 0,
            }}
          >
            Let's talk about
            <br />
            what you're building.
          </h2>
        </motion.div>

        {/* Link rows */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-5%" }}
        >
          {links.map((link) => (
            <motion.div key={link.id} variants={childVariants}>
              <div style={{ height: 1, background: "rgba(255,255,255,0.06)" }} />
              <LinkRow {...link} />
            </motion.div>
          ))}
          <div style={{ height: 1, background: "rgba(255,255,255,0.06)" }} />
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mt-16 md:mt-24"
        >
          <p
            style={{
              fontFamily: "'Google Sans Flex', 'Google Sans', sans-serif",
              fontSize: "clamp(11px, 1vw, 13px)",
              letterSpacing: "0.02em",
              fontWeight: 400,
              color: "#595959",
            }}
          >
            © Cezar Dărac. All rights reserved.
          </p>
          <p
            style={{
              fontFamily: "'Google Sans Flex', 'Google Sans', sans-serif",
              fontSize: "clamp(11px, 1vw, 13px)",
              letterSpacing: "0.02em",
              fontWeight: 400,
              color: "#595959",
            }}
          >
            Bucharest, Romania
          </p>
        </motion.div>
      </div>
    </section>
  );
}
