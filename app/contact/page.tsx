"use client";

import { useState } from "react";
import { Phone, MapPin, Send, ArrowRight, Mail, MessageCircle } from "lucide-react";

export default function Contact() {
  const [name, setName] = useState("");
  const [budget, setBudget] = useState("");
  const [area, setArea] = useState("");
  const [message, setMessage] = useState("");

  const waMessage = encodeURIComponent(
    `Hello, my name is ${name || "___"}.\nBudget: ${budget || "___"}\nPreferred area: ${area || "___"}\n\n${message || ""}`
  );

  const contactDetails = [
    {
      icon: MapPin,
      label: "Office",
      content: "House 16, 22 Rd, Kado, Abuja 900108, Federal Capital Territory",
    },
    {
      icon: Phone,
      label: "Phone",
      content: (
        <a href="tel:+2347034667835" className="hover:text-primary-light transition-colors">
          0703 466 7835
        </a>
      ),
    },
    {
      icon: Mail,
      label: "Hours",
      content: (
        <div>
          <p>Open 24 hours</p>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Header with background */}
      <section className="relative overflow-hidden hero-overlay border-b border-white/10">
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
            Get In Touch
          </p>
          <h1 className="font-display text-4xl md:text-5xl max-w-2xl leading-tight text-white">
            Tell us your budget and preferred area
          </h1>
          <p className="mt-5 text-white/70 max-w-xl text-lg">
            We&rsquo;ll respond with verified options that match, and what
            to check on each one before you commit.
          </p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="grid md:grid-cols-5 gap-12">
          {/* FORM */}
          <div className="md:col-span-3">
            <div className="bg-ink border border-primary/10 p-8 md:p-10">
              {/* Gold accent */}
              <div className="h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent -mx-8 -mt-8 mb-8" />
              <form
                className="space-y-6"
                onSubmit={(e) => {
                  e.preventDefault();
                  window.open(`https://wa.me/2347034667835?text=${waMessage}`, "_blank");
                }}
              >
                <div>
                  <label className="font-mono text-xs uppercase tracking-widest text-white/50">
                    Full name <span className="text-primary-light">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-2 w-full border border-white/10 bg-white/5 px-4 py-3.5 text-white font-body focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all placeholder:text-white/20"
                    placeholder="Your name"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-mono text-xs uppercase tracking-widest text-white/50">
                      Budget (₦)
                    </label>
                    <input
                      type="text"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="mt-2 w-full border border-white/10 bg-white/5 px-4 py-3.5 text-white font-body focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all placeholder:text-white/20"
                      placeholder="e.g. 20,000,000"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-xs uppercase tracking-widest text-white/50">
                      Preferred area
                    </label>
                    <input
                      type="text"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="mt-2 w-full border border-white/10 bg-white/5 px-4 py-3.5 text-white font-body focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all placeholder:text-white/20"
                      placeholder="e.g. Katampe, Guzape"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-mono text-xs uppercase tracking-widest text-white/50">
                    What are you looking for?
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-2 w-full border border-white/10 bg-white/5 px-4 py-3.5 text-white font-body focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all placeholder:text-white/20 resize-none"
                    placeholder="Land for personal use, investment, family home..."
                  />
                </div>

                <button
                  type="submit"
                  className="group w-full flex items-center justify-center gap-2 bg-primary text-ink px-6 py-4 font-mono text-xs uppercase tracking-widest hover:bg-primary-light transition-all duration-300 font-semibold"
                >
                  <Send size={16} /> Send via WhatsApp
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>

          {/* OFFICE INFO */}
          <div className="md:col-span-2 space-y-6 animate-fade-in-up delay-200">
            {contactDetails.map(({ icon: Icon, label, content }) => (
              <div
                key={label}
                className="bg-ink border border-primary/10 p-6 hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 border border-white/10 flex items-center justify-center group-hover:border-primary/30 transition-colors" style={{ transform: "rotate(45deg)" }}>
                    <Icon size={16} className="text-primary-light" style={{ transform: "rotate(-45deg)" }} />
                  </div>
                  <p className="font-mono text-xs uppercase tracking-widest text-white/50">{label}</p>
                </div>
                <div className="text-white/60 text-sm pl-[3.25rem] leading-relaxed">{content}</div>
              </div>
            ))}

            {/* Quick WhatsApp */}
            <div className="bg-ink border border-primary/10 p-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 border border-primary/30 flex items-center justify-center" style={{ transform: "rotate(45deg)" }}>
                  <MessageCircle size={14} className="text-primary-light" style={{ transform: "rotate(-45deg)" }} />
                </div>
                <p className="font-mono text-xs uppercase tracking-widest text-primary-light">
                  Prefer to chat now?
                </p>
              </div>
              <p className="text-white/50 text-sm mb-4 ml-0">
                Reach out directly on WhatsApp and we&rsquo;ll respond within
                minutes.
              </p>
              <a
                href="https://wa.me/2347034667835"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-primary-light font-mono text-xs uppercase tracking-widest hover:text-primary transition-colors border border-primary/20 px-4 py-2.5 hover:bg-primary/5"
              >
                <MessageCircle size={14} />
                Start chat
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
