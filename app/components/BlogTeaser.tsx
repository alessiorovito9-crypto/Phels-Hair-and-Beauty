import Link from "next/link";
import { posts } from "@/app/blog/posts";

export default function BlogTeaser() {
  return (
    <section
      id="blog"
      className="py-24 md:py-32 bg-cream-100/60"
      aria-labelledby="blog-heading"
    >
      <div className="container-narrow">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-xl">
            <p className="eyebrow">Hair Care &amp; Style Blog</p>
            <h2 id="blog-heading" className="section-title mt-3">
              Stellenbosch hair tips &amp;{" "}
              <span className="font-script text-gold-600 font-normal">
                trends
              </span>
            </h2>
            <p className="section-subtitle !mx-0 !text-left">
              Local hair-care guidance from your friendly{" "}
              <strong>Stellenbosch hairdresser</strong> — covering colour,
              healthy hair, and what to look for in an affordable salon.
            </p>
          </div>
          <Link
            href="/blog"
            className="btn-outline self-start md:self-auto"
          >
            View all articles
          </Link>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {posts.map((p) => (
            <article
              key={p.slug}
              className="group flex flex-col rounded-3xl bg-white/80 backdrop-blur border border-charcoal-800/5 shadow-soft overflow-hidden hover:shadow-card hover:-translate-y-1 transition-all duration-300"
              itemScope
              itemType="https://schema.org/BlogPosting"
            >
              <Link href={`/blog/${p.slug}`} className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={p.cover}
                  alt={p.coverAlt}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                  width={1600}
                  height={1000}
                  itemProp="image"
                />
              </Link>
              <div className="p-6 flex flex-col flex-1">
                <p className="text-[10px] uppercase tracking-[0.2em] text-gold-600">
                  {p.category} · {p.readingTime}
                </p>
                <h3
                  className="mt-2 font-serif text-xl text-charcoal-900 leading-tight"
                  itemProp="headline"
                >
                  <Link
                    href={`/blog/${p.slug}`}
                    className="hover:text-gold-600 transition-colors"
                  >
                    {p.title}
                  </Link>
                </h3>
                <p
                  className="mt-3 text-sm text-charcoal-700/80 leading-relaxed flex-1"
                  itemProp="description"
                >
                  {p.excerpt}
                </p>
                <Link
                  href={`/blog/${p.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-charcoal-900 hover:text-gold-600 transition-colors"
                >
                  Read article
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
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
