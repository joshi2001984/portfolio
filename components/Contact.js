"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Code, ExternalLink, Mail, Phone } from "lucide-react";

const EMAIL = "joshimaya984@gmail.com";

const contactInfo = [
  { icon: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: Phone, label: "Phone", value: "+91-8569903984", href: "tel:+918569903984" },
  {
    icon: ExternalLink,
    label: "LinkedIn",
    value: "linkedin.com/in/maya-joshi",
    href: "https://www.linkedin.com/in/maya-joshi-416400254/",
    external: true,
  },
  {
    icon: Code,
    label: "GitHub",
    value: "github.com/joshi2001984",
    href: "https://github.com/joshi2001984",
    external: true,
  },
];

const inputClass =
  "w-full rounded-md border border-[var(--input-border)] bg-[var(--input-bg)] px-4 py-3 text-[0.9rem] text-[var(--foreground)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-light)]";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      form.subject.trim() || `Portfolio inquiry from ${form.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setStatus("Opening your email app with your message pre-filled.");
  };

  return (
    <footer
      id="contact"
      className="border-t border-[var(--border)] bg-[var(--background)] pt-24"
    >
      <div className="mx-auto max-w-[1100px] px-6">
        <div className="mb-16 grid grid-cols-1 items-start gap-16 lg:grid-cols-2">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label mb-4">
              <span className="inline-block h-px w-7 bg-[var(--accent)]" />
              Get In Touch
            </span>
            <h2 className="mb-5 font-serif text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.01em] text-[var(--foreground)]">
              Let&apos;s Connect
            </h2>
            <p className="mb-12 max-w-[420px] leading-[1.75] text-[var(--foreground-muted)]">
              I&apos;m currently open to new opportunities and collaborations.
              Whether you have a question or just want to say hi, I&apos;ll try
              my best to get back to you!
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {contactInfo.map(({ icon: Icon, label, value, href, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="card-surface flex items-start gap-3.5 p-4 no-underline hover:-translate-y-0.5 hover:bg-[var(--card-bg-alt)]"
                >
                  <div className="shrink-0 rounded-md bg-[var(--accent-light)] p-2.5 text-[var(--accent)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="mb-1 text-[0.68rem] font-bold uppercase tracking-[0.15em] text-[var(--foreground-muted)]">
                      {label}
                    </p>
                    <p className="break-all text-[0.85rem] font-medium text-[var(--foreground)]">
                      {value}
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
            className="rounded-lg border border-[var(--border)] bg-[var(--card-bg)] p-8 sm:p-10"
          >
            <div className="mb-7 border-b border-[var(--border)] pb-5">
              <h3 className="font-serif text-[1.3rem] font-bold text-[var(--foreground)]">
                Send a Message
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-name"
                    className="text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-[var(--foreground-muted)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-email"
                    className="text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-[var(--foreground-muted)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Your email"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-subject"
                  className="text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-[var(--foreground-muted)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-message"
                  className="text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-[var(--foreground-muted)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Your message..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="btn-accent w-full cursor-pointer rounded-md border-0 py-3.5 text-[0.85rem] font-bold uppercase tracking-[0.1em] hover:-translate-y-0.5"
              >
                Send Message
              </button>

              {status && (
                <p className="text-center text-xs text-[var(--foreground-muted)]" role="status">
                  {status}
                </p>
              )}
            </form>
          </motion.div>
        </div>

        <div className="border-t border-[var(--border)] py-6 text-center">
          <p className="text-[0.82rem] text-[var(--foreground-muted)]">
            © 2026 Maya. Built with Next.js, Tailwind CSS &amp; Framer Motion.
          </p>
        </div>
      </div>
    </footer>
  );
}
