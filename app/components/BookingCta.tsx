import { BUSINESS, BOOKING_URL, BOOKING_ARIA_LABEL } from "@/app/lib/business";

export default function BookingCta() {
  return (
    <section
      id="booking"
      className="py-24 md:py-32 bg-charcoal-900 text-cream-50 relative overflow-hidden"
      aria-labelledby="booking-heading"
    >
      <div
        aria-hidden
        className="absolute -top-32 -right-32 h-[420px] w-[420px] rounded-full bg-gold-500/15 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-blush-400/15 blur-3xl"
      />

      <div className="container-narrow relative grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div>
          <p className="eyebrow !text-gold-400">Ready when you are</p>
          <h2
            id="booking-heading"
            className="font-serif text-4xl md:text-5xl mt-4 leading-tight"
          >
            Book your seat at{" "}
            <span className="font-script text-gold-400 font-normal">
              Phel&rsquo;s
            </span>
          </h2>
          <p className="mt-5 text-cream-100/80 leading-relaxed text-lg max-w-md">
            Pick your service, choose a time, and we&rsquo;ll have the
            kettle on. Book online in under a minute.
          </p>
        </div>

        <div className="space-y-4">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={BOOKING_ARIA_LABEL}
            data-cta="book-cta-primary"
            className="group flex items-center justify-between gap-6 rounded-2xl bg-cream-50 text-charcoal-900 p-6 hover:bg-white transition-all hover:-translate-y-0.5 shadow-soft"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-gold-600">
                Book online
              </p>
              <p className="font-serif text-2xl mt-1">Book Now</p>
              <p className="text-sm text-charcoal-700/70 mt-1">
                Live availability — pick your service and time in under a
                minute.
              </p>
            </div>
            <svg
              className="h-6 w-6 text-charcoal-900 transition-transform group-hover:translate-x-1"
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
            className="group flex items-center justify-between gap-6 rounded-2xl border border-cream-50/15 bg-white/5 p-6 hover:bg-white/10 transition-all hover:-translate-y-0.5"
            data-cta="call-booking"
            aria-label={`Call Phel on ${BUSINESS.phone}`}
          >
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-gold-400">
                Prefer to chat?
              </p>
              <p className="font-serif text-2xl mt-1 text-cream-50">
                Call {BUSINESS.phone}
              </p>
              <p className="text-sm text-cream-100/70 mt-1">
                Speak to Phel directly during salon hours.
              </p>
            </div>
            <svg
              className="h-6 w-6 text-cream-50 transition-transform group-hover:translate-x-1"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden
            >
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
