// Blog post data — used by the home-page teaser, the /blog index, and
// the dynamic /blog/[slug] route. Add new posts by appending to this array.

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  date: string; // ISO yyyy-mm-dd
  readingTime: string;
  cover: string;
  coverAlt: string;
  category: string;
  /** Body — array of {heading, paragraphs} sections rendered as h2 + p */
  body: { heading?: string; paragraphs: string[] }[];
};

export const posts: BlogPost[] = [
  {
    slug: "best-hair-colour-trends-stellenbosch",
    title: "Best Hair Colour Trends in Stellenbosch",
    description:
      "From soft balayage to glossy brunettes, here are the hair colour trends Stellenbosch clients are loving this season — and how to choose the right look for you.",
    excerpt:
      "From soft balayage to glossy brunettes, here are the colour trends Stellenbosch clients are loving this season.",
    date: "2026-03-12",
    readingTime: "5 min read",
    cover:
      "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=1600&q=80",
    coverAlt:
      "Soft balayage hair colour styled at Phel's Hair & Beauty in Stellenbosch",
    category: "Hair Colour",
    body: [
      {
        paragraphs: [
          "If you've been browsing Pinterest or Instagram lately, you've probably noticed Stellenbosch hair is having a moment. Soft, sun-kissed colour, glossy finishes and easy-to-grow-out roots are everywhere — and they're a perfect match for our laid-back Cape Winelands lifestyle.",
          "At Phel's Hair & Beauty in Stellenbosch Central, here are the looks our clients have been asking for most this season."
        ]
      },
      {
        heading: "1. Sun-kissed balayage",
        paragraphs: [
          "Balayage continues to dominate, especially among Stellenbosch students and young professionals. The hand-painted technique creates natural-looking lightness that grows out beautifully — meaning fewer salon visits and a smaller bill.",
          "Tip: pair balayage with a glossing treatment every 6–8 weeks to keep tones warm and shiny."
        ]
      },
      {
        heading: "2. Glossy, dimensional brunettes",
        paragraphs: [
          "Rich, dimensional brunette is back in a big way. Think deep chocolate bases with subtle caramel ribbons — flattering, low-maintenance, and gorgeous in summer light.",
          "It's a brilliant option if you're growing out highlights and want something more polished."
        ]
      },
      {
        heading: "3. Soft copper and warm reds",
        paragraphs: [
          "Warm copper tones have made a strong return — especially for clients with fair to medium skin tones. They're bold, but pair beautifully with the natural light of the Winelands.",
          "If you're nervous, start with a copper gloss to test the tone before committing to a full colour."
        ]
      },
      {
        heading: "How to choose the right colour for you",
        paragraphs: [
          "The best hair colour in Stellenbosch is the one that suits your lifestyle, skin tone and hair condition. Book a free consultation with Phel and we'll talk through your goals, your maintenance budget, and the technique that'll work best for your hair.",
          "Ready for a refresh? Book your colour consultation today."
        ]
      }
    ]
  },
  {
    slug: "healthy-hair-south-african-climate",
    title: "How to Maintain Healthy Hair in South African Climate",
    description:
      "Cape sun, winelands wind and dry winters can be tough on your hair. Here's how to keep it healthy, soft and shiny — straight from your Stellenbosch hairdresser.",
    excerpt:
      "Cape sun, winelands wind and dry winters can be tough on your hair. Here's our local guide to keeping it healthy.",
    date: "2026-02-22",
    readingTime: "6 min read",
    cover:
      "https://images.unsplash.com/photo-1519415943484-9fa1873496d4?auto=format&fit=crop&w=1600&q=80",
    coverAlt:
      "Healthy, shiny brown hair styled by a Stellenbosch hairdresser",
    category: "Hair Care",
    body: [
      {
        paragraphs: [
          "Living in Stellenbosch, your hair has a lot to deal with. Hot summer sun, dry winelands wind, chlorinated pool water and chilly winters can all leave your hair feeling brittle. Good news — a few small changes go a long way.",
          "Here are our top hair-care tips for the South African climate, drawn from years behind the chair at Phel's Hair & Beauty."
        ]
      },
      {
        heading: "1. Wash less, condition more",
        paragraphs: [
          "Over-washing strips natural oils, especially in our dry summer months. Aim for 2–3 washes a week, and use a hydrating conditioner every time.",
          "If you have coloured hair, switch to a sulphate-free shampoo to protect your tone."
        ]
      },
      {
        heading: "2. Heat protection isn't optional",
        paragraphs: [
          "If you blow-dry, straighten or curl your hair, a heat protectant spray is non-negotiable. UV protection sprays also help during peak summer in the Winelands."
        ]
      },
      {
        heading: "3. Trim every 8–10 weeks",
        paragraphs: [
          "Regular trims keep ends healthy and prevent split ends from creeping up the hair shaft. Even if you're growing your hair out, a small dust trim every couple of months will leave your hair looking thicker and shinier."
        ]
      },
      {
        heading: "4. A weekly hair mask works wonders",
        paragraphs: [
          "Once a week, give your hair a 10-minute deep-conditioning treatment. It's the single highest-impact habit you can build into your hair-care routine.",
          "Ask Phel about salon-grade treatments next time you're in — we'll match you with the right one for your hair type."
        ]
      }
    ]
  },
  {
    slug: "affordable-haircuts-stellenbosch",
    title: "Affordable Haircuts in Stellenbosch: What to Look For",
    description:
      "Looking for an affordable haircut in Stellenbosch without sacrificing quality? Here's what to look for — and how Phel's Hair & Beauty keeps prices reasonable.",
    excerpt:
      "Looking for an affordable haircut in Stellenbosch without sacrificing quality? Here's what to look for.",
    date: "2026-01-30",
    readingTime: "4 min read",
    cover:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1600&q=80",
    coverAlt:
      "Smiling client after an affordable haircut in Stellenbosch",
    category: "Haircuts",
    body: [
      {
        paragraphs: [
          "Affordable doesn't have to mean rushed, mediocre, or impersonal. Across Stellenbosch there are talented stylists who care deeply about their work and price fairly — you just need to know what to look for.",
          "Here's our quick checklist for finding an affordable hair salon in Stellenbosch you'll love."
        ]
      },
      {
        heading: "1. Look for transparent pricing",
        paragraphs: [
          "Reputable salons publish their pricing clearly — and follow up with a quote at consultation. If a price feels suspiciously low, ask what's included.",
          "At Phel's, baby cuts start at R100, primary-school boys' cuts at R120, and full ladies' cuts from R250."
        ]
      },
      {
        heading: "2. Read the reviews — and the photos",
        paragraphs: [
          "Google reviews are an excellent starting point, but don't stop there. Look at photos of finished work, ask about training and experience, and trust your gut.",
          "Phel's Hair & Beauty is rated 5.0 ★ on Google with consistent praise for kindness, listening skills, and quality results."
        ]
      },
      {
        heading: "3. Don't underestimate convenience",
        paragraphs: [
          "An affordable salon you can walk to or park near easily is genuinely worth its weight in gold. CoCreate Hub at 7 Victoria Street puts us right in the heart of Stellenbosch — easy in, easy out.",
          "Ready to book? Phel will look after you."
        ]
      }
    ]
  }
];

export const getPostBySlug = (slug: string) =>
  posts.find((p) => p.slug === slug);
