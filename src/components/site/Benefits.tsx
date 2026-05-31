import {
  Activity, Heart, Dumbbell, Move, Wind, Brain, Zap, Sparkles,
} from "lucide-react";

const items = [
  { icon: Move, t: "Better Flexibility" },
  { icon: Heart, t: "Stress Relief" },
  { icon: Dumbbell, t: "Improved Strength" },
  { icon: Activity, t: "Better Posture" },
  { icon: Wind, t: "Better Breathing" },
  { icon: Brain, t: "Mental Clarity" },
  { icon: Zap, t: "Increased Energy" },
  { icon: Sparkles, t: "Mindfulness" },
];

export function Benefits() {
  return (
    <section id="benefits" className="py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto reveal">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="h-px w-10 bg-gold" />
            <span className="text-[11px] tracking-[0.4em] uppercase text-muted-foreground">Benefits</span>
            <span className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl">
            Subtle shifts. <span className="italic gold-text">Profound</span> change.
          </h2>
          <p className="mt-5 text-muted-foreground">
            Eight outcomes our students notice — first within weeks, then for the rest of their lives.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-3xl overflow-hidden border border-border reveal">
          {items.map(({ icon: Icon, t }) => (
            <div
              key={t}
              className="group bg-cream p-8 sm:p-10 text-center hover:bg-foreground hover:text-background transition-colors duration-500"
            >
              <div className="mx-auto h-14 w-14 grid place-items-center rounded-full border border-gold/60 text-gold group-hover:bg-gold group-hover:text-foreground transition-all">
                <Icon className="h-6 w-6" />
              </div>
              <div className="mt-5 font-display text-lg">{t}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
