import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "IT Manager, Brumalia Studios founder. Building with AI agents.",
};

export default function AboutPage() {
  return (
    <div style={{ maxWidth: "46rem", margin: "0 auto", padding: "5rem 1.5rem" }}>
      <header style={{ marginBottom: "3rem" }}>
        <h1
          style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: "clamp(2.5rem, 5vw, 4rem)",
            color: "var(--warm-amber)",
            fontWeight: 600,
          }}
        >
          About me
        </h1>
      </header>

      <div
        style={{
          lineHeight: 1.85,
          fontSize: "1.0625rem",
          color: "var(--warm-cream)",
          display: "grid",
          gap: "1.5rem",
        }}
      >
        <p>
          I&apos;m Matty — IT Manager at{" "}
          <span style={{ color: "var(--warm-amber)" }}>LF Europe</span>, working
          across LF Fashion, Orrsum, and Blackcat Fireworks. My day job lives at
          the intersection of infrastructure, AI tooling, and sustainability — right
          now that means building out ESG and Digital Product Passport systems
          across three brands.
        </p>

        <p>
          Outside of that, I&apos;m the founder of{" "}
          <span style={{ color: "var(--warm-amber)" }}>Brumalia Studios</span> — an
          AI-first agency I&apos;m building from scratch. Websites, automations,
          agent systems, and apps. Starting with friends and family, growing into
          something real.
        </p>

        <p>
          The name comes from the ancient Roman festival of{" "}
          <em style={{ color: "var(--ember-gold)" }}>Brumalia</em> — celebrating
          the winter solstice, the shortest day, the moment light starts to return.
          It felt right for a company about building something from nothing.
        </p>

        <p>
          This site is my build-in-public journal. I&apos;m learning to work
          seriously with AI agents — writing about what I&apos;m building, what
          breaks, and what actually works. No fluff. No polished retrospectives.
          Real-time documentation of figuring it out.
        </p>

        <div
          style={{
            background: "var(--dusk)",
            border: "1px solid var(--twilight)",
            borderRadius: "0.75rem",
            padding: "1.75rem 2rem",
            marginTop: "1rem",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-cormorant), serif",
              fontSize: "1.5rem",
              color: "var(--warm-amber)",
              fontWeight: 500,
              marginBottom: "1.25rem",
            }}
          >
            What I&apos;m focused on
          </h2>
          <ul style={{ display: "grid", gap: "0.75rem", paddingLeft: 0, listStyle: "none" }}>
            {[
              "Getting competent with Claude Code, Hermes agents, and n8n",
              "3–5 paying clients for Brumalia Studios in 12 months",
              "Building an HTAFC Women's football analytics tool",
              "ESG + DPP sustainability platform at LF Europe",
              "A personal finance AI app",
            ].map((item) => (
              <li
                key={item}
                style={{
                  paddingLeft: "1.25rem",
                  position: "relative",
                  opacity: 0.8,
                  fontSize: "0.9375rem",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    color: "var(--ember-gold)",
                  }}
                >
                  ›
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <p style={{ opacity: 0.6, fontSize: "0.9375rem" }}>
          Based in Yorkshire. Find me on{" "}
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>{" "}
          or{" "}
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          .
        </p>
      </div>
    </div>
  );
}
