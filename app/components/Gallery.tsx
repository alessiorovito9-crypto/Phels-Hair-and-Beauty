// TODO: Replace these Unsplash placeholders with real photos of Phel's work,
// the salon interior, and happy clients.
const images = [
  {
    src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=900&q=80",
    alt: "Soft blonde balayage hair styling",
    span: "md:col-span-2 md:row-span-2"
  },
  {
    src: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&w=600&q=80",
    alt: "Salon styling station with warm lighting"
  },
  {
    src: "https://images.unsplash.com/photo-1519415943484-9fa1873496d4?auto=format&fit=crop&w=600&q=80",
    alt: "Long brown hair with soft curls"
  },
  {
    src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=600&q=80",
    alt: "Colour treatment in progress"
  },
  {
    src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=600&q=80",
    alt: "Smiling client after a fresh cut"
  },
  {
    src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=600&q=80",
    alt: "Polished bridal hair styling"
  }
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 md:py-32 bg-cream-50">
      <div className="container-narrow">
        <div className="text-center max-w-2xl mx-auto">
          <p className="eyebrow">Our Work</p>
          <h2 className="section-title mt-3">
            A peek inside the{" "}
            <span className="font-script text-gold-600 font-normal">salon</span>
          </h2>
          <p className="section-subtitle">
            Real cuts, colour, and styling — every client treated like the
            only one in the room.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3">
          {images.map((img, i) => (
            <figure
              key={i}
              className={`group relative overflow-hidden rounded-2xl shadow-soft ${
                img.span ?? ""
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
