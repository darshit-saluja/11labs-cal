"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const CAL_URL = process.env.NEXT_PUBLIC_CAL_BOOKING_URL!;

export default function FinalCTA() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      ref={ref}
      style={{
        padding: "10rem 2.5rem",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background radial glow */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "800px",
          height: "800px",
          background: "radial-gradient(ellipse, rgba(200,216,78,0.05) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />

      {/* Large background text */}
      <motion.div
        initial={{ opacity: 0, scale: 1.08 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontFamily: "var(--font-playfair), 'Playfair Display', Georgia, serif",
          fontSize: "clamp(8rem, 18vw, 16rem)",
          fontWeight: 900,
          fontStyle: "italic",
          color: "rgba(240,237,230,0.02)",
          lineHeight: 1,
          whiteSpace: "nowrap",
          pointerEvents: "none",
          userSelect: "none",
        }}
      >
        leverage
      </motion.div>

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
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
          GET STARTED
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "var(--font-playfair), 'Playfair Display', Georgia, serif",
            fontSize: "clamp(3rem, 7vw, 6rem)",
            fontWeight: 700,
            fontStyle: "italic",
            color: "#f0ede6",
            lineHeight: 1.05,
            marginBottom: "1.5rem",
          }}
        >
          Find your leverage.
        </motion.h2>

        {/* Body */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "var(--font-inter), system-ui, sans-serif",
            fontSize: "clamp(0.95rem, 1.3vw, 1.1rem)",
            fontWeight: 300,
            color: "#6b6b5e",
            lineHeight: 1.7,
            maxWidth: "500px",
            margin: "0 auto 3rem",
          }}
        >
          Start with a 30-minute Business Audit. We&apos;ll show you exactly where AI
          moves the needle for your operation — or we&apos;ll tell you it doesn&apos;t.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1.25rem" }}
        >
          <a
            href={CAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              background: "#c8d84e",
              color: "#0d0d0d",
              border: "none",
              borderRadius: "100px",
              padding: "1.1rem 2.5rem",
              fontSize: "1rem",
              fontWeight: 600,
              fontFamily: "var(--font-inter), system-ui, sans-serif",
              letterSpacing: "0.02em",
              cursor: "none",
              transition: "background 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease",
              textDecoration: "none",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#d6e85e";
              e.currentTarget.style.transform = "translateY(-3px) scale(1.02)";
              e.currentTarget.style.boxShadow = "0 12px 40px rgba(200,216,78,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#c8d84e";
              e.currentTarget.style.transform = "none";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            Book the Business Audit →
          </a>

          <span
            style={{
              fontFamily: "var(--font-inter), system-ui, sans-serif",
              fontSize: "0.78rem",
              fontWeight: 400,
              color: "#3a3a34",
              letterSpacing: "0.04em",
            }}
          >
            No sales pitch. No commitment. Just clarity.
          </span>
        </motion.div>
      </div>
    </section>
  );
}
