export type Topic =
  | "cognitive-science"
  | "artificial-intelligence"
  | "behavioral-economics"
  | "neuroscience"
  | "philosophy-of-mind"
  | "other";

export const TOPIC_LABELS: Record<Topic, string> = {
  "cognitive-science": "Cognitive Science",
  "artificial-intelligence": "Artificial Intelligence",
  "behavioral-economics": "Behavioral Economics",
  neuroscience: "Neuroscience",
  "philosophy-of-mind": "Philosophy of Mind",
  other: "Other",
};

export interface PostMeta {
  slug: string;
  title: string;
  date: string; // ISO string
  topic: Topic;
  excerpt: string;
  readingTime: number; // minutes
}

export interface Post extends PostMeta {
  content: string; // HTML
}

export interface Comment {
  id: string;
  post_slug: string;
  author_name: string;
  author_email: string;
  body: string;
  approved: boolean;
  created_at: string;
}

export interface Subscriber {
  id: string;
  email: string;
  created_at: string;
}

export interface ResearchItem {
  title: string;
  url: string;
  description: string;
  category: string;
  author?: string;
  year?: string;
}
