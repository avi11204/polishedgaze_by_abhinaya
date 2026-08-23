import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Sparkles } from "lucide-react";
import WhatsAppButton from "./WhatsAppButton";
import { WA_MESSAGES } from "../lib/whatsapp";

const links = [
  { label: "Home", to: "/" },
  { label: "Gallery", to: "/gallery" },
  { label: "Services", to: "/services" },
  { label: "Shop", to: "/shop" },
  { label: "Blog", to: "/blog" },
  { label: "About", to: "/about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gold/20 bg-white/95 backdrop-blur">
      <div className="container-site flex h-18 items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-full border border-gold">
            <span className="h-5 w-5 rotate-45 rounded-sm border border-gold" />
          </span>
          <span className="font-serif text-lg text-ink">Polished Gaze</span>
        </Link>
        <Link
  to="/achievements"
  className="transition hover:text-[#8B6B4A]"
>
  Achievements
</Link>

<Link
  to="/location"
  className="transition hover:text-[#8B6B4A]"
>
  Find Us
</Link>
        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `border-b-2 py-1 text-sm transition ${
                  isActive ? "border-gold text-ink" : "border-transparent text-ink-soft hover:text-ink"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <WhatsAppButton message={WA_MESSAGES.booking} label="Book now" />
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          className="rounded-full border border-gold/30 p-2 lg:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-gold/15 bg-white px-5 pb-6 pt-4 lg:hidden">
          <nav className="container-site flex flex-col gap-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-sm ${isActive ? "bg-gold-pale text-ink" : "text-ink-soft"}`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="mt-2">
              <WhatsAppButton message={WA_MESSAGES.booking} label="Book a session" className="w-full justify-center" />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}