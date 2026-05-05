"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Diagnostic Request — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:ayannnnnnn.2008@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => {
      onClose();
      setSent(false);
      setName("");
      setEmail("");
      setMessage("");
    }, 2000);
  };

  const inputStyle = {
    width: "100%",
    background: "#0d0d0d",
    border: "1px solid #242420",
    borderRadius: "4px",
    padding: "0.875rem 1rem",
    color: "#f0ede6",
    fontFamily: "var(--font-inter), system-ui, sans-serif",
    fontSize: "0.9rem",
    fontWeight: 300,
    outline: "none",
    transition: "border-color 0.2s ease",
    cursor: "text",
  } as React.CSSProperties;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            style={{
              position: "fixed",
              inset: 0,
              backgroundColor: "rgba(13,13,13,0.85)",
              backdropFilter: "blur(8px)",
              zIndex: 500,
            }}
          />

          {/* Centering wrapper — separate from motion so transforms don't conflict */}
          <div
            style={{
              position: "fixed",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 600,
              pointerEvents: "none",
            }}
          >
            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, y: 32, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              style={{
                position: "relative",
                width: "min(540px, 92vw)",
                backgroundColor: "#141414",
                border: "1px solid #242420",
                borderRadius: "8px",
                padding: "3rem",
                pointerEvents: "auto",
              }}
            >
              {sent ? (
                <div style={{ textAlign: "center", padding: "2rem 0" }}>
                  <div
                    style={{
                      fontFamily: "var(--font-playfair), 'Playfair Display', Georgia, serif",
                      fontSize: "2rem",
                      fontWeight: 700,
                      fontStyle: "italic",
                      color: "#c8d84e",
                      marginBottom: "0.75rem",
                    }}
                  >
                    Done.
                  </div>
                  <p
                    style={{
                      fontFamily: "var(--font-inter), system-ui, sans-serif",
                      fontSize: "0.9rem",
                      fontWeight: 300,
                      color: "#6b6b5e",
                    }}
                  >
                    Opening your email client. We&apos;ll be in touch.
                  </p>
                </div>
              ) : (
                <>
                  {/* Header */}
                  <div style={{ marginBottom: "2rem" }}>
                    <div
                      style={{
                        fontFamily: "var(--font-inter), system-ui, sans-serif",
                        fontSize: "0.7rem",
                        fontWeight: 500,
                        letterSpacing: "0.2em",
                        color: "#c8d84e",
                        textTransform: "uppercase",
                        marginBottom: "0.75rem",
                      }}
                    >
                      BOOK THE DIAGNOSTIC
                    </div>
                    <h3
                      style={{
                        fontFamily: "var(--font-playfair), 'Playfair Display', Georgia, serif",
                        fontSize: "1.75rem",
                        fontWeight: 700,
                        color: "#f0ede6",
                        lineHeight: 1.2,
                      }}
                    >
                      Let&apos;s find your leverage.
                    </h3>
                  </div>

                  <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    <div>
                      <label
                        style={{
                          fontFamily: "var(--font-inter), system-ui, sans-serif",
                          fontSize: "0.7rem",
                          fontWeight: 500,
                          letterSpacing: "0.12em",
                          color: "#6b6b5e",
                          textTransform: "uppercase",
                          display: "block",
                          marginBottom: "0.4rem",
                        }}
                      >
                        Name
                      </label>
                      <input
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        style={inputStyle}
                        onFocus={(e) => (e.target.style.borderColor = "#c8d84e")}
                        onBlur={(e) => (e.target.style.borderColor = "#242420")}
                      />
                    </div>

                    <div>
                      <label
                        style={{
                          fontFamily: "var(--font-inter), system-ui, sans-serif",
                          fontSize: "0.7rem",
                          fontWeight: 500,
                          letterSpacing: "0.12em",
                          color: "#6b6b5e",
                          textTransform: "uppercase",
                          display: "block",
                          marginBottom: "0.4rem",
                        }}
                      >
                        Email
                      </label>
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        style={inputStyle}
                        onFocus={(e) => (e.target.style.borderColor = "#c8d84e")}
                        onBlur={(e) => (e.target.style.borderColor = "#242420")}
                      />
                    </div>

                    <div>
                      <label
                        style={{
                          fontFamily: "var(--font-inter), system-ui, sans-serif",
                          fontSize: "0.7rem",
                          fontWeight: 500,
                          letterSpacing: "0.12em",
                          color: "#6b6b5e",
                          textTransform: "uppercase",
                          display: "block",
                          marginBottom: "0.4rem",
                        }}
                      >
                        What&apos;s on your mind?
                      </label>
                      <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Briefly describe your operation and what you're hoping to solve..."
                        rows={4}
                        style={{
                          ...inputStyle,
                          resize: "none",
                          lineHeight: 1.6,
                          cursor: "text",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "#c8d84e")}
                        onBlur={(e) => (e.target.style.borderColor = "#242420")}
                      />
                    </div>

                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "0.5rem" }}>
                      <button
                        type="button"
                        onClick={onClose}
                        style={{
                          background: "none",
                          border: "none",
                          color: "#6b6b5e",
                          fontFamily: "var(--font-inter), system-ui, sans-serif",
                          fontSize: "0.85rem",
                          cursor: "pointer",
                          transition: "color 0.2s ease",
                          padding: 0,
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = "#f0ede6")}
                        onMouseLeave={(e) => (e.currentTarget.style.color = "#6b6b5e")}
                      >
                        Cancel
                      </button>

                      <button
                        type="submit"
                        style={{
                          background: "#c8d84e",
                          color: "#0d0d0d",
                          border: "none",
                          borderRadius: "100px",
                          padding: "0.75rem 1.75rem",
                          fontSize: "0.875rem",
                          fontWeight: 600,
                          fontFamily: "var(--font-inter), system-ui, sans-serif",
                          cursor: "pointer",
                          transition: "background 0.2s ease, transform 0.2s ease",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = "#d6e85e";
                          e.currentTarget.style.transform = "translateY(-1px)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "#c8d84e";
                          e.currentTarget.style.transform = "none";
                        }}
                      >
                        Send request →
                      </button>
                    </div>
                  </form>
                </>
              )}

              {/* Close button */}
              <button
                onClick={onClose}
                style={{
                  position: "absolute",
                  top: "1.25rem",
                  right: "1.25rem",
                  background: "none",
                  border: "none",
                  color: "#6b6b5e",
                  fontSize: "1.1rem",
                  cursor: "pointer",
                  padding: "0.25rem",
                  lineHeight: 1,
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#f0ede6")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#6b6b5e")}
              >
                ✕
              </button>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
