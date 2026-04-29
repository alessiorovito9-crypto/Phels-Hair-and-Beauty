import { BUSINESS } from "@/app/lib/business";

const testimonials = [
  {
    quote:
      "Phel is extremely kind, and clearly has years of experience. She is sensitive to what the customer wants. Her prices are also very reasonable.",
    name: "Verified Google Review",
    role: "Stellenbosch",
    rating: 5,
    featured: true
  },
  {
    quote:
      "The most relaxing salon experience I've had in Stellenbosch. Phel really listened and my hair has never looked better.",
    name: "Lize M.",
    role: "Regular client",
    rating: 5
  },
  {
    quote:
      "Took my son for his first haircut — Phel was so patient and gentle. Lovely little space inside CoCreate Hub.",
    name: "Nadia K.",
    role: "First-time client",
    rating: 5
  },
  {
    quote:
      "Beautiful colour work at a very fair price. I keep recommending Phel to all my friends in town.",
    name: "Anika R.",
    role: "Returning client",
    rating: 5
  }
];

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="py-24 md:py-32 bg-warm-gradient relative overflow-hidden"
      aria-labelledby="reviews-heading"
    >
      <div
        aria-hidden
        className="absolute -top-20 right-0 h-64 w-64 rounded-full bg-blush-200/50 blur-3xl"
      />

      <div className="container-narrow relative">
        <div className="text-center max-w-2xl mx-auto">
          <p className="eyebrow">Loved by Stellenbosch</p>
          <h2 id="reviews-heading" className="section-title mt-3">
            Top-rated hair salon reviews from{" "}
            <span className="font-script text-gold-600 font-normal">
              Stellenbosch
            </span>{" "}
            clients
          </h2>

          <div
            className="mt-6 inline-flex items-center gap-3 rounded-full bg-white/70 backdrop-blur px-5 py-3 shadow-soft border border-white/60"
            itemScope
            itemType="https://schema.org/AggregateRating"
          >
            <meta itemProp="itemReviewed" content={BUSINESS.name} />
            <meta
              itemProp="ratingValue"
              content={BUSINESS.rating.value.toString()}
            />
            <meta itemProp="bestRating" content="5" />
            <meta
              itemProp="reviewCount"
              content={BUSINESS.rating.count.toString()}
            />
            <div className="flex text-gold-500" aria-hidden>
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.96a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.96c.3.922-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.371 2.448c-.784.57-1.838-.196-1.539-1.118l1.287-3.96a1 1 0 00-.364-1.118L2.05 9.387c-.783-.57-.38-1.81.588-1.81h4.163a1 1 0 00.95-.69l1.286-3.96z" />
                </svg>
              ))}
            </div>
            <span className="text-sm">
              <strong className="text-charcoal-900">
                {BUSINESS.rating.value.toFixed(1)}
              </strong>{" "}
              <span className="text-charcoal-700/80">on Google Reviews</span>
            </span>
          </div>
        </div>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <figure
              key={i}
              itemScope
              itemType="https://schema.org/Review"
              className={`relative rounded-3xl p-7 border shadow-soft ${
                t.featured
                  ? "lg:col-span-2 bg-charcoal-900 text-cream-50 border-charcoal-900"
                  : "bg-white/80 backdrop-blur border-charcoal-800/5"
              }`}
            >
              <meta itemProp="itemReviewed" content={BUSINESS.name} />
              <div
                itemProp="reviewRating"
                itemScope
                itemType="https://schema.org/Rating"
                className="hidden"
              >
                <meta itemProp="ratingValue" content={t.rating.toString()} />
                <meta itemProp="bestRating" content="5" />
              </div>
              <svg
                className={`h-10 w-10 mb-4 ${
                  t.featured ? "text-gold-400" : "text-blush-300"
                }`}
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
              </svg>
              <blockquote
                itemProp="reviewBody"
                className={`font-serif leading-relaxed ${
                  t.featured ? "text-2xl md:text-3xl" : "text-lg"
                }`}
              >
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption
                className={`mt-6 text-sm ${
                  t.featured ? "text-cream-100/80" : "text-charcoal-700/80"
                }`}
              >
                <span
                  className="font-medium"
                  itemProp="author"
                  itemScope
                  itemType="https://schema.org/Person"
                >
                  <span itemProp="name">{t.name}</span>
                </span>
                <span className="mx-2">·</span>
                <span>{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
