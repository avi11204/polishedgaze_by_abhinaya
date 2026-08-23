import { Link } from "react-router-dom";
import type { BlogPostMeta } from "../lib/blog";
import { ArrowUpRight } from "lucide-react";

interface BlogCardProps {
  post: BlogPostMeta;
  featured?: boolean;
}

const backgrounds = {
  rose: "bg-rose-pale",
  sage: "bg-sage-pale",
  gold: "bg-gold-pale",
};

const foregrounds = {
  rose: "text-rose",
  sage: "text-sage",
  gold: "text-[#8B6A1A]",
};

export default function BlogCard({ post, featured = false }: BlogCardProps) {
  return (
    <article className={`group overflow-hidden rounded-3xl border border-black/5 bg-white ${featured ? "md:col-span-2" : ""}`}>
      <Link to={`/blog/${post.slug}`} className={`image-placeholder flex ${featured ? "min-h-64" : "min-h-48"} items-center justify-center ${backgrounds[post.accent]}`}>
        <span className={`text-xs uppercase tracking-[.18em] ${foregrounds[post.accent]}`}>Blog image</span>
      </Link>
      <div className="p-6">
        <div className={`text-xs font-semibold uppercase tracking-[.12em] ${foregrounds[post.accent]}`}>{post.category}</div>
        <Link to={`/blog/${post.slug}`} className="mt-2 block">
          <h3 className="font-serif text-2xl leading-tight text-ink transition group-hover:text-gold">{post.title}</h3>
        </Link>
        <p className="mt-3 text-sm leading-7 text-ink-soft">{post.excerpt}</p>
        <div className="mt-5 flex items-center justify-between text-xs text-ink-soft">
          <span>{post.readTime} · {post.date}</span>
          <Link to={`/blog/${post.slug}`} className="inline-flex items-center gap-1 font-semibold text-ink">Read <ArrowUpRight size={14} /></Link>
        </div>
      </div>
    </article>
  );
}