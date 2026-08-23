import BlogCard from "../components/BlogCard";
import { blogPosts } from "../lib/blog";

export default function Blog() {
  return (
    <div>
      <section className="bg-white py-24 text-center">
        <div className="container-site">
          <div className="text-xs font-semibold uppercase tracking-[.2em] text-gold">From the studio</div>
          <h1 className="mt-3 font-serif text-5xl">The Polished Gaze journal.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-ink-soft">Nail care tips, design guides, first-appointment advice and little thoughts from the studio.</p>
        </div>
      </section>
      <section className="container-site section-pad">
        <div className="grid gap-6 md:grid-cols-2">{blogPosts.map((post) => <BlogCard key={post.slug} post={post} featured={post.featured} />)}</div>
      </section>
    </div>
  );
}