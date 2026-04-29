import { BUSINESS, BOOKING_URL, BOOKING_ARIA_LABEL } from "@/app/lib/business";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-warm-gradient"
      aria-label="Phel's Hair & Beauty — hair salon in Stellenbosch"
    >
      <div
        aria-hidden
        className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-blush-200/50 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-beige-200/60 blur-3xl"
      />

      <div className="container-narrow relative grid md:grid-cols-2 gap-12 md:gap-10 items-center">
        <div className="animate-fade-up">
          {/* Rating pill — strong trust signal */}
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur px-4 py-2 shadow-soft border border-white/60">
            <div className="flex text-gold-500" aria-hidden>
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="h-4 w-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.96a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.96c.3.922-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.371 2.448c-.784.57-1.838-.196-1.539-1.118l1.287-3.96a1 1 0 00-.364-1.118L2.05 9.387c-.783-.57-.38-1.81.588-1.81h4.163a1 1 0 00.95-.69l1.286-3.96z" />
                </svg>
              ))}
            </div>
            <span className="text-xs font-medium text-charcoal-800">
              Rated{" "}
              <strong>{BUSINESS.rating.value.toFixed(1)} ★</strong> on Google
              — Stellenbosch
            </span>
          </div>

          <p className="eyebrow mt-6">
            Hair Salon in Stellenbosch &middot; Inside CoCreate Hub
          </p>
          <h1 className="mt-3 text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.05] text-charcoal-900">
            Beautiful Hair,
            <br />
            <span className="font-script text-gold-600 font-normal">
              Personal Care
            </span>
            <br />
            in the Heart of Stellenbosch
          </h1>

          <p className="mt-6 text-lg text-charcoal-700/85 max-w-xl leading-relaxed">
            <strong>Phel&rsquo;s Hair &amp; Beauty</strong> is a top-rated
            <strong> hair salon in Stellenbosch Central</strong>, offering
            expert haircuts, hair colour, styling and beauty treatments at
            genuinely affordable prices. Tucked inside{" "}
            <strong>CoCreate Hub</strong> on Victoria Street.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
              data-cta="book-hero"
              aria-label={BOOKING_ARIA_LABEL}
            >
              Book Appointment
              <svg
                className="h-4 w-4"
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
            <a
              href={`tel:${BUSINESS.phoneRaw}`}
              className="btn-primary"
              data-cta="call-hero"
              aria-label={`Call Phel on ${BUSINESS.phone}`}
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden
              >
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              Call Phel
            </a>
            <a href="#services" className="btn-outline">
              View Services
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-4 max-w-md">
            <div className="border-l-2 border-gold-500/40 pl-4">
              <dt className="text-xs uppercase tracking-wider text-charcoal-700/70">
                Google Rating
              </dt>
              <dd className="font-serif text-2xl text-charcoal-900">5.0 ★</dd>
            </div>
            <div className="border-l-2 border-gold-500/40 pl-4">
              <dt className="text-xs uppercase tracking-wider text-charcoal-700/70">
                Cuts from
              </dt>
              <dd className="font-serif text-2xl text-charcoal-900">R100</dd>
            </div>
            <div className="border-l-2 border-gold-500/40 pl-4">
              <dt className="text-xs uppercase tracking-wider text-charcoal-700/70">
                Located in
              </dt>
              <dd className="font-serif text-base text-charcoal-900 leading-tight">
                CoCreate Hub
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative animate-fade-in">
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-soft bg-beige-100 border border-white/60">
            {/* TODO: Replace with a high-quality salon / portrait photo */}
            <img
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80"
              alt="Hair stylist at Phel's Hair & Beauty styling a client's hair in a warm Stellenbosch salon"
              className="h-full w-full object-cover"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              width={1200}
              height={1500}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/40 via-transparent to-transparent" />
          </div>

          <div className="absolute -left-4 sm:-left-10 bottom-8 max-w-[260px] rounded-2xl bg-white/95 backdrop-blur shadow-card p-5 border border-white/70 animate-float-slow">
            <div className="flex text-gold-500 mb-2" aria-hidden>
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="h-3.5 w-3.5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.96a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.96c.3.922-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.371 2.448c-.784.57-1.838-.196-1.539-1.118l1.287-3.96a1 1 0 00-.364-1.118L2.05 9.387c-.783-.57-.38-1.81.588-1.81h4.163a1 1 0 00.95-.69l1.286-3.96z" />
                </svg>
              ))}
            </div>
            <p className="text-xs leading-relaxed text-charcoal-800 italic">
              &ldquo;Phel is extremely kind, and clearly has years of
              experience.&rdquo;
            </p>
            <p className="text-[10px] uppercase tracking-wider mt-2 text-gold-600">
              — Verified Google Review
            </p>
          </div>

          <div className="absolute -right-2 sm:-right-6 top-6 rounded-2xl bg-charcoal-900 text-cream-50 px-5 py-4 shadow-soft hidden sm:block">
            <p className="text-[10px] uppercase tracking-[0.25em] text-gold-400">
              Open today
            </p>
            <p className="font-serif text-sm mt-1">By appointment</p>
          </div>
        </div>
      </div>
    </section>
  );
}
