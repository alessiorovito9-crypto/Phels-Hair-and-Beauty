import { BUSINESS, BOOKING_URL, BOOKING_ARIA_LABEL } from "@/app/lib/business";

type Service = {
  title: string;
  description: string;
  items: { name: string; price: string }[];
  icon: React.ReactNode;
};

const services: Service[] = [
  {
    title: "Haircuts in Stellenbosch",
    description:
      "Precision cuts, trims, and refreshes for every age and hair type — designed around the shape of you.",
    items: [
      { name: "Baby Cut", price: "R100" },
      { name: "Boys' Primary School Cut", price: "R120" },
      { name: "Ladies' Cut", price: "From R250" },
      { name: "Men's Cut", price: "From R180" }
    ],
    icon: (
      <path d="M14.121 14.121l1.95 1.95a3 3 0 11-4.243 4.243l-1.95-1.95M5.879 5.879l-1.95-1.95A3 3 0 018.172 0l1.95 1.95M9 10l5 5m-5-5l5-5" />
    )
  },
  {
    title: "Hair Colour Stellenbosch",
    description:
      "Glossy single-process colour, balayage, highlights and grey blending — using gentle, quality products.",
    items: [
      { name: "Root Touch-Up", price: "From R450" },
      { name: "Full Colour", price: "From R650" },
      { name: "Highlights / Balayage", price: "From R950" }
    ],
    icon: (
      <path d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5l-5.5 5.5M21 5h-4M21 5v4" />
    )
  },
  {
    title: "Hair Styling & Blow-Waves",
    description:
      "Blow-waves, curls, sleek finishes and event styling for weddings, matric dances, and special days.",
    items: [
      { name: "Blow-Wave", price: "From R220" },
      { name: "Special Occasion Styling", price: "From R380" },
      { name: "Bridal Styling", price: "On request" }
    ],
    icon: (
      <path d="M3 12c0-3 2-6 6-6s6 3 6 6-2 6-6 6-6-3-6-6zm12-6V3m0 18v-3m-9-6H3m18 0h-3" />
    )
  },
  {
    title: "Kids' Cuts (Stellenbosch)",
    description:
      "Friendly, gentle haircuts for little ones — with patience and a smile, even on the wriggliest days.",
    items: [
      { name: "Baby Cut", price: "R100" },
      { name: "Boys' Primary School Cut", price: "R120" },
      { name: "Girls' Trim", price: "From R150" }
    ],
    icon: <path d="M12 14l9-5-9-5-9 5 9 5zm0 0v6m-6-3l6 3 6-3" />
  },
  {
    title: "Beauty Treatments",
    description:
      "A curated menu of beauty care to leave you glowing — from brows and lashes to nails and treatments.",
    items: [
      { name: "Brow Shaping", price: "From R90" },
      { name: "Lash Tint", price: "From R120" },
      { name: "Manicure", price: "From R180" }
    ],
    icon: (
      <path d="M12 6.5C9.5 4 6 4 4 6.5S2 12 6 16l6 5 6-5c4-4 4-7 2-9.5S14.5 4 12 6.5z" />
    )
  },
  {
    title: "Free Hair Consultations",
    description:
      "Not sure what suits you? Sit down with Phel for a no-pressure consultation about your hair goals.",
    items: [
      { name: "In-Salon Consultation", price: "Free with booking" },
      { name: "Colour Consultation", price: "Complimentary" }
    ],
    icon: <path d="M8 10h.01M12 10h.01M16 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  }
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-24 md:py-32 bg-cream-100/60 relative"
      aria-labelledby="services-heading"
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent"
      />
      <div className="container-narrow">
        <div className="text-center max-w-2xl mx-auto">
          <p className="eyebrow">Our Services &amp; Prices</p>
          <h2 id="services-heading" className="section-title mt-3">
            Affordable hair &amp; beauty services in{" "}
            <span className="font-script text-gold-600 font-normal">
              Stellenbosch
            </span>
          </h2>
          <p className="section-subtitle">
            From everyday cuts to colour transformations — professional,
            affordable hair care, in a space that feels like home.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <article
              key={s.title}
              className="group relative flex flex-col rounded-3xl bg-white/80 backdrop-blur p-7 border border-charcoal-800/5 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300"
              itemScope
              itemType="https://schema.org/Service"
            >
              <meta itemProp="provider" content={BUSINESS.name} />
              <meta itemProp="areaServed" content="Stellenbosch" />
              <div className="grid place-items-center h-12 w-12 rounded-2xl bg-gold-gradient text-white shadow-soft">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  {s.icon}
                </svg>
              </div>
              <h3
                className="mt-5 font-serif text-2xl text-charcoal-900"
                itemProp="name"
              >
                {s.title}
              </h3>
              <p
                className="mt-2 text-sm text-charcoal-700/80 leading-relaxed"
                itemProp="description"
              >
                {s.description}
              </p>

              <ul className="mt-5 space-y-2 border-t border-charcoal-800/5 pt-5">
                {s.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex justify-between items-baseline text-sm"
                  >
                    <span className="text-charcoal-800">{item.name}</span>
                    <span className="font-serif text-base text-gold-600">
                      {item.price}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-charcoal-900 hover:text-gold-600 transition-colors"
                data-cta="book-service"
                aria-label={`Book ${s.title} at Phel's Hair & Beauty`}
              >
                Book this service
                <svg
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden
                >
                  <path
                    fillRule="evenodd"
                    d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-charcoal-700/70">
          * Prices are guidelines — final pricing depends on hair length and
          treatment specifics. Please confirm at booking.
        </p>

        <div className="mt-8 text-center">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={BOOKING_ARIA_LABEL}
            className="btn-gold"
            data-cta="book-services"
          >
            Book Now
          </a>
        </div>
      </div>
    </section>
  );
}
