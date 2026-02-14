"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const testimonials = [
  {
    quote: "[Testimonial coming soon — collecting from players]",
    name: "[Player Name]",
    details: "Midfielder • [Club Name] • Tier 4",
  },
  {
    quote: "[Testimonial coming soon — collecting from players]",
    name: "[Player Name]",
    details: "Centre-back • [Club Name] • Tier 3",
  },
  {
    quote: "[Testimonial coming soon — collecting from players]",
    name: "[Player Name]",
    details: "Striker • [Club Name] • Tier 5",
  },
];

export default function Testimonials() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      className="relative py-32 md:py-40 px-6"
      style={{ backgroundColor: "var(--bg-secondary)" }}
    >
      <div className="max-w-[1100px] mx-auto">
        {/* Label */}
        <motion.span
          className="font-[family-name:var(--font-jetbrains-mono)] text-accent-primary text-[0.75rem] uppercase tracking-[0.2em] block mb-6 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4 }}
        >
          From the Players
        </motion.span>

        {/* Headline */}
        <motion.h2
          className="font-[family-name:var(--font-syne)] font-bold text-[clamp(2rem,5vw,3rem)] leading-[1.1] text-text-primary text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Don&apos;t just take our word for it.
        </motion.h2>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              className={`bg-bg-card rounded-[20px] p-8 border border-[var(--border)] relative ${
                i === 1 ? "md:-mt-4" : ""
              }`}
              initial={{ opacity: 0, y: 30, rotate: 1 }}
              animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.5, ease: "easeOut" }}
              whileHover={{ scale: 1.02, y: -4 }}
            >
              {/* Decorative quote mark */}
              <span className="absolute top-4 left-6 font-[family-name:var(--font-instrument-serif)] text-[4rem] text-accent-primary/10 leading-none select-none">
                &ldquo;
              </span>

              <p className="font-[family-name:var(--font-dm-sans)] text-text-primary text-[1.05rem] leading-[1.7] italic mb-6 mt-6 relative z-10">
                {testimonial.quote}
              </p>

              <div>
                <p className="font-[family-name:var(--font-outfit)] font-semibold text-text-primary">
                  {testimonial.name}
                </p>
                <p className="font-[family-name:var(--font-jetbrains-mono)] text-[0.75rem] text-text-secondary">
                  {testimonial.details}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust metrics */}
        <motion.div
          className="flex flex-wrap justify-center gap-8 mt-16"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.4 }}
        >
          {["[XX]+ Players", "[X] Programmes Delivered", "[X]-Star Average Rating"].map(
            (metric) => (
              <span
                key={metric}
                className="font-[family-name:var(--font-jetbrains-mono)] text-[0.8rem] text-text-muted"
              >
                {metric}
              </span>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
}
