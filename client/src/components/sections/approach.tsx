import { Button } from "@/components/ui/button";
import approachImage from "@assets/stock_images/minimalist_modern_of_a9d0c3c7.jpg";

export function Approach() {
  return (
    <section id="approach" className="py-32">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -inset-4 border border-border z-0" />
            <img 
              src={approachImage} 
              alt="Minimalist Office" 
              className="relative z-10 w-full aspect-[4/5] object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
          
          <div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">
              Less noise. <br />More signal.
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground">
              <p>
                In a digital landscape cluttered with complexity, we choose clarity. 
                Our approach is rooted in the belief that effectiveness comes from focus.
              </p>
              <p>
                We don't chase every trend. We double down on what works for your specific business model. 
                By eliminating the superfluous, we amplify the essential.
              </p>
            </div>
            
            <div className="mt-12 grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-3xl font-bold text-foreground mb-2">40%</h4>
                <p className="text-sm text-muted-foreground">Average ROI Increase</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-foreground mb-2">2.5x</h4>
                <p className="text-sm text-muted-foreground">Conversion Rate Lift</p>
              </div>
            </div>

            <Button variant="link" className="mt-8 pl-0 text-lg underline-offset-4 decoration-1">
              Read our philosophy
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
