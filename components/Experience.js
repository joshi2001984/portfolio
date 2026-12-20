"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import SectionHeading from "./SectionHeading";

const experiences = [
  {
    title: "Junior MERN Stack Developer",
    company: "Ekarigar Technologies, Noida",
    period: "1 Year 6 Months",
    description:
      "Contributing to full-stack web development using MongoDB, Express, React, and Node.js. Focused on building scalable and maintainable web solutions.",
    icon: Briefcase,
  },
  {
    title: "6 Months Training",
    company: "Ziion Technology, Mohali",
    period: "6 Months",
    description:
      "Intensive training in MERN stack development, gaining hands-on experience with modern web technologies and industry standards.",
    icon: GraduationCap,
  },
];

export default function Experience() {
  return (
    <section id="experience" className="bg-[var(--background-alt)] py-24">
      <div className="mx-auto max-w-[900px] px-6">
        <SectionHeading label="Career Path" title="Work Experience" />

        <div className="relative ml-4">
          <div
            className="absolute top-0 bottom-0 left-0 w-0.5 bg-[linear-gradient(to_bottom,var(--accent),var(--border))]"
            aria-hidden="true"
          />

          {experiences.map(({ title, company, period, description, icon: Icon }, index) => (
            <motion.div
              key={company}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative mb-12 pl-10 last:mb-0"
            >
              <div className="absolute top-4 -left-[19px] z-10 flex h-[38px] w-[38px] items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--card-bg)] text-[var(--accent)]">
                <Icon className="h-5 w-5" />
              </div>

              <div className="card-surface px-8 py-7 hover:-translate-y-0.5">
                <span className="mb-3 inline-block rounded-sm border border-[var(--accent-light)] bg-[var(--tag-bg)] px-3 py-1 text-[0.72rem] font-bold uppercase tracking-[0.15em] text-[var(--accent)]">
                  {period}
                </span>
                <h3 className="mb-1.5 font-serif text-[1.4rem] font-bold text-[var(--foreground)]">
                  {title}
                </h3>
                <p className="mb-3 text-[0.9rem] font-medium text-[var(--accent)]">
                  {company}
                </p>
                <p className="leading-[1.7] text-[var(--foreground-muted)]">
                  {description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
