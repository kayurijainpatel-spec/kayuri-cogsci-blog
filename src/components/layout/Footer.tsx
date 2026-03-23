import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-ink/8 mt-24">
      <div className="max-w-4xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-ink/40">
        <p className="font-serif italic">
          Kayuri<span className="text-accent/60">.</span>
        </p>
        <nav className="flex gap-6">
          <Link href="/" className="hover:text-ink transition-colors">Home</Link>
          <Link href="/blog" className="hover:text-ink transition-colors">Blog</Link>
          <Link href="/research" className="hover:text-ink transition-colors">Research</Link>
        </nav>
        <p>© {new Date().getFullYear()} Kayuri</p>
      </div>
    </footer>
  );
}
