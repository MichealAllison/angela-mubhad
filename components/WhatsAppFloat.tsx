import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/2347034667835"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-primary text-ink rounded-full shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 hover:scale-110 active:scale-95 transition-all duration-300 group"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={26} fill="currentColor" stroke="none" />
      {/* Gold ring */}
      <span className="absolute inset-0 rounded-full border border-primary-light/30 group-hover:border-primary-light/60 transition-colors duration-300" />
      {/* Tooltip */}
      <span className="absolute right-16 bg-ink text-primary-light text-xs font-mono whitespace-nowrap px-3 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-md border border-primary/10">
        Chat with Angela
      </span>
    </a>
  );
}
