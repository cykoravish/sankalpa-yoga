import { useState } from "react";
import { X } from "lucide-react";
import g1 from "@/assets/g1.jpg";
import g2 from "@/assets/g2.jpg";
import g3 from "@/assets/g3.jpg";
import g4 from "@/assets/g4.jpg";
import g5 from "@/assets/about.jpg";
import g6 from "@/assets/meditation.jpg";

const images = [g1, g2, g3, g4, g5, g6];

export function Gallery() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-28 sm:py-36 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 reveal">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-gold" />
              <span className="text-[11px] tracking-[0.4em] uppercase text-background/60">Gallery</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl">
              Moments from the <span className="italic gold-text">mat</span>.
            </h2>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm uppercase tracking-[0.3em] border-b border-gold pb-1 hover:text-gold transition-colors self-start"
          >
            Follow on Instagram
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => setActive(src)}
              className={`reveal group relative overflow-hidden rounded-xl ${
                i === 0 ? "md:row-span-2 md:col-span-1 aspect-[3/4] md:aspect-auto" : "aspect-square"
              }`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <img
                src={src}
                alt={`Gallery ${i + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors" />
              <div className="absolute inset-0 ring-1 ring-inset ring-gold/0 group-hover:ring-gold/60 transition-all" />
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div
          onClick={() => setActive(null)}
          className="fixed inset-0 z-[60] bg-foreground/90 backdrop-blur-md grid place-items-center p-6 animate-fade-in"
        >
          <button
            aria-label="Close"
            className="absolute top-6 right-6 h-12 w-12 grid place-items-center rounded-full bg-background/10 text-background hover:bg-gold hover:text-foreground transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
          <img src={active} alt="Enlarged" className="max-h-[85vh] max-w-[90vw] rounded-2xl shadow-luxe" />
        </div>
      )}
    </section>
  );
}
