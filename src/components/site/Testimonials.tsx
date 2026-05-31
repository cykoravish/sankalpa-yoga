import { Quote, Star } from "lucide-react";

const items = [
  {
    n: "Ananya Mehta",
    r: "Working Professional",
    q: "I came for the flexibility, I stayed for the stillness. Sankalpa has changed how I show up to work — and to myself.",
  },
  {
    n: "Rohan Kapoor",
    r: "Engineer",
    q: "Three months in, my back pain is gone and I sleep deeper than I have in years. The teaching is precise and personal.",
  },
  {
    n: "Priya Sharma",
    r: "New Mother",
    q: "The pregnancy program was a lifeline. Calm, safe, and so beautifully held — I felt seen at every stage.",
  },
  {
    n: "Vikram Iyer",
    r: "Founder",
    q: "Easily the most premium wellness experience I've found in India. Worth every rupee, every breath.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto reveal">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="h-px w-10 bg-gold" />
            <span className="text-[11px] tracking-[0.4em] uppercase text-muted-foreground">Student Stories</span>
            <span className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl">
            Words from those who <span className="italic gold-text">stayed</span>.
          </h2>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-6">
          {items.map((t, i) => (
            <figure
              key={t.n}
              className="reveal group relative p-10 rounded-3xl bg-cream border border-border hover:border-gold/60 hover:shadow-luxe transition-all"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <Quote className="absolute top-8 right-8 h-10 w-10 text-gold/30" />
              <div className="flex gap-1 mb-5">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>
              <blockquote className="font-display text-2xl leading-snug">"{t.q}"</blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-foreground text-background grid place-items-center font-display text-lg">
                  {t.n.charAt(0)}
                </div>
                <div>
                  <div className="font-medium">{t.n}</div>
                  <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{t.r}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
