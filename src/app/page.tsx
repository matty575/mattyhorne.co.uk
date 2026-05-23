import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section
        style={{
          minHeight: "85vh",
          display: "flex",
          alignItems: "center",
          padding: "6rem 1.5rem 4rem",
          maxWidth: "56rem",
          margin: "0 auto",
        }}
      >
        <div>
          <p
            style={{
              fontFamily: "var(--font-cormorant), serif",
              fontSize: "1.125rem",
              color: "var(--ember-gold)",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: "1.5rem",
              opacity: 0.8,
            }}
          >
            Matty Horne
          </p>
          <h1
            style={{
              fontFamily: "var(--font-cormorant), serif",
              fontSize: "clamp(3rem, 7vw, 5.5rem)",
              fontWeight: 600,
              color: "var(--warm-amber)",
              lineHeight: 1.05,
              marginBottom: "2rem",
            }}
          >
            Building at the
            <br />
            <span style={{ color: "var(--warm-cream)" }}>edge of what&apos;s</span>
            <br />
            possible
          </h1>
          <p
            style={{
              fontSize: "1.2rem",
              color: "var(--warm-cream)",
              opacity: 0.75,
              maxWidth: "36rem",
              lineHeight: 1.7,
              marginBottom: "3rem",
            }}
          >
            IT Manager. Founder of{" "}
            <span style={{ color: "var(--ember-gold)" }}>Brumalia Studios</span>.
            Writing about AI agents, automation, and building things that actually
            matter — in public, one post at a time.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link
              href="/blog"
              style={{
                display: "inline-block",
                background: "var(--ember-gold)",
                color: "var(--midnight)",
                fontWeight: 600,
                padding: "0.75rem 1.75rem",
                borderRadius: "0.375rem",
                fontSize: "0.9375rem",
                transition: "background 0.2s ease",
              }}
            >
              Read the blog
            </Link>
            <Link
              href="/about"
              style={{
                display: "inline-block",
                border: "1px solid var(--twilight)",
                color: "var(--warm-cream)",
                padding: "0.75rem 1.75rem",
                borderRadius: "0.375rem",
                fontSize: "0.9375rem",
                transition: "border-color 0.2s ease",
              }}
            >
              About me
            </Link>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div
        style={{
          maxWidth: "56rem",
          margin: "0 auto",
          padding: "0 1.5rem",
          borderTop: "1px solid var(--twilight)",
        }}
      />

      {/* Latest Writing */}
      {posts.length > 0 && (
        <section
          style={{
            maxWidth: "56rem",
            margin: "0 auto",
            padding: "5rem 1.5rem",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-cormorant), serif",
              fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
              color: "var(--warm-amber)",
              marginBottom: "3rem",
              fontWeight: 500,
            }}
          >
            Latest writing
          </h2>
          <div
            style={{
              display: "grid",
              gap: "1.5rem",
            }}
          >
            {posts.map((post) => (
              <article
                key={post.slug}
                style={{
                  background: "var(--dusk)",
                  border: "1px solid var(--twilight)",
                  borderRadius: "0.75rem",
                  padding: "1.75rem 2rem",
                  transition: "border-color 0.2s ease",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    gap: "0.75rem",
                    marginBottom: "0.75rem",
                    flexWrap: "wrap",
                  }}
                >
                  {post.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: "0.75rem",
                        color: "var(--ember-gold)",
                        background: "rgba(200, 134, 10, 0.1)",
                        padding: "0.2rem 0.6rem",
                        borderRadius: "2rem",
                        border: "1px solid rgba(200, 134, 10, 0.25)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link href={`/blog/${post.slug}`}>
                  <h3
                    style={{
                      fontFamily: "var(--font-cormorant), serif",
                      fontSize: "1.5rem",
                      color: "var(--warm-amber)",
                      marginBottom: "0.5rem",
                      fontWeight: 500,
                      lineHeight: 1.2,
                    }}
                  >
                    {post.title}
                  </h3>
                </Link>
                <p
                  style={{
                    color: "var(--warm-cream)",
                    opacity: 0.65,
                    fontSize: "0.9375rem",
                    lineHeight: 1.6,
                    marginBottom: "1rem",
                  }}
                >
                  {post.excerpt}
                </p>
                <p
                  style={{
                    fontSize: "0.8125rem",
                    color: "var(--muted)",
                  }}
                >
                  {new Date(post.date).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}{" "}
                  · {post.readingTime}
                </p>
              </article>
            ))}
          </div>
          <div style={{ marginTop: "2.5rem" }}>
            <Link
              href="/blog"
              style={{
                color: "var(--ember-gold)",
                fontSize: "0.9375rem",
                fontWeight: 500,
              }}
            >
              All posts →
            </Link>
          </div>
        </section>
      )}

      {/* No posts yet — placeholder */}
      {posts.length === 0 && (
        <section
          style={{
            maxWidth: "56rem",
            margin: "0 auto",
            padding: "5rem 1.5rem",
            textAlign: "center",
            opacity: 0.5,
          }}
        >
          <p style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "1.5rem" }}>
            The first ember is being lit.
          </p>
        </section>
      )}
    </>
  );
}
