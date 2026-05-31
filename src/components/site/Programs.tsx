import women from "@/assets/women.jpg";
import men from "@/assets/men.jpg";
import kids from "@/assets/kids.jpg";
import pregnancy from "@/assets/pregnancy.jpg";
import meditation from "@/assets/meditation.jpg";
import online from "@/assets/online.jpg";
import { ArrowUpRight } from "lucide-react";

const programs = [
  { img: women, title: "Women's Yoga", desc: "Strength, hormonal balance and inner calm — designed for the modern woman." },
  { img: men, title: "Men's Yoga", desc: "Build mobility, core power and mental focus through disciplined asana." },
  { img: kids, title: "Kids Yoga", desc: "Playful sequences that nurture posture, focus and confidence early on." },
  { img: pregnancy, title: "Pregnancy Yoga", desc: "Gentle, safe prenatal practice to support mother and baby through every trimester." },
  { img: meditation, title: "Meditation", desc: "Guided pranayama and stillness work for clarity, sleep and stress release." },
  { img: online, title: "Online Sessions", desc: "Live, interactive classes from your living room — anywhere in the world." },
];

export function Programs() {
  return (
    <section id="programs" className="relative py-28 sm:py-36 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 reveal">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-gold" />
              <span className="text-[11px] tracking-[0.4em] uppercase text-background/60">Programs</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl max-w-2xl">
              Practices crafted for <span className="italic gold-text">every season</span> of life.
            </h2>
          </div>
          <p className="max-w-md text-background/70">
            Six signature programs — taught with the same intention, adapted to who you are
            today. Choose your path.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((p, i) => (
            <article
              key={p.title}
              className="reveal group relative overflow-hidden rounded-2xl border border-background/10 bg-background/[0.03] hover:border-gold/50 transition-all"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/30 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-7">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-2xl">{p.title}</h3>
                  <span className="grid place-items-center h-9 w-9 rounded-full border border-background/30 group-hover:bg-gold group-hover:border-gold group-hover:text-foreground transition-all">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-3 text-sm text-background/70 max-w-xs">{p.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
