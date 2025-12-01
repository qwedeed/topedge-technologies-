import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@assets/stock_images/abstract_digital_net_ef1cc23e.jpg";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Abstract */}
      <div className="absolute inset-0 z-0 opacity-5">
        <img 
          src={heroImage} 
          alt="Abstract Digital Network" 
          className="w-full h-full object-cover grayscale"
        />
      </div>
      
      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-mono tracking-widest uppercase text-muted-foreground mb-4 block">
              Digital Marketing Agency
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[1.1] mb-6">
              Digital growth. <br />
              <span className="text-muted-foreground">Distilled.</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-md leading-relaxed">
              We strip away the noise to focus on the metrics that matter. 
              Minimalist strategies for maximum impact.
            </p>
            <div className="flex gap-4">
              <Button size="lg" className="rounded-none px-8 text-base h-12">
                Our Services
              </Button>
              <Button variant="outline" size="lg" className="rounded-none px-8 text-base h-12 gap-2 group">
                View Case Studies
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Decorative Grid/Graphic Element */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden md:block relative aspect-square"
        >
          <div className="absolute inset-0 border border-border/50 rounded-full rotate-45 scale-75" />
          <div className="absolute inset-0 border border-border/30 rounded-full -rotate-12 scale-90" />
          <div className="absolute inset-0 bg-gradient-to-br from-background to-transparent z-10" />
          <img 
            src={heroImage} 
            alt="Abstract Art" 
            className="absolute inset-[10%] w-[80%] h-[80%] object-cover grayscale contrast-125 rounded-sm shadow-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
}
