"use client";

import { motion } from "framer-motion";
import { ArrowRight, Code, Mail } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  const previewProjects = [
    { title: "FOODIE", img: "/foodie.png", link: "#projects" },
    { title: "HYVE AI", img: "/hyve.png", link: "#projects" },
    { title: "TRIPO", img: "/tripo.png", link: "#projects" },
  ];

  return (
    <section
      id="home"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        paddingTop: "100px",
        background: "var(--background)",
      }}
    >
      {/* Decorative warm gradient blobs */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none" }}>
        <div
          style={{
            position: "absolute",
            top: "-5%",
            left: "-10%",
            width: "45%",
            height: "50%",
            background: "radial-gradient(circle, rgba(200,135,58,0.12) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-5%",
            right: "-10%",
            width: "45%",
            height: "50%",
            background: "radial-gradient(circle, rgba(200,135,58,0.08) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        {/* Subtle grain texture overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E")`,
            opacity: 0.4,
          }}
        />
      </div>

      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 24px",
          position: "relative",
          zIndex: 1,
          width: "100%",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "64px",
            alignItems: "center",
          }}
          className="hero-grid"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Label */}
            <div style={{ marginBottom: "24px" }}>
              <span
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "var(--accent)",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <span
                  style={{
                    width: "32px",
                    height: "1px",
                    background: "var(--accent)",
                    display: "inline-block",
                  }}
                />
                MERN Stack Developer
              </span>
            </div>

            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2.4rem, 5vw, 4.5rem)",
                fontWeight: 700,
                lineHeight: 1.1,
                color: "var(--foreground)",
                marginBottom: "24px",
                letterSpacing: "-0.01em",
              }}
            >
              Crafting{" "}
              <span
                style={{
                  color: "var(--accent)",
                  fontStyle: "italic",
                }}
              >
                modern
              </span>{" "}
              digital experiences.
            </h1>

            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "1.05rem",
                color: "var(--foreground-muted)",
                lineHeight: 1.75,
                marginBottom: "40px",
                maxWidth: "520px",
              }}
            >
              Hi, I&apos;m{" "}
              <span style={{ color: "var(--foreground)", fontWeight: 600 }}>Maya</span>. I
              specialize in building clean, responsive, and user-friendly web applications
              using MongoDB, Express.js, React.js, and Node.js.
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "16px",
              }}
            >
              <a
                href="#projects"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "14px 32px",
                  background: "var(--accent)",
                  color: "#fff",
                  borderRadius: "4px",
                  fontWeight: 600,
                  fontSize: "0.85rem",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  transition: "background 0.2s, transform 0.2s",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = "var(--accent-hover)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = "var(--accent)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
                className="group"
              >
                View My Work
                <ArrowRight size={16} />
              </a>

              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <a
                  href="https://github.com/joshi2001984"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    padding: "14px",
                    borderRadius: "4px",
                    border: "1px solid var(--border-dark)",
                    color: "var(--foreground-muted)",
                    background: "var(--card-bg)",
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "border-color 0.2s, color 0.2s, background 0.2s",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = "var(--accent)";
                    e.currentTarget.style.color = "var(--accent)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "var(--border-dark)";
                    e.currentTarget.style.color = "var(--foreground-muted)";
                  }}
                  aria-label="GitHub"
                >
                  <Code size={18} />
                </a>
                <a
                  href="mailto:joshimaya984@gmail.com"
                  style={{
                    padding: "14px",
                    borderRadius: "4px",
                    border: "1px solid var(--border-dark)",
                    color: "var(--foreground-muted)",
                    background: "var(--card-bg)",
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "border-color 0.2s, color 0.2s",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = "var(--accent)";
                    e.currentTarget.style.color = "var(--accent)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "var(--border-dark)";
                    e.currentTarget.style.color = "var(--foreground-muted)";
                  }}
                  aria-label="Email"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Project Preview Grid */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}
            className="hero-projects hidden lg:grid"
          >
            {previewProjects.map((project, idx) => (
              <a
                key={idx}
                href={project.link}
                style={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: "8px",
                  border: "1px solid var(--border)",
                  background: "var(--card-bg-alt)",
                  aspectRatio: idx === 0 ? "21/9" : "4/3",
                  gridColumn: idx === 0 ? "span 2" : "span 1",
                  display: "block",
                  textDecoration: "none",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
                className="group"
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "scale(1.02)";
                  e.currentTarget.style.boxShadow = "0 20px 48px var(--shadow-color)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    padding: "24px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                    background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)",
                    opacity: 0,
                    transition: "opacity 0.3s",
                    zIndex: 10,
                  }}
                  className="overlay"
                >
                  <h3 style={{ color: "#fff", fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.1rem" }}>{project.title}</h3>
                  <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.8rem", marginTop: "4px" }}>View Project →</p>
                </div>
                <Image
                  src={project.img}
                  alt={project.title}
                  fill
                  style={{ objectFit: "cover", opacity: 0.35, transition: "opacity 0.4s, transform 0.5s" }}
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
        style={{
          position: "absolute",
          bottom: "40px",
          left: "50%",
          transform: "translateX(-50%)",
        }}
        className="animate-bounce hidden md:block"
      >
        <div
          style={{
            width: "24px",
            height: "40px",
            borderRadius: "12px",
            border: "2px solid var(--border-dark)",
            display: "flex",
            justifyContent: "center",
            padding: "6px",
          }}
        >
          <div
            style={{
              width: "4px",
              height: "8px",
              borderRadius: "2px",
              background: "var(--accent)",
            }}
          />
        </div>
      </motion.div>

      <style>{`
        .hero-grid {
          grid-template-columns: 1fr 1fr;
        }
        @media (max-width: 1024px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
          }
          .hero-projects {
            display: none !important;
          }
        }
        a:hover .overlay {
          opacity: 1 !important;
        }
      `}</style>
    </section>
  );
}
