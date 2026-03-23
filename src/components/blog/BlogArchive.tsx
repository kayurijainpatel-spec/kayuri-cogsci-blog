"use client";

import { useState, useMemo } from "react";
import { PostCard } from "./PostCard";
import { TOPIC_LABELS, type PostMeta, type Topic } from "@/types";
import { Search, X } from "lucide-react";

const ALL = "all" as const;

export function BlogArchive({ posts }: { posts: PostMeta[] }) {
  const [query, setQuery] = useState("");
  const [activeTopic, setActiveTopic] = useState<Topic | typeof ALL>(ALL);

  const topics = useMemo(() => {
    const set = new Set(posts.map((p) => p.topic));
    return Array.from(set);
  }, [posts]);

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      const matchesTopic = activeTopic === ALL || p.topic === activeTopic;
      const q = query.toLowerCase();
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        TOPIC_LABELS[p.topic].toLowerCase().includes(q);
      return matchesTopic && matchesQuery;
    });
  }, [posts, query, activeTopic]);

  // Group by year
  const grouped = useMemo(() => {
    const map = new Map<number, PostMeta[]>();
    for (const post of filtered) {
      const year = new Date(post.date).getFullYear();
      if (!map.has(year)) map.set(year, []);
      map.get(year)!.push(post);
    }
    return Array.from(map.entries()).sort((a, b) => b[0] - a[0]);
  }, [filtered]);

  return (
    <div className="space-y-8">
      {/* Search */}
      <div className="relative">
        <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/30" />
        <input
          type="text"
          placeholder="Search essays…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-10 pr-10 py-2.5 rounded-full border border-ink/15 bg-white text-sm text-ink placeholder:text-ink/30 focus:outline-none focus:border-accent"
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-ink/30 hover:text-ink"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Topic filter */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActiveTopic(ALL)}
          className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
            activeTopic === ALL
              ? "bg-accent text-white"
              : "bg-ink/5 text-ink/60 hover:bg-ink/10"
          }`}
        >
          All
        </button>
        {topics.map((topic) => (
          <button
            key={topic}
            onClick={() => setActiveTopic(activeTopic === topic ? ALL : topic)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              activeTopic === topic
                ? "bg-accent text-white"
                : "bg-ink/5 text-ink/60 hover:bg-ink/10"
            }`}
          >
            {TOPIC_LABELS[topic]}
          </button>
        ))}
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <p className="text-ink/40 text-sm py-12 text-center">No essays match your search.</p>
      ) : (
        grouped.map(([year, yearPosts]) => (
          <div key={year} className="space-y-4">
            <h2 className="font-serif text-xl text-ink/40 border-b border-ink/8 pb-2">{year}</h2>
            {yearPosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ))
      )}
    </div>
  );
}
