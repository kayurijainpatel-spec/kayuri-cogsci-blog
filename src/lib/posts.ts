import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkHtml from "remark-html";
import type { Post, PostMeta, Topic } from "@/types";

const POSTS_DIR = path.join(process.cwd(), "src/content/posts");

function estimateReadingTime(text: string): number {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function getAllPostMetas(): PostMeta[] {
  if (!fs.existsSync(POSTS_DIR)) return [];

  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md") || f.endsWith(".mdx"));

  const posts = files.map((filename) => {
    const slug = filename.replace(/\.(md|mdx)$/, "");
    const filePath = path.join(POSTS_DIR, filename);
    const raw = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(raw);

    return {
      slug,
      title: data.title ?? "Untitled",
      date: data.date ?? new Date().toISOString(),
      topic: (data.topic ?? "other") as Topic,
      excerpt: data.excerpt ?? content.slice(0, 160).replace(/\n/g, " ") + "…",
      readingTime: estimateReadingTime(content),
    } satisfies PostMeta;
  });

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export async function getPost(slug: string): Promise<Post | null> {
  const candidates = [
    path.join(POSTS_DIR, `${slug}.md`),
    path.join(POSTS_DIR, `${slug}.mdx`),
  ];

  const filePath = candidates.find((p) => fs.existsSync(p));
  if (!filePath) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  const processed = await remark().use(remarkHtml).process(content);
  const html = processed.toString();

  return {
    slug,
    title: data.title ?? "Untitled",
    date: data.date ?? new Date().toISOString(),
    topic: (data.topic ?? "other") as Topic,
    excerpt: data.excerpt ?? content.slice(0, 160).replace(/\n/g, " ") + "…",
    readingTime: estimateReadingTime(content),
    content: html,
  };
}
