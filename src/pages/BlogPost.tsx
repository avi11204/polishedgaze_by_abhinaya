import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import WhatsAppButton from "../components/WhatsAppButton";
import { getBlogPost } from "../lib/blog";
import { WA_MESSAGES } from "../lib/whatsapp";

export default function BlogPost() {
  const { slug = "" } = useParams();
  const post = getBlogPost(slug);

  if (!post) {
    return (
      <section className="container-site section-pad text-center">
        <h1 className="font-serif text-4xl">Post not found.</h1>
        <Link to="/blog" className="mt-6 inline-flex rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-white">Back to blog</Link>
      </section>
    );
  }

  const Content = post.Component;

  return (
    <article>
      <header className="bg-white py-16">
        <div className="container-site">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-ink"><ArrowLeft size={15} /> All posts</Link>
          <div className="mt-10 max-w-4xl">
            <div className="text-xs font-semibold uppercase tracking-[.18em] text-gold">{post.category}</div>
            <h1 className="mt-3 font-serif text-5xl leading-tight sm:text-6xl">{post.title}</h1>
            <p className="mt-5 text-sm text-ink-soft">{post.readTime} · {post.date}</p>
          </div>
        </div>
      </header>

      <div className="container-site grid gap-10 py-14 lg:grid-cols-[1fr_320px]">
        <div className="prose-pg max-w-3xl">
          <Content />
        </div>
        <aside className="h-fit rounded-3xl bg-ink p-7 text-white lg:sticky lg:top-28">
          <div className="text-xs uppercase tracking-[.16em] text-gold">Loved the look?</div>
          <h2 className="mt-3 font-serif text-3xl">Let's make it yours.</h2>
          <p className="mt-3 text-sm leading-7 text-white/45">Send us your reference and we'll chat through your ideas.</p>
          <div className="mt-6"><WhatsAppButton message={WA_MESSAGES.blogLead} label="Book via WhatsApp" className="w-full justify-center" /></div>
        </aside>
      </div>
    </article>
  );
}