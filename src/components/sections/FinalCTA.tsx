"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Button from "../ui/Button";
import PitchMarkings from "../decorative/PitchMarkings";
import GradientMesh from "../decorative/GradientMesh";

export default function FinalCTA() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      className="relative py-32 md:py-40 px-6 overflow-hidden"
      style={{ backgroundColor: "var(--bg-deep)" }}
    >
      {/* Background layers */}
      <GradientMesh variant="cta" />
      <PitchMarkings variant="cta" />

      <div className="max-w-[800px] mx-auto text-center relative z-10">
        {/* Headline */}
        <motion.h2
          className="font-[family-name:var(--font-instrument-serif)] text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05] text-text-primary mb-6"
          initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
          animate={isInView ? { opacity: 1, clipPath: "inset(0 0% 0 0)" } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Your game is waiting.
        </motion.h2>

        {/* Subtext */}
        <motion.p
          className="font-[family-name:var(--font-dm-sans)] text-[1.1rem] leading-[1.8] text-text-secondary max-w-[550px] mx-auto mb-10"
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          Join TP Performance and get the coaching support you deserve. Built
          for female footballers, by a female footballer.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.3, delay: 0.6, type: "spring", stiffness: 200, damping: 20 }}
        >
          <Button variant="inverted" size="large" href="#pricing">
            Get Started
          </Button>
          <Button
            variant="secondary"
            size="large"
            href="https://www.instagram.com/tpperformance/"
          >
            Follow @tpperformance
          </Button>
        </motion.div>

        {/* Contact line */}
        <motion.p
          className="font-[family-name:var(--font-jetbrains-mono)] text-[0.8rem] text-text-muted mt-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.4 }}
        >
          Questions? Get in touch &rarr; [email placeholder]
        </motion.p>
      </div>
    </section>
  );
}
