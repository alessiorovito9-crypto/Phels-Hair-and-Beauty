import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import CallFab from "@/app/components/CallFab";
import { posts } from "./posts";
import { SITE_URL } from "@/app/lib/business";

export const metadata: Metadata = {
  title: "Hair Care Blog — Stellenbosch Hairdresser Tips",
  description:
    "Local hair-care tips, colour trends and salon advice from Phel's Hair & Beauty in Stellenbosch.",
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: "Hair Care Blog | Phel's Hair & Beauty Stellenbosch",
    description:
      "Local hair-care tips, colour trends and salon advice from Phel's Hair & Beauty in Stellenbosch.",
    url: `${SITE_URL}/blog`,
    type: "website"
  }
};

export default function BlogIndexPage() {
  return (
    <main>
      <Navbar />
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-warm-gradient">
        <div className="container-narrow text-center max-w-3xl mx-auto">
          <p className="eyebrow">Blog</p>
          <h1 className="mt-3 font-serif text-5xl md:text-6xl text-charcoal-900 leading-tight">
            Stellenbosch hair tips,{" "}
            <span className="font-script text-gold-600 font-normal">
              colour trends
            </span>{" "}
            &amp; salon stories
          </h1>
          <p className="mt-5 text-charcoal-700/85 text-lg leading-relaxed">
            Friendly hair-care guidance from your local{" "}
            <strong>Stellenbosch hairdresser</strong>. Browse our latest
            articles below.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-cream-50">
        <div className="container-narrow grid md:grid-cols-3 gap-6">
          {posts.map((p) => (
            <article
              key={p.slug}
              className="group flex flex-col rounded-3xl bg-white/80 backdrop-blur border border-charcoal-800/5 shadow-soft overflow-hidden hover:shadow-card hover:-translate-y-1 transition-all duration-300"
            >
              <Link
                href={`/blog/${p.slug}`}
                className="relative aspect-[16/10] overflow-hidden"
              >
                <img
                  src={p.cover}
                  alt={p.coverAlt}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                  width={1600}
                  height={1000}
                />
              </Link>
              <div className="p-6 flex flex-col flex-1">
                <p className="text-[10px] uppercase tracking-[0.2em] text-gold-600">
                  {p.category} · {p.readingTime}
                </p>
                <h2 className="mt-2 font-serif text-xl text-charcoal-900 leading-tight">
                  <Link
                    href={`/blog/${p.slug}`}
                    className="hover:text-gold-600 transition-colors"
                  >
                    {p.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm text-charcoal-700/80 leading-relaxed flex-1">
                  {p.excerpt}
                </p>
                <Link
                  href={`/blog/${p.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-charcoal-900 hover:text-gold-600"
                >
                  Read article →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
      <CallFab />
    </main>
  );
}
