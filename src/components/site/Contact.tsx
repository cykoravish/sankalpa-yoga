import { useState } from "react";
import { Mail, Phone, MapPin, Instagram, MessageCircle, Send } from "lucide-react";

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16">
        <div className="reveal">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-10 bg-gold" />
            <span className="text-[11px] tracking-[0.4em] uppercase text-muted-foreground">Contact</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl leading-tight">
            Let's begin a <span className="italic gold-text">conversation</span>.
          </h2>
          <p className="mt-5 text-muted-foreground max-w-md">
            Tell us a little about you and what you'd like from your practice. We'll be in
            touch within a day to schedule your free trial.
          </p>

          <ul className="mt-10 space-y-5">
            <li className="flex items-start gap-4">
              <span className="h-11 w-11 grid place-items-center rounded-full bg-foreground text-background"><Phone className="h-4 w-4" /></span>
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Phone</div>
                <a href="tel:+919999999999" className="font-display text-lg">+91 99999 99999</a>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="h-11 w-11 grid place-items-center rounded-full bg-foreground text-background"><Mail className="h-4 w-4" /></span>
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Email</div>
                <a href="mailto:hello@sankalpayoga.in" className="font-display text-lg">hello@sankalpayoga.in</a>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="h-11 w-11 grid place-items-center rounded-full bg-foreground text-background"><MapPin className="h-4 w-4" /></span>
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Studio</div>
                <div className="font-display text-lg">By appointment · Online worldwide</div>
              </div>
            </li>
          </ul>

          <div className="mt-10 flex gap-3">
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-5 py-3 text-sm hover:bg-gold hover:text-foreground transition-colors"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-foreground/60 px-5 py-3 text-sm hover:bg-foreground hover:text-background transition-colors"
            >
              <Instagram className="h-4 w-4" /> Instagram
            </a>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            (e.target as HTMLFormElement).reset();
            setTimeout(() => setSent(false), 4000);
          }}
          className="reveal bg-foreground text-background rounded-3xl p-8 sm:p-10 shadow-luxe"
        >
          <h3 className="font-display text-2xl">Inquiry Form</h3>
          <p className="mt-2 text-sm text-background/60">All fields are required.</p>

          <div className="mt-8 grid sm:grid-cols-2 gap-5">
            <Field label="Full Name" name="name" />
            <Field label="Phone" name="phone" type="tel" />
            <div className="sm:col-span-2">
              <Field label="Email" name="email" type="email" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[10px] uppercase tracking-[0.3em] text-background/60 mb-2">
                Interested in
              </label>
              <select required name="program" className="w-full bg-transparent border-b border-background/30 py-3 text-sm focus:outline-none focus:border-gold transition-colors">
                <option className="text-foreground" value="">Select a program</option>
                {["Women's Yoga","Men's Yoga","Kids Yoga","Pregnancy Yoga","Meditation","Online Sessions"].map(o => (
                  <option key={o} className="text-foreground">{o}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[10px] uppercase tracking-[0.3em] text-background/60 mb-2">
                Message
              </label>
              <textarea required name="message" rows={4} className="w-full bg-transparent border-b border-background/30 py-3 text-sm focus:outline-none focus:border-gold resize-none transition-colors" />
            </div>
          </div>

          <button
            type="submit"
            className="mt-8 group inline-flex items-center gap-3 rounded-full bg-gold text-foreground pl-6 pr-2 py-2 text-sm hover:bg-background hover:text-foreground transition-all"
          >
            {sent ? "Thank you — we'll be in touch" : "Send Inquiry"}
            <span className="grid place-items-center h-9 w-9 rounded-full bg-foreground text-background group-hover:translate-x-1 transition-transform">
              <Send className="h-4 w-4" />
            </span>
          </button>
        </form>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-[0.3em] text-background/60 mb-2">{label}</label>
      <input
        required
        name={name}
        type={type}
        className="w-full bg-transparent border-b border-background/30 py-3 text-sm focus:outline-none focus:border-gold transition-colors"
      />
    </div>
  );
}
