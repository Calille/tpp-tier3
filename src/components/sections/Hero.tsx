"use client";

import { motion } from "framer-motion";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import PitchMarkings from "../decorative/PitchMarkings";
import GradientMesh from "../decorative/GradientMesh";
import CursorGlow from "../decorative/CursorGlow";

const words = ["Train", "like", "the", "player", "you", "want", "to", "be."];

export default function Hero() {
  return (
    <section className="relative min-h-[110vh] flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Background layers */}
      <GradientMesh variant="hero" />
      <PitchMarkings variant="hero" />
      <CursorGlow />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-[900px] mx-auto">
        {/* Badge */}
        <Badge>Women&apos;s Football S&amp;C</Badge>

        {/* Headline */}
        <h1 className="mt-8 mb-6">
          <span className="block font-[family-name:var(--font-instrument-serif)] font-normal text-[clamp(3.2rem,9vw,7rem)] leading-[0.9] tracking-[-0.02em]">
            {words.map((word, i) => (
              <span key={i} className="inline-block overflow-hidden mr-[0.3em] last:mr-0">
                <motion.span
                  className={`inline-block ${
                    word === "player" ? "text-accent-primary" : "text-text-primary"
                  }`}
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 0.5,
                    delay: 0.5 + i * 0.1,
                    ease: [0.33, 1, 0.68, 1],
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </span>
        </h1>

        {/* Subheadline */}
        <motion.p
          className="font-[family-name:var(--font-dm-sans)] text-[1.15rem] leading-[1.8] text-text-secondary max-w-[540px]"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 1.0 }}
        >
          The strength, conditioning &amp; wellness platform built for female
          footballers at grassroots and semi-pro level. Expert-led.
          Science-backed. Designed around you.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row items-center gap-5 mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 1.2, type: "spring", stiffness: 200, damping: 20 }}
        >
          <Button variant="primary" size="large" href="#pricing">
            Start Your Journey
          </Button>
          <Button variant="secondary" size="large" href="#how-it-works">
            Watch How It Works
          </Button>
        </motion.div>

        {/* Small text */}
        <motion.p
          className="mt-6 font-[family-name:var(--font-jetbrains-mono)] text-[0.75rem] text-text-muted flex items-center gap-2 flex-wrap justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 1.4 }}
        >
          <span>Affordable</span>
          <span className="w-1 h-1 rounded-full bg-accent-primary" />
          <span>Flexible</span>
          <span className="w-1 h-1 rounded-full bg-accent-primary" />
          <span>Fits around work, school &amp; uni</span>
        </motion.p>
      </div>

      {/* Trust strip marquee */}
      <motion.div
        className="absolute bottom-8 left-0 right-0 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 1.6, duration: 0.4 }}
      >
        <div className="marquee-track whitespace-nowrap">
          <span className="font-[family-name:var(--font-jetbrains-mono)] text-[0.65rem] text-text-muted tracking-[0.15em] uppercase">
            Built on Sports Science &nbsp;&bull;&nbsp; Designed for Female
            Physiology &nbsp;&bull;&nbsp; From Grassroots to Semi-Pro
            &nbsp;&bull;&nbsp; Built on Sports Science &nbsp;&bull;&nbsp;
            Designed for Female Physiology &nbsp;&bull;&nbsp; From Grassroots
            to Semi-Pro &nbsp;&bull;&nbsp; Built on Sports Science
            &nbsp;&bull;&nbsp; Designed for Female Physiology
            &nbsp;&bull;&nbsp; From Grassroots to Semi-Pro &nbsp;&bull;&nbsp;
          </span>
        </div>
      </motion.div>
    </section>
  );
}
