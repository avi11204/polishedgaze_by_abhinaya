import { Link } from "react-router-dom";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { Product } from "../lib/products";
import { waLink } from "../lib/whatsapp";

interface ProductCardProps {
  product: Product;
}

const accentClasses = {
  gold: "bg-gold-light text-[#8B6A1A]",
  rose: "bg-rose-light text-rose",
  sage: "bg-sage-light text-sage",
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-gold/15 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <Link to={`/shop/${product.slug}`} className="block">
        <div className={`image-placeholder flex aspect-[4/3] items-center justify-center ${product.accent === "rose" ? "from-rose-light to-rose-pale" : ""}`}>
          <div className="text-center">
            <div className="mx-auto mb-3 grid h-16 w-16 rotate-12 place-items-center rounded-2xl border border-gold/40 bg-white/60">
              <span className="h-9 w-9 rounded-full border border-gold" />
            </div>
            <span className="text-xs uppercase tracking-[.18em] text-ink-soft">Product image</span>
          </div>
        </div>
      </Link>
      <div className="p-5">
        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${accentClasses[product.accent]}`}>
          {product.tag}
        </span>
        <div className="mt-3 flex items-start justify-between gap-3">
          <div>
            <h3 className="font-serif text-xl text-ink">{product.name}</h3>
            <p className="mt-1 text-sm leading-6 text-ink-soft">{product.shortDescription}</p>
          </div>
          <span className="shrink-0 text-lg font-semibold text-gold">₹{product.price.toLocaleString("en-IN")}</span>
        </div>
        <div className="mt-5 flex gap-2">
          <Link to={`/shop/${product.slug}`} className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-gold/25 px-4 py-2.5 text-sm font-semibold text-ink transition hover:bg-gold-pale">
            View details <ArrowUpRight size={15} />
          </Link>
          <a href={waLink(`Hi Abhinaya! I'm interested in the ${product.name}. Could you share details?`)} target="_blank" rel="noreferrer" className="grid h-11 w-11 place-items-center rounded-full bg-gold text-white transition hover:bg-gold/90" aria-label={`Enquire about ${product.name}`}>
            <MessageCircle size={17} />
          </a>
        </div>
      </div>
    </article>
  );
}