import { BarChart3, Target, Search, PenTool } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const services = [
  {
    icon: Search,
    title: "SEO & Visibility",
    description: "Organic growth strategies that compound over time. We optimize for intent, not just keywords."
  },
  {
    icon: Target,
    title: "Performance Media",
    description: "Precision-targeted campaigns across Google, Meta, and LinkedIn that drive measurable ROI."
  },
  {
    icon: PenTool,
    title: "Content Strategy",
    description: "Editorial-grade content that builds authority and nurtures prospects through the funnel."
  },
  {
    icon: BarChart3,
    title: "Data & Analytics",
    description: "Custom dashboards and attribution modeling to uncover the truth behind your data."
  }
];

export function Services() {
  return (
    <section id="services" className="py-32 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Expertise</h2>
            <p className="text-muted-foreground max-w-md">
              Core competencies designed to elevate your digital presence.
            </p>
          </div>
          <div className="h-px flex-1 bg-border mx-8 hidden md:block" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full bg-background border-none shadow-sm hover:shadow-md transition-shadow duration-300 rounded-none group">
                <CardHeader>
                  <div className="w-12 h-12 bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    <service.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl font-display">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
