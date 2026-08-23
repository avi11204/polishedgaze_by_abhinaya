import { Check, HeartHandshake, Sparkles, Crown } from "lucide-react";
import WhatsAppButton from "../components/WhatsAppButton";

const services = [
  {
    icon: Sparkles,
    name: "Simple Elegance",
    price: 499,
    description: "For clean, polished looks that work beautifully every day.",
    features: ["Solid colour / French", "Up to 2 hrs", "Gel finish", "1 revision"],
  },
  {
    icon: HeartHandshake,
    name: "Artistry",
    price: 899,
    featured: true,
    description: "For custom nail art when you want something distinctly yours.",
    features: ["Custom design", "Up to 3 hrs", "Nail art + embellishments", "2 revisions"],
  },
  {
    icon: Crown,
    name: "Bridal",
    price: 1499,
    description: "A considered bridal experience from consultation to final set.",
    features: ["Full bridal set", "Consultation included", "Trial session", "Priority booking"],
  },
];

export default function Services() {
  return (
    <div>
      <section className="gold-gradient py-24 text-center text-white">
        <div className="container-site">
          <div className="text-xs uppercase tracking-[.2em] text-gold">Services & Pricing</div>
          <h1 className="mt-3 font-serif text-5xl">Simple, honest pricing.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/50">No hidden costs. Full transparency — because you deserve to know before you book.</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site grid gap-6 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article key={service.name} className={`relative rounded-[2rem] border bg-white p-8 ${service.featured ? "border-gold shadow-xl shadow-gold/10" : "border-black/5"}`}>
                {service.featured && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-4 py-1 text-xs font-semibold text-white">Most popular</span>}
                <Icon className="text-gold" size={26} />
                <h2 className="mt-6 font-serif text-3xl">{service.name}</h2>
                <p className="mt-3 text-sm leading-7 text-ink-soft">{service.description}</p>
                <div className="mt-7 font-serif text-4xl text-gold">₹{service.price}<span className="font-sans text-sm text-ink-soft"> / session</span></div>
                <ul className="my-7 space-y-3">
                  {service.features.map((feature) => <li key={feature} className="flex gap-2 text-sm text-ink-mid"><Check size={16} className="mt-0.5 text-sage" />{feature}</li>)}
                </ul>
                <WhatsAppButton message={`Hi Abhinaya! I'd like to book the ${service.name} nail session.`} label={`Book ${service.name}`} className="w-full justify-center" />
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-white section-pad">
        <div className="container-site grid gap-10 md:grid-cols-2">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[.18em] text-sage">Before your appointment</div>
            <h2 className="mt-3 font-serif text-4xl">Bring your ideas. We'll refine them together.</h2>
          </div>
          <div className="space-y-4 text-sm leading-7 text-ink-soft">
            <p>References are welcome. If you know the colour, occasion or mood you want, send it before your appointment.</p>
            <p>Not sure what works? That's completely fine. The consultation is part of the experience, especially for bridal appointments.</p>
            <p>Final pricing can vary for unusually detailed requests. We'll confirm everything before starting.</p>
          </div>
        </div>
      </section>
    </div>
  );
}