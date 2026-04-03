import { FadeIn } from "@/components/ui/fade-in";

export function Gallery() {
  const images = [
    {
      src: `${import.meta.env.BASE_URL}images/gallery-1.png`,
      alt: "Polished car paint reflection",
      colSpan: "col-span-1 md:col-span-2",
      rowSpan: "row-span-2"
    },
    {
      src: `${import.meta.env.BASE_URL}images/gallery-2.png`,
      alt: "Pristine luxury car interior",
      colSpan: "col-span-1",
      rowSpan: "row-span-1"
    },
    {
      src: `${import.meta.env.BASE_URL}images/gallery-3.png`,
      alt: "Water beading ceramic coating",
      colSpan: "col-span-1",
      rowSpan: "row-span-1"
    }
  ];

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              Our Masterpieces
            </h2>
            <p className="text-muted-foreground text-lg">
              Witness the transformation. Every detail matters when creating perfection.
            </p>
          </div>
          <div className="flex gap-2">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-primary hover:text-white transition-colors text-sm font-semibold uppercase tracking-wider flex items-center gap-2">
              Follow our Instagram &rarr;
            </a>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 grid-rows-2 gap-4 h-[600px]">
          {images.map((img, index) => (
            <FadeIn 
              key={index} 
              delay={index * 0.15} 
              className={`relative rounded-2xl overflow-hidden group ${img.colSpan} ${img.rowSpan} h-full w-full`}
            >
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
