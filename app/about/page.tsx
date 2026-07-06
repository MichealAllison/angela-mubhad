import type { Metadata } from "next";
import { ShieldCheck, FileSearch, Users, Award, ArrowRight, UserCheck } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About | Angela Mubhad — Real Estate Consultant",
};

const standards = [
  {
    icon: FileSearch,
    title: "Title first",
    body: "No plot is listed until its documentation has been checked at the registry.",
  },
  {
    icon: ShieldCheck,
    title: "No hidden costs",
    body: "Survey fees, agency fees, and registry costs are stated up front, not added after commitment.",
  },
  {
    icon: Users,
    title: "Direct communication",
    body: "Clients deal with the consultant directly, not a rotating cast of agents.",
  },
  {
    icon: Award,
    title: "Documented handover",
    body: "Deed of assignment and survey plan are handed over at completion, not promised for later.",
  },
];

export default function About() {
  return (
    <div>
      {/* HERO with background image */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden hero-overlay">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&q=85&auto=format')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/70 to-ink/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent" />

        <div className="relative z-10 mx-auto max-w-6xl px-6 py-32 md:py-40 w-full">
          <div className="max-w-3xl animate-fade-in-up">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-light mb-6 flex items-center gap-2">
              <span className="w-6 h-px bg-primary-light" />
              About Angela Mubhad
            </p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight text-white">
              Built on one rule: no land changes hands until the title is
              clean.
            </h1>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid md:grid-cols-5 gap-12 md:gap-16 items-start">
          <div className="md:col-span-3 space-y-6 text-muted leading-relaxed text-lg">
            <p className="text-ink text-xl font-display leading-relaxed">
              Abuja&rsquo;s land market moves fast, and that speed is exactly
              where most buyers get exposed — plots sold without registry
              checks, families paying for parcels under dispute, agents who
              disappear once the money lands.
            </p>
            <p>
              Angela Mubhad exists to slow that part of the process
              down. Every plot I bring to a client, whether it&rsquo;s a
              residential corner piece in Katampe Extension or a family
              bungalow in Gwarinpa, is checked at the relevant land registry
              before it is ever presented as available. That means confirming
              the title type, checking for competing claims, and walking the
              boundary with a surveyor when needed — before a client commits
              a single naira.
            </p>
            <p>
              I work with individuals buying their first plot,
              families relocating within Abuja, and diaspora clients
              purchasing land remotely — coordinating inspections and
              documentation on their behalf and reporting back with photos,
              coordinates, and copies of the relevant title documents.
            </p>
          </div>

          <div className="md:col-span-2 flex flex-col items-center md:items-end gap-6">
            <div className="bg-ink border border-primary/10 p-6 max-w-xs">
              {/* Gold top accent */}
              <div className="h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent -mx-6 -mt-6 mb-5" />
              <div className="w-14 h-14 border border-primary/20 flex items-center justify-center mb-4" style={{ transform: "rotate(45deg)" }}>
                <UserCheck size={22} className="text-primary-light" style={{ transform: "rotate(-45deg)" }} />
              </div>
              <p className="font-display text-lg text-white">Direct Consultant</p>
              <p className="text-white/50 text-sm mt-2 leading-relaxed">
                You deal directly with Angela &mdash; no middlemen, no handoffs, no
                rotating cast of agents. One point of contact from enquiry to
                handover.
              </p>
              <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-2">
                <span className="w-2 h-2 bg-primary" />
                <span className="font-mono text-[11px] uppercase tracking-wider text-white/30">
                  5.0 rating — 4 Google reviews
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STANDARDS */}
      <section className="bg-ink text-white py-28 md:py-36 relative overflow-hidden">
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
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent" />

        <div className="relative mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-light mb-4 flex items-center gap-2">
              <span className="w-6 h-px bg-primary-light" />
              What we hold ourselves to
            </p>
            <h2 className="font-display text-3xl md:text-5xl leading-tight">
              The standards behind a 5.0 rating
            </h2>
          </div>

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {standards.map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="group bg-white/[0.03] backdrop-blur-sm rounded-2xl p-7 border border-white/10 hover:bg-white/[0.06] hover:border-primary/30 transition-all duration-500"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                  <Icon size={22} className="text-primary-light" />
                </div>
                <h3 className="font-display text-xl mb-3 group-hover:text-primary-light transition-colors">{title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIRECT APPROACH */}
      <section className="border-y border-primary/10">
        <div className="mx-auto max-w-4xl px-6 py-20 md:py-28 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 border border-primary/20 mb-8" style={{ transform: "rotate(45deg)" }}>
            <ShieldCheck className="text-primary-light" size={24} style={{ transform: "rotate(-45deg)" }} />
          </div>
          <p className="font-display text-2xl md:text-4xl leading-snug text-ink font-medium max-w-2xl mx-auto">
            No middlemen. No rotating agents. You deal directly with the
            consultant handling your property search — from the first
            conversation to the deed of assignment.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {["Direct contact", "Title verified upfront", "Clear pricing"].map(
              (tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 border border-primary/20 font-mono text-xs uppercase tracking-wider text-primary-light"
                >
                  {tag}
                </span>
              )
            )}
          </div>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 mt-10 font-mono text-xs uppercase tracking-widest bg-ink text-white px-8 py-4 border border-primary/10 hover:border-primary hover:bg-primary hover:text-ink transition-all duration-300 font-semibold"
          >
            Get in touch
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
}
