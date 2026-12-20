"use client";

import { motion } from "framer-motion";

export default function SectionHeading({
  label,
  title,
  description,
  align = "center",
}) {
  const centered = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={centered ? "mb-16 text-center" : "mb-10"}
    >
      <span className={`section-label mb-4 ${centered ? "justify-center" : ""}`}>
        <span className="inline-block h-px w-7 bg-[var(--accent)]" />
        {label}
        {centered && <span className="inline-block h-px w-7 bg-[var(--accent)]" />}
      </span>

      <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.01em] text-[var(--foreground)]">
        {title}
      </h2>

      {centered && (
        <div className="mx-auto mt-4 h-[3px] w-[60px] rounded-sm bg-[var(--accent)]" />
      )}

      {description && (
        <p
          className={`mt-5 leading-[1.7] text-[var(--foreground-muted)] ${
            centered ? "mx-auto max-w-[500px]" : "max-w-[560px]"
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
