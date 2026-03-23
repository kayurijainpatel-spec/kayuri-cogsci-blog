import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { TOPIC_LABELS, type PostMeta } from "@/types";
import { Clock } from "lucide-react";

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="group border border-ink/8 rounded-xl p-6 hover:border-accent/30 hover:bg-cream-100/60 transition-all">
      <Link href={`/blog/${post.slug}`} className="block space-y-3">
        <div className="flex items-center gap-3 text-xs text-ink/40">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>·</span>
          <span className="tag">{TOPIC_LABELS[post.topic]}</span>
          <span>·</span>
          <span className="flex items-center gap-1">
            <Clock size={11} /> {post.readingTime} min
          </span>
        </div>
        <h3 className="font-serif text-xl text-ink group-hover:text-accent transition-colors leading-snug">
          {post.title}
        </h3>
        <p className="text-ink/55 text-sm leading-relaxed">{post.excerpt}</p>
      </Link>
    </article>
  );
}
