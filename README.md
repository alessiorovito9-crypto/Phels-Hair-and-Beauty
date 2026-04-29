# Phel's Hair & Beauty — Website

A warm, modern, mobile-first marketing site for **Phel's Hair & Beauty**, a hair and beauty salon located inside CoCreate Hub at 7 Victoria Street, Stellenbosch.

Built with **Next.js 14 (App Router)**, **React 18**, **TypeScript** and **Tailwind CSS**.

---

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open the site
# http://localhost:3000
```

Build & start production:

```bash
npm run build
npm run start
```

---

## Project structure

```
phels-hair-beauty/
├─ app/
│  ├─ components/         # All page sections (Navbar, Hero, Services, …)
│  ├─ lib/business.ts     # ★ Single source of truth for business details
│  ├─ globals.css         # Tailwind base + design tokens
│  ├─ layout.tsx          # Site shell, fonts, metadata, JSON-LD
│  ├─ page.tsx            # Main landing page (composes sections)
│  ├─ robots.ts           # /robots.txt
│  └─ sitemap.ts          # /sitemap.xml
├─ tailwind.config.ts     # Brand colors, fonts, animations
├─ next.config.js
└─ package.json
```

---

## Where to update business details

All shared business data lives in **[`app/lib/business.ts`](app/lib/business.ts)**. Update once and the change propagates across the navbar, hero, contact section and footer.

```ts
// app/lib/business.ts
export const BUSINESS = {
  name: "Phel's Hair & Beauty",
  phone: "081 797 1348",
  phoneRaw: "0817971348",          // for tel: links — digits only
  address: { line1: "CoCreate Hub, 7 Victoria St", … },
  // Booking URL is exported as the top-level BOOKING_URL constant —
  // every "Book Now" CTA on the site references it.
  facebookUrl: "https://www.facebook.com/",   // ← replace with real handle
  instagramUrl: "https://www.instagram.com/", // ← replace with real handle
  hours: { … }
};
```

The directions URL and embedded map both derive automatically from the address.

### Other things to customise

| What                 | Where                                                       |
| -------------------- | ----------------------------------------------------------- |
| Hero photo           | `app/components/Hero.tsx` — search for `TODO: Replace`      |
| About images         | `app/components/About.tsx`                                  |
| Gallery photos       | `app/components/Gallery.tsx` — replace the `images` array   |
| Service list/prices  | `app/components/Services.tsx`                               |
| Testimonials         | `app/components/Reviews.tsx`                                |
| Site title / SEO     | `app/layout.tsx` — `metadata` export                        |
| Brand colors / fonts | `tailwind.config.ts`                                        |
| Domain (sitemap, JSON-LD) | `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`    |

All placeholder photos are pulled from [Unsplash](https://unsplash.com). Replace them with real photos of the salon and Phel's work — search for `TODO: Replace` across the project.

---

## Features

- ✅ **Mobile-first responsive design** with sticky navbar + slide-down mobile menu
- ✅ **Smooth scroll** between sections
- ✅ **Click-to-call** (`tel:0817971348`) plus a floating call button on mobile
- ✅ **Single, centralized booking URL** (`BOOKING_URL` in [`app/lib/business.ts`](app/lib/business.ts)) — every "Book Now" / "Book Appointment" CTA on the site opens https://cocreatehubstellenbosch.setmore.com in a new tab
- ✅ **Google Maps directions** button (deep link, no API key needed)
- ✅ **Embedded Google Map** (no API key needed — uses the public embed endpoint)
- ✅ **Contact form** with frontend validation, loading state, and success message (no backend yet — see below)
- ✅ **SEO**: meta tags, Open Graph, JSON-LD `HairSalon` structured data, sitemap, robots
- ✅ **Accessible**: semantic headings, focus-visible states, AA contrast ratios

---

## Wiring up the contact form

The contact form (`app/components/ContactForm.tsx`) currently simulates submission with a `setTimeout`, then shows a success message. To connect it to a real backend:

1. Create an API route, e.g. `app/api/contact/route.ts`, that POSTs to your email service (Resend, SendGrid, Formspree, etc.).
2. In `ContactForm.tsx`, replace the `setTimeout` block in `onSubmit` with a `fetch('/api/contact', { method: 'POST', body: JSON.stringify(values) })`.

---

## Deployment

This is a standard Next.js app and deploys with zero config to:

- **Vercel** (recommended): `npx vercel` — connect the repo and it auto-deploys.
- **Netlify**: use the official Next.js plugin.
- **Any Node host**: `npm run build && npm run start`.

Before deploying, update the production domain in:

- `app/layout.tsx` — `metadata.openGraph.url` and JSON-LD `url`
- `app/sitemap.ts` and `app/robots.ts`

---

## Brand notes

- **Voice**: warm, welcoming, professional, kind, experienced, affordable, customer-focused
- **Palette**: cream, blush, warm beige, charcoal, gold accents (defined in `tailwind.config.ts`)
- **Type**: Cormorant Garamond for headings, Inter for body, Dancing Script for accents (loaded from Google Fonts)

---

Made with care in Stellenbosch.
