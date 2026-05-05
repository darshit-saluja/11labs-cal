"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    num: "01",
    title: "The Diagnostic",
    body: "A 45-minute audit call. We map your current operations and pinpoint where AI creates real ROI — not just novelty. No pitch, no upsell. Just diagnosis.",
    tag: "Audit Call",
  },
  {
    num: "02",
    title: "The Discovery",
    body: "A deep-dive session with your team. We identify the 2–3 automations that move the biggest needles: time saved, errors eliminated, revenue unlocked.",
    tag: "Deep Dive",
  },
  {
    num: "03",
    title: "The Build",
    body: "We build alongside your team, not instead of them. Custom automations, documented handoffs, zero vendor lock-in. You own everything we make.",
    tag: "Custom Build",
  },
];

export default function Process() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      ref={ref}
      style={{
        padding: "8rem 2.5rem",
        maxWidth: "1200px",
        margin: "0 auto",
      }}
    >
      {/* Label */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{
          fontFamily: "var(--font-inter), system-ui, sans-serif",
          fontSize: "0.7rem",
          fontWeight: 500,
          letterSpacing: "0.2em",
          color: "#c8d84e",
          textTransform: "uppercase",
          marginBottom: "2rem",
        }}
      >
        THE PROCESS
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        style={{
          fontFamily: "var(--font-playfair), 'Playfair Display', Georgia, serif",
          fontSize: "clamp(2.2rem, 4vw, 3.5rem)",
          fontWeight: 700,
          color: "#f0ede6",
          lineHeight: 1.1,
          marginBottom: "5rem",
          maxWidth: "600px",
        }}
      >
        Three engagements.{" "}
        <em style={{ fontStyle: "italic", color: "#6b6b5e" }}>
          Compounding clarity.
        </em>
      </motion.h2>

      {/* Steps */}
      <div style={{ position: "relative" }}>
        {/* Connecting vertical line */}
        <motion.div
          initial={{ scaleY: 0 }}
          animate={inView ? { scaleY: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: "absolute",
            left: "calc(3.5rem - 1px)",
            top: "3.5rem",
            bottom: "3.5rem",
            width: "1px",
            backgroundColor: "#242420",
            transformOrigin: "top",
          }}
        />

        {steps.map((step, i) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, x: -32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
            style={{
              display: "grid",
              gridTemplateColumns: "7rem 1fr",
              gap: "0 3rem",
              padding: "3rem 0",
              borderBottom: i < steps.length - 1 ? "1px solid #1a1a17" : "none",
            }}
          >
            {/* Number bubble */}
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: "0.1rem" }}>
              <div
                style={{
                  width: "3rem",
                  height: "3rem",
                  border: "1px solid #242420",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "#0d0d0d",
                  zIndex: 1,
                  position: "relative",
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-inter), system-ui, sans-serif",
                    fontSize: "0.7rem",
                    fontWeight: 500,
                    letterSpacing: "0.1em",
                    color: "#c8d84e",
                  }}
                >
                  {step.num}
                </span>
              </div>
            </div>

            {/* Content */}
            <div>
              <div
                style={{
                  fontFamily: "var(--font-inter), system-ui, sans-serif",
                  fontSize: "0.65rem",
                  fontWeight: 500,
                  letterSpacing: "0.18em",
                  color: "#3a3a34",
                  textTransform: "uppercase",
                  marginBottom: "0.6rem",
                }}
              >
                {step.tag}
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-playfair), 'Playfair Display', Georgia, serif",
                  fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
                  fontWeight: 700,
                  color: "#f0ede6",
                  marginBottom: "1rem",
                  lineHeight: 1.2,
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-inter), system-ui, sans-serif",
                  fontSize: "clamp(0.9rem, 1.2vw, 1rem)",
                  fontWeight: 300,
                  color: "#6b6b5e",
                  lineHeight: 1.7,
                  maxWidth: "480px",
                }}
              >
                {step.body}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
