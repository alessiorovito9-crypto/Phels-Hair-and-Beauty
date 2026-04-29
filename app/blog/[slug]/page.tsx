import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import CallFab from "@/app/components/CallFab";
import { posts, getPostBySlug } from "../posts";
import {
  BUSINESS,
  BOOKING_URL,
  BOOKING_ARIA_LABEL,
  SITE_URL
} from "@/app/lib/business";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url,
      publishedTime: post.date,
      authors: [BUSINESS.name],
      images: [{ url: post.cover, alt: post.coverAlt }]
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [post.cover]
    }
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: post.cover,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Organization",
      name: BUSINESS.name,
      url: SITE_URL
    },
    publisher: {
      "@type": "Organization",
      name: BUSINESS.name,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` }
    },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    articleSection: post.category
  };

  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Navbar />

      <article className="pt-32 pb-20 md:pt-40 md:pb-28 bg-cream-50">
        <div className="container-narrow max-w-3xl">
          <p className="eyebrow">
            <Link href="/blog" className="hover:text-gold-500">
              Blog
            </Link>{" "}
            · {post.category}
          </p>
          <h1 className="mt-4 font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal-900 leading-tight">
            {post.title}
          </h1>
          <p className="mt-5 text-lg text-charcoal-700/85 leading-relaxed">
            {post.description}
          </p>
          <p className="mt-4 text-xs uppercase tracking-wider text-charcoal-700/60">
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-ZA", {
                day: "numeric",
                month: "long",
                year: "numeric"
              })}
            </time>{" "}
            · {post.readingTime} · By {BUSINESS.name}
          </p>
        </div>

        <div className="container-narrow mt-10 max-w-4xl">
          <div className="aspect-[16/9] rounded-3xl overflow-hidden shadow-soft">
            <img
              src={post.cover}
              alt={post.coverAlt}
              className="h-full w-full object-cover"
              loading="eager"
              decoding="async"
              width={1600}
              height={900}
            />
          </div>
        </div>

        <div className="container-narrow mt-12 max-w-3xl prose-content">
          {post.body.map((section, i) => (
            <section key={i} className="mt-8 first:mt-0">
              {section.heading ? (
                <h2 className="font-serif text-2xl md:text-3xl text-charcoal-900 mt-8">
                  {section.heading}
                </h2>
              ) : null}
              {section.paragraphs.map((p, j) => (
                <p
                  key={j}
                  className="mt-4 text-charcoal-700/85 leading-relaxed"
                >
                  {p}
                </p>
              ))}
            </section>
          ))}

          <div className="mt-12 rounded-3xl bg-warm-gradient border border-charcoal-800/5 p-8 text-center">
            <h2 className="font-serif text-2xl text-charcoal-900">
              Ready for your next visit?
            </h2>
            <p className="mt-2 text-sm text-charcoal-700/80">
              Book online with {BUSINESS.name}, your top-rated hair salon
              in Stellenbosch.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 justify-center">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={BOOKING_ARIA_LABEL}
                data-cta="book-blog-post"
                className="btn-gold"
              >
                Book Now
              </a>
              <a
                href={`tel:${BUSINESS.phoneRaw}`}
                className="btn-outline"
              >
                Call {BUSINESS.phone}
              </a>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 ? (
        <section className="py-16 md:py-20 bg-cream-100/60">
          <div className="container-narrow">
            <h2 className="font-serif text-2xl text-charcoal-900">
              Keep reading
            </h2>
            <div className="mt-6 grid sm:grid-cols-2 gap-6">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group rounded-3xl bg-white/80 backdrop-blur border border-charcoal-800/5 shadow-soft overflow-hidden flex"
                >
                  <div className="w-32 sm:w-40 shrink-0 relative">
                    <img
                      src={p.cover}
                      alt={p.coverAlt}
                      className="absolute inset-0 h-full w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="p-5 flex flex-col">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-gold-600">
                      {p.category}
                    </p>
                    <h3 className="font-serif text-lg text-charcoal-900 mt-1 group-hover:text-gold-600 transition-colors">
                      {p.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <Footer />
      <CallFab />
    </main>
  );
}
