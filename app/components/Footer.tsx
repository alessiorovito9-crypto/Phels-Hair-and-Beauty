import Link from "next/link";
import {
  BUSINESS,
  BOOKING_URL,
  BOOKING_ARIA_LABEL,
  directionsUrl,
  fullAddressString
} from "@/app/lib/business";

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 text-cream-100/80" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Phel's Hair & Beauty — site footer
      </h2>
      <div className="container-narrow py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="grid place-items-center h-10 w-10 rounded-full bg-gold-gradient text-white font-serif text-lg shadow-soft">
              P
            </span>
            <div>
              <p className="font-serif text-xl text-cream-50">
                {BUSINESS.name}
              </p>
              <p className="text-[10px] uppercase tracking-[0.25em] text-gold-400">
                Hair Salon · Stellenbosch
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-relaxed">
            A warm, top-rated <strong>hair salon in Stellenbosch</strong>{" "}
            located inside CoCreate Hub. Affordable, professional care from
            someone who truly listens. Serving Stellenbosch Central, Die
            Boord, Welgevonden, and surrounds.
          </p>

          <div className="mt-6 flex gap-3">
            <SocialLink
              href={BUSINESS.facebookUrl}
              label="Phel's Hair & Beauty on Facebook"
              icon={
                <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06C2 17.08 5.66 21.21 10.44 22v-7.03H7.9v-2.91h2.54V9.83c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.45 2.91h-2.33V22C18.34 21.21 22 17.08 22 12.06z" />
              }
            />
            <SocialLink
              href={BUSINESS.instagramUrl}
              label="Phel's Hair & Beauty on Instagram"
              icon={
                <>
                  <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm10 2a3 3 0 013 3v10a3 3 0 01-3 3H7a3 3 0 01-3-3V7a3 3 0 013-3h10z" />
                  <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
                  <circle cx="17.5" cy="6.5" r="1.2" />
                </>
              }
            />
            <SocialLink
              href={BOOKING_URL}
              label={BOOKING_ARIA_LABEL}
              icon={
                <path d="M5 4h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1zm2 4v2h10V8H7zm0 4v2h7v-2H7z" />
              }
            />
          </div>
        </div>

        <div itemScope itemType="https://schema.org/HairSalon">
          <meta itemProp="name" content={BUSINESS.name} />
          <h3 className="font-serif text-lg text-cream-50">Visit</h3>
          <address
            className="mt-4 not-italic text-sm leading-relaxed"
            itemProp="address"
            itemScope
            itemType="https://schema.org/PostalAddress"
          >
            <span itemProp="streetAddress">{BUSINESS.address.line1}</span>
            <br />
            <span itemProp="addressLocality">{BUSINESS.address.line2}</span>
            <br />
            <span itemProp="addressLocality">{BUSINESS.address.city}</span>,{" "}
            <span itemProp="postalCode">{BUSINESS.address.postal}</span>
            <br />
            <span itemProp="addressCountry">
              {BUSINESS.address.countryName}
            </span>
          </address>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm text-gold-400 hover:text-gold-500"
            aria-label={`Get directions to ${fullAddressString}`}
          >
            Get directions →
          </a>
        </div>

        <div>
          <h3 className="font-serif text-lg text-cream-50">Contact &amp; Book</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a
                href={`tel:${BUSINESS.phoneRaw}`}
                className="hover:text-cream-50"
                itemProp="telephone"
              >
                {BUSINESS.phone}
              </a>
            </li>
            <li>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={BOOKING_ARIA_LABEL}
                data-cta="book-footer"
                className="hover:text-cream-50"
              >
                Book Now
              </a>
            </li>
            <li>
              <a href="/#services" className="hover:text-cream-50">
                Services &amp; Prices
              </a>
            </li>
            <li>
              <a href="/#location" className="hover:text-cream-50">
                Location &amp; Directions
              </a>
            </li>
            <li>
              <Link href="/blog" className="hover:text-cream-50">
                Hair Care Blog
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream-50/10">
        <div className="container-narrow py-6 flex flex-col md:flex-row gap-3 md:gap-0 items-center justify-between text-xs text-cream-100/60">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. All rights
            reserved. Hair salon in Stellenbosch · {BUSINESS.phone}
          </p>
          <p>Made with care in Stellenbosch.</p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  icon
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid place-items-center h-10 w-10 rounded-full border border-cream-50/15 hover:bg-cream-50/10 transition-colors"
    >
      <svg className="h-4 w-4 text-cream-50" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        {icon}
      </svg>
    </a>
  );
}
