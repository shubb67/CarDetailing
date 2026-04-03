import { FadeIn } from "@/components/ui/fade-in";
import { ShieldCheck, Award, Clock, ThumbsUp } from "lucide-react";

export function WhyChooseUs() {
  const reasons = [
    {
      icon: <Award className="w-6 h-6" />,
      title: "Experienced Team",
      description: "Years of professional detailing experience handling luxury, exotic, and daily drivers."
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: "Premium Products",
      description: "We only use industry-leading chemicals and tools that are safe and effective."
    },
    {
      icon: <ThumbsUp className="w-6 h-6" />,
      title: "Satisfaction Guarantee",
      description: "We don't stop until your vehicle meets our exacting standards and your expectations."
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Mobile Service Available",
      description: "We can come to your home or office in Thunder Bay for ultimate convenience."
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-background border-y border-white/5 relative">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&q=80')] opacity-[0.03] mix-blend-screen bg-cover bg-center pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeIn className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            The Shield & Shine Difference
          </h2>
          <p className="text-muted-foreground text-lg">
            We treat every vehicle like it's our own. Here's why Thunder Bay chooses us.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] transition-colors h-full flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center mb-6">
                  {reason.icon}
                </div>
                <h3 className="text-lg font-display font-semibold text-white mb-3">{reason.title}</h3>
                <p className="text-sm text-muted-foreground">{reason.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
