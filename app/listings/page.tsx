import type { Metadata } from "next";
import { ArrowRight, SlidersHorizontal, Search } from "lucide-react";
import PlotCard, { Plot } from "@/components/PlotCard";

export const metadata: Metadata = {
  title: "Listings | Angela Mubhad — Real Estate Consultant",
};

const plots: Plot[] = [
  {
    ref: "GZP/2026/041",
    title: "Guzape Hills Residential Plot",
    location: "Guzape, Abuja",
    size: "648 sqm",
    price: "₦42,000,000",
    status: "Available",
    titleDoc: "C of O",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80&auto=format",
  },
  {
    ref: "KTP/2026/018",
    title: "Katampe Extension Corner Piece",
    location: "Katampe Extension, Abuja",
    size: "500 sqm",
    price: "₦28,500,000",
    status: "Available",
    titleDoc: "R of O",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80&auto=format",
  },
  {
    ref: "LFC/2025/097",
    title: "Life Camp Estate Plot",
    location: "Life Camp, Abuja",
    size: "600 sqm",
    price: "₦19,900,000",
    status: "Reserved",
    titleDoc: "Excision",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80&auto=format",
  },
  {
    ref: "IDU/2026/003",
    title: "Idu Industrial Layout Plot",
    location: "Idu, Abuja",
    size: "1,000 sqm",
    price: "₦35,000,000",
    status: "Available",
    titleDoc: "C of O",
    image: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=600&q=80&auto=format",
  },
  {
    ref: "KUJ/2025/112",
    title: "Kuje Affordable Family Plot",
    location: "Kuje, Abuja",
    size: "450 sqm",
    price: "₦8,750,000",
    status: "Available",
    titleDoc: "R of O",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80&auto=format",
  },
  {
    ref: "GWR/2025/066",
    title: "Gwarinpa 3-Bedroom Bungalow",
    location: "Gwarinpa, Abuja",
    size: "550 sqm",
    price: "₦95,000,000",
    status: "Sold Out",
    titleDoc: "C of O",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=80&auto=format",
  },
];

export default function Listings() {
  return (
    <div>
      {/* Header */}
      <section className="relative overflow-hidden border-b border-white/10 hero-overlay">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=85&auto=format')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/70 to-ink/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent" />

        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:py-28 animate-fade-in-up">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-light mb-4 flex items-center gap-2">
            <span className="w-6 h-px bg-primary-light" />
            Register of Parcels
          </p>
          <h1 className="font-display text-4xl md:text-5xl max-w-2xl leading-tight text-white">
            Available land &amp; property
          </h1>
          <p className="mt-5 text-white/70 max-w-xl text-lg">
            Every parcel listed here has a title status shown up front —
            Certificate of Occupancy, Right of Occupancy, or Excision — so
            you know exactly what you&rsquo;re verifying before you visit.
          </p>
        </div>
      </section>

      {/* Filters bar */}
      <section className="border-b border-border/60 bg-white/80 backdrop-blur-md sticky top-20 z-30">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="text"
                placeholder="Search location..."
                className="w-48 md:w-64 pl-9 pr-4 py-2 bg-surface border border-border/60 rounded-lg text-sm font-body focus:outline-none focus:border-primary transition-colors placeholder:text-muted/30"
              />
            </div>
            <button className="flex items-center gap-2 px-3 py-2 border border-border/60 rounded-lg text-xs font-mono uppercase tracking-widest text-muted hover:border-primary hover:text-primary transition-all">
              <SlidersHorizontal size={13} />
              <span className="hidden sm:inline">Filter</span>
            </button>
          </div>
          <p className="font-mono text-xs text-muted">
            <span className="text-ink">{plots.length}</span> parcels listed
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plots.map((plot, i) => (
            <div key={plot.ref} className="animate-fade-in-up" style={{ animationDelay: `${i * 80}ms` }}>
              <PlotCard plot={plot} />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 bg-gradient-to-br from-primary/[0.03] to-accent/[0.03] rounded-3xl border border-border/60 p-10 md:p-14 text-center">
          <div className="max-w-lg mx-auto">
            <p className="font-display text-2xl md:text-3xl">
              Don&rsquo;t see what you&rsquo;re looking for?
            </p>
            <p className="text-muted mt-3 leading-relaxed">
              New parcels are verified and listed regularly. Tell us your
              budget and preferred area and we&rsquo;ll match you directly.
            </p>
            <a
              href="https://wa.me/2347034667835"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 mt-8 bg-primary text-white px-7 py-3.5 rounded-xl font-mono text-sm uppercase tracking-widest hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/20 transition-all duration-300"
            >
              WhatsApp Us
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
