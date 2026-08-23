import type { AnchorHTMLAttributes, ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import { waLink } from "../lib/whatsapp";

interface WhatsAppButtonProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  message: string;
  label?: string;
  icon?: ReactNode;
  floating?: boolean;
}

export default function WhatsAppButton({
  message,
  label = "Chat on WhatsApp",
  className = "",
  icon,
  floating = false,
  ...props
}: WhatsAppButtonProps) {
  if (floating) {
    return (
      <a
        href={waLink(message)}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className={`fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-105 ${className}`}
        {...props}
      >
        <MessageCircle size={25} />
      </a>
    );
  }

  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-gold/90 hover:shadow-lg ${className}`}
      {...props}
    >
      {icon ?? <MessageCircle size={16} />}
      <span>{label}</span>
    </a>
  );
}