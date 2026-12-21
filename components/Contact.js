"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Code, ExternalLink, Mail, Phone } from "lucide-react";
import { contactInfo } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

const icons = {
  mail: Mail,
  phone: Phone,
  external: ExternalLink,
  code: Code,
};

const fields = [
  { name: "name", label: "Name", type: "text", placeholder: "Your name", required: true, half: true },
  { name: "email", label: "Email", type: "email", placeholder: "Your email", required: true, half: true },
  { name: "phone", label: "Phone", type: "tel", placeholder: "Your phone number", required: false, half: true },
  { name: "subject", label: "Subject", type: "text", placeholder: "Subject", required: false, half: true },
  { name: "message", label: "Message", type: "textarea", placeholder: "Your message...", required: true },
];

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  website: "",
};

const inputClass =
  "w-full rounded-md border border-[var(--input-border)] bg-[var(--input-bg)] px-4 py-3 text-[0.9rem] text-[var(--foreground)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-light)]";

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status) setStatus(null);
  };

  useEffect(() => {
    if (status?.type !== "success") return;
    const timer = setTimeout(() => setStatus(null), 5000);
    return () => clearTimeout(timer);
  }, [status]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to send message.");
      }

      setForm(INITIAL_FORM);
      setStatus({ type: "success", text: "Message sent! I'll get back to you soon." });
    } catch (err) {
      setStatus({ type: "error", text: err.message || "Something went wrong. Please try again." });
    } finally {
      setSending(false);
    }
  };

  return (
    <footer
      id="contact"
      className="border-t border-[var(--border)] bg-[var(--background)] pt-24"
    >
      <div className="mx-auto max-w-[1100px] px-6">
        <div className="mb-16 grid grid-cols-1 items-start gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionHeading
              align="left"
              label="Get In Touch"
              title="Let's Connect"
              description="I'm currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, I'll try my best to get back to you!"
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {contactInfo.map(({ icon, label, value, href, external }) => {
                const Icon = icons[icon];
                return (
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
                );
              })}
            </div>
          </motion.div>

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

            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {/* Hidden honeypot field for basic spam protection */}
              <input
                type="text"
                name="website"
                value={form.website}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              {fields.map(({ name, label, type, placeholder, required, half }) => (
                <div
                  key={name}
                  className={`flex flex-col gap-2 ${half ? "" : "sm:col-span-2"}`}
                >
                  <label
                    htmlFor={`contact-${name}`}
                    className="text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-[var(--foreground-muted)]"
                  >
                    {label}
                    {!required && (
                      <span className="ml-1.5 font-normal normal-case tracking-normal opacity-75">
                        (optional)
                      </span>
                    )}
                  </label>
                  {type === "textarea" ? (
                    <textarea
                      id={`contact-${name}`}
                      name={name}
                      rows={4}
                      required={required}
                      value={form[name]}
                      onChange={handleChange}
                      placeholder={placeholder}
                      className={`${inputClass} resize-none`}
                    />
                  ) : (
                    <input
                      id={`contact-${name}`}
                      name={name}
                      type={type}
                      required={required}
                      value={form[name]}
                      onChange={handleChange}
                      placeholder={placeholder}
                      className={inputClass}
                    />
                  )}
                </div>
              ))}

              <button
                type="submit"
                disabled={sending}
                className="btn-accent w-full cursor-pointer rounded-md border-0 py-3.5 text-[0.85rem] font-bold uppercase tracking-[0.1em] hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2"
              >
                {sending ? "Sending..." : "Send Message"}
              </button>

              {status && (
                <p
                  role="status"
                  className={`text-center text-xs font-medium sm:col-span-2 ${
                    status.type === "success" ? "status-success" : "status-error"
                  }`}
                >
                  {status.text}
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
