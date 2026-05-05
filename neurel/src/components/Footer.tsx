"use client";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid #242420",
        padding: "2rem 2.5rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "1rem",
        backgroundColor: "#141414",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-inter), system-ui, sans-serif",
          fontSize: "0.75rem",
          fontWeight: 500,
          letterSpacing: "0.14em",
          color: "#3a3a34",
          textTransform: "uppercase",
        }}
      >
        NEUREL © 2025
      </div>

      <div
        style={{
          fontFamily: "var(--font-inter), system-ui, sans-serif",
          fontSize: "0.75rem",
          fontWeight: 400,
          color: "#3a3a34",
          fontStyle: "italic",
          letterSpacing: "0.04em",
        }}
      >
        Enterprise AI. Without the theater.
      </div>

      <a
        href="mailto:ayannnnnnn.2008@gmail.com"
        style={{
          fontFamily: "var(--font-inter), system-ui, sans-serif",
          fontSize: "0.75rem",
          fontWeight: 400,
          color: "#6b6b5e",
          textDecoration: "none",
          transition: "color 0.2s ease",
          letterSpacing: "0.02em",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "#c8d84e")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "#6b6b5e")}
      >
        ayannnnnnn.2008@gmail.com
      </a>
    </footer>
  );
}
