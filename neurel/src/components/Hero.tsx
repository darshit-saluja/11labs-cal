"use client";

import { motion } from "framer-motion";

interface HeroProps {
  onManifestoClick: () => void;
}

const CAL_URL = process.env.NEXT_PUBLIC_CAL_BOOKING_URL!;
const headlineWords1 = ["AI", "transformation,"];
const headlineWords2 = ["without", "the", "layoffs."];

export default function Hero({ onManifestoClick }: HeroProps) {
  return (
    <section
      style={{
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "8rem 2.5rem 4rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background radial glow */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          right: "-10%",
          width: "600px",
          height: "600px",
          background: "radial-gradient(ellipse, rgba(200,216,78,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Label */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        style={{
          fontFamily: "var(--font-inter), system-ui, sans-serif",
          fontSize: "0.7rem",
          fontWeight: 500,
          letterSpacing: "0.2em",
          color: "#6b6b5e",
          textTransform: "uppercase",
          marginBottom: "2rem",
        }}
      >
        B1 / NEUREL // ENTERPRISE AI
      </motion.div>

      {/* Headline */}
      <h1
        style={{
          fontFamily: "var(--font-playfair), 'Playfair Display', Georgia, serif",
          marginBottom: "2rem",
          lineHeight: 0.95,
          maxWidth: "900px",
        }}
      >
        {/* Line 1 — roman */}
        <div style={{ overflow: "hidden", display: "block" }}>
          {headlineWords1.map((word, i) => (
            <motion.span
              key={word}
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 0.85,
                delay: 0.2 + i * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                display: "inline-block",
                fontSize: "clamp(3.5rem, 8vw, 7rem)",
                fontWeight: 800,
                color: "#f0ede6",
                marginRight: "0.3em",
              }}
            >
              {word}
            </motion.span>
          ))}
        </div>

        {/* Line 2 — italic */}
        <div style={{ overflow: "hidden", display: "block" }}>
          {headlineWords2.map((word, i) => (
            <motion.span
              key={word}
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 0.85,
                delay: 0.36 + i * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                display: "inline-block",
                fontSize: "clamp(3.5rem, 8vw, 7rem)",
                fontWeight: 800,
                fontStyle: "italic",
                color: "#f0ede6",
                marginRight: "0.3em",
              }}
            >
              {word}
            </motion.span>
          ))}
        </div>
      </h1>

      {/* Body text */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
        style={{
          fontFamily: "var(--font-inter), system-ui, sans-serif",
          fontSize: "clamp(0.95rem, 1.5vw, 1.15rem)",
          fontWeight: 300,
          color: "#6b6b5e",
          lineHeight: 1.65,
          maxWidth: "520px",
          marginBottom: "2.5rem",
        }}
      >
        We diagnose where AI actually moves the needle in your business — then we
        implement it alongside the team you already trust. No outsourcing. No
        replacement-theater. Just leverage.
      </motion.p>

      {/* CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
        style={{ display: "flex", alignItems: "center", gap: "2rem", flexWrap: "wrap" }}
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
            padding: "0.85rem 1.75rem",
            fontSize: "0.875rem",
            fontWeight: 600,
            fontFamily: "var(--font-inter), system-ui, sans-serif",
            letterSpacing: "0.02em",
            cursor: "none",
            transition: "background 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease",
            boxShadow: "0 0 0 0 rgba(200,216,78,0)",
            textDecoration: "none",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#d6e85e";
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 8px 24px rgba(200,216,78,0.25)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#c8d84e";
            e.currentTarget.style.transform = "none";
            e.currentTarget.style.boxShadow = "0 0 0 0 rgba(200,216,78,0)";
          }}
        >
          Book the diagnostic →
        </a>

        <button
          onClick={onManifestoClick}
          style={{
            background: "none",
            border: "none",
            color: "#f0ede6",
            fontSize: "0.875rem",
            fontWeight: 400,
            fontFamily: "var(--font-inter), system-ui, sans-serif",
            cursor: "none",
            transition: "color 0.2s ease",
            display: "flex",
            alignItems: "center",
            gap: "0.35rem",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#c8d84e")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#f0ede6")}
        >
          Read the manifesto →
        </button>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        style={{
          position: "absolute",
          bottom: "2.5rem",
          left: "2.5rem",
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
        }}
      >
        <div
          style={{
            width: "1px",
            height: "48px",
            background: "linear-gradient(to bottom, transparent, #6b6b5e)",
            animation: "pulse 2s ease-in-out infinite",
          }}
        />
        <span
          style={{
            fontFamily: "var(--font-inter), system-ui, sans-serif",
            fontSize: "0.65rem",
            letterSpacing: "0.2em",
            color: "#6b6b5e",
            textTransform: "uppercase",
            writingMode: "vertical-lr",
            transform: "rotate(180deg)",
          }}
        >
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
