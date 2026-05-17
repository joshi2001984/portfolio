"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Expertise", href: "#expertise" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
      transition: "all 0.3s ease",
      background: isScrolled ? "rgba(14, 10, 5, 0.96)" : "var(--nav-bg)",
      backdropFilter: isScrolled ? "blur(12px)" : "none",
      borderBottom: isScrolled ? "1px solid rgba(200,135,58,0.25)" : "1px solid rgba(200,135,58,0.12)",
      padding: isScrolled ? "14px 0" : "20px 0",
      boxShadow: isScrolled ? "0 4px 24px rgba(0,0,0,0.4)" : "none",
    }}>
      <div style={{
        maxWidth: "1280px", margin: "0 auto", padding: "0 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>

        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none" }}>
          <span style={{
            fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", fontWeight: 700,
            color: "var(--nav-text)", letterSpacing: "0.08em",
            display: "flex", alignItems: "center", gap: "2px",
          }}>
            <span style={{ color: "var(--accent)" }}>M</span>AYA
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex" style={{ alignItems: "center", gap: "32px" }}>
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", fontWeight: 500,
              color: "var(--nav-text-muted)", textDecoration: "none",
              letterSpacing: "0.05em", transition: "color 0.2s", textTransform: "uppercase",
            }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--nav-text-muted)")}
            >
              {link.name}
            </a>
          ))}
          <div style={{
            display: "flex", alignItems: "center", gap: "16px",
            paddingLeft: "24px", borderLeft: "1px solid rgba(200,135,58,0.3)",
          }}>
            <a href="/MAYA_Resume.pdf" target="_blank" rel="noopener noreferrer" style={{
              display: "flex", alignItems: "center", gap: "8px",
              padding: "8px 20px", background: "var(--accent)", color: "#fff",
              borderRadius: "4px", fontSize: "0.8rem", fontWeight: 600,
              textDecoration: "none", letterSpacing: "0.06em", textTransform: "uppercase",
              transition: "background 0.2s, transform 0.15s",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = "var(--accent-hover)"; e.currentTarget.style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "var(--accent)"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <FileText size={14} />
              Resume
            </a>
            {/* ThemeToggle — desktop nav only */}
            <ThemeToggle />
          </div>
        </nav>

        {/* Mobile — Foodie-style animated 3-line hamburger, NO ThemeToggle */}
        <div className="flex lg:hidden" style={{ alignItems: "center" }}>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
            style={{
              background: "none", border: "none", cursor: "pointer",
              padding: "6px", display: "flex", flexDirection: "column",
              justifyContent: "center", alignItems: "center",
              gap: "5px", width: "36px", height: "36px",
            }}
          >
            <span style={{
              display: "block", width: "22px", height: "2px",
              background: "var(--nav-text)", borderRadius: "2px",
              transition: "transform 0.3s ease",
              transform: isMobileMenuOpen ? "translateY(7px) rotate(45deg)" : "none",
            }} />
            <span style={{
              display: "block", width: "22px", height: "2px",
              background: "var(--nav-text)", borderRadius: "2px",
              transition: "opacity 0.3s ease",
              opacity: isMobileMenuOpen ? 0 : 1,
            }} />
            <span style={{
              display: "block", width: "22px", height: "2px",
              background: "var(--nav-text)", borderRadius: "2px",
              transition: "transform 0.3s ease",
              transform: isMobileMenuOpen ? "translateY(-7px) rotate(-45deg)" : "none",
            }} />
          </button>
        </div>
      </div>

      {/* Mobile Slide-in Panel (left -> right) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setIsMobileMenuOpen(false)}
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,0.35)",
                zIndex: 40,
              }}
            />

            {/* Panel */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.28 }}
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                height: "100vh",
                width: "85%",
                maxWidth: "420px",
                background: "var(--nav-bg)",
                zIndex: 50,
                boxShadow: "8px 0 32px rgba(0,0,0,0.4)",
                paddingTop: "80px",
              }}
            >
              <div style={{ maxWidth: "380px", margin: "0 24px" }}>
                <motion.ul
                  initial="hidden"
                  animate="show"
                  exit="hidden"
                  variants={{
                    show: { transition: { staggerChildren: 0.06, delayChildren: 0.06 } },
                    hidden: {},
                  }}
                  style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "6px" }}
                >
                  {navLinks.map((link) => (
                    <motion.li
                      key={link.name}
                      variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } }}
                      style={{ marginBottom: "4px" }}
                    >
                      <a
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        style={{
                          display: "block",
                          padding: "18px 12px",
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "1rem",
                          fontWeight: 600,
                          color: "var(--nav-text)",
                          textDecoration: "none",
                          textTransform: "uppercase",
                          letterSpacing: "0.12em",
                        }}
                        onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
                        onMouseLeave={e => (e.currentTarget.style.color = "var(--nav-text)")}
                      >
                        {link.name}
                      </a>
                    </motion.li>
                  ))}
                </motion.ul>

                <div style={{ display: "flex", gap: "12px", alignItems: "center", marginTop: "28px" }}>
                  <a href="/MAYA_Resume.pdf" target="_blank" rel="noopener noreferrer" style={{
                    flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
                    gap: "8px", padding: "12px", background: "var(--accent)", color: "#fff",
                    borderRadius: "6px", fontSize: "0.95rem", fontWeight: 700,
                    textDecoration: "none", letterSpacing: "0.08em", textTransform: "uppercase",
                  }}>
                    <FileText size={16} />
                    Resume
                  </a>
                  <ThemeToggle />
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
