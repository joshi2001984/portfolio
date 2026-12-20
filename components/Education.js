"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import SectionHeading from "./SectionHeading";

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
    description:
      "Completed higher secondary education with a focus on core academic subjects.",
  },
  {
    degree: "Secondary (10th)",
    institution: "BSEH",
    period: "2018 - 2019",
    location: "Haryana, India",
    description: "Completed foundational secondary education.",
  },
];

function TimelineDot({ progress, threshold }) {
  const fillScale = useTransform(
    progress,
    [Math.max(0, threshold - 0.04), threshold + 0.02],
    [0, 1]
  );

  return (
    <span className="absolute top-5 -left-8 z-10 flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 border-[var(--border-dark)] bg-[var(--card-bg)]">
      <motion.span
        style={{ scale: fillScale, opacity: fillScale }}
        className="h-full w-full rounded-full bg-[var(--accent)] ring-2 ring-[var(--accent)]"
      />
    </span>
  );
}

export default function Education() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 55%"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="education" className="bg-[var(--background)] py-24">
      <div className="mx-auto max-w-[900px] px-6">
        <SectionHeading
          label="Academic Background"
          title="Education"
          description="My academic background that provided the foundation for my technical career."
        />

        <div ref={timelineRef} className="relative flex flex-col gap-6 pl-8">
          {/* Continuous background track + scroll-driven amber fill */}
          <div
            className="pointer-events-none absolute top-0 bottom-0 left-[6px] w-[3px] overflow-hidden rounded-full bg-[var(--border)]"
            aria-hidden="true"
          >
            <motion.div
              style={{ scaleY: lineScale, originY: 0 }}
              className="h-full w-full bg-[var(--accent)]"
            />
          </div>

          {education.map((edu, index) => {
            const threshold = index / education.length + 0.06;

            return (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <TimelineDot progress={lineScale} threshold={threshold} />

                <div className="card-surface px-7 py-6">
                  <div className="mb-3 flex flex-wrap justify-between gap-3">
                    <div>
                      <h3 className="mb-1 font-serif text-[1.15rem] font-bold text-[var(--foreground)]">
                        {edu.degree}
                      </h3>
                      <p className="text-[0.9rem] font-medium text-[var(--accent)]">
                        {edu.institution}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1 text-[0.8rem] text-[var(--foreground-muted)] sm:items-end">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={12} />
                        {edu.period}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={12} />
                        {edu.location}
                      </span>
                    </div>
                  </div>
                  <p className="text-[0.9rem] leading-[1.7] text-[var(--foreground-muted)]">
                    {edu.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
