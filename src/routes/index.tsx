import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Programs } from "@/components/site/Programs";
import { Benefits } from "@/components/site/Benefits";
import { WhyUs } from "@/components/site/WhyUs";
import { Testimonials } from "@/components/site/Testimonials";
import { Gallery } from "@/components/site/Gallery";
import { CTA } from "@/components/site/CTA";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { WhatsappFab } from "@/components/site/WhatsappFab";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sankalpa Yoga · Breathe. Commit. Transform." },
      { name: "description", content: "Premium yoga for women, men, kids and pregnancy. Online & offline sessions for strength, flexibility and mindfulness." },
      { property: "og:title", content: "Sankalpa Yoga · Breathe. Commit. Transform." },
      { property: "og:description", content: "Premium yoga for women, men, kids and pregnancy. Online & offline sessions." },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Poppins:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  useReveal();
  return (
    <div className="bg-cream text-foreground overflow-x-hidden">
      <Nav />
      <main>
        <Hero />
        <About />
        <Programs />
        <Benefits />
        <WhyUs />
        <Testimonials />
        <Gallery />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <WhatsappFab />
    </div>
  );
}
