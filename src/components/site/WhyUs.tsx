import { Award, UserCheck, Globe2, Sprout, Flower2 } from "lucide-react";

const reasons = [
  { icon: Award, t: "Experienced Guidance", d: "Years of disciplined teaching, grounded in classical yoga lineage." },
  { icon: UserCheck, t: "Personalized Attention", d: "Small batches and custom flows tailored to your body and goals." },
  { icon: Globe2, t: "Online & Offline", d: "Practice in our studio or from your living room — both feel premium." },
  { icon: Sprout, t: "Beginner Friendly", d: "A gentle, judgment-free entry — wherever you are starting from." },
  { icon: Flower2, t: "Holistic Wellness", d: "Asana, breath, meditation and lifestyle — woven into one practice." },
];

export function WhyUs() {
  return (
    <section id="why" className="py-28 sm:py-36 bg-beige relative overflow-hidden">
      <div className="absolute -top-20 right-0 h-72 w-72 rounded-full bg-gold-soft/40 blur-3xl" />
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4 reveal lg:sticky lg:top-28 self-start">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-10 bg-gold" />
            <span className="text-[11px] tracking-[0.4em] uppercase text-muted-foreground">Why Sankalpa</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl leading-tight">
            A practice that feels <span className="italic gold-text">personal</span>, not produced.
          </h2>
          <p className="mt-5 text-muted-foreground">
            What sets Sankalpa apart isn't a studio — it's a standard. Every class is small,
            thoughtful, and built around you.
          </p>
        </div>

        <div className="lg:col-span-8 space-y-4">
          {reasons.map(({ icon: Icon, t, d }, i) => (
            <div
              key={t}
              className="reveal group flex items-start gap-6 p-7 rounded-2xl bg-cream border border-border hover:border-gold/60 hover:shadow-luxe transition-all"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <div className="shrink-0 h-14 w-14 grid place-items-center rounded-full bg-foreground text-background group-hover:bg-gold group-hover:text-foreground transition-colors">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-display text-sm gold-text">0{i + 1}</span>
                  <h3 className="font-display text-2xl">{t}</h3>
                </div>
                <p className="mt-2 text-muted-foreground max-w-xl">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
