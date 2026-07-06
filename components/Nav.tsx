"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, MessageCircle } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/listings", label: "Listings" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ink/95 backdrop-blur-xl shadow-lg shadow-black/20 border-b border-primary/10"
          : "bg-ink/70 backdrop-blur-xl border-b border-white/10"
      }`}
    >
      {/* Gold accent line */}
      <div
        className={`absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent transition-opacity duration-500 ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
      />

      <div className="mx-auto max-w-6xl px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          {/* Diamond logo */}
          <span className="w-10 h-10 border border-primary/50 relative flex items-center justify-center group-hover:scale-110 transition-transform duration-500 overflow-hidden bg-primary/5" style={{ transform: "rotate(45deg)" }}>
            <span className="block w-3 h-3 bg-primary" style={{ transform: "rotate(0deg)" }} />
          </span>
          <span className="font-display text-lg leading-tight text-white">
            Angela Mubhad
            <span className={`block text-[11px] tracking-[0.2em] uppercase transition-colors duration-300 ${scrolled ? "text-primary-light" : "text-white/60"}`}>
              Real Estate Consultant
            </span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => {
            const isActive = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`relative px-5 py-2 text-sm tracking-widest uppercase transition-all duration-300 ${
                  isActive
                    ? "text-primary-light"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {l.label}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-[2px] bg-primary rounded-full" />
                )}
                {!isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-primary/50 rounded-full group-hover:w-6 transition-all duration-300" />
                )}
              </Link>
            );
          })}
          <a
            href="https://wa.me/2347034667835"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-4 bg-primary text-ink px-5 py-2.5 rounded font-mono text-xs uppercase tracking-widest hover:bg-primary-light hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 font-semibold flex items-center gap-2"
          >
            <MessageCircle size={14} />
            WhatsApp
          </a>
        </nav>

        <button
          className="md:hidden relative z-50 w-10 h-10 flex items-center justify-center rounded hover:bg-white/10 transition-colors text-white"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden animate-fade-in"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Mobile drawer */}
      <nav
        className={`fixed top-0 right-0 h-full w-72 bg-ink border-l border-primary/10 shadow-2xl z-40 md:hidden transform transition-transform duration-500 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Gold accent on drawer */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary/20 via-primary to-primary/20" />
        
        <div className="pt-24 px-8 flex flex-col gap-2">
          {links.map((l) => {
            const isActive = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`px-4 py-3 rounded font-display text-lg tracking-wide transition-all duration-200 ${
                  isActive
                    ? "text-primary-light bg-primary/10 border-l-2 border-primary"
                    : "text-white/60 hover:text-white hover:bg-white/5 border-l-2 border-transparent"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
          <div className="border-t border-white/10 my-4" />
          <a
            href="https://wa.me/2347034667835"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-ink px-4 py-3 rounded font-mono text-xs uppercase tracking-widest text-center hover:bg-primary-light transition-all duration-300 font-semibold flex items-center justify-center gap-2"
          >
            <MessageCircle size={14} />
            WhatsApp Us
          </a>
        </div>
      </nav>
    </header>
  );
}
