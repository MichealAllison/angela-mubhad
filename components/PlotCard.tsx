import Image from "next/image";
import { MapPin, Ruler, BadgeCheck, ImageIcon } from "lucide-react";

export type Plot = {
  ref: string;
  title: string;
  location: string;
  size: string;
  price: string;
  status: "Available" | "Reserved" | "Sold Out";
  titleDoc: string;
  image?: string;
};

const statusConfig: Record<Plot["status"], { color: string; bg: string; dot: string }> = {
  Available: { color: "text-primary-light", bg: "bg-primary/10", dot: "bg-primary" },
  Reserved: { color: "text-accent-light", bg: "bg-accent/10", dot: "bg-accent" },
  "Sold Out": { color: "text-white/30", bg: "bg-white/5", dot: "bg-white/20" },
};

export default function PlotCard({ plot }: { plot: Plot }) {
  const status = statusConfig[plot.status];

  return (
    <div className="group relative bg-ink border border-primary/10 hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden">
      {/* Gold top accent on hover */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
      
      {/* Image section */}
      <div className="relative h-48 overflow-hidden">
        {plot.image ? (
          <>
            <Image
              src={plot.image}
              alt={plot.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-ink-light">
            <ImageIcon size={40} className="text-primary/20" />
          </div>
        )}
        {/* Status badge on image */}
        <span className={`absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-mono uppercase tracking-wider ${status.color} ${status.bg} shadow-sm`}>
          <span className={`w-1.5 h-1.5 ${status.dot}`} />
          {plot.status}
        </span>
        {/* Ref on image */}
        <span className="absolute top-3 left-3 font-mono text-[10px] tracking-[0.2em] uppercase text-white/60">
          {plot.ref}
        </span>
      </div>

      <div className="p-5 flex flex-col gap-3 flex-1">
        {/* Title & Location */}
        <div className="flex-1">
          <h3 className="font-display text-lg leading-snug text-white group-hover:text-primary-light transition-colors duration-300">
            {plot.title}
          </h3>
          <p className="flex items-center gap-1.5 text-white/40 text-sm mt-1.5">
            <MapPin size={13} className="shrink-0" /> {plot.location}
          </p>
        </div>

        {/* Size & Title doc */}
        <div className="grid grid-cols-2 gap-3 text-sm font-mono border-y border-white/5 py-3">
          <div className="flex items-center gap-2 text-white/40">
            <Ruler size={13} className="shrink-0 text-primary/50" /> {plot.size}
          </div>
          <div className="flex items-center gap-2 text-white/40">
            <BadgeCheck size={13} className="shrink-0 text-primary" /> {plot.titleDoc}
          </div>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between pt-1">
          <span className="font-display text-2xl text-primary-light">{plot.price}</span>
          <a
            href={`https://wa.me/2347034667835?text=${encodeURIComponent(`Hello, I'm interested in ${plot.title} (Ref: ${plot.ref})`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs uppercase tracking-widest bg-primary text-ink px-4 py-2.5 hover:bg-primary-light transition-all duration-300 font-semibold"
          >
            Enquire
          </a>
        </div>
      </div>
    </div>
  );
}
