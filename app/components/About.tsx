import { BUSINESS, BOOKING_URL, BOOKING_ARIA_LABEL } from "@/app/lib/business";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-32 bg-cream-50"
      aria-labelledby="about-heading"
    >
      <div className="container-narrow grid md:grid-cols-2 gap-14 md:gap-20 items-center">
        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-card">
              {/* TODO: Replace with a real salon interior photo */}
              <img
                src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=800&q=80"
                alt="Warm, modern interior of Phel's Hair & Beauty salon in Stellenbosch Central"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
                width={800}
                height={1067}
              />
            </div>
            <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-card mt-10">
              {/* TODO: Replace with a stylist-at-work photo */}
              <img
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80"
                alt="Phel, a Stellenbosch hairdresser, focused on cutting a client's hair"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
                width={800}
                height={1067}
              />
            </div>
          </div>
          <div className="absolute -bottom-6 -left-6 bg-gold-gradient text-white rounded-2xl px-6 py-5 shadow-soft hidden md:block">
            <p className="font-script text-2xl leading-none">Years of</p>
            <p className="font-serif text-xl">Experience</p>
          </div>
        </div>

        <div>
          <p className="eyebrow">About Phel&rsquo;s Hair &amp; Beauty</p>
          <h2 id="about-heading" className="section-title mt-3 text-left mx-0">
            Your warm, welcoming{" "}
            <span className="font-script text-gold-600 font-normal">
              hair salon
            </span>{" "}
            in Stellenbosch
          </h2>
          <p className="mt-6 text-charcoal-700/85 leading-relaxed text-lg">
            Tucked inside <strong>CoCreate Hub</strong> at{" "}
            <strong>7 Victoria Street, Stellenbosch Central</strong>,
            Phel&rsquo;s Hair &amp; Beauty is a calm, welcoming space where
            every client is heard. Phel is a{" "}
            <strong>Stellenbosch hairdresser</strong> with years of
            experience and a gentle, attentive touch — and prices that
            won&rsquo;t make you wince.
          </p>
          <p className="mt-4 text-charcoal-700/85 leading-relaxed">
            Whether you&rsquo;re after a fresh cut, a colour refresh, or a
            little beauty pampering before a big day, you&rsquo;ll leave
            feeling looked after — and looking like the best version of
            yourself. We proudly serve{" "}
            <strong>Stellenbosch Central, Die Boord, Welgevonden,
            Mostertsdrift</strong> and the surrounding suburbs.
          </p>

          <ul className="mt-8 grid sm:grid-cols-2 gap-4">
            {[
              {
                title: "Listens carefully",
                body: "Sensitive to what each customer wants."
              },
              {
                title: "Years of experience",
                body: "Skilled across cuts, colour & beauty."
              },
              {
                title: "Warm & welcoming",
                body: "A relaxed, friendly Stellenbosch salon."
              },
              {
                title: "Reasonable prices",
                body: "Quality care, beautifully affordable."
              }
            ].map((f) => (
              <li
                key={f.title}
                className="rounded-2xl border border-charcoal-800/5 bg-white/70 p-5 shadow-soft"
              >
                <div className="flex items-center gap-3">
                  <span className="grid place-items-center h-8 w-8 rounded-full bg-blush-100 text-gold-600">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.42 0l-3.5-3.5a1 1 0 011.42-1.42l2.79 2.79 6.79-6.79a1 1 0 011.42 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                  <h3 className="font-serif text-lg text-charcoal-900">
                    {f.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm text-charcoal-700/80 leading-relaxed">
                  {f.body}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={BOOKING_ARIA_LABEL}
              className="btn-gold"
              data-cta="book-about"
            >
              Book Now
            </a>
            <a
              href={`tel:${BUSINESS.phoneRaw}`}
              className="btn-outline"
              data-cta="call-about"
            >
              Call {BUSINESS.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
