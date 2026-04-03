import { FadeIn } from "@/components/ui/fade-in";
import { Car, Sparkles, Droplets } from "lucide-react";

export function Services() {
  const services = [
    {
      title: "Exterior Detail",
      description: "Thorough hand wash, decontamination, clay bar treatment, and a high-quality sealant applied for lasting protection and a mirror finish.",
      price: "From $99",
      icon: <Car className="w-8 h-8" />,
    },
    {
      title: "Interior Restoration",
      description: "Deep vacuum, steam cleaning, leather conditioning, and stain removal. We bring your cabin back to a factory-fresh feel.",
      price: "From $129",
      icon: <Sparkles className="w-8 h-8" />,
    },
    {
      title: "Ceramic Coating",
      description: "Long-term hydrophobic protection that guards against UV rays, chemicals, and dirt, keeping your car cleaner for longer.",
      price: "From $499",
      icon: <Droplets className="w-8 h-8" />,
    },
  ];

  return (
    <section id="services" className="py-24 relative bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeIn className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Signature Services
          </h2>
          <p className="text-muted-foreground text-lg">
            We offer tailored detailing solutions designed to restore, protect, and maintain your vehicle's pristine condition.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <div className="group h-full p-8 rounded-2xl glass-card relative overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:border-primary/50">
                {/* Background glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="w-16 h-16 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  {service.icon}
                </div>
                
                <h3 className="text-2xl font-display font-semibold text-white mb-3">
                  {service.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {service.description}
                </p>
                
                <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between border-t border-white/5 pt-4">
                  <span className="text-sm font-medium text-white/50">Starting at</span>
                  <span className="text-lg font-bold text-primary">{service.price}</span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
