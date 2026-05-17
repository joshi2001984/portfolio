"use client";

import { motion } from "framer-motion";
import { Database, Layout, Server, Smartphone } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: <Layout className="w-6 h-6" />,
    skills: ["React.js", "Next.js", "Tailwind CSS", "Framer Motion", "GSAP", "HTML5/CSS3"],
  },
  {
    title: "Backend Development",
    icon: <Server className="w-6 h-6" />,
    skills: ["Node.js", "Express.js", "RESTful APIs", "Nodemailer"],
  },
  {
    title: "Database & Cloud",
    icon: <Database className="w-6 h-6" />,
    skills: ["MongoDB", "SQL", "Mongoose", "Deployment (Vercel, cPanel)"],
  },
  {
    title: "Mobile & Other",
    icon: <Smartphone className="w-6 h-6" />,
    skills: ["Ionic + Angular", "WordPress", "CodeIgniter"],
  },
];

export default function TechnicalExpertise() {
  return (
    <section
      id="expertise"
      style={{ padding: "96px 0", background: "var(--background)" }}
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
              Skills & Tools
              <span style={{ width: "28px", height: "1px", background: "var(--accent)", display: "inline-block" }} />
            </span>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              color: "var(--foreground)",
              letterSpacing: "-0.01em",
            }}>
              Technical Expertise
            </h2>
            <div style={{ width: "60px", height: "3px", background: "var(--accent)", margin: "16px auto 0", borderRadius: "2px" }} />
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }} className="expertise-grid">
            {skillCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                style={{
                  padding: "32px",
                  borderRadius: "8px",
                  border: "1px solid var(--border)",
                  background: "var(--card-bg)",
                  transition: "box-shadow 0.3s ease, border-color 0.3s ease, transform 0.3s ease",
                  cursor: "default",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.boxShadow = "0 20px 48px var(--shadow-color)";
                  e.currentTarget.style.borderColor = "var(--accent)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "24px" }}>
                  <div
                    style={{
                      padding: "12px",
                      borderRadius: "6px",
                      background: "var(--accent-light)",
                      color: "var(--accent)",
                      flexShrink: 0,
                      transition: "background 0.3s, color 0.3s",
                    }}
                    className="icon-wrapper"
                  >
                    {category.icon}
                  </div>
                  <h3 style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "1.2rem",
                    fontWeight: 600,
                    color: "var(--foreground)",
                  }}>
                    {category.title}
                  </h3>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  {category.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      style={{
                        padding: "6px 14px",
                        borderRadius: "4px",
                        fontSize: "0.82rem",
                        fontWeight: 500,
                        background: "var(--background-alt)",
                        color: "var(--foreground-muted)",
                        border: "1px solid var(--border)",
                        transition: "border-color 0.2s, color 0.2s",
                        cursor: "default",
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.borderColor = "var(--accent)";
                        e.currentTarget.style.color = "var(--accent)";
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.borderColor = "var(--border)";
                        e.currentTarget.style.color = "var(--foreground-muted)";
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .expertise-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
