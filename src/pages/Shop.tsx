import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import { products, type ProductCategory } from "../lib/products";

type Filter = "All" | ProductCategory;

export default function Shop() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = useMemo(() => filter === "All" ? products : products.filter((product) => product.category === filter), [filter]);

  return (
    <div>
      <section className="bg-gold-pale py-24">
        <div className="container-site text-center">
          <div className="text-xs font-semibold uppercase tracking-[.2em] text-gold">Shop</div>
          <h1 className="mt-3 font-serif text-5xl">Take the studio home.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-ink-soft">Vanity kits curated by Abhinaya — for DIY lovers, thoughtful gifting and creative nail-art days.</p>
        </div>
      </section>

      <section className="container-site section-pad">
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {(["All", "Starter", "Bridal", "Pro"] as Filter[]).map((item) => (
            <button key={item} type="button" onClick={() => setFilter(item)} className={`rounded-full px-5 py-2.5 text-sm font-semibold ${filter === item ? "bg-gold text-white" : "border border-gold/20 bg-white"}`}>
              {item}
            </button>
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
    </div>
  );
}