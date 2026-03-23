"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

export function SubscribeForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong");
      setStatus("success");
      setMessage("You're subscribed! You'll hear from me when I publish next.");
      setEmail("");
    } catch (err: unknown) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong. Try again?");
    }
  }

  if (status === "success") {
    return (
      <p className="text-sage font-medium text-sm">{message}</p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={compact ? "flex gap-2" : "flex flex-col sm:flex-row gap-2 max-w-sm mx-auto"}>
      <input
        type="email"
        required
        placeholder="your@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="flex-1 px-4 py-2.5 rounded-full border border-ink/15 bg-white text-ink placeholder:text-ink/30 text-sm focus:outline-none focus:border-accent"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-primary whitespace-nowrap"
      >
        {status === "loading" && <Loader2 size={14} className="animate-spin" />}
        Subscribe
      </button>
      {status === "error" && (
        <p className="text-red-500 text-xs mt-1 w-full text-center">{message}</p>
      )}
    </form>
  );
}
