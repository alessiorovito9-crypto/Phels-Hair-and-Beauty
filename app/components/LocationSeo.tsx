import {
  BUSINESS,
  directionsUrl,
  fullAddressString,
  mapsPlaceUrl
} from "@/app/lib/business";

export default function LocationSeo() {
  return (
    <section
      id="location"
      className="py-24 md:py-32 bg-cream-50"
      aria-labelledby="location-heading"
    >
      <div className="container-narrow">
        <div className="text-center max-w-3xl mx-auto">
          <p className="eyebrow">Find Us</p>
          <h2 id="location-heading" className="section-title mt-3">
            Hair salon near{" "}
            <span className="font-script text-gold-600 font-normal">
              CoCreate Hub
            </span>{" "}
            in Stellenbosch
          </h2>
          <p className="section-subtitle">
            Conveniently located inside <strong>CoCreate Hub</strong> at{" "}
            <strong>7 Victoria Street, Stellenbosch Central</strong> — a
            short walk from Eikestad Mall, Die Braak, and the heart of
            campus.
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-5 gap-8 items-stretch">
          <article
            className="lg:col-span-2 rounded-3xl bg-white/80 backdrop-blur border border-charcoal-800/5 shadow-soft p-7 flex flex-col"
            itemScope
            itemType="https://schema.org/HairSalon"
          >
            <meta itemProp="name" content={BUSINESS.name} />
            <meta itemProp="telephone" content={BUSINESS.phoneIntl} />
            <meta itemProp="priceRange" content={BUSINESS.priceRange} />

            <p className="eyebrow">Visit the salon</p>
            <h3 className="font-serif text-2xl text-charcoal-900 mt-2">
              {BUSINESS.name}
            </h3>

            <address
              className="mt-4 not-italic text-charcoal-700/85 leading-relaxed text-sm"
              itemProp="address"
              itemScope
              itemType="https://schema.org/PostalAddress"
            >
              <span itemProp="streetAddress">{BUSINESS.address.line1}</span>
              <br />
              <span itemProp="addressLocality">{BUSINESS.address.line2}</span>
              <br />
              <span itemProp="addressLocality">{BUSINESS.address.city}</span>
              ,{" "}
              <span itemProp="postalCode">{BUSINESS.address.postal}</span>
              <br />
              <span itemProp="addressCountry">
                {BUSINESS.address.countryName}
              </span>
            </address>

            <dl className="mt-5 space-y-3 text-sm border-t border-charcoal-800/5 pt-5">
              <div className="flex justify-between">
                <dt className="text-charcoal-700/70">Phone</dt>
                <dd>
                  <a
                    href={`tel:${BUSINESS.phoneRaw}`}
                    className="text-charcoal-900 font-medium hover:text-gold-600"
                    itemProp="telephone"
                  >
                    {BUSINESS.phone}
                  </a>
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-charcoal-700/70">Mon – Fri</dt>
                <dd className="text-charcoal-900">
                  {BUSINESS.hours.mondayToFriday}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-charcoal-700/70">Saturday</dt>
                <dd className="text-charcoal-900">{BUSINESS.hours.saturday}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-charcoal-700/70">Sunday</dt>
                <dd className="text-charcoal-900">{BUSINESS.hours.sunday}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-charcoal-700/70">Rating</dt>
                <dd className="text-charcoal-900">
                  {BUSINESS.rating.value.toFixed(1)} ★ on Google
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary !py-3 text-sm"
                data-cta="directions-location"
                aria-label="Get directions to Phel's Hair & Beauty"
              >
                Get Directions
              </a>
              <a
                href={mapsPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline !py-3 text-sm"
                aria-label="View Phel's Hair & Beauty on Google Maps"
              >
                View on Google Maps
              </a>
            </div>

            <h4 className="mt-8 text-xs uppercase tracking-wider text-charcoal-700/70">
              Areas served
            </h4>
            <p className="mt-3 text-sm text-charcoal-700/85 leading-relaxed">
              Proudly serving clients from{" "}
              {BUSINESS.areasServed.slice(0, -1).join(", ")} and{" "}
              {BUSINESS.areasServed.slice(-1)} — and welcoming visitors from
              across <strong>Stellenbosch</strong> and the Cape Winelands.
            </p>
          </article>

          {/* Map + landmarks */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <div className="relative rounded-3xl overflow-hidden shadow-soft border border-charcoal-800/5 aspect-[16/10] bg-beige-100">
              <iframe
                title={`Google Map showing ${BUSINESS.name} at ${fullAddressString}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  fullAddressString
                )}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
                allowFullScreen
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <Landmark
                title="From Stellenbosch University"
                body="A 5-minute walk from the main campus — turn into Victoria Street and you'll find CoCreate Hub on the right."
              />
              <Landmark
                title="From Eikestad Mall"
                body="A short 4-minute walk through Stellenbosch Central — Victoria Street runs parallel to Andringa Street."
              />
              <Landmark
                title="Parking"
                body="Street parking on Victoria Street and surrounding streets. Paid parking available at Eikestad Mall."
              />
              <Landmark
                title="Public transport"
                body="Easily reachable via local taxis and the Stellenbosch town centre transport routes."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Landmark({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl bg-white/70 backdrop-blur border border-charcoal-800/5 shadow-soft p-5">
      <h3 className="font-serif text-base text-charcoal-900">{title}</h3>
      <p className="mt-1.5 text-sm text-charcoal-700/80 leading-relaxed">
        {body}
      </p>
    </div>
  );
}
