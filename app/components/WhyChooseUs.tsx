import { BOOKING_URL, BOOKING_ARIA_LABEL } from "@/app/lib/business";

const reasons = [
  {
    title: "5.0 ★ on Google",
    body: "Consistently top-rated by clients across Stellenbosch — kindness, quality, and care every visit.",
    icon: (
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.96a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.96c.3.922-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.371 2.448c-.784.57-1.838-.196-1.539-1.118l1.287-3.96a1 1 0 00-.364-1.118L2.05 9.387c-.783-.57-.38-1.81.588-1.81h4.163a1 1 0 00.95-.69l1.286-3.96z" />
    )
  },
  {
    title: "Years of experience",
    body: "Phel brings deep expertise across cuts, colour, balayage, kids' cuts and bridal styling.",
    icon: <path d="M3 7l9-4 9 4-9 4-9-4zm0 5l9 4 9-4M3 17l9 4 9-4" />
  },
  {
    title: "Genuinely affordable",
    body: "Reasonable prices without cutting corners — kid's cuts from R100, full ladies' cuts from R250.",
    icon: <path d="M12 1v22M5 6h11a3 3 0 010 6H8a3 3 0 000 6h11" />
  },
  {
    title: "Loved local salon",
    body: "A truly local Stellenbosch business inside CoCreate Hub — supporting the community, one client at a time.",
    icon: <path d="M12 2a8 8 0 00-8 8c0 5.5 8 12 8 12s8-6.5 8-12a8 8 0 00-8-8zm0 11a3 3 0 110-6 3 3 0 010 6z" />
  },
  {
    title: "Listens to you",
    body: "Sensitive to what each customer wants — no pressure, just thoughtful, personalised service.",
    icon: <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
  },
  {
    title: "Easy to find & book",
    body: "Inside CoCreate Hub on Victoria St — book online in under a minute, or call us directly.",
    icon: <path d="M5 4h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1zm2 4v2h10V8H7zm0 4v2h7v-2H7z" />
  }
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="py-24 md:py-32 bg-cream-50"
      aria-labelledby="why-heading"
    >
      <div className="container-narrow">
        <div className="text-center max-w-2xl mx-auto">
          <p className="eyebrow">Why Choose Phel&rsquo;s</p>
          <h2 id="why-heading" className="section-title mt-3">
            The most <span className="font-script text-gold-600 font-normal">loved</span> hair salon in Stellenbosch
          </h2>
          <p className="section-subtitle">
            Six reasons clients across Stellenbosch keep coming back —
            and bringing their friends.
          </p>
        </div>

        <ul className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r) => (
            <li
              key={r.title}
              className="group rounded-3xl bg-white/80 backdrop-blur p-7 border border-charcoal-800/5 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300"
            >
              <span className="grid place-items-center h-12 w-12 rounded-2xl bg-gold-gradient text-white shadow-soft">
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
                  {r.icon}
                </svg>
              </span>
              <h3 className="mt-5 font-serif text-xl text-charcoal-900">
                {r.title}
              </h3>
              <p className="mt-2 text-sm text-charcoal-700/80 leading-relaxed">
                {r.body}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-12 text-center">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={BOOKING_ARIA_LABEL}
            className="btn-gold"
            data-cta="book-why"
          >
            Book your appointment
          </a>
        </div>
      </div>
    </section>
  );
}
