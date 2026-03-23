import Link from "next/link";
import { getAllPostMetas } from "@/lib/posts";
import { PostCard } from "@/components/blog/PostCard";
import { SubscribeForm } from "@/components/ui/SubscribeForm";
import { ArrowRight, Brain, Sparkles, TrendingUp } from "lucide-react";

const INTERESTS = [
  { icon: Brain, label: "Cognitive Science", desc: "How the mind works — perception, memory, decision-making." },
  { icon: Sparkles, label: "Artificial Intelligence", desc: "Machine learning, large language models, and what they reveal about intelligence." },
  { icon: TrendingUp, label: "Behavioral Economics", desc: "The gap between rational theory and actual human choices." },
];

export default function HomePage() {
  const posts = getAllPostMetas().slice(0, 3);

  return (
    <div className="max-w-4xl mx-auto px-6 py-16 space-y-24">

      {/* Hero */}
      <section className="space-y-6">
        <p className="text-accent text-sm font-medium tracking-wide uppercase">Weekly essays</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-ink leading-tight">
          At the intersection of<br />
          <em>mind, machine, and choice.</em>
        </h1>
        <p className="text-ink/60 text-lg max-w-xl leading-relaxed">
          I&apos;m Kayuri — a student endlessly curious about cognitive science, AI, and behavioral
          economics. Every week I write 250–500 words on something I&apos;m reading, thinking about,
          or trying to understand.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/blog" className="btn-primary">
            Read the blog <ArrowRight size={16} />
          </Link>
          <Link href="/research" className="btn-ghost">
            Browse research
          </Link>
        </div>
      </section>

      {/* About */}
      <section className="grid sm:grid-cols-2 gap-12 items-start">
        <div className="space-y-4">
          <h2 className="font-serif text-2xl text-ink">About me</h2>
          <div className="space-y-3 text-ink/70 leading-relaxed">
            <p>
              I&apos;m a high school student with a deep interest in how humans think — and how we&apos;re
              building machines that think alongside us. These essays are my way of processing ideas
              that won&apos;t leave me alone.
            </p>
            <p>
              I&apos;m applying to college in the fall with a focus on cognitive science and
              computer science. Writing publicly keeps me accountable and, I hope, sparks
              conversations I wouldn&apos;t otherwise have.
            </p>
            <p>
              If something I write resonates — or you think I&apos;m wrong — I genuinely want to
              hear from you. Leave a comment.
            </p>
          </div>
        </div>
        <div className="space-y-3">
          {INTERESTS.map(({ icon: Icon, label, desc }) => (
            <div key={label} className="flex gap-4 p-4 rounded-xl bg-cream-100 border border-ink/5">
              <div className="mt-0.5 text-accent shrink-0">
                <Icon size={18} />
              </div>
              <div>
                <p className="text-sm font-medium text-ink">{label}</p>
                <p className="text-xs text-ink/50 mt-0.5">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Latest posts */}
      {posts.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl text-ink">Latest essays</h2>
            <Link href="/blog" className="text-sm text-accent hover:text-accent-dark flex items-center gap-1 transition-colors">
              All essays <ArrowRight size={14} />
            </Link>
          </div>
          <div className="space-y-4">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* Subscribe CTA */}
      <section className="bg-accent/5 border border-accent/20 rounded-2xl p-8 sm:p-12 space-y-4 text-center">
        <h2 className="font-serif text-2xl text-ink">Get new essays in your inbox</h2>
        <p className="text-ink/60 max-w-md mx-auto">
          No newsletters, no noise. Just a short email whenever I publish something new — roughly once a week.
        </p>
        <SubscribeForm />
      </section>

    </div>
  );
}
