"use client";

import { motion } from "framer-motion";
import { Database, Layout, Server, Smartphone } from "lucide-react";
import SectionHeading from "./SectionHeading";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: Layout,
    skills: ["React.js", "Next.js", "Tailwind CSS", "Framer Motion", "GSAP", "HTML5/CSS3"],
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: ["Node.js", "Express.js", "RESTful APIs", "Nodemailer"],
  },
  {
    title: "Database & Cloud",
    icon: Database,
    skills: ["MongoDB", "SQL", "Mongoose", "Deployment (Vercel, cPanel)"],
  },
  {
    title: "Mobile & Other",
    icon: Smartphone,
    skills: ["Ionic + Angular", "WordPress", "CodeIgniter"],
  },
];

export default function TechnicalExpertise() {
  return (
    <section id="expertise" className="bg-[var(--background)] py-24">
      <div className="mx-auto max-w-[1100px] px-6">
        <SectionHeading label="Skills & Tools" title="Technical Expertise" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {skillCategories.map(({ title, icon: Icon, skills }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card-surface p-8 hover:-translate-y-0.5"
            >
              <div className="mb-6 flex items-center gap-4">
                <div className="shrink-0 rounded-md bg-[var(--accent-light)] p-3 text-[var(--accent)]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-[1.2rem] font-semibold text-[var(--foreground)]">
                  {title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded border border-[var(--border)] bg-[var(--background-alt)] px-3.5 py-1.5 text-[0.82rem] font-medium text-[var(--foreground-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
