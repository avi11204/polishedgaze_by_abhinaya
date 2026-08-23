import type { ReactNode } from "react";
import {
  Instagram,
  Phone,
  MapPin,
  MessageCircle,
  Map,
} from "lucide-react";
import { Link } from "react-router-dom";

import WhatsAppButton from "./WhatsAppButton";
import { WA_MESSAGES } from "../lib/whatsapp";

export default function Footer(){
  return (
    <footer className="bg-[#100C0F] text-white">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        {/* BRAND */}
        <div>
          <div className="font-serif text-2xl">Polished Gaze</div>

          <p className="mt-3 max-w-xs text-sm leading-7 text-white/45">
            Nail art studio in Coimbatore. Crafting designs with intention
            since 2022.
          </p>

          <div className="mt-5">
            <WhatsAppButton
              message={WA_MESSAGES.booking}
              label="WhatsApp us"
            />
          </div>
        </div>

        {/* NAVIGATION */}
        <FooterColumn title="Navigate">
          <FooterLink to="/gallery">Gallery</FooterLink>
          <FooterLink to="/services">Services</FooterLink>
          <FooterLink to="/shop">Shop</FooterLink>
          <FooterLink to="/blog">Blog</FooterLink>
          <FooterLink to="/about">About</FooterLink>
          <FooterLink to="/achievements">Achievements</FooterLink>
          <FooterLink to="/location">Find Us</FooterLink>
        </FooterColumn>

        {/* CONTACT */}
        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[.16em] text-white/40">
            Contact
          </h3>

          <div className="space-y-3 text-sm text-white/45">
            <a
              className="flex items-center gap-2 transition hover:text-white"
              href="https://wa.me/917538868865?text=Hello!%20I%20want%20to%20book%20an%20appointment."
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={15} />
              WhatsApp
            </a>

            <a
              className="flex items-center gap-2 transition hover:text-white"
              href="https://instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              <Instagram size={15} />
              Instagram
            </a>

            <a
              className="flex items-center gap-2 transition hover:text-white"
              href="tel:+917538868865"
            >
              <Phone size={15} />
              Phone
            </a>

            <Link
              to="/location"
              className="flex items-center gap-2 transition hover:text-white"
            >
              <MapPin size={15} />
              Coimbatore, Tamil Nadu
            </Link>

            <Link
              to="/location"
              className="flex items-center gap-2 transition hover:text-white"
            >
              <Map size={15} />
              Find our studio
            </Link>
          </div>
        </div>

        {/* LEGAL */}
        <FooterColumn title="Legal">
          <FooterLink to="/contact">Privacy Policy</FooterLink>
          <FooterLink to="/contact">Refund Policy</FooterLink>
          <FooterLink to="/contact">Terms & Conditions</FooterLink>
          <FooterLink to="/location">Find Us</FooterLink>
        </FooterColumn>
      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col justify-between gap-3 py-5 text-xs text-white/25 sm:flex-row">
          <span>
            © {new Date().getFullYear()} Polished Gaze by Abhinaya · Coimbatore
          </span>

          <span>Made with care for beautiful details.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div>
      <h3 className="mb-4 text-xs font-semibold uppercase tracking-[.16em] text-white/40">
        {title}
      </h3>

      <div className="flex flex-col gap-2">{children}</div>
    </div>
  );
}

function FooterLink({
  to,
  children,
}: {
  to: string;
  children: ReactNode;
}) {
  return (
    <Link
      to={to}
      className="text-sm text-white/45 transition hover:text-white"
    >
      {children}
    </Link>
  );
}