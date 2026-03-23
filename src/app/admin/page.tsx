"use client";

import { useState, useEffect, useCallback } from "react";
import type { Comment, Subscriber } from "@/types";
import { formatDate } from "@/lib/utils";
import { Check, Trash2, Users, MessageSquare, Loader2, Send } from "lucide-react";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [authError, setAuthError] = useState("");

  // Admin state
  const [comments, setComments] = useState<Comment[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"comments" | "subscribers" | "notify">("comments");

  // Notify form
  const [notifyForm, setNotifyForm] = useState({ title: "", excerpt: "", slug: "" });
  const [notifyStatus, setNotifyStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [notifyMsg, setNotifyMsg] = useState("");

  const fetchData = useCallback(async (pw: string) => {
    setLoading(true);
    try {
      const [cRes, sRes] = await Promise.all([
        fetch(`/api/admin/comments?password=${encodeURIComponent(pw)}`),
        fetch(`/api/admin/subscribers?password=${encodeURIComponent(pw)}`),
      ]);
      if (cRes.status === 401 || sRes.status === 401) {
        setAuthError("Incorrect password.");
        return;
      }
      const cData = await cRes.json();
      const sData = await sRes.json();
      setComments(cData.comments ?? []);
      setSubscribers(sData.subscribers ?? []);
      setAuthed(true);
    } finally {
      setLoading(false);
    }
  }, []);

  async function approveComment(id: string) {
    await fetch(`/api/admin/comments/${id}/approve`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setComments((prev) =>
      prev.map((c) => (c.id === id ? { ...c, approved: true } : c))
    );
  }

  async function deleteComment(id: string) {
    await fetch(`/api/admin/comments/${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setComments((prev) => prev.filter((c) => c.id !== id));
  }

  async function sendNotification() {
    setNotifyStatus("loading");
    try {
      const res = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...notifyForm, secret: password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setNotifyStatus("success");
      setNotifyMsg(`Sent to ${data.sent} subscriber(s).`);
    } catch (err: unknown) {
      setNotifyStatus("error");
      setNotifyMsg(err instanceof Error ? err.message : "Failed to send");
    }
  }

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream-50 px-6">
        <div className="w-full max-w-sm space-y-6">
          <div className="text-center space-y-1">
            <h1 className="font-serif text-2xl text-ink">Admin</h1>
            <p className="text-sm text-ink/40">Enter your password to continue.</p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetchData(password);
            }}
            className="space-y-3"
          >
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-ink/15 text-sm focus:outline-none focus:border-accent"
            />
            {authError && <p className="text-red-500 text-xs">{authError}</p>}
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
              {loading && <Loader2 size={14} className="animate-spin" />}
              Sign in
            </button>
          </form>
        </div>
      </div>
    );
  }

  const pending = comments.filter((c) => !c.approved);
  const approved = comments.filter((c) => c.approved);

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-serif text-2xl text-ink">Admin</h1>
        <button onClick={() => setAuthed(false)} className="text-xs text-ink/40 hover:text-ink">
          Sign out
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-ink/8 mb-8">
        {[
          { key: "comments", label: "Comments", icon: MessageSquare, count: pending.length },
          { key: "subscribers", label: "Subscribers", icon: Users, count: subscribers.length },
          { key: "notify", label: "Notify", icon: Send },
        ].map(({ key, label, icon: Icon, count }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key as typeof activeTab)}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-sm border-b-2 transition-colors ${
              activeTab === key
                ? "border-accent text-accent font-medium"
                : "border-transparent text-ink/50 hover:text-ink"
            }`}
          >
            <Icon size={14} />
            {label}
            {count !== undefined && count > 0 && (
              <span className="bg-accent text-white text-[10px] px-1.5 py-0.5 rounded-full">
                {count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Comments tab */}
      {activeTab === "comments" && (
        <div className="space-y-8">
          {pending.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-sm font-medium text-ink/60 uppercase tracking-wide">
                Pending ({pending.length})
              </h2>
              {pending.map((c) => (
                <CommentRow
                  key={c.id}
                  comment={c}
                  onApprove={() => approveComment(c.id)}
                  onDelete={() => deleteComment(c.id)}
                />
              ))}
            </div>
          )}
          {approved.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-sm font-medium text-ink/60 uppercase tracking-wide">
                Approved ({approved.length})
              </h2>
              {approved.map((c) => (
                <CommentRow
                  key={c.id}
                  comment={c}
                  onDelete={() => deleteComment(c.id)}
                />
              ))}
            </div>
          )}
          {comments.length === 0 && (
            <p className="text-ink/40 text-sm">No comments yet.</p>
          )}
        </div>
      )}

      {/* Subscribers tab */}
      {activeTab === "subscribers" && (
        <div className="space-y-3">
          <p className="text-sm text-ink/50">{subscribers.length} subscriber(s)</p>
          {subscribers.map((s) => (
            <div key={s.id} className="flex items-center justify-between px-4 py-3 rounded-lg border border-ink/8 text-sm">
              <span className="text-ink">{s.email}</span>
              <span className="text-ink/30 text-xs">{formatDate(s.created_at, "MMM d, yyyy")}</span>
            </div>
          ))}
          {subscribers.length === 0 && <p className="text-ink/40 text-sm">No subscribers yet.</p>}
        </div>
      )}

      {/* Notify tab */}
      {activeTab === "notify" && (
        <div className="max-w-md space-y-4">
          <p className="text-sm text-ink/60">
            Send a new-post notification to all {subscribers.length} subscriber(s).
          </p>
          <input
            type="text"
            placeholder="Post title"
            value={notifyForm.title}
            onChange={(e) => setNotifyForm({ ...notifyForm, title: e.target.value })}
            className="w-full px-4 py-2.5 rounded-lg border border-ink/15 text-sm focus:outline-none focus:border-accent"
          />
          <input
            type="text"
            placeholder="Post slug (e.g. dual-process-theory)"
            value={notifyForm.slug}
            onChange={(e) => setNotifyForm({ ...notifyForm, slug: e.target.value })}
            className="w-full px-4 py-2.5 rounded-lg border border-ink/15 text-sm focus:outline-none focus:border-accent"
          />
          <textarea
            rows={3}
            placeholder="Excerpt (optional)"
            value={notifyForm.excerpt}
            onChange={(e) => setNotifyForm({ ...notifyForm, excerpt: e.target.value })}
            className="w-full px-4 py-2.5 rounded-lg border border-ink/15 text-sm focus:outline-none focus:border-accent resize-none"
          />
          {notifyStatus === "success" && (
            <p className="text-sage text-sm font-medium">{notifyMsg}</p>
          )}
          {notifyStatus === "error" && (
            <p className="text-red-500 text-sm">{notifyMsg}</p>
          )}
          <button
            onClick={sendNotification}
            disabled={!notifyForm.title || !notifyForm.slug || notifyStatus === "loading"}
            className="btn-primary"
          >
            {notifyStatus === "loading" && <Loader2 size={14} className="animate-spin" />}
            <Send size={14} />
            Send notification
          </button>
        </div>
      )}
    </div>
  );
}

function CommentRow({
  comment,
  onApprove,
  onDelete,
}: {
  comment: Comment;
  onApprove?: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="border border-ink/8 rounded-xl p-4 space-y-2">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-0.5">
          <p className="text-sm font-medium text-ink">{comment.author_name}</p>
          <p className="text-xs text-ink/40">
            {comment.author_email} · {comment.post_slug} · {formatDate(comment.created_at, "MMM d, yyyy")}
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          {onApprove && !comment.approved && (
            <button
              onClick={onApprove}
              className="p-1.5 rounded-lg bg-sage/10 text-sage hover:bg-sage/20 transition-colors"
              title="Approve"
            >
              <Check size={14} />
            </button>
          )}
          <button
            onClick={onDelete}
            className="p-1.5 rounded-lg bg-red-50 text-red-400 hover:bg-red-100 transition-colors"
            title="Delete"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
      <p className="text-sm text-ink/70 leading-relaxed">{comment.body}</p>
    </div>
  );
}
