import type { Metadata } from "next";
import { ExternalLink, BookOpen, Video, Globe } from "lucide-react";

export const metadata: Metadata = {
  title: "Research",
  description: "Curated papers, articles, and resources on cognitive science, AI, and behavioral economics.",
};

type ResourceCategory = {
  name: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  items: {
    title: string;
    url: string;
    author?: string;
    year?: string;
    description: string;
    type: "paper" | "article" | "video" | "resource";
  }[];
};

const RESOURCES: ResourceCategory[] = [
  {
    name: "Cognitive Science",
    icon: BookOpen,
    items: [
      {
        title: "Thinking, Fast and Slow",
        url: "https://en.wikipedia.org/wiki/Thinking,_Fast_and_Slow",
        author: "Daniel Kahneman",
        year: "2011",
        description: "The foundational text on dual-process theory — System 1 vs System 2 thinking.",
        type: "paper",
      },
      {
        title: "The Embodied Mind",
        url: "https://mitpress.mit.edu/9780262720212/the-embodied-mind/",
        author: "Varela, Thompson, Rosch",
        year: "1991",
        description: "A challenge to classical cognitive science via phenomenology and enactivism.",
        type: "paper",
      },
    ],
  },
  {
    name: "Artificial Intelligence",
    icon: Globe,
    items: [
      {
        title: "Attention Is All You Need",
        url: "https://arxiv.org/abs/1706.03762",
        author: "Vaswani et al.",
        year: "2017",
        description: "The transformer paper — the architecture behind nearly every large language model.",
        type: "paper",
      },
      {
        title: "Sparks of AGI (Microsoft Research)",
        url: "https://arxiv.org/abs/2303.12528",
        author: "Bubeck et al.",
        year: "2023",
        description: "Early experiments with GPT-4 testing whether it exhibits general reasoning.",
        type: "paper",
      },
    ],
  },
  {
    name: "Behavioral Economics",
    icon: BookOpen,
    items: [
      {
        title: "Nudge",
        url: "https://en.wikipedia.org/wiki/Nudge_(book)",
        author: "Thaler & Sunstein",
        year: "2008",
        description: "How choice architecture shapes decisions without restricting freedom.",
        type: "paper",
      },
      {
        title: "Predictably Irrational",
        url: "https://en.wikipedia.org/wiki/Predictably_Irrational",
        author: "Dan Ariely",
        year: "2008",
        description: "Hidden forces that shape our decisions — with humor and real experiments.",
        type: "paper",
      },
    ],
  },
  {
    name: "Talks & Videos",
    icon: Video,
    items: [
      {
        title: "The Riddle of Experience vs. Memory — TED",
        url: "https://www.ted.com/talks/daniel_kahneman_the_riddle_of_experience_vs_memory",
        author: "Daniel Kahneman",
        year: "2010",
        description: "Two selves: the experiencing self and the remembering self don't want the same things.",
        type: "video",
      },
    ],
  },
];

const TYPE_BADGE: Record<string, string> = {
  paper: "bg-accent/10 text-accent",
  article: "bg-sage/15 text-sage",
  video: "bg-orange-50 text-orange-500",
  resource: "bg-cream-200 text-ink/50",
};

export default function ResearchPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="mb-12 space-y-3">
        <h1 className="font-serif text-4xl text-ink">Further Reading</h1>
        <p className="text-ink/55 max-w-xl leading-relaxed">
          Papers, books, and talks that shaped how I think about cognition, intelligence, and
          decision-making. Updated as I discover new things.
        </p>
      </div>

      <div className="space-y-14">
        {RESOURCES.map(({ name, icon: Icon, items }) => (
          <section key={name} className="space-y-4">
            <div className="flex items-center gap-2 border-b border-ink/8 pb-3">
              <Icon size={16} className="text-accent" />
              <h2 className="font-serif text-xl text-ink">{name}</h2>
            </div>
            <div className="space-y-3">
              {items.map((item) => (
                <a
                  key={item.title}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex gap-4 p-4 rounded-xl border border-ink/8 hover:border-accent/30 hover:bg-cream-100/60 transition-all"
                >
                  <ExternalLink
                    size={15}
                    className="mt-0.5 shrink-0 text-ink/20 group-hover:text-accent transition-colors"
                  />
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-medium text-ink text-sm group-hover:text-accent transition-colors">
                        {item.title}
                      </span>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${TYPE_BADGE[item.type]}`}
                      >
                        {item.type}
                      </span>
                    </div>
                    {(item.author || item.year) && (
                      <p className="text-xs text-ink/40">
                        {item.author}
                        {item.author && item.year && " · "}
                        {item.year}
                      </p>
                    )}
                    <p className="text-sm text-ink/55 leading-relaxed">{item.description}</p>
                  </div>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-16 p-6 bg-cream-100 rounded-xl border border-ink/5 text-center space-y-2">
        <p className="text-sm text-ink/60 font-serif italic">
          Have a recommendation? Leave a comment on any essay and I might add it here.
        </p>
      </div>
    </div>
  );
}
