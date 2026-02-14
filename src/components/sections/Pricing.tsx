"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import PricingCard from "../ui/PricingCard";

const plans = [
  {
    name: "Starter",
    price: "£XX/mo",
    features: [
      "Core S&C programmes",
      "Nutrition fundamentals",
      "Mobile platform access",
      "Session logging",
    ],
    featured: false,
  },
  {
    name: "Pro",
    price: "£XX/mo",
    features: [
      "Everything in Starter",
      "Personalised programming",
      "Injury prevention protocols",
      "Direct coach messaging",
      "Cycle-aware adjustments",
    ],
    featured: true,
  },
  {
    name: "Elite",
    price: "£XX/mo",
    features: [
      "Everything in Pro",
      "1-to-1 video sessions with Teighlor",
      "Match preparation plans",
      "Priority support",
      "Custom programme adjustments",
    ],
    featured: false,
  },
];

export default function Pricing() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="relative py-32 md:py-40 px-6"
      style={{ backgroundColor: "var(--bg-primary)" }}
    >
      <div className="max-w-[1100px] mx-auto">
        {/* Label */}
        <motion.span
          className="font-[family-name:var(--font-jetbrains-mono)] text-accent-primary text-[0.75rem] uppercase tracking-[0.2em] block mb-6 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4 }}
        >
          Pricing
        </motion.span>

        {/* Headline */}
        <motion.h2
          className="font-[family-name:var(--font-syne)] font-bold text-[clamp(2rem,5vw,3rem)] leading-[1.1] text-text-primary text-center mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Invest in your game.
        </motion.h2>

        {/* Subtext */}
        <motion.p
          className="font-[family-name:var(--font-dm-sans)] text-[1.05rem] leading-[1.8] text-text-secondary text-center max-w-[600px] mx-auto mb-16"
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Quality coaching shouldn&apos;t be reserved for the elite. Every plan
          is designed to be affordable and flexible — built to fit around work,
          school, and uni.
        </motion.p>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-start max-w-[1000px] mx-auto">
          {plans.map((plan, i) => (
            <PricingCard key={plan.name} {...plan} index={i} />
          ))}
        </div>

        {/* Below cards */}
        <motion.p
          className="font-[family-name:var(--font-jetbrains-mono)] text-[0.8rem] text-text-muted text-center mt-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.4 }}
        >
          No contracts. Cancel anytime. All plans include a 7-day free trial.
        </motion.p>
      </div>
    </section>
  );
}
