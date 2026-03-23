import { getPost, getAllPostMetas } from "@/lib/posts";
import { notFound } from "next/navigation";
import { formatDate } from "@/lib/utils";
import { TOPIC_LABELS } from "@/types";
import { Clock, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { CommentSection } from "@/components/blog/CommentSection";
import { SubscribeForm } from "@/components/ui/SubscribeForm";
import type { Metadata } from "next";

export async function generateStaticParams() {
  const posts = getAllPostMetas();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: "article" },
  };
}

export default async function PostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = await getPost(params.slug);
  if (!post) notFound();

  return (
    <article className="max-w-2xl mx-auto px-6 py-16">
      {/* Back */}
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-sm text-ink/40 hover:text-ink mb-10 transition-colors"
      >
        <ArrowLeft size={14} /> All essays
      </Link>

      {/* Header */}
      <header className="space-y-4 mb-10">
        <div className="flex items-center gap-3 text-xs text-ink/40">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>·</span>
          <span className="tag">{TOPIC_LABELS[post.topic]}</span>
          <span>·</span>
          <span className="flex items-center gap-1">
            <Clock size={11} /> {post.readingTime} min read
          </span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl text-ink leading-tight">{post.title}</h1>
        <p className="text-ink/55 text-lg font-serif italic">{post.excerpt}</p>
      </header>

      {/* Divider */}
      <div className="flex items-center gap-4 mb-10">
        <div className="h-px flex-1 bg-ink/10" />
        <span className="text-accent text-xs">✦</span>
        <div className="h-px flex-1 bg-ink/10" />
      </div>

      {/* Content */}
      <div
        className="prose-kayuri"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {/* Subscribe nudge */}
      <div className="mt-16 p-6 bg-accent/5 border border-accent/15 rounded-xl space-y-3">
        <p className="font-serif text-ink text-sm">
          If this sparked something, subscribe — I publish weekly.
        </p>
        <SubscribeForm compact />
      </div>

      {/* Comments */}
      <CommentSection postSlug={post.slug} />
    </article>
  );
}
