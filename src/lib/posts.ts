import * as fs from "fs";
import * as path from "path";

// eslint-disable-next-line @typescript-eslint/no-require-imports
const matter = require("gray-matter");
// eslint-disable-next-line @typescript-eslint/no-require-imports
const readingTimeLib = require("reading-time");

const postsDirectory = path.join(process.cwd(), "src/content/blog");

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  readingTime: string;
  draft?: boolean;
}

export interface Post extends PostMeta {
  content: string;
}

export function getPostSlugs(): string[] {
  if (!fs.existsSync(postsDirectory)) return [];
  return fs
    .readdirSync(postsDirectory)
    .filter((f: string) => f.endsWith(".mdx") || f.endsWith(".md"))
    .map((f: string) => f.replace(/\.(mdx|md)$/, ""));
}

export function getPostBySlug(slug: string): Post | null {
  try {
    const mdxPath = path.join(postsDirectory, `${slug}.mdx`);
    const mdPath = path.join(postsDirectory, `${slug}.md`);
    const fullPath = fs.existsSync(mdxPath) ? mdxPath : mdPath;
    const raw = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(raw);
    const rt = readingTimeLib(content);

    return {
      slug,
      title: data.title ?? slug,
      date: data.date ? new Date(data.date).toISOString() : new Date().toISOString(),
      excerpt: data.excerpt ?? "",
      tags: data.tags ?? [],
      readingTime: rt.text,
      draft: data.draft ?? false,
      content,
    };
  } catch {
    return null;
  }
}

export function getAllPosts(): PostMeta[] {
  return getPostSlugs()
    .map((slug: string) => getPostBySlug(slug))
    .filter((p: Post | null): p is Post => p !== null && !p.draft)
    .sort((a: Post, b: Post) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .map(({ content: _content, ...meta }: Post) => meta);
}
