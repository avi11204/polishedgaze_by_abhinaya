import { MapPin, Phone, MessageCircle, Clock } from "lucide-react";
import WhatsAppButton from "../components/WhatsAppButton";
import { WA_MESSAGES } from "../lib/whatsapp";

const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform?embedded=true";

export default function Contact() {
  return (
    <div>
      <section className="gold-gradient py-24 text-center text-white">
        <div className="container-site">
          <div className="text-xs uppercase tracking-[.2em] text-gold">Contact</div>
          <h1 className="mt-3 font-serif text-5xl">Let's plan your next look.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/50">WhatsApp for a personal conversation, or use the booking form to share your preferred time.</p>
        </div>
      </section>

      <section className="container-site grid gap-8 section-pad lg:grid-cols-[.8fr_1.2fr]">
        <div className="space-y-5">
          <div className="rounded-3xl bg-white p-7">
            <MessageCircle className="text-gold" />
            <h2 className="mt-4 font-serif text-2xl">WhatsApp</h2>
            <p className="mt-2 text-sm leading-7 text-ink-soft">Best for design discussions, quick questions and booking conversations.</p>
            <div className="mt-5"><WhatsAppButton message={WA_MESSAGES.booking} label="Chat on WhatsApp" /></div>
          </div>

          <div className="rounded-3xl bg-white p-7">
            <h2 className="font-serif text-2xl">Studio details</h2>
            <div className="mt-5 space-y-4 text-sm text-ink-soft">
              <div className="flex gap-3"><MapPin className="shrink-0 text-gold" size={18} />Coimbatore, Tamil Nadu</div>
              <a href="tel:+917538868865" className="flex gap-3 hover:text-ink"><Phone className="shrink-0 text-gold" size={18} />+917538868865</a>
              <div className="flex gap-3"><Clock className="shrink-0 text-gold" size={18} />Appointments by booking</div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-[2rem] bg-white shadow-sm">
          <div className="border-b border-black/5 p-7">
            <h2 className="font-serif text-3xl">Request an appointment</h2>
            <p className="mt-2 text-sm text-ink-soft">Share your details and preferred slot. We'll confirm personally.</p>
          </div>
          <iframe
            title="Polished Gaze booking form"
            src={GOOGLE_FORM_URL}
            className="h-[720px] w-full border-0"
          />
        </div>
      </section>
    </div>
  );
}