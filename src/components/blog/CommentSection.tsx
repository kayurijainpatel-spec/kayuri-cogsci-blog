"use client";

import { useState, useEffect, useCallback } from "react";
import type { Comment } from "@/types";
import { formatDate } from "@/lib/utils";
import { Loader2, MessageSquare } from "lucide-react";

export function CommentSection({ postSlug }: { postSlug: string }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", body: "" });
  const [submitStatus, setSubmitStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [submitMsg, setSubmitMsg] = useState("");

  const fetchComments = useCallback(async () => {
    try {
      const res = await fetch(`/api/comments?slug=${postSlug}`);
      const data = await res.json();
      setComments(data.comments ?? []);
    } finally {
      setLoading(false);
    }
  }, [postSlug]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitStatus("loading");
    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ post_slug: postSlug, ...form }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to submit comment");
      setSubmitStatus("success");
      setSubmitMsg("Thanks! Your comment is pending review and will appear once approved.");
      setForm({ name: "", email: "", body: "" });
    } catch (err: unknown) {
      setSubmitStatus("error");
      setSubmitMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <section className="mt-16 space-y-10">
      <div className="flex items-center gap-2 border-b border-ink/8 pb-4">
        <MessageSquare size={16} className="text-accent" />
        <h2 className="font-serif text-xl text-ink">
          Comments {comments.length > 0 && `(${comments.length})`}
        </h2>
      </div>

      {/* Approved comments */}
      {loading ? (
        <div className="flex justify-center py-8">
          <Loader2 size={20} className="animate-spin text-ink/30" />
        </div>
      ) : comments.length === 0 ? (
        <p className="text-ink/40 text-sm">No comments yet — be the first.</p>
      ) : (
        <div className="space-y-6">
          {comments.map((c) => (
            <div key={c.id} className="border-l-2 border-accent/30 pl-4 space-y-1">
              <div className="flex items-center gap-2 text-xs text-ink/40">
                <span className="font-medium text-ink/70">{c.author_name}</span>
                <span>·</span>
                <time dateTime={c.created_at}>{formatDate(c.created_at, "MMM d, yyyy")}</time>
              </div>
              <p className="text-sm text-ink/80 leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>
      )}

      {/* Comment form */}
      {submitStatus === "success" ? (
        <p className="text-sage text-sm font-medium">{submitMsg}</p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 bg-cream-100 rounded-xl p-6 border border-ink/5">
          <h3 className="font-medium text-ink text-sm">Leave a comment</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            <input
              required
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="px-4 py-2.5 rounded-lg border border-ink/10 bg-white text-sm text-ink placeholder:text-ink/30 focus:outline-none focus:border-accent"
            />
            <input
              required
              type="email"
              placeholder="your@email.com (not shown publicly)"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="px-4 py-2.5 rounded-lg border border-ink/10 bg-white text-sm text-ink placeholder:text-ink/30 focus:outline-none focus:border-accent"
            />
          </div>
          <textarea
            required
            minLength={10}
            rows={4}
            placeholder="Your thoughts…"
            value={form.body}
            onChange={(e) => setForm({ ...form, body: e.target.value })}
            className="w-full px-4 py-2.5 rounded-lg border border-ink/10 bg-white text-sm text-ink placeholder:text-ink/30 focus:outline-none focus:border-accent resize-none"
          />
          {submitStatus === "error" && (
            <p className="text-red-500 text-xs">{submitMsg}</p>
          )}
          <button type="submit" disabled={submitStatus === "loading"} className="btn-primary">
            {submitStatus === "loading" && <Loader2 size={14} className="animate-spin" />}
            Submit comment
          </button>
          <p className="text-xs text-ink/30">Comments are reviewed before appearing.</p>
        </form>
      )}
    </section>
  );
}
