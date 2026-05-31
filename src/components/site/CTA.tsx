import { ArrowRight, MessageCircle } from "lucide-react";

export function CTA() {
  return (
    <section className="py-28 sm:py-36 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-beige" />
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 h-[420px] w-[700px] rounded-full bg-gold-soft/50 blur-3xl" />

      <div className="mx-auto max-w-4xl px-6 text-center reveal">
        <div className="flex items-center justify-center gap-3 mb-8">
          <span className="h-px w-12 bg-gold" />
          <span className="text-[11px] tracking-[0.4em] uppercase text-muted-foreground">Begin Today</span>
          <span className="h-px w-12 bg-gold" />
        </div>
        <h2 className="font-display text-4xl sm:text-6xl leading-[1.05]">
          Start your <span className="italic gold-text">wellness journey</span> today.
        </h2>
        <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto">
          One free trial is all it takes. Step onto the mat — we'll guide the rest.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 rounded-full bg-foreground text-background pl-7 pr-3 py-3 text-sm hover:shadow-luxe transition-all"
          >
            Book Free Trial
            <span className="grid place-items-center h-9 w-9 rounded-full bg-gold text-foreground transition-transform group-hover:translate-x-1">
              <ArrowRight className="h-4 w-4" />
            </span>
          </a>
          <a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-foreground/70 px-6 py-3 text-sm hover:bg-foreground hover:text-background transition-colors"
          >
            <MessageCircle className="h-4 w-4" /> Contact on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
