import {
  BUSINESS,
  BOOKING_URL,
  directionsUrl,
  mapsEmbedSrc
} from "@/app/lib/business";
import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-cream-100/60"
      aria-labelledby="contact-heading"
    >
      <div className="container-narrow">
        <div className="text-center max-w-2xl mx-auto">
          <p className="eyebrow">Contact &amp; Visit</p>
          <h2 id="contact-heading" className="section-title mt-3">
            Get in touch with our{" "}
            <span className="font-script text-gold-600 font-normal">
              Stellenbosch
            </span>{" "}
            hair salon
          </h2>
          <p className="section-subtitle">
            Book online, call Phel directly, or send a message — we&rsquo;ll
            get back to you the same day.
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 space-y-6">
            <div className="relative rounded-3xl overflow-hidden shadow-soft border border-charcoal-800/5 aspect-[4/3] md:aspect-[16/10] bg-beige-100">
              <iframe
                title={`Map showing ${BUSINESS.name} at ${BUSINESS.address.line1}`}
                src={mapsEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
                allowFullScreen
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <InfoCard
                title="Address"
                lines={[
                  BUSINESS.address.line1,
                  BUSINESS.address.line2,
                  `${BUSINESS.address.city}, ${BUSINESS.address.postal}`
                ]}
                action={{ label: "Get Directions", href: directionsUrl, external: true }}
                icon={
                  <path d="M12 2a8 8 0 00-8 8c0 5.5 8 12 8 12s8-6.5 8-12a8 8 0 00-8-8zm0 11a3 3 0 110-6 3 3 0 010 6z" />
                }
              />
              <InfoCard
                title="Phone"
                lines={[BUSINESS.phone, "Open today by appointment"]}
                action={{ label: "Call Now", href: `tel:${BUSINESS.phoneRaw}` }}
                icon={
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                }
              />
              <InfoCard
                title="Hours"
                lines={[
                  `Mon – Fri · ${BUSINESS.hours.mondayToFriday}`,
                  `Saturday · ${BUSINESS.hours.saturday}`,
                  `Sunday · ${BUSINESS.hours.sunday}`
                ]}
                action={{
                  label: "Book Online",
                  href: BOOKING_URL,
                  external: true,
                  ariaLabel: "Book appointment at Phel's Hair & Beauty"
                }}
                icon={
                  <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm1 8.414V5a1 1 0 10-2 0v6a1 1 0 00.293.707l3 3a1 1 0 001.414-1.414L11 10.414z" />
                }
              />
              <InfoCard
                title="Located inside"
                lines={["CoCreate Hub", "7 Victoria St, Stellenbosch"]}
                action={{
                  label: "Get Directions",
                  href: directionsUrl,
                  external: true
                }}
                icon={
                  <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l7-3.5L19 21z" />
                }
              />
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-serif text-2xl text-charcoal-900">
              Send a message
            </h3>
            <p className="mt-2 text-sm text-charcoal-700/80">
              Prefer not to book online? Drop us a note — we&rsquo;ll get
              back to you to confirm a time.
            </p>
            <div className="mt-5">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({
  title,
  lines,
  action,
  icon
}: {
  title: string;
  lines: string[];
  action: { label: string; href: string; external?: boolean; ariaLabel?: string };
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl bg-white/80 backdrop-blur border border-charcoal-800/5 p-5 shadow-soft">
      <div className="flex items-start gap-4">
        <span className="grid place-items-center h-10 w-10 rounded-xl bg-blush-100 text-gold-600 shrink-0">
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden
          >
            {icon}
          </svg>
        </span>
        <div>
          <h3 className="text-xs uppercase tracking-wider text-charcoal-700/70">
            {title}
          </h3>
          {lines.map((l, i) => (
            <p
              key={i}
              className={`text-charcoal-900 ${
                i === 0
                  ? "font-serif text-base mt-1"
                  : "text-sm text-charcoal-700/80"
              }`}
            >
              {l}
            </p>
          ))}
        </div>
      </div>
      <a
        href={action.href}
        target={action.external ? "_blank" : undefined}
        rel={action.external ? "noopener noreferrer" : undefined}
        aria-label={action.ariaLabel ?? `${action.label} — ${title}`}
        data-cta={
          /book/i.test(action.label) ? "book-contact-card" : undefined
        }
        className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-gold-600 hover:text-gold-500"
      >
        {action.label}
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
    </div>
  );
}
