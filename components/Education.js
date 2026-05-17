"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Govt. P.G. College, Ambala",
    period: "2020 - 2023",
    location: "Ambala, Haryana",
    description:
      "Completed undergraduate studies with a focus on computer applications, programming fundamentals, and database management.",
  },
  {
    degree: "Senior Secondary (12th)",
    institution: "BSEH",
    period: "2019 - 2020",
    location: "Haryana, India",
    description: "Completed higher secondary education with a focus on core academic subjects.",
  },
  {
    degree: "Secondary (10th)",
    institution: "BSEH",
    period: "2018 - 2019",
    location: "Haryana, India",
    description: "Completed foundational secondary education.",
  },
];

export default function Education() {
  return (
    <section
      id="education"
      style={{ padding: "96px 0", background: "var(--background)" }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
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
              Academic Background
              <span style={{ width: "28px", height: "1px", background: "var(--accent)", display: "inline-block" }} />
            </span>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              color: "var(--foreground)",
              letterSpacing: "-0.01em",
            }}>
              Education
            </h2>
            <div style={{ width: "60px", height: "3px", background: "var(--accent)", margin: "16px auto 0", borderRadius: "2px" }} />
            <p style={{ color: "var(--foreground-muted)", maxWidth: "500px", margin: "20px auto 0", lineHeight: 1.7 }}>
              My academic background that provided the foundation for my technical career.
            </p>
          </motion.div>

          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                style={{
                  position: "relative",
                  paddingLeft: "28px",
                  borderLeft: `3px solid ${index === 0 ? "var(--accent)" : "var(--border)"}`,
                }}
              >
                {/* Dot */}
                <div style={{
                  position: "absolute",
                  left: "-8px",
                  top: "20px",
                  width: "14px",
                  height: "14px",
                  borderRadius: "50%",
                  background: index === 0 ? "var(--accent)" : "var(--card-bg)",
                  border: `2px solid ${index === 0 ? "var(--accent)" : "var(--border-dark)"}`,
                }} />

                <div style={{
                  padding: "24px 28px",
                  borderRadius: "8px",
                  border: "1px solid var(--border)",
                  background: "var(--card-bg)",
                  transition: "box-shadow 0.2s, border-color 0.2s",
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.boxShadow = "0 8px 32px var(--shadow-color)";
                    e.currentTarget.style.borderColor = "var(--accent)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.borderColor = "var(--border)";
                  }}
                >
                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "12px", marginBottom: "12px" }}>
                    <div>
                      <h3 style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "1.15rem",
                        fontWeight: 700,
                        color: "var(--foreground)",
                        marginBottom: "4px",
                      }}>
                        {edu.degree}
                      </h3>
                      <p style={{ fontWeight: 500, color: "var(--accent)", fontSize: "0.9rem" }}>{edu.institution}</p>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px", alignItems: "flex-end" }}>
                      <span style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "0.8rem", color: "var(--foreground-muted)" }}>
                        <Calendar size={12} />
                        {edu.period}
                      </span>
                      <span style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "0.8rem", color: "var(--foreground-muted)" }}>
                        <MapPin size={12} />
                        {edu.location}
                      </span>
                    </div>
                  </div>
                  <p style={{ color: "var(--foreground-muted)", lineHeight: 1.7, fontSize: "0.9rem" }}>
                    {edu.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
