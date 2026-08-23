import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, MessageCircle } from "lucide-react";
import { getProductBySlug } from "../lib/products";
import { waLink } from "../lib/whatsapp";
import ProductCard from "../components/ProductCard";
import { products } from "../lib/products";

export default function ProductDetail() {
  const { slug = "" } = useParams();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <section className="container-site section-pad text-center">
        <h1 className="font-serif text-4xl">Kit not found.</h1>
        <Link to="/shop" className="mt-6 inline-flex rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-white">Back to shop</Link>
      </section>
    );
  }

  const related = products.filter((item) => item.id !== product.id).slice(0, 2);
  const message = `Hi Abhinaya! I'm interested in the ${product.name} (₹${product.price}). Could you share availability and details?`;

  return (
    <div>
      <section className="container-site py-8">
        <Link to="/shop" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-ink"><ArrowLeft size={15} /> Back to shop</Link>
      </section>

      <section className="container-site grid gap-10 pb-20 lg:grid-cols-2">
        <div className="image-placeholder flex min-h-[520px] items-center justify-center rounded-[2rem]">
          <span className="rounded-full bg-white/75 px-5 py-2 text-xs uppercase tracking-[.18em] text-ink">Product image</span>
        </div>

        <div className="flex flex-col justify-center">
          <span className="w-fit rounded-full bg-sage-pale px-3 py-1 text-xs font-semibold text-sage">{product.tag}</span>
          <h1 className="mt-4 font-serif text-5xl leading-tight">{product.name}</h1>
          <div className="mt-4 font-serif text-4xl text-gold">₹{product.price.toLocaleString("en-IN")}</div>
          <p className="mt-6 text-base leading-8 text-ink-soft">{product.description}</p>

          <div className="mt-8 rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="font-serif text-2xl">What's included</h2>
            <ul className="mt-4 space-y-3">
              {product.includes.map((item) => <li key={item} className="flex gap-3 text-sm text-ink-mid"><Check size={17} className="mt-0.5 text-sage" />{item}</li>)}
            </ul>
          </div>

          <a href={waLink(message)} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-gold/90">
            <MessageCircle size={18} /> Enquire on WhatsApp
          </a>
          <p className="mt-3 text-center text-xs text-ink-soft">No online payment — confirm your order personally on WhatsApp.</p>
        </div>
      </section>

      <section className="bg-gold-pale section-pad">
        <div className="container-site">
          <h2 className="font-serif text-4xl">You might also like</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">{related.map((item) => <ProductCard key={item.id} product={item} />)}</div>
        </div>
      </section>
    </div>
  );
}