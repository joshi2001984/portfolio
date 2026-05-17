"use client";

import { motion } from "framer-motion";
import { Code, Mail, Phone, ExternalLink } from "lucide-react";

export default function Contact() {
  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      value: "joshimaya984@gmail.com",
      href: "mailto:joshimaya984@gmail.com",
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Phone",
      value: "+91-8569903984",
      href: "tel:+918569903984",
    },
    {
      icon: <ExternalLink className="w-5 h-5" />,
      label: "LinkedIn",
      value: "linkedin.com/in/maya-joshi",
      href: "https://www.linkedin.com/in/maya-joshi-416400254/",
    },
    {
      icon: <Code className="w-5 h-5" />,
      label: "GitHub",
      value: "github.com/joshi2001984",
      href: "https://github.com/joshi2001984",
    },
  ];

  return (
    <footer
      id="contact"
      style={{
        padding: "96px 0 0",
        borderTop: "1px solid var(--border)",
        background: "var(--background)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "start", marginBottom: "64px" }} className="contact-grid">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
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
                gap: "10px",
                marginBottom: "16px",
              }}>
                <span style={{ width: "28px", height: "1px", background: "var(--accent)", display: "inline-block" }} />
                Get In Touch
              </span>
              <h2 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 700,
                color: "var(--foreground)",
                marginBottom: "20px",
                letterSpacing: "-0.01em",
              }}>
                Let&apos;s Connect
              </h2>
              <p style={{ color: "var(--foreground-muted)", lineHeight: 1.75, marginBottom: "48px", maxWidth: "420px" }}>
                I&apos;m currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
              </p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }} className="contact-items">
                {contactInfo.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    target={item.label === "GitHub" || item.label === "LinkedIn" ? "_blank" : undefined}
                    rel={item.label === "GitHub" || item.label === "LinkedIn" ? "noopener noreferrer" : undefined}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "14px",
                      padding: "16px",
                      borderRadius: "8px",
                      border: "1px solid var(--border)",
                      background: "var(--card-bg)",
                      textDecoration: "none",
                      transition: "border-color 0.2s, background 0.2s, transform 0.2s",
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = "var(--accent)";
                      e.currentTarget.style.background = "var(--card-bg-alt)";
                      e.currentTarget.style.transform = "translateY(-2px)";
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = "var(--border)";
                      e.currentTarget.style.background = "var(--card-bg)";
                      e.currentTarget.style.transform = "translateY(0)";
                    }}
                  >
                    <div style={{
                      padding: "10px",
                      borderRadius: "6px",
                      background: "var(--accent-light)",
                      color: "var(--accent)",
                      flexShrink: 0,
                    }}>
                      {item.icon}
                    </div>
                    <div>
                      <p style={{
                        fontSize: "0.68rem",
                        fontWeight: 700,
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        color: "var(--foreground-muted)",
                        marginBottom: "4px",
                      }}>
                        {item.label}
                      </p>
                      <p style={{ color: "var(--foreground)", fontWeight: 500, fontSize: "0.85rem", wordBreak: "break-all" }}>
                        {item.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Right - Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{
                padding: "40px",
                borderRadius: "8px",
                background: "var(--card-bg)",
                border: "1px solid var(--border)",
              }}
            >
              {/* Form header */}
              <div style={{ marginBottom: "28px", paddingBottom: "20px", borderBottom: "1px solid var(--border)" }}>
                <h3 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.3rem",
                  fontWeight: 700,
                  color: "var(--foreground)",
                }}>
                  Send a Message
                </h3>
              </div>
              <form style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }} className="form-row">
                  {[
                    { label: "Name", type: "text", placeholder: "Your name" },
                    { label: "Email", type: "email", placeholder: "Your email" },
                  ].map(({ label, type, placeholder }) => (
                    <div key={label} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <label style={{
                        fontSize: "0.78rem",
                        fontWeight: 600,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "var(--foreground-muted)",
                      }}>
                        {label}
                      </label>
                      <input
                        type={type}
                        placeholder={placeholder}
                        style={{
                          width: "100%",
                          padding: "12px 16px",
                          borderRadius: "6px",
                          border: "1px solid var(--input-border)",
                          background: "var(--input-bg)",
                          color: "var(--foreground)",
                          fontSize: "0.9rem",
                          outline: "none",
                          transition: "border-color 0.2s, box-shadow 0.2s",
                          fontFamily: "'DM Sans', sans-serif",
                        }}
                        onFocus={e => {
                          e.currentTarget.style.borderColor = "var(--accent)";
                          e.currentTarget.style.boxShadow = "0 0 0 3px var(--accent-light)";
                        }}
                        onBlur={e => {
                          e.currentTarget.style.borderColor = "var(--input-border)";
                          e.currentTarget.style.boxShadow = "none";
                        }}
                      />
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <label style={{
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "var(--foreground-muted)",
                  }}>
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="Subject"
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      borderRadius: "6px",
                      border: "1px solid var(--input-border)",
                      background: "var(--input-bg)",
                      color: "var(--foreground)",
                      fontSize: "0.9rem",
                      outline: "none",
                      transition: "border-color 0.2s, box-shadow 0.2s",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                    onFocus={e => {
                      e.currentTarget.style.borderColor = "var(--accent)";
                      e.currentTarget.style.boxShadow = "0 0 0 3px var(--accent-light)";
                    }}
                    onBlur={e => {
                      e.currentTarget.style.borderColor = "var(--input-border)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <label style={{
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "var(--foreground-muted)",
                  }}>
                    Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Your message..."
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      borderRadius: "6px",
                      border: "1px solid var(--input-border)",
                      background: "var(--input-bg)",
                      color: "var(--foreground)",
                      fontSize: "0.9rem",
                      outline: "none",
                      resize: "none",
                      transition: "border-color 0.2s, box-shadow 0.2s",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                    onFocus={e => {
                      e.currentTarget.style.borderColor = "var(--accent)";
                      e.currentTarget.style.boxShadow = "0 0 0 3px var(--accent-light)";
                    }}
                    onBlur={e => {
                      e.currentTarget.style.borderColor = "var(--input-border)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  />
                </div>
                <button
                  type="submit"
                  style={{
                    width: "100%",
                    padding: "14px",
                    background: "var(--accent)",
                    color: "#fff",
                    borderRadius: "6px",
                    border: "none",
                    fontSize: "0.85rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    transition: "background 0.2s, transform 0.15s",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = "var(--accent-hover)";
                    e.currentTarget.style.transform = "translateY(-1px)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = "var(--accent)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>

          {/* Footer bar */}
          <div style={{
            padding: "24px 0",
            borderTop: "1px solid var(--border)",
            textAlign: "center",
          }}>
            <p style={{ fontSize: "0.82rem", color: "var(--foreground-muted)" }}>
              © {new Date().getFullYear()} Maya. Built with Next.js, Tailwind CSS & Framer Motion.
            </p>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 1024px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 640px) {
          .contact-items { grid-template-columns: 1fr !important; }
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
