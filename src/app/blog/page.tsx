import { getAllPosts } from "@/lib/posts";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Writing",
  description: "Thoughts on AI agents, building in public, and the craft of making things that matter.",
};

export default function BlogPage() {
  const posts = getAllPosts();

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
          Writing
        </h1>
        <p style={{ color: "var(--warm-cream)", opacity: 0.65, fontSize: "1.0625rem", lineHeight: 1.7 }}>
          The AI agent journey, tools I&apos;m building, things I&apos;m learning.
          Unfiltered and in public.
        </p>
      </header>

      {posts.length === 0 ? (
        <p style={{ color: "var(--muted)", fontStyle: "italic" }}>
          The first post is being written.
        </p>
      ) : (
        <div style={{ display: "grid", gap: "1.25rem" }}>
          {posts.map((post) => (
            <article
              key={post.slug}
              style={{
                borderBottom: "1px solid var(--twilight)",
                paddingBottom: "1.5rem",
              }}
            >
              <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.5rem", flexWrap: "wrap" }}>
                {post.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: "0.75rem",
                      color: "var(--ember-gold)",
                      opacity: 0.8,
                    }}
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <Link href={`/blog/${post.slug}`}>
                <h2
                  style={{
                    fontFamily: "var(--font-cormorant), serif",
                    fontSize: "1.625rem",
                    color: "var(--warm-amber)",
                    fontWeight: 500,
                    marginBottom: "0.5rem",
                    lineHeight: 1.2,
                  }}
                >
                  {post.title}
                </h2>
              </Link>
              <p style={{ color: "var(--warm-cream)", opacity: 0.6, fontSize: "0.9375rem", lineHeight: 1.6, marginBottom: "0.75rem" }}>
                {post.excerpt}
              </p>
              <p style={{ fontSize: "0.8125rem", color: "var(--muted)" }}>
                {new Date(post.date).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })} · {post.readingTime}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
