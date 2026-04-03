import { FadeIn } from "@/components/ui/fade-in";
import { Check } from "lucide-react";

export function Pricing() {
  const packages = [
    {
      name: "Basic Wash",
      price: "39",
      description: "Perfect for regular maintenance",
      features: [
        "Exterior hand wash",
        "Wheel & tire cleaning",
        "Interior vacuum",
        "Window cleaning",
        "Spray wax application"
      ],
      featured: false
    },
    {
      name: "Standard Detail",
      price: "179",
      description: "A comprehensive refresh inside & out",
      features: [
        "Everything in Basic Wash",
        "Clay bar treatment",
        "Interior steam clean",
        "Leather conditioning",
        "Plastics UV protection",
        "6-month paint sealant"
      ],
      featured: true
    },
    {
      name: "Premium Showroom",
      price: "299",
      description: "The ultimate detailing experience",
      features: [
        "Everything in Standard Detail",
        "1-step paint enhancement",
        "Engine bay detailing",
        "Carpet & seat extraction",
        "Odor neutralization",
        "12-month ceramic spray coating"
      ],
      featured: false
    }
  ];

  return (
    <section id="packages" className="py-24 relative bg-[#0a0f18]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent opacity-50" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeIn className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Detailing Packages
          </h2>
          <p className="text-muted-foreground text-lg">
            Transparent pricing for uncompromising quality. Choose the level of care your vehicle needs.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {packages.map((pkg, index) => (
            <FadeIn key={index} delay={index * 0.1} className={pkg.featured ? "md:-mt-8 md:mb-8" : ""}>
              <div className={`relative p-8 rounded-3xl ${
                pkg.featured 
                  ? "bg-gradient-to-b from-card to-background border-2 border-primary shadow-[0_0_40px_-10px_rgba(220,38,38,0.3)]" 
                  : "bg-card/50 border border-white/5 backdrop-blur-sm"
              }`}>
                {pkg.featured && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <span className="bg-primary text-white text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-xl font-display font-medium text-white mb-2">{pkg.name}</h3>
                  <div className="flex justify-center items-end gap-1 mb-2">
                    <span className="text-3xl font-bold text-white/50">$</span>
                    <span className="text-5xl font-display font-bold text-white">{pkg.price}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{pkg.description}</p>
                </div>

                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3">
                      <Check className={`w-5 h-5 shrink-0 ${pkg.featured ? "text-primary" : "text-white/30"}`} />
                      <span className="text-white/80 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a 
                  href="#contact"
                  className={`block w-full py-4 rounded-xl text-center font-semibold transition-all ${
                    pkg.featured
                      ? "bg-primary text-white hover:bg-primary/90 hover:shadow-lg shadow-primary/25"
                      : "bg-white/5 text-white hover:bg-white/10 border border-white/10"
                  }`}
                >
                  Book {pkg.name}
                </a>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
