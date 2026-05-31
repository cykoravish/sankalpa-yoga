import { MessageCircle } from "lucide-react";

export function WhatsappFab() {
  return (
    <a
      href="https://wa.me/919999999999?text=Hi%20Sankalpa%20Yoga%2C%20I%27d%20like%20to%20book%20a%20free%20trial%20class."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 group"
    >
      <span className="absolute inset-0 rounded-full bg-gold/40 animate-ping" />
      <span className="relative flex items-center gap-2 rounded-full bg-foreground text-background pl-4 pr-5 py-3 shadow-luxe ring-1 ring-gold/60 hover:bg-gold hover:text-foreground transition-colors">
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline text-xs uppercase tracking-[0.2em]">WhatsApp</span>
      </span>
    </a>
  );
}
