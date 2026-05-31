import about from "@/assets/about.jpg";

const stats = [
  { v: "8+", l: "Years Teaching" },
  { v: "500+", l: "Students Guided" },
  { v: "12", l: "Programs Offered" },
  { v: "4.9", l: "Avg. Rating" },
];

export function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="reveal relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-luxe">
            <img src={about} alt="A calm meditation moment" className="h-full w-full object-cover" loading="lazy" />
          </div>
          <div className="absolute -bottom-8 -right-4 sm:right-8 bg-foreground text-background rounded-2xl p-6 max-w-xs shadow-luxe">
            <div className="font-display text-3xl gold-text">Sankalpa</div>
            <p className="mt-2 text-sm text-background/80">
              A heartfelt intention. A quiet vow to return — to your breath, your body, your truest self.
            </p>
          </div>
        </div>

        <div className="reveal">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-10 bg-gold" />
            <span className="text-[11px] tracking-[0.4em] uppercase text-muted-foreground">Our Story</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl leading-tight">
            A practice rooted in <span className="italic">discipline</span>,
            guided by <span className="gold-text">grace</span>.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Sankalpa Yoga was founded on a single belief — that true wellness is not a trend,
            but a daily devotion. We blend the timeless wisdom of classical yoga with the
            quiet sophistication today's practitioner deserves.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Every session is an invitation to slow down, strengthen, and rediscover the
            stillness already within you. Whether you are a working professional, a mother,
            an expectant mother or a curious beginner — your journey begins, and continues, here.
          </p>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.l} className="border-l border-border pl-4">
                <div className="font-display text-3xl">{s.v}</div>
                <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
