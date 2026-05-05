"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      id="manifesto"
      ref={ref}
      style={{
        backgroundColor: "#141414",
        borderTop: "1px solid #242420",
        borderBottom: "1px solid #242420",
        padding: "8rem 2.5rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative accent line */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={inView ? { scaleY: 1 } : {}}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "absolute",
          left: 0,
          top: "10%",
          bottom: "10%",
          width: "2px",
          backgroundColor: "#c8d84e",
          transformOrigin: "top",
        }}
      />

      <div style={{ maxWidth: "1100px", margin: "0 auto", paddingLeft: "2rem" }}>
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
            marginBottom: "3rem",
          }}
        >
          OUR PHILOSOPHY
        </motion.div>

        {/* Main quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "var(--font-playfair), 'Playfair Display', Georgia, serif",
            fontSize: "clamp(2rem, 4vw, 3.5rem)",
            fontWeight: 600,
            fontStyle: "italic",
            color: "#f0ede6",
            lineHeight: 1.2,
            maxWidth: "820px",
            marginBottom: "3rem",
          }}
        >
          &ldquo;The best AI strategy keeps your people — and makes them{" "}
          <span
            style={{
              color: "#c8d84e",
              textDecoration: "underline",
              textDecorationColor: "rgba(200,216,78,0.4)",
              textUnderlineOffset: "6px",
            }}
          >
            ten times more effective.
          </span>
          &rdquo;
        </motion.blockquote>

        {/* Body */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2rem",
            maxWidth: "820px",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-inter), system-ui, sans-serif",
              fontSize: "clamp(0.9rem, 1.2vw, 1.05rem)",
              fontWeight: 300,
              color: "#6b6b5e",
              lineHeight: 1.75,
            }}
          >
            Replacement-theater is the lazy pitch. We take the opposite
            position: AI works best when it&apos;s woven into the workflows
            your team already owns.
          </p>
          <p
            style={{
              fontFamily: "var(--font-inter), system-ui, sans-serif",
              fontSize: "clamp(0.9rem, 1.2vw, 1.05rem)",
              fontWeight: 300,
              color: "#6b6b5e",
              lineHeight: 1.75,
            }}
          >
            We build the automations. Your team runs them. The{" "}
            <span className="accent-underline" style={{ color: "#f0ede6" }}>
              leverage
            </span>{" "}
            compounds.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
