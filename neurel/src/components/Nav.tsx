"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

const CAL_URL = process.env.NEXT_PUBLIC_CAL_BOOKING_URL!;

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (val) => {
    setScrolled(val > 40);
  });

  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "1.25rem 2.5rem",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        backgroundColor: scrolled ? "rgba(13,13,13,0.85)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(36,36,32,0.6)" : "1px solid transparent",
        transition: "background-color 0.4s ease, backdrop-filter 0.4s ease, border-color 0.4s ease",
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-inter), system-ui, sans-serif",
          fontWeight: 600,
          fontSize: "0.9rem",
          letterSpacing: "0.18em",
          color: "#f0ede6",
          textTransform: "uppercase",
        }}
      >
        NEUREL
      </span>

      <a
        href={CAL_URL}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          fontFamily: "var(--font-inter), system-ui, sans-serif",
          fontSize: "0.8rem",
          fontWeight: 500,
          letterSpacing: "0.08em",
          color: "#6b6b5e",
          background: "none",
          border: "none",
          cursor: "none",
          transition: "color 0.2s ease",
          padding: "0.25rem 0",
          textDecoration: "none",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "#c8d84e")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "#6b6b5e")}
      >
        Book a call →
      </a>
    </motion.nav>
  );
}
