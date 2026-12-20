"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const snapshot = [
  {
    label: "Current Role",
    title: "Junior MERN Stack Developer",
    meta: "Ekarigar Technologies, Noida · 1.5 Years",
    primary: true,
  },
  {
    label: "Core Stack",
    title: "MERN, Next.js & SQL",
    meta: "React.js · Node.js · Express.js · MongoDB · SQL",
    primary: false,
  },
  {
    label: "Status",
    title: "Open to Opportunities",
    meta: "Full-stack & frontend roles · Collaborations",
    primary: false,
  },
];

const capabilities = [
  {
    title: "Full-Stack Web Apps",
    description:
      "End-to-end applications built with Next.js, React.js, Node.js, and Express.js—from responsive forms to server logic and email workflows.",
    tags: ["Next.js", "React.js", "Node.js", "Nodemailer"],
  },
  {
    title: "Modern UI & Interactions",
    description:
      "Clean, mobile-first interfaces with smooth scroll animations, accessible layouts, and reusable component architecture.",
    tags: ["Tailwind CSS", "Framer Motion", "GSAP", "Redux"],
  },
  {
    title: "APIs & Databases",
    description:
      "RESTful API integration paired with structured relational schemas and flexible NoSQL data models for reliable production apps.",
    tags: ["REST APIs", "SQL", "MongoDB", "Mongoose"],
  },
  {
    title: "Production & Client Delivery",
    description:
      "Hands-on experience shipping client sites, deploying to Vercel and cPanel, collaborating via Git, and adapting across project stacks.",
    tags: ["GitHub", "Postman", "Vercel", "cPanel"],
  },
];

export default function About() {
  return (
    <section id="about" className="bg-[var(--background-alt)] py-24">
      <div className="mx-auto max-w-[900px] px-6">
        <div className="mb-16">
          <SectionHeading label="Who I Am" title="About Me" align="left" />

          <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-4 leading-[1.8] text-[var(--foreground-muted)]"
            >
              <p>
                I&apos;m a <span className="font-semibold text-[var(--foreground)]">MERN Stack &amp; Next.js Developer</span>{" "}
                focused on turning ideas into clean, fast, and user-friendly web
                applications. I enjoy owning the full flow—from responsive UI
                design down to APIs, databases, and email automation.
              </p>
              <p>
                At <span className="font-medium text-[var(--foreground)]">Ekarigar Technologies</span>,
                I work on production client deliverables spanning Next.js, SQL,
                and internal tools, building on a strong React.js and MongoDB
                foundation from my training at Ziion Technology.
              </p>
              <p>
                I care about readable code, thoughtful UI details, and shipping
                features that solve real user problems without unnecessary
                complexity.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                At a Glance
              </h3>
              <div className="flex flex-col gap-3.5">
                {snapshot.map((item) => (
                  <div
                    key={item.label}
                    className={`rounded-r-md border-l-[3px] bg-[var(--card-bg)] p-4 ${
                      item.primary
                        ? "border-[var(--accent)]"
                        : "border-[var(--border-dark)]"
                    }`}
                  >
                    <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                      {item.label}
                    </p>
                    <p className="mt-1 font-serif text-[0.98rem] font-semibold text-[var(--foreground)]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[0.82rem] text-[var(--foreground-muted)]">
                      {item.meta}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Core Strengths / What I Build */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading
            label="What I Focus On"
            title="What I Build"
            align="left"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {capabilities.map((item) => (
              <div key={item.title} className="card-surface flex h-full flex-col p-7">
                <h3 className="mb-3 border-b border-[var(--border)] pb-3 font-serif text-[1.1rem] font-semibold text-[var(--foreground)]">
                  {item.title}
                </h3>
                <p className="mb-4 flex-1 text-[0.88rem] leading-[1.7] text-[var(--foreground-muted)]">
                  {item.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span key={tag} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
