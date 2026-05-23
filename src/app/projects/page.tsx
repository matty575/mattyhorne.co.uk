import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "Things I'm building — AI tools, analytics, and automation.",
};

const projects = [
  {
    name: "Brumalia Studios",
    status: "Active",
    description:
      "AI-first agency. Websites, apps, automations, and agent systems. Starting with friends & family, scaling to paying clients.",
    tags: ["agency", "AI", "automation"],
    href: "https://brumaliastudios.co.uk",
  },
  {
    name: "HTAFC Women's Analysis Tool",
    status: "Building",
    description:
      "Football analytics platform for Huddersfield Town AFC Women's team. Match data, player performance, and tactical insights.",
    tags: ["football", "analytics", "data"],
    href: null,
  },
  {
    name: "Personal Finance App",
    status: "Spec",
    description:
      "AI-powered personal money management. Smart categorisation, spending patterns, and plain-English financial insight.",
    tags: ["fintech", "AI", "app"],
    href: null,
  },
  {
    name: "Polyurethane Lead Gen App",
    status: "Research",
    description:
      "Lead generation tool for a UK polyurethane products business. Spec and research phase before build.",
    tags: ["lead gen", "automation"],
    href: null,
  },
];

const statusColours: Record<string, string> = {
  Active: "#22c55e",
  Building: "var(--warm-amber)",
  Spec: "var(--ember-gold)",
  Research: "var(--muted)",
};

export default function ProjectsPage() {
  return (
    <div style={{ maxWidth: "56rem", margin: "0 auto", padding: "5rem 1.5rem" }}>
      <header style={{ marginBottom: "4rem" }}>
        <h1
          style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: "clamp(2.5rem, 5vw, 4rem)",
            color: "var(--warm-amber)",
            fontWeight: 600,
            marginBottom: "1rem",
          }}
        >
          Projects
        </h1>
        <p style={{ color: "var(--warm-cream)", opacity: 0.65, fontSize: "1.0625rem", lineHeight: 1.7 }}>
          Things I&apos;m actively building, speccing, or dreaming about.
        </p>
      </header>

      <div style={{ display: "grid", gap: "1.25rem" }}>
        {projects.map((project) => (
          <div
            key={project.name}
            style={{
              background: "var(--dusk)",
              border: "1px solid var(--twilight)",
              borderRadius: "0.75rem",
              padding: "1.75rem 2rem",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: "0.75rem",
                gap: "1rem",
                flexWrap: "wrap",
              }}
            >
              <h2
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: "1.5rem",
                  color: "var(--warm-amber)",
                  fontWeight: 500,
                  margin: 0,
                }}
              >
                {project.href ? (
                  <a href={project.href} target="_blank" rel="noopener noreferrer">
                    {project.name}
                  </a>
                ) : (
                  project.name
                )}
              </h2>
              <span
                style={{
                  fontSize: "0.75rem",
                  color: statusColours[project.status] ?? "var(--muted)",
                  border: `1px solid ${statusColours[project.status] ?? "var(--muted)"}`,
                  padding: "0.2rem 0.75rem",
                  borderRadius: "2rem",
                  opacity: 0.85,
                  whiteSpace: "nowrap",
                }}
              >
                {project.status}
              </span>
            </div>
            <p
              style={{
                color: "var(--warm-cream)",
                opacity: 0.65,
                fontSize: "0.9375rem",
                lineHeight: 1.6,
                marginBottom: "1rem",
              }}
            >
              {project.description}
            </p>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--ember-gold)",
                    opacity: 0.7,
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
