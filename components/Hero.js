"use client";

import { motion } from "framer-motion";
import { ArrowRight, Code, Mail } from "lucide-react";
import Image from "next/image";

const previewProjects = [
  { title: "FOODIE", img: "/foodie.png", link: "#project-foodie" },
  { title: "HYVE AI", img: "/hyve.png", link: "#project-hyve-ai" },
  { title: "TRIPO", img: "/tripo.png", link: "#project-tripo" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--background)] pt-[100px]"
    >
      {/* Decorative warm gradient blobs */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div className="absolute -top-[5%] -left-[10%] h-1/2 w-[45%] bg-[radial-gradient(circle,rgba(200,135,58,0.12)_0%,transparent_70%)] blur-[60px]" />
        <div className="absolute -right-[10%] -bottom-[5%] h-1/2 w-[45%] bg-[radial-gradient(circle,rgba(200,135,58,0.08)_0%,transparent_70%)] blur-[60px]" />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="mb-6">
              <span className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                <span className="inline-block h-px w-8 bg-[var(--accent)]" />
                MERN Stack Developer
              </span>
            </div>

            <h1 className="mb-6 font-serif text-[clamp(2.4rem,5vw,4.5rem)] font-bold leading-[1.1] tracking-[-0.01em] text-[var(--foreground)]">
              Crafting{" "}
              <span className="italic text-[var(--accent)]">modern</span> digital
              experiences.
            </h1>

            <p className="mb-10 max-w-[520px] text-[1.05rem] leading-[1.75] text-[var(--foreground-muted)]">
              Hi, I&apos;m{" "}
              <span className="font-semibold text-[var(--foreground)]">Maya</span>. I
              specialize in building clean, responsive, and user-friendly web
              applications using MongoDB, Express.js, React.js, and Node.js.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="btn-accent flex items-center gap-2 rounded px-8 py-3.5 text-[0.85rem] font-semibold uppercase tracking-[0.08em] no-underline hover:-translate-y-0.5"
              >
                View My Work
                <ArrowRight size={16} />
              </a>

              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/joshi2001984"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex items-center justify-center rounded border border-[var(--border-dark)] bg-[var(--card-bg)] p-3.5 text-[var(--foreground-muted)] no-underline transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Code size={18} />
                </a>
                <a
                  href="mailto:joshimaya984@gmail.com"
                  aria-label="Email"
                  className="flex items-center justify-center rounded border border-[var(--border-dark)] bg-[var(--card-bg)] p-3.5 text-[var(--foreground-muted)] no-underline transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Project Preview Grid (matching original Vercel design) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden grid-cols-2 gap-4 lg:grid"
          >
            {previewProjects.map((project, idx) => (
              <a
                key={project.title}
                href={project.link}
                className={`group relative block overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--card-bg-alt)] no-underline transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_20px_48px_var(--shadow-color)] ${
                  idx === 0 ? "col-span-2 aspect-[21/9]" : "aspect-[4/3]"
                }`}
              >
                <div className="absolute inset-0 z-10 flex flex-col justify-end bg-gradient-to-t from-black/70 via-transparent to-transparent p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <h3 className="font-serif text-[1.1rem] font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-[0.8rem] text-white/70">View Project →</p>
                </div>
                <Image
                  src={project.img}
                  alt={`${project.title} preview`}
                  fill
                  sizes={idx === 0 ? "45vw" : "22vw"}
                  priority={idx === 0}
                  className="object-cover opacity-35 transition-all duration-500 group-hover:opacity-55"
                />
              </a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 animate-bounce md:block"
        aria-hidden="true"
      >
        <div className="flex h-10 w-6 justify-center rounded-xl border-2 border-[var(--border-dark)] p-1.5">
          <div className="h-2 w-1 rounded-sm bg-[var(--accent)]" />
        </div>
      </motion.div>
    </section>
  );
}
