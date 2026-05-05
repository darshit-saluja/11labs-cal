"use client";

const items = [
  "DIAGNOSTIC",
  "·",
  "DISCOVERY",
  "·",
  "DELIVERY",
  "·",
  "NO OUTSOURCING",
  "·",
  "NO REPLACEMENT-THEATER",
  "·",
  "JUST LEVERAGE",
  "·",
];

export default function Ticker() {
  const repeated = [...items, ...items];

  return (
    <div
      style={{
        borderTop: "1px solid #242420",
        borderBottom: "1px solid #242420",
        padding: "1rem 0",
        overflow: "hidden",
        backgroundColor: "#141414",
        position: "relative",
      }}
    >
      {/* Fade edges */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: "120px",
          background: "linear-gradient(to right, #141414, transparent)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          bottom: 0,
          width: "120px",
          background: "linear-gradient(to left, #141414, transparent)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      <div
        className="ticker-track"
        style={{ display: "flex", whiteSpace: "nowrap", width: "max-content" }}
      >
        {repeated.map((item, i) => (
          <span
            key={i}
            style={{
              fontFamily: "var(--font-inter), system-ui, sans-serif",
              fontSize: "0.72rem",
              fontWeight: 500,
              letterSpacing: "0.22em",
              color: item === "·" ? "#c8d84e" : "#6b6b5e",
              textTransform: "uppercase",
              marginRight: "2rem",
              flexShrink: 0,
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
