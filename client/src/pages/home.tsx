import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Approach } from "@/components/sections/approach";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-foreground selection:text-background">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Approach />
        <Contact />
      </main>
      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <span className="font-display font-bold text-xl tracking-tighter">AURA.</span>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Aura Digital. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
