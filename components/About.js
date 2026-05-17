"use client";

import { motion } from "framer-motion";

const skills = {
  Frontend: ["HTML", "CSS", "JavaScript", "React JS", "Next.js", "Tailwind CSS", "Redux", "Bootstrap", "Basic Angular"],
  Backend: ["Node.js", "Express.js", "CodeIgniter", "REST APIs"],
  Database: ["MongoDB", "Mongoose", "SQL", "Sequelize", "Firebase"],
  Tools: ["GitHub", "Sourcetree", "Postman", "WordPress", "Ionic", "Basic Android Studio"],
};

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      id="about"
      style={{ padding: "96px 0", background: "var(--background-alt)" }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ marginBottom: "64px" }}
          >
            {/* Section label */}
            <div style={{ marginBottom: "16px" }}>
              <span style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.72rem",
                fontWeight: 600,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--accent)",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}>
                <span style={{ width: "28px", height: "1px", background: "var(--accent)", display: "inline-block" }} />
                Who I Am
              </span>
            </div>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              color: "var(--foreground)",
              marginBottom: "40px",
              letterSpacing: "-0.01em",
            }}>
              About Me
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px" }} className="about-grid">
              <div style={{ display: "flex", flexDirection: "column", gap: "16px", color: "var(--foreground-muted)", lineHeight: 1.75 }}>
                <p>
                  I am a passionate MERN Stack Developer with a solid foundation in building responsive and interactive web applications. My journey in tech is driven by a desire to create clean code and seamless user experiences.
                </p>
                <p>
                  With expertise in MongoDB, Express.js, React.js, and Node.js, I bridge the gap between frontend aesthetics and backend functionality. I am also proficient in SQL frameworks and mobile development basics.
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <div>
                  <h3 style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.72rem",
                    fontWeight: 600,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "var(--accent)",
                    marginBottom: "16px",
                  }}>
                    Education
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    <div style={{
                      padding: "16px",
                      borderLeft: "3px solid var(--accent)",
                      background: "var(--card-bg)",
                      borderRadius: "0 6px 6px 0",
                    }}>
                      <p style={{ fontWeight: 600, color: "var(--foreground)", fontFamily: "'Playfair Display', serif", fontSize: "0.95rem" }}>Bachelor of Computer Application</p>
                      <p style={{ fontSize: "0.82rem", color: "var(--foreground-muted)", marginTop: "4px" }}>Govt. P.G. College Ambala · 2020–2023</p>
                    </div>
                    <div style={{
                      padding: "16px",
                      borderLeft: "3px solid var(--border-dark)",
                      background: "var(--card-bg)",
                      borderRadius: "0 6px 6px 0",
                    }}>
                      <p style={{ fontWeight: 600, color: "var(--foreground)", fontFamily: "'Playfair Display', serif", fontSize: "0.95rem" }}>Senior Secondary (12th)</p>
                      <p style={{ fontSize: "0.82rem", color: "var(--foreground-muted)", marginTop: "4px" }}>BSEH · 2019–2020</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Technical Skills */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <div style={{ marginBottom: "16px" }}>
              <span style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.72rem",
                fontWeight: 600,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--accent)",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}>
                <span style={{ width: "28px", height: "1px", background: "var(--accent)", display: "inline-block" }} />
                What I Know
              </span>
            </div>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              color: "var(--foreground)",
              marginBottom: "48px",
              letterSpacing: "-0.01em",
            }}>
              Technical Skills
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }} className="skills-grid">
              {Object.entries(skills).map(([category, items]) => (
                <motion.div
                  key={category}
                  variants={itemVariants}
                  style={{
                    padding: "28px",
                    borderRadius: "8px",
                    background: "var(--card-bg)",
                    border: "1px solid var(--border)",
                    transition: "border-color 0.2s, box-shadow 0.2s",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = "var(--accent)";
                    e.currentTarget.style.boxShadow = "0 8px 32px var(--shadow-color)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "var(--border)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <h3 style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    color: "var(--foreground)",
                    marginBottom: "16px",
                    paddingBottom: "12px",
                    borderBottom: "1px solid var(--border)",
                  }}>
                    {category}
                  </h3>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {items.map((item) => (
                      <span
                        key={item}
                        style={{
                          padding: "4px 12px",
                          fontSize: "0.78rem",
                          fontWeight: 500,
                          background: "var(--tag-bg)",
                          color: "var(--tag-text)",
                          border: "1px solid var(--accent-light)",
                          borderRadius: "4px",
                          letterSpacing: "0.02em",
                        }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; }
          .skills-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
