"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";

const experiences = [
  {
    title: "Junior MERN Stack Developer",
    company: "Ekarigar Technologies, Noida",
    period: "1 Year 6 Months",
    description:
      "Contributing to full-stack web development using MongoDB, Express, React, and Node.js. Focused on building scalable and maintainable web solutions.",
    icon: <Briefcase className="w-5 h-5" />,
  },
  {
    title: "6 Months Training",
    company: "Ziion Technology, Mohali",
    period: "6 Months",
    description:
      "Intensive training in MERN stack development, gaining hands-on experience with modern web technologies and industry standards.",
    icon: <GraduationCap className="w-5 h-5" />,
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      style={{ padding: "96px 0", background: "var(--background-alt)" }}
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
              Career Path
              <span style={{ width: "28px", height: "1px", background: "var(--accent)", display: "inline-block" }} />
            </span>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              color: "var(--foreground)",
              letterSpacing: "-0.01em",
            }}>
              Work Experience
            </h2>
            <div style={{ width: "60px", height: "3px", background: "var(--accent)", margin: "16px auto 0", borderRadius: "2px" }} />
          </motion.div>

          {/* Timeline */}
          <div style={{ position: "relative", marginLeft: "16px" }} className="exp-timeline">
            {/* Vertical Line */}
            <div style={{
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
              width: "2px",
              background: "linear-gradient(to bottom, var(--accent), var(--border))",
            }} className="timeline-line-mobile" />

            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                style={{
                  position: "relative",
                  marginBottom: "48px",
                  paddingLeft: "40px",
                }}
              >
                {/* Dot */}
                <div style={{
                  position: "absolute",
                  left: "-19px",
                  top: "16px",
                  width: "38px",
                  height: "38px",
                  borderRadius: "50%",
                  background: "var(--card-bg)",
                  border: "2px solid var(--accent)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--accent)",
                  zIndex: 10,
                }}>
                  {exp.icon}
                </div>

                {/* Card */}
                <div style={{
                  padding: "28px 32px",
                  borderRadius: "8px",
                  background: "var(--card-bg)",
                  border: "1px solid var(--border)",
                  transition: "box-shadow 0.3s ease, transform 0.3s ease, border-color 0.3s ease",
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.boxShadow = "0 16px 40px var(--shadow-color)";
                    e.currentTarget.style.transform = "translateY(-3px)";
                    e.currentTarget.style.borderColor = "var(--accent)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.borderColor = "var(--border)";
                  }}
                >
                  <span style={{
                    display: "inline-block",
                    padding: "3px 12px",
                    borderRadius: "3px",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    background: "var(--tag-bg)",
                    color: "var(--accent)",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    marginBottom: "12px",
                    border: "1px solid var(--accent-light)",
                  }}>
                    {exp.period}
                  </span>
                  <h3 style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "1.4rem",
                    fontWeight: 700,
                    color: "var(--foreground)",
                    marginBottom: "6px",
                  }}>
                    {exp.title}
                  </h3>
                  <p style={{
                    fontSize: "0.9rem",
                    fontWeight: 500,
                    color: "var(--accent)",
                    marginBottom: "12px",
                  }}>
                    {exp.company}
                  </p>
                  <p style={{ color: "var(--foreground-muted)", lineHeight: 1.7 }}>
                    {exp.description}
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
