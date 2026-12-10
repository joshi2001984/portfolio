"use client";

import { motion } from "framer-motion";
import { ExternalLink, Code } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    title: "FOODIE",
    description:
      "A Next.js-based restaurant website that allows users to explore menus and book tables online. Featuring SQL database integration and automated confirmation emails.",
    tech: ["Next.js", "Node.js", "SQL", "Nodemailer", "Tailwind CSS"],
    link: "https://foodie-delta-one.vercel.app/",
    github: "https://github.com/joshi2001984",
    media: { type: "image", url: "/foodie.png" },
  },
  {
    title: "HYVE AI",
    description:
      "A modern animated UI project featuring smooth transitions and responsive design to deliver an interactive and visually engaging user experience.",
    tech: ["Next.js", "Tailwind CSS", "GSAP", "Framer Motion"],
    link: "https://hyve-topaz.vercel.app/",
    github: "https://github.com/joshi2001984",
    // media: { type: "video", url: "https://www.w3schools.com/html/mov_bbb.mp4" },
    media: { type: "image", url: "/hyve.png" },
  },
  {
    title: "TRIPO",
    description:
      "A Next.js-based travel website that generates personalized trip itineraries based on user journey details and sends the customized plan directly to their email.",
    tech: ["Next.js", "Tailwind CSS", "Node.js", "Nodemailer"],
    link: "https://tripo-kohl.vercel.app/",
    github: "https://github.com/joshi2001984",
    media: { type: "image", url: "/tripo.png" },
  },
];

const liveProjects = [
  "Contributed to a company website development using React.js (Frontend).",
  "Worked on a chatbot interface project using React.js and MongoDB.",
  "Developed and delivered a client-based WordPress Yoga Website.",
  "Contributed to a company management tool using CodeIgniter and deployed it on cPanel.",
  "Worked on a lead management mobile app using Ionic + Angular.",
  "Contributed to an insurance-related website using Next.js with SQL database.",
];

