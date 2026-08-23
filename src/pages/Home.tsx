import { Link } from "react-router-dom";
import { ArrowRight, Check, Sparkles } from "lucide-react";

import WhatsAppButton from "../components/WhatsAppButton";
import BlogCard from "../components/BlogCard";
import ProductCard from "../components/ProductCard";
import AchievementPreview from "../components/AchievementPreview";

import { WA_MESSAGES } from "../lib/whatsapp";
import { products } from "../lib/products";
import { blogPosts } from "../lib/blog";

const services = [
  {
    name: "Simple Elegance",
    price: 499,
    features: ["Solid colour / French", "Up to 2 hrs", "Gel finish", "1 revision"],
  },
  {
    name: "Artistry",
    price: 899,
    featured: true,
    features: [
      "Custom design",
      "Up to 3 hrs",
      "Nail art + embellishments",
      "2 revisions",
    ],
  },
  {
    name: "Bridal",
    price: 1499,
    features: [
      "Full bridal set",
      "Consultation included",
      "Trial session",
      "Priority booking",
    ],
  },
];

const testimonials: [string, string][] = [
  [
    "The detailing was so thoughtful. I showed one reference and Abhinaya made it feel completely mine.",
    "Priya",
  ],
  [
    "I was nervous because I had never done nail art before. The whole appointment felt relaxed and personal.",
    "Nandhini",
  ],
  [
    "The bridal consultation made everything so easy. My final set photographed beautifully.",
    "Keerthana",
  ],
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="gold-gradient hero-pattern relative overflow-hidden text-ink">
        <div className="container-site grid min-h-[680px] items-center gap-12 py-20 lg:grid-cols-2 lg:py-24">
          <div>
            <div className="mb-5 flex items-center gap-3 text-xs uppercase tracking-[.2em] text-gold">
              <span className="h-px w-8 bg-gold" />
              Nail art studio · Coimbatore 
            </div>

            <h1 className="max-w-xl font-serif text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
              Where nails become <em className="text-gold">art.</em>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-ink-mid sm:text-lg">
              From intricate bridal sets to everyday elegance — every design
              is crafted with intention.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <WhatsAppButton
                message={WA_MESSAGES.booking}
                label="Book a session"
              />

              <Link
                to="/shop"
                className="rounded-full border border-gold/40 px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-gold-pale"
              >
                Shop vanity kits
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-ink-soft">
              <span>200+ happy clients</span>
              <span>Bridal specialist</span>
              <span>Premium products</span>
            </div>
          </div>

          <div className="relative">
            <div className="float-soft aspect-[4/5] rounded-[2rem] border border-gold/30 bg-white/5 p-4 shadow-2xl">
              <div className="image-placeholder flex h-full items-end justify-center overflow-hidden rounded-[1.5rem]">
                <div className="mb-8 rounded-full border border-gold/40 bg-cream/80 px-5 py-3 text-xs uppercase tracking-[.18em] text-ink">
                  Hero nail-art photo
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-gold/25 bg-ink/90 p-5 backdrop-blur sm:block">
              <Sparkles className="text-gold" size={20} />
              <p className="mt-2 font-serif text-lg text-white">
                Crafted with intention
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="border-b border-black/5 bg-white">
        <div className="container-site grid gap-4 py-5 text-center text-sm text-ink-soft sm:grid-cols-5">
          {[
            "200+ happy clients",
            "Bridal specialist",
            "Premium products only",
            "Coimbatore's finest",
            "2–3 hr session care",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center justify-center gap-2"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section className="section-pad">
        <SectionHeading
          label="Gallery"
          title="The work speaks for itself"
          subtitle="Browse designs by occasion, style, or season."
        />

        <div className="container-site mt-8">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <GalleryTile large label="Featured design" />
            <GalleryTile label="Bridal" />
            <GalleryTile label="Floral" />
            <GalleryTile label="Minimal" />
            <GalleryTile label="Ombre" />
            <GalleryTile label="Seasonal" />
          </div>

          <div className="mt-7 text-center">
            <Link
              to="/gallery"
              className="font-semibold text-gold underline underline-offset-4"
            >
              View full gallery →
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT / ARTIST */}
      <section className="bg-white section-pad">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2">
          <div className="image-placeholder flex min-h-[380px] items-end rounded-[2rem] p-8">
            <span className="rounded-full bg-white/80 px-4 py-2 text-xs uppercase tracking-[.16em] text-ink">
              Artist photo
            </span>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-[.18em] text-sage">
              Meet the artist
            </div>

            <h2 className="mt-3 font-serif text-4xl leading-tight">
              Abhinaya&apos;s story starts with a wedding.
            </h2>

            <p className="mt-5 text-base leading-8 text-ink-soft">
              A glimpse of nail art at a cousin&apos;s wedding sparked
              something — a dream turned into a studio, one design at a time.
              Every nail tells a story. Every client is a collaboration.
            </p>

            <Link
              to="/about"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/25 px-5 py-2.5 text-sm font-semibold"
            >
              Read full story
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-pad">
        <SectionHeading
          label="Services & Pricing"
          title="Simple, honest pricing"
          subtitle="No hidden costs. Full transparency — because you deserve to know before you book."
        />

        <div className="container-site mt-10 grid gap-5 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.name}
              className={`relative rounded-3xl border bg-white p-7 text-center ${
                service.featured
                  ? "border-gold shadow-lg shadow-gold/10"
                  : "border-black/5"
              }`}
            >
              {service.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-4 py-1 text-xs font-semibold text-white">
                  Most popular
                </span>
              )}

              <h3 className="text-sm font-semibold text-ink-mid">
                {service.name}
              </h3>

              <div className="mt-3 font-serif text-4xl text-gold">
                ₹{service.price}
                <span className="font-sans text-sm text-ink-soft">
                  /session
                </span>
              </div>

              <ul className="my-7 text-left text-sm text-ink-soft">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-2 border-b border-black/5 py-3"
                  >
                    <Check size={15} className="mt-0.5 text-sage" />
                    {feature}
                  </li>
                ))}
              </ul>

              <WhatsAppButton
                message={`Hi Abhinaya! I'd like to book the ${service.name} nail session.`}
                label="Book this"
                className="w-full justify-center"
              />
            </div>
          ))}
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <AchievementPreview />

      {/* SHOP */}
      <section className="bg-gold-pale section-pad">
        <SectionHeading
          label="Shop"
          title="Take the studio home"
          subtitle="Vanity kits curated by Abhinaya — for DIY lovers and gift hunters."
        />

        <div className="container-site mt-10 grid gap-5 md:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/shop"
            className="font-semibold text-gold underline underline-offset-4"
          >
            View all kits →
          </Link>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-white section-pad">
        <SectionHeading
          label="Kind words"
          title="Loved by the people who wear the work"
        />

        <div className="container-site mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map(([quote, name]) => (
            <figure key={name} className="rounded-3xl bg-cream p-7">
              <div className="mb-5 text-gold">★★★★★</div>

              <blockquote className="font-serif text-lg italic leading-8 text-ink-mid">
                “{quote}”
              </blockquote>

              <figcaption className="mt-5 text-sm font-semibold text-ink-soft">
                — {name}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* BLOG */}
      <section className="section-pad">
        <SectionHeading
          label="From the studio"
          title="Read, explore, get inspired"
          subtitle="Nail care tips, design guides, and honest thoughts from the studio."
        />

        <div className="container-site mt-10 grid gap-5 md:grid-cols-4">
          {blogPosts.map((post) => (
            <BlogCard
              key={post.slug}
              post={post}
              featured={post.featured}
            />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/blog"
            className="font-semibold text-gold underline underline-offset-4"
          >
            View all posts →
          </Link>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-ink px-5 py-20 text-center text-white">
        <h2 className="font-serif text-4xl sm:text-5xl">
          Ready for your next look?
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/45">
          Book via WhatsApp for a personal chat, or fill the booking form for
          time slots.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <WhatsAppButton
            message={WA_MESSAGES.booking}
            label="Book on WhatsApp"
          />

        
        </div>
      </section>
    </>
  );
}

function SectionHeading({
  label,
  title,
  subtitle,
}: {
  label: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="container-site text-center">
      <div className="text-xs font-semibold uppercase tracking-[.18em] text-gold">
        {label}
      </div>

      <h2 className="mt-2 font-serif text-4xl leading-tight sm:text-5xl">
        {title}
      </h2>

      {subtitle && (
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-ink-soft">
          {subtitle}
        </p>
      )}
    </div>
  );
}

function GalleryTile({
  label,
  large = false,
}: {
  label: string;
  large?: boolean;
}) {
  return (
    <div
      className={`image-placeholder flex min-h-56 items-end rounded-2xl p-4 ${
        large ? "col-span-2 md:row-span-2 md:min-h-[470px]" : ""
      }`}
    >
      <span className="rounded-full bg-white/75 px-3 py-1 text-xs font-semibold text-ink-mid">
        {label}
      </span>
    </div>
  );
}