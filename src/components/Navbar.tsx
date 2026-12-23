import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/studioData';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 w-full text-white transition-colors duration-200 ${
        scrolled
          ? 'bg-[#11161F]/96 backdrop-blur-md border-b border-white/10 shadow-sm'
          : 'bg-gradient-to-b from-[#0D1117]/80 via-[#0D1117]/35 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-4 lg:gap-8 px-3 py-2.5 sm:px-8 sm:py-3">
        {/* Zone 1: Logo + Business Name */}
        <a
          href="#top"
          className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 lg:flex-initial overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D2A362]"
        >
          <img
            src={BUSINESS_INFO.logoPath}
            alt="Hariom Furniture & Interior Designer logo"
            width={40}
            height={40}
            referrerPolicy="no-referrer"
            className="h-8 w-8 sm:h-10 sm:w-10 rounded-full object-cover ring-1 ring-[#D2A362]/50 bg-[#1C2638] shrink-0"
          />
          <span className="font-display text-[15px] sm:text-xl lg:text-2xl font-semibold tracking-tight text-white whitespace-nowrap truncate drop-shadow-xs">
            {BUSINESS_INFO.name}
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-white/90 hover:text-white transition-colors duration-200 hover:underline underline-offset-8 decoration-[#D2A362] drop-shadow-xs"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (Call Now) + Mobile menu toggle */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <a
            href={BUSINESS_INFO.phoneHref}
            aria-label={`Call Now ${BUSINESS_INFO.phoneDisplay}`}
            className="inline-flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap shrink-0 rounded-sm bg-[#D2A362] px-3 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-[#11161F] hover:bg-[#e1b77b] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
            <span className="sm:hidden">Call</span>
            <span className="hidden sm:inline">Call Now</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="lg:hidden inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-sm text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#11161F] text-white px-5 py-4 shadow-xl">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-base font-medium text-white/90 hover:text-[#D2A362] border-b border-white/10 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <a
              href={BUSINESS_INFO.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-4 w-full inline-flex items-center justify-center rounded-sm border border-[#D2A362]/60 px-5 py-3 text-sm font-semibold text-[#D2A362] hover:bg-[#D2A362] hover:text-[#11161F] transition-colors"
            >
              WhatsApp {BUSINESS_INFO.whatsappDisplay}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
