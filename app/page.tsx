import Link from "next/link";
import { FileText, Handshake, MapPinned, Phone, ArrowRight, ExternalLink, UserCheck } from "lucide-react";
import PlotCard, { Plot } from "@/components/PlotCard";

const featured: Plot[] = [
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
];

const stats = [
  { value: "5.0", label: "Rating on Google — 4 reviews" },
  { value: "100%", label: "Titles verified before allocation" },
  { value: "Gwarinpa", label: "Based in Gwarinpa, serving all of Abuja" },
];

const steps = [
  {
    icon: Phone,
    step: "01",
    title: "Enquiry",
    body: "You tell us your budget, preferred area, and what the land is for.",
  },
  {
    icon: MapPinned,
    step: "02",
    title: "Site inspection",
    body: "We walk the plot with you, or send verified photos and coordinates if you're abroad.",
  },
  {
    icon: FileText,
    step: "03",
    title: "Title verification",
    body: "C of O, R of O, or Excision is checked at the relevant land registry before money changes hands.",
  },
  {
    icon: Handshake,
    step: "04",
    title: "Allocation & handover",
    body: "Deed of assignment signed, survey plan and title documents handed over.",
  },
];

export default function Home() {
  return (
    <div>
      {/* HERO with background image */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{
            backgroundImage: "url('/images/heroimg.jpg')",
          }}
        />
        {/* Extra gradient overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/70 to-ink/90" />
        

        <div className="relative z-10 mx-auto max-w-3xl px-6 py-32 md:py-40 w-full text-center">
          <div className="animate-fade-in-up">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-light mb-6 flex items-center justify-center gap-2">
              <span className="w-6 h-px bg-primary-light" />
              Real Estate Consultant &mdash; Gwarinpa, Abuja
            </p>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl leading-[1.05] text-white">
              Every plot comes with a title you can hand to a lawyer,{" "}
              <span className="text-primary-light">not a story.</span>
            </h1>
            <p className="mt-6 text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
              Angela Mubhad helps individuals and families find verified
              land and property across Gwarinpa, Kado, and the wider Abuja
              area &mdash; with documentation checked before you ever pay a naira.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://wa.me/2347034667835"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-primary text-ink px-8 py-4 font-mono text-xs uppercase tracking-widest hover:bg-primary-light hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 flex items-center gap-2 font-semibold"
              >
                Chat on WhatsApp
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <Link
                href="/listings"
                className="group border border-white/20 text-white px-8 py-4 font-mono text-xs uppercase tracking-widest hover:border-primary hover:text-primary-light transition-all duration-300 flex items-center gap-2"
              >
                View Listings
                <ExternalLink size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="relative -mt-12 z-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="bg-ink/95 backdrop-blur-md border border-primary/10 shadow-xl shadow-black/20 p-8 md:p-10 grid sm:grid-cols-3 gap-8 md:gap-12 animate-fade-in-up delay-300">
            {stats.map((s, i) => (
              <div key={s.label} className={`${i < stats.length - 1 ? "sm:border-r border-primary/10" : ""} pr-0 sm:pr-8`}>
                <p className="text-3xl md:text-4xl font-display text-primary-light">{s.value}</p>
                <p className="text-white/50 text-sm mt-1.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-ink text-white py-28 md:py-36 mt-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>
        {/* Gold accent line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent" />

        <div className="relative mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-light mb-4 flex items-center gap-2">
              <span className="w-6 h-px bg-primary-light" />
              How an allocation actually happens
            </p>
            <h2 className="font-display text-3xl md:text-5xl leading-tight">
              Four steps, in order, every time — nothing skipped for speed.
            </h2>
          </div>

          <div className="mt-16 grid md:grid-cols-4 gap-8">
            {steps.map(({ icon: Icon, step, title, body }, i) => (
              <div
                key={step}
                className="group relative bg-white/[0.03] backdrop-blur-sm rounded-2xl p-7 border border-white/10 hover:bg-white/[0.06] hover:border-primary/30 transition-all duration-500"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon size={22} className="text-primary-light" />
                  </div>
                  <span className="font-mono text-xs text-white/30">Step {step}</span>
                </div>

                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-[calc(100%-8px)] w-[calc(100%-3rem)] h-px bg-gradient-to-r from-primary/30 to-transparent pointer-events-none" />
                )}

                <h3 className="font-display text-xl mb-3 group-hover:text-primary-light transition-colors">{title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED LISTINGS */}
      <section className="mx-auto max-w-6xl px-6 py-28">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-3 flex items-center gap-2">
              <span className="w-6 h-px bg-primary" />
              Featured Parcels
            </p>
            <h2 className="font-display text-3xl md:text-5xl">Currently available</h2>
          </div>
          <Link
            href="/listings"
            className="group font-mono text-sm uppercase tracking-widest inline-flex items-center gap-2 text-muted hover:text-primary transition-colors"
          >
            All listings
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {featured.map((plot, i) => (
            <div key={plot.ref} className="animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
              <PlotCard plot={plot} />
            </div>
          ))}
        </div>
      </section>

      {/* TRUST VALUES */}
      <section className="relative overflow-hidden border-y border-primary/10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.03] via-transparent to-primary/[0.01]" />
        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="text-center mb-14">
            <p className="font-display text-xs uppercase tracking-[0.25em] text-primary-light mb-3 flex items-center justify-center gap-2">
              <span className="w-6 h-px bg-primary" />
              How we work
            </p>
            <h2 className="font-display text-3xl md:text-5xl text-ink">What you can expect</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                icon: UserCheck,
                title: "Direct access",
                body: "You speak with the consultant handling your search — not an assistant or a rotating team.",
              },
              {
                icon: FileText,
                title: "Title-first approach",
                body: "Documentation is checked at the registry before you pay a naira, not after.",
              },
              {
                icon: Phone,
                title: "Clear communication",
                body: "Fees, timelines, and next steps are stated up front. No surprises, no pressure.",
              },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="text-center group">
                <div className="w-14 h-14 border border-primary/20 flex items-center justify-center mx-auto mb-5 group-hover:border-primary/50 transition-all duration-300" style={{ transform: "rotate(45deg)" }}>
                  <Icon size={20} className="text-primary-light" style={{ transform: "rotate(-45deg)" }} />
                </div>
                <h3 className="font-display text-xl mb-2 text-ink group-hover:text-primary transition-colors">{title}</h3>
                <p className="text-muted text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-28">
        <div className="relative bg-ink border border-primary/10 p-10 md:p-16 text-center shadow-2xl overflow-hidden">
          {/* Gold glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary-light/[0.03] rounded-full blur-3xl" />
          {/* Gold top accent */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent" />
          
          <div className="relative">
            <h2 className="font-display text-3xl md:text-5xl max-w-2xl mx-auto text-white leading-tight">
              Tell us what you&rsquo;re looking for. We&rsquo;ll tell you what
              to check before you pay.
            </h2>
            <div className="mt-10 flex justify-center gap-4 flex-wrap">
              <a
                href="https://wa.me/2347034667835"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-primary text-ink px-8 py-4 font-mono text-xs uppercase tracking-widest hover:bg-primary-light transition-all duration-300 flex items-center gap-2 shadow-lg font-semibold"
              >
                WhatsApp 0703 466 7835
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <Link
                href="/contact"
                className="group border border-white/20 text-white px-8 py-4 font-mono text-xs uppercase tracking-widest hover:border-primary hover:text-primary-light transition-all duration-300 flex items-center gap-2"
            >
              Contact Form
            </Link>
          </div>
        </div>
      </div>
    </section>
    </div>
  );
}
