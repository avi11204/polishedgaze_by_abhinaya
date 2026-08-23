import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import WhatsAppButton from "../components/WhatsAppButton";
import { WA_MESSAGES } from "../lib/whatsapp";

type Category = "All" | "Bridal" | "Casual" | "Seasonal" | "Minimal";

const designs = [
  { id: 1, title: "Pearl Bridal", category: "Bridal", tone: "rose" },
  { id: 2, title: "Soft French", category: "Minimal", tone: "gold" },
  { id: 3, title: "Petal Detail", category: "Seasonal", tone: "rose" },
  { id: 4, title: "Everyday Nude", category: "Casual", tone: "sage" },
  { id: 5, title: "Wedding Gold", category: "Bridal", tone: "gold" },
  { id: 6, title: "Garden Floral", category: "Seasonal", tone: "rose" },
  { id: 7, title: "Clean Lines", category: "Minimal", tone: "sage" },
  { id: 8, title: "Weekend Blush", category: "Casual", tone: "rose" },
];

const tones = {
  rose: "from-rose-light to-rose-pale",
  gold: "from-gold-light to-gold-pale",
  sage: "from-sage-light to-sage-pale",
};

export default function Gallery() {
  const [category, setCategory] = useState<Category>("All");
  const filtered = useMemo(() => category === "All" ? designs : designs.filter((item) => item.category === category), [category]);

  return (
    <div>
      <PageHero eyebrow="Gallery" title="A little inspiration before you book." text="Browse by occasion, mood and style. Save your favourites and bring them to your appointment." />
      <section className="container-site section-pad">
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {(["All", "Bridal", "Casual", "Seasonal", "Minimal"] as Category[]).map((item) => (
            <button key={item} type="button" onClick={() => setCategory(item)} className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${category === item ? "bg-gold text-white" : "border border-gold/20 bg-white text-ink-mid hover:bg-gold-pale"}`}>
              {item}
            </button>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((design) => (
            <article key={design.id} className="group overflow-hidden rounded-3xl bg-white shadow-sm">
              <div className={`image-placeholder aspect-square bg-gradient-to-br ${tones[design.tone as keyof typeof tones]}`} />
              <div className="flex items-center justify-between p-5">
                <div>
                  <h2 className="font-serif text-xl">{design.title}</h2>
                  <p className="mt-1 text-xs uppercase tracking-[.12em] text-ink-soft">{design.category}</p>
                </div>
                <span className="h-2 w-2 rounded-full bg-gold" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-[2rem] bg-ink p-8 text-center text-white sm:p-12">
          <h2 className="font-serif text-3xl">Found a design you love?</h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-white/45">Send the reference on WhatsApp and we can discuss how to make it yours.</p>
          <div className="mt-6"><WhatsAppButton message={WA_MESSAGES.booking} label="Share a reference & book" /></div>
        </div>
      </section>
    </div>
  );
}

function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="gold-gradient py-24 text-center text-white">
      <div className="container-site">
        <div className="text-xs uppercase tracking-[.2em] text-gold">{eyebrow}</div>
        <h1 className="mx-auto mt-3 max-w-3xl font-serif text-5xl">{title}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/50">{text}</p>
      </div>
    </section>
  );
}