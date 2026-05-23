import Link from "next/link";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--twilight)",
        padding: "3rem 1.5rem",
        marginTop: "6rem",
      }}
    >
      <div
        style={{
          maxWidth: "56rem",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <div>
          <span
            style={{
              fontFamily: "var(--font-cormorant), serif",
              color: "var(--ember-gold)",
              fontSize: "1rem",
              opacity: 0.7,
            }}
          >
            Matty Horne · {new Date().getFullYear()}
          </span>
        </div>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          <Link
            href="https://github.com"
            style={{ color: "var(--muted)", fontSize: "0.875rem" }}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </Link>
          <Link
            href="https://linkedin.com"
            style={{ color: "var(--muted)", fontSize: "0.875rem" }}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </Link>
        </div>
      </div>
    </footer>
  );
}
