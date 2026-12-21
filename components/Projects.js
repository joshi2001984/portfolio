"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { featuredProjects, liveProjects } from "@/data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="bg-[var(--background-alt)] py-24">
      <div className="mx-auto max-w-[1100px] px-6">
        <SectionHeading
          label="Selected Work"
          title="Featured Projects"
          description="A selection of my recent work, showcasing full-stack capabilities, modern UI/UX, and complex logic."
        />

        {/* Featured Projects */}
        <div className="mb-20 flex flex-col gap-20">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              id={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`scroll-mt-28 flex flex-col items-center gap-10 lg:gap-16 ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
            >
              {/* Media */}
              <div className="w-full lg:w-1/2 lg:shrink-0">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block aspect-video overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--card-bg)] shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="pointer-events-none absolute top-0 left-0 h-10 w-10 border-t-[3px] border-l-[3px] border-[var(--accent)]" />
                  <span className="pointer-events-none absolute right-0 bottom-0 h-10 w-10 border-r-[3px] border-b-[3px] border-[var(--accent)]" />
                </a>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col gap-5">
                <div>
                  <span className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
                    Project 0{index + 1}
                  </span>
                  <h3 className="mt-2 mb-3 font-serif text-[clamp(1.5rem,3vw,2.2rem)] font-bold tracking-[-0.01em] text-[var(--foreground)]">
                    {project.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="tech-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-[0.95rem] leading-[1.75] text-[var(--foreground-muted)]">
                  {project.description}
                </p>
                <div className="flex items-center gap-5 pt-2">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[0.85rem] font-semibold tracking-[0.04em] text-[var(--foreground)] no-underline transition-colors hover:text-[var(--accent)]"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Client & Company Work */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label mb-3">
            <span className="inline-block h-px w-7 bg-[var(--accent)]" />
            Production Experience
          </span>
          <h3 className="mb-8 font-serif text-[clamp(1.6rem,3vw,2.2rem)] font-bold tracking-[-0.01em] text-[var(--foreground)]">
            Client &amp; Company Work
          </h3>

          <div className="space-y-10">
            {liveProjects.map((group) => (
              <div key={group.company}>
                <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border)] pb-2.5">
                  <h4 className="font-serif text-[1.2rem] font-bold text-[var(--foreground)]">
                    {group.company}
                  </h4>
                  <span className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                    {group.badge}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {group.items.map((item, idx) => (
                    <div
                      key={item.title}
                      className="card-surface flex h-full flex-col p-6 hover:-translate-y-0.5 hover:bg-[var(--card-bg-alt)]"
                    >
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <span className="font-serif text-lg font-bold text-[var(--accent)]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="rounded-sm border border-[var(--border)] bg-[var(--background-alt)] px-2.5 py-0.5 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-[var(--foreground-muted)]">
                          {item.type}
                        </span>
                      </div>

                      <h5 className="mb-2 font-serif text-[1.1rem] font-semibold text-[var(--foreground)]">
                        {item.title}
                      </h5>

                      <p className="mb-4 flex-1 text-[0.88rem] leading-[1.7] text-[var(--foreground-muted)]">
                        {item.summary}
                      </p>

                      <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-1.5">
                          {item.tech.map((t) => (
                            <span key={t} className="tech-tag">
                              {t}
                            </span>
                          ))}
                        </div>
                        {item.link && (
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex shrink-0 items-center gap-1.5 text-[0.8rem] font-semibold text-[var(--accent)] no-underline transition-opacity hover:opacity-80"
                          >
                            Visit Site
                            <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {group.note && (
                  <p className="mt-3 text-xs italic text-[var(--foreground-muted)]">
                    {group.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
