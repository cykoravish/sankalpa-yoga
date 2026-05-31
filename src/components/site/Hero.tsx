import hero from "@/assets/hero.jpg";
import { ArrowRight, MessageCircle, Star } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen pt-28 pb-16 overflow-hidden">
      {/* Decorative ambient backdrop */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-40 -left-32 h-[520px] w-[520px] rounded-full bg-gold-soft/40 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-beige blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 relative">
          <div className="flex items-center gap-3 mb-8 reveal">
            <span className="h-px w-10 bg-gold" />
            <span className="text-[11px] tracking-[0.4em] uppercase text-muted-foreground">
              Est. Sankalpa · A Vow to Yourself
            </span>
          </div>

          <h1 className="reveal font-display text-[clamp(2.75rem,6.5vw,5.75rem)] leading-[1.02] tracking-tight">
            Transform Your
            <br />
            <span className="italic">Body</span> <span className="gold-text">&</span>{" "}
            <span className="italic">Mind.</span>
          </h1>

          <p className="reveal mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Yoga for Women, Men, Kids and Pregnancy. Online &amp; Offline sessions
            crafted to build strength, flexibility, mindfulness and a quieter inner life.
          </p>

          <div className="reveal mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full bg-foreground text-background pl-7 pr-3 py-3 text-sm tracking-wide hover:shadow-luxe transition-all"
            >
              Book Free Trial Class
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
              <MessageCircle className="h-4 w-4" /> WhatsApp Us
            </a>
          </div>

          <div className="reveal mt-14 flex flex-wrap items-center gap-8 text-sm">
            <div className="flex items-center gap-2">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>
              <span className="text-muted-foreground">500+ happy students</span>
            </div>
            <div className="h-6 w-px bg-border" />
            <div className="text-muted-foreground">
              <span className="text-foreground font-medium">8+ years</span> of guided practice
            </div>
            <div className="h-6 w-px bg-border hidden sm:block" />
            <div className="text-muted-foreground hidden sm:block">
              Online &amp; Offline · <span className="text-foreground font-medium">India-wide</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative reveal">
          <div className="relative aspect-[4/5] w-full max-w-md mx-auto">
            {/* Frame */}
            <div className="absolute -inset-3 rounded-[2rem] border border-gold/40" />
            <div className="absolute -inset-6 rounded-[2.5rem] border border-foreground/10" />

            <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] shadow-luxe">
              <img
                src={hero}
                alt="Woman in a calm warrior yoga pose"
                className="h-full w-full object-cover"
                width={1080}
                height={1350}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent" />
            </div>

            {/* Floating card */}
            <div className="absolute -left-6 sm:-left-10 bottom-10 bg-cream/95 backdrop-blur border border-border rounded-2xl px-5 py-4 shadow-luxe animate-float">
              <div className="text-[10px] uppercase tracking-[0.3em] text-gold">Next Batch</div>
              <div className="font-display text-lg mt-1">Sunrise Flow</div>
              <div className="text-xs text-muted-foreground">Mon–Fri · 6:30 AM</div>
            </div>

            <div className="absolute -right-4 top-8 bg-foreground text-background rounded-full px-4 py-3 text-[10px] uppercase tracking-[0.3em] shadow-gold">
              ॐ · Sankalpa
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
