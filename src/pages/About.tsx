import { Heart, Sparkles, Star } from "lucide-react";
import WhatsAppButton from "../components/WhatsAppButton";
import { WA_MESSAGES } from "../lib/whatsapp";

const milestones = [
  ["2022", "The first spark", "A wedding-inspired fascination with nail art becomes the beginning of a studio dream."],
  ["2023", "Finding the signature", "Experimenting across minimal, floral, bridal and detailed sets."],
  ["2024", "Growing through clients", "More beautiful collaborations, more references, and a stronger point of view."],
  ["Today", "Crafting with intention", "Polished Gaze brings studio-quality nail art, thoughtful guidance and curated kits together."],
];

export default function About() {
  return (
    <div>
      <section className="gold-gradient py-24 text-center text-white">
        <div className="container-site">
          <div className="text-xs uppercase tracking-[.2em] text-gold">Meet the artist</div>
          <h1 className="mt-3 font-serif text-5xl">Every nail tells a story.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/50">Polished Gaze is a small studio built around artistry, conversation and details that feel like you.</p>
        </div>
      </section>

      <section className="container-site grid items-center gap-12 section-pad lg:grid-cols-2">
        <div className="image-placeholder flex min-h-[500px] rounded-[2rem] p-8">
          <span className="mt-auto rounded-full bg-white/80 px-4 py-2 text-xs uppercase tracking-[.16em]">Artist portrait</span>
        </div>
        <div>
          <div className="flex gap-3 text-gold"><Sparkles size={18} /><Heart size={18} /><Star size={18} /></div>
          <h2 className="mt-5 font-serif text-4xl">Abhinaya's story starts with a wedding.</h2>
          <div className="mt-6 space-y-5 text-sm leading-8 text-ink-soft">
            <p>A glimpse of nail art at a cousin's wedding sparked something — the idea that tiny details could completely change how a person feels.</p>
            <p>That curiosity became practice, practice became a studio, and the studio became a place where every appointment feels collaborative.</p>
            <p>Whether you know exactly what you want or only know that you want to feel a little more put together, the goal is the same: create something intentional.</p>
          </div>
          <div className="mt-7"><WhatsAppButton message={WA_MESSAGES.booking} label="Start a conversation" /></div>
        </div>
      </section>

      <section className="bg-white section-pad">
        <div className="container-site">
          <div className="text-xs font-semibold uppercase tracking-[.18em] text-sage">The journey</div>
          <h2 className="mt-3 font-serif text-4xl">One design at a time.</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {milestones.map(([year, title, body]) => (
              <div key={year} className="rounded-3xl border border-black/5 bg-cream p-7">
                <div className="text-sm font-semibold text-gold">{year}</div>
                <h3 className="mt-2 font-serif text-2xl">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink-soft">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}