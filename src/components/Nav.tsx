"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/blog", label: "Writing" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        borderBottom: "1px solid var(--twilight)",
        background: "rgba(13, 17, 23, 0.85)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      <nav
        style={{
          maxWidth: "56rem",
          margin: "0 auto",
          padding: "1rem 1.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Link
          href="/"
          style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: "1.375rem",
            fontWeight: 600,
            color: "var(--warm-amber)",
            letterSpacing: "-0.01em",
          }}
        >
          MH
        </Link>
        <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              style={{
                fontSize: "0.9rem",
                color:
                  pathname.startsWith(href)
                    ? "var(--warm-amber)"
                    : "var(--warm-cream)",
                opacity: pathname.startsWith(href) ? 1 : 0.6,
                transition: "opacity 0.2s ease, color 0.2s ease",
                fontWeight: pathname.startsWith(href) ? 500 : 400,
              }}
            >
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
