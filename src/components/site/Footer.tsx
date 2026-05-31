import logo from "@/assets/logo.png";
import { Instagram, MessageCircle, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img src={logo} alt="Sankalpa Yoga" className="h-12 w-12 rounded-full ring-1 ring-gold/50" />
              <div>
                <div className="font-display text-xl">Sankalpa Yoga</div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-background/60">Breathe · Commit · Transform</div>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-sm text-background/60 leading-relaxed">
              A premium wellness practice rooted in classical yoga — guiding women, men,
              kids and expectant mothers toward strength, calm and clarity.
            </p>
          </div>

          <div className="md:col-span-2">
            <div className="text-[10px] uppercase tracking-[0.3em] text-gold mb-5">Explore</div>
            <ul className="space-y-3 text-sm text-background/70">
              <li><a href="#about" className="hover:text-gold transition-colors">About</a></li>
              <li><a href="#benefits" className="hover:text-gold transition-colors">Benefits</a></li>
              <li><a href="#why" className="hover:text-gold transition-colors">Why Us</a></li>
              <li><a href="#testimonials" className="hover:text-gold transition-colors">Stories</a></li>
              <li><a href="#gallery" className="hover:text-gold transition-colors">Gallery</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="text-[10px] uppercase tracking-[0.3em] text-gold mb-5">Programs</div>
            <ul className="space-y-3 text-sm text-background/70">
              <li><a href="#programs" className="hover:text-gold transition-colors">Women's Yoga</a></li>
              <li><a href="#programs" className="hover:text-gold transition-colors">Men's Yoga</a></li>
              <li><a href="#programs" className="hover:text-gold transition-colors">Kids Yoga</a></li>
              <li><a href="#programs" className="hover:text-gold transition-colors">Pregnancy</a></li>
              <li><a href="#programs" className="hover:text-gold transition-colors">Meditation</a></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="text-[10px] uppercase tracking-[0.3em] text-gold mb-5">Stay Close</div>
            <div className="flex gap-3">
              <a href="https://wa.me/919999999999" aria-label="WhatsApp" className="h-11 w-11 grid place-items-center rounded-full border border-background/20 hover:bg-gold hover:text-foreground transition-colors"><MessageCircle className="h-4 w-4" /></a>
              <a href="https://instagram.com" aria-label="Instagram" className="h-11 w-11 grid place-items-center rounded-full border border-background/20 hover:bg-gold hover:text-foreground transition-colors"><Instagram className="h-4 w-4" /></a>
              <a href="mailto:hello@sankalpayoga.in" aria-label="Email" className="h-11 w-11 grid place-items-center rounded-full border border-background/20 hover:bg-gold hover:text-foreground transition-colors"><Mail className="h-4 w-4" /></a>
            </div>
            <p className="mt-6 text-sm text-background/60">
              hello@sankalpayoga.in<br />
              +91 99999 99999
            </p>
          </div>
        </div>

        <div className="gold-divider mt-16" />
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-background/50">
          <div>© {new Date().getFullYear()} Sankalpa Yoga. All rights reserved.</div>
          <div className="tracking-[0.3em] uppercase">Crafted with intention</div>
        </div>
      </div>
    </footer>
  );
}
