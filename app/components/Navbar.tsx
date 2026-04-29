"use client";

import { useEffect, useState } from "react";
import { BUSINESS, BOOKING_URL, BOOKING_ARIA_LABEL } from "@/app/lib/business";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#location", label: "Location" },
  { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "Contact" }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu when a link is clicked
  const handleNav = () => setOpen(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream-50/85 backdrop-blur-md border-b border-charcoal-800/5 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav
        className="container-narrow flex items-center justify-between h-20"
        aria-label="Main navigation"
      >
        <a
          href="/"
          className="flex items-center gap-2 group"
          aria-label="Phel's Hair & Beauty — hair salon in Stellenbosch — home"
        >
          <span className="grid place-items-center h-10 w-10 rounded-full bg-gold-gradient text-white font-serif text-lg shadow-soft">
            P
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-lg text-charcoal-900">
              Phel&rsquo;s
            </span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-gold-600">
              Hair &amp; Beauty
            </span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-charcoal-800/80 hover:text-charcoal-900 transition-colors relative after:absolute after:left-0 after:-bottom-1.5 after:h-px after:w-0 after:bg-gold-500 after:transition-all hover:after:w-full"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={`tel:${BUSINESS.phoneRaw}`}
            className="text-sm text-charcoal-800/80 hover:text-charcoal-900"
            aria-label="Call Phel"
          >
            {BUSINESS.phone}
          </a>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={BOOKING_ARIA_LABEL}
            data-cta="book-navbar"
            className="btn-gold !py-2.5 !px-5 text-xs"
          >
            Book Now
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden p-2 -mr-2 text-charcoal-900"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Toggle navigation</span>
          <div className="w-6 h-5 relative">
            <span
              className={`absolute left-0 top-0 h-0.5 w-6 bg-charcoal-900 transition-all duration-300 ${
                open ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-2 h-0.5 w-6 bg-charcoal-900 transition-all duration-300 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-4 h-0.5 w-6 bg-charcoal-900 transition-all duration-300 ${
                open ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${
          open ? "max-h-[480px] opacity-100" : "max-h-0 opacity-0"
        } bg-cream-50/95 backdrop-blur-md border-t border-charcoal-800/5`}
      >
        <ul className="container-narrow py-4 flex flex-col gap-2">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={handleNav}
                className="block py-2.5 text-charcoal-800 hover:text-gold-600 transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="flex gap-3 pt-3 border-t border-charcoal-800/10">
            <a
              href={`tel:${BUSINESS.phoneRaw}`}
              className="btn-outline flex-1 !py-3 !px-4 text-xs"
              onClick={handleNav}
            >
              Call
            </a>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={BOOKING_ARIA_LABEL}
              data-cta="book-mobile-menu"
              className="btn-gold flex-1 !py-3 !px-4 text-xs"
              onClick={handleNav}
            >
              Book Now
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
