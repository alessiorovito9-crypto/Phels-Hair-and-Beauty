"use client";

import { BUSINESS } from "@/app/lib/business";

export default function CallFab() {
  return (
    <a
      href={`tel:${BUSINESS.phoneRaw}`}
      aria-label="Call Phel"
      className="fixed bottom-5 right-5 md:hidden z-40 grid place-items-center h-14 w-14 rounded-full bg-gold-gradient text-white shadow-soft active:scale-95 transition-transform"
    >
      <svg className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
      </svg>
    </a>
  );
}
