import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { id: "about", label: "Intro" },
  { id: "notes", label: "Notes" },
  { id: "leadership", label: "Leadership" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

interface HeaderProps {
  activeSection: string;
  onNav: (section: string) => void;
}

export function Header({ activeSection, onNav }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (id: string) => {
    onNav(id);
    setMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0e0e0e]/70 backdrop-blur-md flex flex-col items-center pt-8 pb-8">
      {/* Name */}
      <motion.h1
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="text-[#e0e0e0] text-center select-none"
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "clamp(24px, 3vw, 40px)",
          letterSpacing: "-0.03em",
          lineHeight: 1.2,
          fontWeight: 400,
        }}
      >
        Cezar Dărac
      </motion.h1>

      {/* Desktop Nav */}
      <motion.nav
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="hidden md:flex items-center gap-8 lg:gap-12 mt-4"
      >
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className="relative cursor-pointer transition-colors duration-300 outline-none"
              style={{
                fontFamily: "'Google Sans Flex', 'Google Sans', sans-serif",
                fontSize: "clamp(11px, 0.9vw, 13px)",
                letterSpacing: "0.08em",
                fontWeight: 500,
                textTransform: "uppercase",
                color: isActive ? "#e0e0e0" : "#67a4a2",
                fontVariationSettings: "'GRAD' 0, 'ROND' 0, 'wdth' 100",
                lineHeight: 1.5,
                background: "none",
                border: "none",
                padding: "0",
              }}
            >
              {item.label}
              {isActive && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-1 left-0 right-0 block"
                  style={{ height: "1px", backgroundColor: "#e0e0e0" }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </motion.nav>

      {/* Mobile hamburger */}
      <button
        className="md:hidden absolute right-6 top-8 text-[#e0e0e0] p-1"
        onClick={() => setMenuOpen((v) => !v)}
        aria-label="Toggle menu"
        style={{ background: "none", border: "none", cursor: "pointer" }}
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden w-full"
          >
            <div className="flex flex-col items-center gap-6 py-6 border-t border-[#1e1e1e] mt-4">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNav(item.id)}
                    className="relative cursor-pointer transition-colors duration-300 outline-none"
                    style={{
                      fontFamily: "'Google Sans Flex', 'Google Sans', sans-serif",
                      fontSize: "16px",
                      letterSpacing: "0.08em",
                      fontWeight: 500,
                      textTransform: "uppercase",
                      color: isActive ? "#e0e0e0" : "#67a4a2",
                      fontVariationSettings: "'GRAD' 0, 'ROND' 0, 'wdth' 100",
                      background: "none",
                      border: "none",
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}