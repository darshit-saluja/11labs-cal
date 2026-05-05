"use client";

import { motion, useInView, useMotionValue, useSpring, animate } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function useCountUp(target: number, suffix: string, inView: boolean) {
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!inView) return;
    const isDecimal = String(target).includes(".");
    const controls = animate(0, target, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (val) => {
        if (suffix === "M") {
          setDisplay("$" + val.toFixed(1));
        } else if (suffix === "%") {
          setDisplay(Math.round(val) + suffix);
        } else {
          setDisplay(Math.round(val) + " months");
        }
      },
    });
    return controls.stop;
  }, [inView, target, suffix]);

  return display;
}

function StatCard({
  value,
  suffix,
  label,
  delay,
  inView,
}: {
  value: number;
  suffix: string;
  label: string;
  delay: number;
  inView: boolean;
}) {
  const display = useCountUp(value, suffix, inView);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{
        padding: "2.5rem 0",
        borderTop: "1px solid #242420",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-playfair), 'Playfair Display', Georgia, serif",
          fontSize: "clamp(3rem, 6vw, 5rem)",
          fontWeight: 700,
          color: "#f0ede6",
          lineHeight: 1,
          marginBottom: "0.75rem",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {inView ? display : (suffix === "M" ? "$0" : suffix === "%" ? "0%" : "0 months")}
      </div>
      <div
        style={{
          fontFamily: "var(--font-inter), system-ui, sans-serif",
          fontSize: "0.85rem",
          fontWeight: 400,
          color: "#6b6b5e",
          lineHeight: 1.5,
          maxWidth: "220px",
        }}
      >
        {label}
      </div>
    </motion.div>
  );
}

export default function Problem() {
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
        THE PROBLEM
      </motion.div>

      {/* Headline */}
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        style={{
          fontFamily: "var(--font-playfair), 'Playfair Display', Georgia, serif",
          fontSize: "clamp(2.2rem, 4.5vw, 3.75rem)",
          fontWeight: 700,
          color: "#f0ede6",
          lineHeight: 1.1,
          maxWidth: "680px",
          marginBottom: "1.75rem",
        }}
      >
        Every company is investing in AI.{" "}
        <em style={{ fontStyle: "italic", color: "#6b6b5e" }}>
          Most are wasting it.
        </em>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        style={{
          fontFamily: "var(--font-inter), system-ui, sans-serif",
          fontSize: "clamp(0.95rem, 1.3vw, 1.1rem)",
          fontWeight: 300,
          color: "#6b6b5e",
          lineHeight: 1.7,
          maxWidth: "560px",
          marginBottom: "4rem",
        }}
      >
        ChatGPT wrappers. Hallucinating chatbots. Pilots that die in Q3. The
        problem isn&apos;t the technology — it&apos;s that no one diagnosed the right use
        case for your specific operation.
      </motion.p>

      {/* Stats grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "0 3rem",
        }}
      >
        <StatCard value={73} suffix="%" label="of AI pilots never reach production" delay={0.3} inView={inView} />
        <StatCard value={4.2} suffix="M" label="average wasted on misaligned AI tooling per enterprise" delay={0.4} inView={inView} />
        <StatCard value={11} suffix="months" label="average time to realize an AI investment was wrong" delay={0.5} inView={inView} />
      </div>

      {/* Source */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.9 }}
        style={{
          fontFamily: "var(--font-inter), system-ui, sans-serif",
          fontSize: "0.65rem",
          letterSpacing: "0.12em",
          color: "#3a3a34",
          textTransform: "uppercase",
          marginTop: "2rem",
        }}
      >
        Sources: McKinsey, Gartner 2024
      </motion.div>
    </section>
  );
}
