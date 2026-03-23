import { getAllPostMetas } from "@/lib/posts";
import { BlogArchive } from "@/components/blog/BlogArchive";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description: "All essays on cognitive science, AI, and behavioral economics.",
};

export default function BlogPage() {
  const posts = getAllPostMetas();
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="mb-10 space-y-2">
        <h1 className="font-serif text-4xl text-ink">Essays</h1>
        <p className="text-ink/50">
          {posts.length} {posts.length === 1 ? "essay" : "essays"} — updated weekly
        </p>
      </div>
      <BlogArchive posts={posts} />
    </div>
  );
}
