import Link from "next/link";
import { MapPin, Phone, Clock, ArrowUpRight, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-ink text-white mt-24 relative overflow-hidden">
      {/* Gold gradient accent */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent" />

      {/* Subtle diagonal pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: "repeating-linear-gradient(45deg, rgba(201,149,62,0.3) 0px, rgba(201,149,62,0.3) 1px, transparent 1px, transparent 20px)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-12">
        {/* Top section */}
        <div className="grid md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand */}
          <div className="md:col-span-5">
            {/* Diamond logo */}
            <span className="inline-flex items-center justify-center w-10 h-10 border border-primary/50 bg-primary/5 mb-4" style={{ transform: "rotate(45deg)" }}>
              <span className="block w-3 h-3 bg-primary" style={{ transform: "rotate(0deg)" }} />
            </span>
            <span className="block font-display text-2xl mt-3">Angela Mubhad</span>
            <p className="text-primary-light text-xs tracking-[0.25em] uppercase mt-1">
              Real Estate Consultant
            </p>
            <p className="mt-5 text-white/50 text-sm leading-relaxed max-w-sm">
              Real estate consultant in Gwarinpa, trusted for verified land
              and property with proper documentation &mdash; no hidden issues,
              no stories.
            </p>
            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/2347034667835"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 mt-6 text-sm text-primary-light hover:text-primary transition-colors group border border-primary/20 rounded px-4 py-2.5 hover:bg-primary/5"
            >
              <MessageCircle size={16} />
              Start a conversation
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3">
            <p className="font-display text-sm uppercase tracking-[0.2em] text-primary-light mb-6">
              Quick Links
            </p>
            <div className="flex flex-col gap-4">
              {[
                { href: "/listings", label: "Listings" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-white/50 hover:text-white text-sm transition-all duration-300 flex items-center gap-3 group"
                >
                  <span className="w-6 h-px bg-primary/50 group-hover:w-10 transition-all duration-300" />
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <p className="font-display text-sm uppercase tracking-[0.2em] text-primary-light mb-6">
              Contact
            </p>
            <div className="space-y-5 text-sm">
              <a
                href="tel:+2347034667835"
                className="flex items-center gap-3 text-white/50 hover:text-white transition-colors group"
              >
                <span className="w-9 h-9 border border-white/10 flex items-center justify-center group-hover:border-primary/30 transition-colors" style={{ transform: "rotate(45deg)" }}>
                  <Phone size={13} className="text-primary-light" style={{ transform: "rotate(-45deg)" }} />
                </span>
                0703 466 7835
              </a>
              <div className="flex items-start gap-3 text-white/50">
                <span className="w-9 h-9 border border-white/10 flex items-center justify-center shrink-0 mt-0.5" style={{ transform: "rotate(45deg)" }}>
                  <MapPin size={13} className="text-primary-light" style={{ transform: "rotate(-45deg)" }} />
                </span>
                <span>House 16, 22 Rd, Kado, Abuja 900108, Federal Capital Territory</span>
              </div>
              <div className="flex items-start gap-3 text-white/50">
                <span className="w-9 h-9 border border-white/10 flex items-center justify-center shrink-0 mt-0.5" style={{ transform: "rotate(45deg)" }}>
                  <Clock size={13} className="text-primary-light" style={{ transform: "rotate(-45deg)" }} />
                </span>
                <div>
                  <p>Open 24 hours</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between gap-4 text-[11px] text-white/20 uppercase tracking-[0.2em]">
          <span>&copy; {new Date().getFullYear()} Angela Mubhad</span>
          <span className="tracking-[0.15em]">Built on verified titles &mdash; every single time.</span>
        </div>
      </div>
    </footer>
  );
}
