"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import { navLinks } from "@/data/portfolio";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav link matching the section currently in view.
  useEffect(() => {
    const sections = navLinks
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) {
          setActiveSection(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Lock page scrolling and close on Escape while the mobile drawer is open.
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isMobileMenuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${isScrolled
          ? "border-b border-[rgba(200,135,58,0.25)] bg-[rgba(14,10,5,0.96)] py-3.5 shadow-[0_4px_24px_rgba(0,0,0,0.4)] backdrop-blur-md"
          : "border-b border-[rgba(200,135,58,0.12)] bg-[var(--nav-bg)] py-5"
        }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <Link
          href="/"
          className="font-serif text-2xl font-bold tracking-[0.08em] text-[var(--nav-text)] no-underline"
        >
          <span className="text-[var(--accent)]">M</span>AYA
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.name}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={`text-[0.85rem] font-medium uppercase tracking-[0.05em] no-underline transition-colors hover:text-[var(--accent)] ${isActive ? "text-[var(--accent)]" : "text-[var(--nav-text-muted)]"
                  }`}
              >
                {link.name}
              </a>
            );
          })}
          <div className="flex items-center gap-4 border-l border-[rgba(200,135,58,0.3)] pl-6">
            <a
              href="/Maya.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent flex items-center gap-2 rounded px-5 py-2 text-[0.8rem] font-semibold uppercase tracking-[0.06em] no-underline hover:-translate-y-0.5"
            >
              <FileText size={14} />
              Resume
            </a>
            <ThemeToggle />
          </div>
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          aria-expanded={isMobileMenuOpen}
          className="flex h-9 w-9 cursor-pointer flex-col items-center justify-center gap-[5px] border-0 bg-transparent p-1.5 lg:hidden"
        >
          <span
            className={`block h-0.5 w-[22px] rounded-sm bg-[var(--nav-text)] transition-transform duration-300 ${isMobileMenuOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
          />
          <span
            className={`block h-0.5 w-[22px] rounded-sm bg-[var(--nav-text)] transition-opacity duration-300 ${isMobileMenuOpen ? "opacity-0" : ""
              }`}
          />
          <span
            className={`block h-0.5 w-[22px] rounded-sm bg-[var(--nav-text)] transition-transform duration-300 ${isMobileMenuOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
          />
        </button>
      </div>

      {/* Mobile Slide-in Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/35 lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.28 }}
              className="fixed top-0 left-0 z-50 h-screen w-[85%] max-w-[420px] bg-[var(--nav-bg)] pt-20 shadow-[8px_0_32px_rgba(0,0,0,0.4)] lg:hidden"
            >
              <div className="mx-6 max-w-[380px]">
                <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
                  {navLinks.map((link) => {
                    const isActive = activeSection === link.href;
                    return (
                      <li key={link.name} className="mb-1">
                        <a
                          href={link.href}
                          aria-current={isActive ? "location" : undefined}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={`block px-3 py-4.5 text-base font-semibold uppercase tracking-[0.12em] no-underline transition-colors hover:text-[var(--accent)] ${isActive ? "text-[var(--accent)]" : "text-[var(--nav-text)]"
                            }`}
                        >
                          {link.name}
                        </a>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-7 flex items-center gap-3">
                  <a
                    href="/MAYA_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-accent flex flex-1 items-center justify-center gap-2 rounded-md p-3 text-[0.95rem] font-bold uppercase tracking-[0.08em] no-underline"
                  >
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
