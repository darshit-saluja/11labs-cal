"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const cases = [
  {
    metric: "23 hrs/week",
    tag: "E-COMMERCE",
    headline: "Saved 23 hours per week",
    body: "Automated order exception handling for an ops team drowning in manual reviews. Same headcount, four times the throughput.",
  },
  {
    metric: "$340K",
    tag: "FINANCIAL SERVICES",
    headline: "$340K recovered in 90 days",
    body: "AI flagged billing errors that humans had missed for years. The system paid for itself in the first month.",
  },
  {
    metric: "4× faster",
    tag: "SAAS",
    headline: "Onboarded 4× faster",
    body: "Automated client setup across 6 internal tools. New accounts go live in hours instead of days — without adding headcount.",
  },
];

export default function SocialProof() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      ref={ref}
      style={{
        backgroundColor: "#141414",
        borderTop: "1px solid #242420",
        padding: "8rem 2.5rem",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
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
          RESULTS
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
            marginBottom: "4rem",
          }}
        >
          Outcomes, <em style={{ fontStyle: "italic", color: "#6b6b5e" }}>not outputs.</em>
        </motion.h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {cases.map((c, i) => (
            <motion.div
              key={c.metric}
              initial={{ opacity: 0, y: 32, scale: 0.97 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="card-glow"
              style={{
                backgroundColor: "#0d0d0d",
                border: "1px solid #242420",
                borderRadius: "4px",
                padding: "2.5rem",
                transition: "box-shadow 0.3s ease, border-color 0.3s ease",
                cursor: "default",
              }}
              whileHover={{ y: -4 }}
            >
              {/* Metric headline */}
              <div
                style={{
                  fontFamily: "var(--font-playfair), 'Playfair Display', Georgia, serif",
                  fontSize: "clamp(2rem, 3.5vw, 2.75rem)",
                  fontWeight: 700,
                  color: "#c8d84e",
                  lineHeight: 1,
                  marginBottom: "0.5rem",
                }}
              >
                {c.metric}
              </div>

              {/* Tag */}
              <div
                style={{
                  fontFamily: "var(--font-inter), system-ui, sans-serif",
                  fontSize: "0.62rem",
                  fontWeight: 500,
                  letterSpacing: "0.2em",
                  color: "#3a3a34",
                  textTransform: "uppercase",
                  marginBottom: "1.25rem",
                  paddingBottom: "1.25rem",
                  borderBottom: "1px solid #242420",
                }}
              >
                {c.tag}
              </div>

              {/* Headline */}
              <div
                style={{
                  fontFamily: "var(--font-inter), system-ui, sans-serif",
                  fontSize: "0.95rem",
                  fontWeight: 500,
                  color: "#f0ede6",
                  marginBottom: "0.75rem",
                  lineHeight: 1.4,
                }}
              >
                {c.headline}
              </div>

              {/* Body */}
              <p
                style={{
                  fontFamily: "var(--font-inter), system-ui, sans-serif",
                  fontSize: "0.875rem",
                  fontWeight: 300,
                  color: "#6b6b5e",
                  lineHeight: 1.65,
                }}
              >
                {c.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
