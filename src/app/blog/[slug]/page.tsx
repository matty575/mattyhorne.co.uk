import { getPostBySlug, getPostSlugs } from "@/lib/posts";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article style={{ maxWidth: "46rem", margin: "0 auto", padding: "5rem 1.5rem" }}>
      <header style={{ marginBottom: "3rem" }}>
        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem", flexWrap: "wrap" }}>
          {post.tags.map((tag) => (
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
        <h1
          style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
            color: "var(--warm-amber)",
            fontWeight: 600,
            lineHeight: 1.1,
            marginBottom: "1.25rem",
          }}
        >
          {post.title}
        </h1>
        <p style={{ fontSize: "0.875rem", color: "var(--muted)" }}>
          {new Date(post.date).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}{" "}
          · {post.readingTime}
        </p>
      </header>

      <div
        style={{
          lineHeight: 1.8,
          fontSize: "1.0625rem",
          color: "var(--warm-cream)",
        }}
        className="prose-brumalia"
      >
        <MDXRemote source={post.content} />
      </div>

      <footer style={{ marginTop: "4rem", paddingTop: "2rem", borderTop: "1px solid var(--twilight)" }}>
        <a
          href="/blog"
          style={{
            color: "var(--ember-gold)",
            fontSize: "0.9375rem",
            fontWeight: 500,
          }}
        >
          ← Back to writing
        </a>
      </footer>
    </article>
  );
}