export default function Projects() {
  return (
    <section
      id="projects"
      style={{ padding: "96px 0", background: "var(--background-alt)" }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: "center", marginBottom: "64px" }}
          >
            <span style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.72rem",
              fontWeight: 600,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--accent)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              marginBottom: "16px",
            }}>
              <span style={{ width: "28px", height: "1px", background: "var(--accent)", display: "inline-block" }} />
              Selected Work
              <span style={{ width: "28px", height: "1px", background: "var(--accent)", display: "inline-block" }} />
            </span>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              color: "var(--foreground)",
              letterSpacing: "-0.01em",
            }}>
              Featured Projects
            </h2>
            <div style={{ width: "60px", height: "3px", background: "var(--accent)", margin: "16px auto 0", borderRadius: "2px" }} />
            <p style={{ color: "var(--foreground-muted)", maxWidth: "500px", margin: "20px auto 0", lineHeight: 1.7 }}>
              A selection of my recent work, showcasing full-stack capabilities, modern UI/UX, and complex logic.
            </p>
          </motion.div>

          {/* Projects List */}
          <div style={{ display: "flex", flexDirection: "column", gap: "80px", marginBottom: "80px" }}>
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                style={{
                  display: "flex",
                  flexDirection: index % 2 === 0 ? "row" : "row-reverse",
                  gap: "64px",
                  alignItems: "center",
                }}
                className="project-row"
              >
                {/* Media */}
                <div style={{ flex: "0 0 50%" }} className="project-media">
                  <div style={{
                    position: "relative",
                    aspectRatio: "16/9",
                    borderRadius: "8px",
                    overflow: "hidden",
                    background: "var(--card-bg)",
                    border: "1px solid var(--border)",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
                  }}>
                    {project.media.type === "video" ? (
                      <video
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        autoPlay
                        loop
                        muted
                        playsInline
                      >
                        <source src={project.media.url} type="video/mp4" />
                      </video>
                    ) : (
                      <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Image
                          src={project.media.url}
                          alt={project.title}
                          fill
                          style={{ objectFit: "contain", padding: "48px", opacity: 0.4, transition: "opacity 0.4s" }}
                        />
                      </div>
                    )}
                    {/* Decorative corner accent */}
                    <div style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "40px",
                      height: "40px",
                      borderTop: "3px solid var(--accent)",
                      borderLeft: "3px solid var(--accent)",
                    }} />
                    <div style={{
                      position: "absolute",
                      bottom: 0,
                      right: 0,
                      width: "40px",
                      height: "40px",
                      borderBottom: "3px solid var(--accent)",
                      borderRight: "3px solid var(--accent)",
                    }} />
                  </div>
                </div>

                {/* Content */}
                <div style={{ flex: "1", display: "flex", flexDirection: "column", gap: "20px" }}>
                  <div>
                    <span style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.72rem",
                      fontWeight: 600,
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
                      color: "var(--accent)",
                    }}>
                      Project 0{index + 1}
                    </span>
                    <h3 style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
                      fontWeight: 700,
                      color: "var(--foreground)",
                      letterSpacing: "-0.01em",
                      marginTop: "8px",
                      marginBottom: "12px",
                    }}>
                      {project.title}
                    </h3>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          style={{
                            fontSize: "0.75rem",
                            fontWeight: 500,
                            padding: "4px 10px",
                            background: "var(--tag-bg)",
                            color: "var(--tag-text)",
                            border: "1px solid var(--accent-light)",
                            borderRadius: "4px",
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p style={{ color: "var(--foreground-muted)", lineHeight: 1.75, fontSize: "0.95rem" }}>
                    {project.description}
                  </p>
                  <div style={{ display: "flex", alignItems: "center", gap: "20px", paddingTop: "8px" }}>
                    {/* <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        fontSize: "0.85rem",
                        fontWeight: 600,
                        color: "var(--foreground)",
                        textDecoration: "none",
                        letterSpacing: "0.04em",
                        transition: "color 0.2s",
                      }}
                      onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
                      onMouseLeave={e => (e.currentTarget.style.color = "var(--foreground)")}
                    >
                      <Code size={16} />
                      Source Code
                    </a> */}
                    <a
                      href={project.link}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        fontSize: "0.85rem",
                        fontWeight: 600,
                        color: "var(--foreground)",
                        textDecoration: "none",
                        letterSpacing: "0.04em",
                        transition: "color 0.2s",
                      }}
                      onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
                      onMouseLeave={e => (e.currentTarget.style.color = "var(--foreground)")}
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Other Contributions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div style={{ marginBottom: "16px" }}>
              <span style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.72rem",
                fontWeight: 600,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--accent)",
              }}>
                More Work
              </span>
            </div>
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1.5rem",
              fontWeight: 700,
              color: "var(--foreground)",
              marginBottom: "28px",
            }}>
              Other Contributions
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }} className="contributions-grid">
              {liveProjects.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: "18px 20px",
                    borderRadius: "6px",
                    border: "1px solid var(--border)",
                    background: "var(--card-bg)",
                    transition: "border-color 0.2s, background 0.2s",
                    display: "flex",
                    gap: "12px",
                    alignItems: "flex-start",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = "var(--accent)";
                    e.currentTarget.style.background = "var(--card-bg-alt)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "var(--border)";
                    e.currentTarget.style.background = "var(--card-bg)";
                  }}
                >
                  <span style={{ color: "var(--accent)", fontWeight: 700, fontFamily: "'Playfair Display', serif", flexShrink: 0, marginTop: "2px" }}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p style={{ fontSize: "0.85rem", color: "var(--foreground-muted)", lineHeight: 1.65 }}>{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      <style>{`
        @media (max-width: 1024px) {
          .project-row {
            flex-direction: column !important;
          }
          .project-media {
            width: 100% !important;
            flex: none !important;
          }
        }
        @media (max-width: 768px) {
          .contributions-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 480px) {
          .contributions-grid { grid-template-columns: 1fr !important; }
        }
        @media (min-width: 481px) and (max-width: 768px) {
          .contributions-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </section>
  );
}
