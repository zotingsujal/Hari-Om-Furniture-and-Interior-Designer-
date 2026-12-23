import { useEffect, useMemo, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import {
  ArrowRight,
  Check,
  ExternalLink,
  Maximize2,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  PORTFOLIO_FILTERS,
  PORTFOLIO_PHOTOS,
  PROCESS_STEPS,
  STUDIO_SERVICES,
  WHY_CHOOSE_US,
  type PortfolioRoom,
} from './data/studioData';
import { useStudioPlace } from './hooks/useStudioPlace';
import { Navbar } from './components/Navbar';
import { PortfolioLightbox } from './components/PortfolioLightbox';
import { ReviewsSection } from './components/ReviewsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';

function SiteContent() {
  const { place, loading } = useStudioPlace();
  const [activeRoom, setActiveRoom] = useState<PortfolioRoom>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [prefilledService, setPrefilledService] = useState<string | undefined>(undefined);

  const visiblePhotos = useMemo(() => {
    if (activeRoom === 'All') return PORTFOLIO_PHOTOS;
    return PORTFOLIO_PHOTOS.filter((p) => p.room === activeRoom);
  }, [activeRoom]);

  const handleSelectServiceForQuote = (serviceValue: string) => {
    setPrefilledService(serviceValue);
    const el = document.getElementById('quote');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToQuote = () => {
    const el = document.getElementById('quote');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const mapsUrl = place?.googleMapsURI ?? BUSINESS_INFO.googleMapsShareUrl;

  return (
    <div id="top" className="min-h-screen bg-[#F8F7F4] text-[#1A202C] flex flex-col pb-16 md:pb-0">
      {/* 1. Sticky Header */}
      <Navbar />

      <main className="flex-1">
        {/* 2. Full-Screen Hero (dedicated 9:16 mobile + 16:9 desktop framing) */}
        <section className="relative min-h-[100svh] md:min-h-[90svh] lg:min-h-[92svh] w-full flex flex-col justify-end overflow-hidden bg-[#11161F]">
          <picture className="absolute inset-0 block h-full w-full">
            <source
              media="(min-width: 768px)"
              srcSet={BUSINESS_INFO.heroImageDesktopPath}
            />
            <img
              src={BUSINESS_INFO.heroImageMobilePath}
              alt="Bright modern luxury living room with fluted walnut wall paneling, warm cove ceiling lighting, curved ivory sofa, and travertine coffee table"
              referrerPolicy="no-referrer"
              fetchPriority="high"
              className="h-full w-full object-cover object-center"
            />
          </picture>
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/88 via-[#0D1117]/38 via-45% to-[#0D1117]/22"
            aria-hidden="true"
          />
          <div
            className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#0D1117]/58 via-[#0D1117]/20 to-transparent"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-[88px] pt-24 sm:px-8 sm:pb-20 sm:pt-32">
            <div className="max-w-3xl">
              <h1
                className="font-display text-[clamp(2.15rem,8.4vw,4.5rem)] font-semibold leading-[1.07] tracking-tight text-white drop-shadow-xs"
                style={{ textWrap: 'balance' }}
              >
                Interiors and furniture made for your home
              </h1>

              <p className="mt-3.5 sm:mt-5 max-w-xl text-sm sm:text-lg leading-relaxed text-white/90">
                Custom kitchens, wardrobes, false ceilings, living rooms, bedrooms, and turnkey interiors crafted with care in Vakola, Santacruz East, Mumbai.
              </p>

              <div className="mt-6 sm:mt-8 flex flex-row flex-nowrap sm:flex-wrap items-center gap-2.5 sm:gap-5">
                <button
                  type="button"
                  onClick={scrollToQuote}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-sm bg-[#D2A362] px-4 py-3 sm:px-7 sm:py-3.5 text-xs sm:text-sm font-semibold text-[#11161F] hover:bg-[#e1b77b] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Get Free Quote</span>
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                </button>

                <a
                  href={BUSINESS_INFO.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-sm border border-white/45 bg-[#11161F]/45 backdrop-blur-sm px-4 py-3 sm:px-6 sm:py-3.5 text-xs sm:text-sm font-semibold text-white hover:border-[#D2A362] hover:text-[#D2A362] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 3. About Section */}
        <section id="about" className="bg-white py-20 sm:py-24 border-b border-[#11161F]/10 scroll-mt-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium tracking-wide text-[#9A6E38]">
                  About Us · Vakola, Santacruz East
                </p>
                <h2
                  className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#11161F] leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Local interior designer &amp; custom furniture maker
                </h2>
              </div>

              <div className="lg:col-span-7 space-y-4 text-sm sm:text-base leading-relaxed text-[#3A4352]">
                <p>
                  Welcome to <strong className="text-[#11161F]">{BUSINESS_INFO.name}</strong>, based right in Vakola, Santacruz East, Mumbai. Led by <strong className="text-[#11161F]">{BUSINESS_INFO.ownerName}</strong>, we design and build thoughtful home and office interiors along with custom-made furniture fitted precisely to your rooms.
                </p>
                <p>
                  Whether you are updating a single wardrobe, planning a modular kitchen, refreshing a tired apartment, or setting up a complete home or office, we guide you through practical design choices, clear estimates, and owner-supervised execution from measurement to installation.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#555E6D]">
                  <span>Home &amp; Residential Interiors</span>
                  <span aria-hidden="true">·</span>
                  <span>Custom Furniture</span>
                  <span aria-hidden="true">·</span>
                  <span>Santacruz East &amp; Mumbai</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Services Section (4 Nextapsolutions banners + 4 clean generated banners) */}
        <section id="services" className="bg-[#F8F7F4] py-20 sm:py-28 scroll-mt-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-[#9A6E38]">
                Our Services
              </p>
              <h2
                className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#11161F] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Complete interiors and custom furniture solutions
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#555E6D]">
                From full residential interiors and modular kitchens to wardrobes, TV units, false ceilings, offices, and refurbishment.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {STUDIO_SERVICES.map((service) => (
                <article
                  key={service.id}
                  className="group flex flex-col overflow-hidden rounded-sm border border-[#11161F]/10 bg-white transition-shadow duration-200 hover:shadow-md"
                >
                  <div className="relative h-52 w-full overflow-hidden bg-[#1C2638]">
                    <img
                      src={service.imageUrl}
                      alt={service.imageAlt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-xs font-semibold text-[#9A6E38] tabular-nums">
                        {service.number}.
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-[#11161F] leading-snug">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#555E6D]">
                        {service.shortDesc}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#11161F]/10">
                      <ul className="space-y-1 text-xs text-[#3A4352] mb-4">
                        {service.highlights.map((h) => (
                          <li key={h} className="flex items-center gap-2">
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#9A6E38]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={() => handleSelectServiceForQuote(service.formValue)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#11161F] hover:text-[#9A6E38] transition-colors cursor-pointer"
                      >
                        <span>Request Quote</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Portfolio Gallery (ONLY supplied Nextapsolutions photos, filterable by room, tap to enlarge) */}
        <section id="portfolio" className="bg-white py-20 sm:py-28 border-t border-[#11161F]/10 scroll-mt-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#11161F]/10 pb-8">
              <div className="max-w-2xl">
                <p className="text-xs font-medium tracking-wide text-[#9A6E38]">
                  Work Gallery
                </p>
                <h2
                  className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#11161F] leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Best finished interior designs
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#555E6D]">
                  Explore completed residential and workspace designs by room. Tap any photo to view it full screen.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter gallery by room"
                className="flex flex-wrap items-center gap-1.5"
              >
                {PORTFOLIO_FILTERS.map((room) => {
                  const active = activeRoom === room;
                  return (
                    <button
                      key={room}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setActiveRoom(room);
                        setLightboxIndex(null);
                      }}
                      className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#11161F] text-white'
                          : 'bg-[#F8F7F4] text-[#3A4352] hover:bg-[#11161F]/10 hover:text-[#11161F]'
                      }`}
                    >
                      {room}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {visiblePhotos.map((photo, idx) => (
                <figure key={photo.id} className="group flex flex-col">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Enlarge photo: ${photo.title}`}
                    className="relative block aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#11161F] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A6E38]"
                  >
                    <img
                      src={photo.imageUrl}
                      alt={photo.imageAlt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover brightness-[1.02] contrast-[1.03] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-[#11161F]/75 text-white opacity-90 group-hover:bg-[#D2A362] group-hover:text-[#11161F] transition-colors"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </button>
                  <figcaption className="mt-3">
                    <p className="text-xs text-[#9A6E38] font-medium">{photo.room}</p>
                    <h3 className="mt-0.5 font-display text-xl font-semibold text-[#11161F]">
                      {photo.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#555E6D]">
                      {photo.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Why Choose Us & 7. Five-Step Process */}
        <section className="bg-[#F8F7F4] py-20 sm:py-28 border-t border-[#11161F]/10">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-[#9A6E38]">
                Why Choose Us
              </p>
              <h2
                className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#11161F] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Thoughtful work backed by personal attention
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#11161F]/10 pt-10">
              {WHY_CHOOSE_US.map((item) => (
                <div key={item.number}>
                  <span className="font-display text-3xl font-semibold text-[#9A6E38] tabular-nums">
                    {item.number}.
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#11161F]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#555E6D]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Process: 5 steps */}
            <div className="mt-20 border-t border-[#11161F]/10 pt-16">
              <div className="max-w-2xl">
                <p className="text-xs font-medium tracking-wide text-[#9A6E38]">
                  How We Work
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#11161F]">
                  Simple 5-step process
                </h2>
              </div>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                {PROCESS_STEPS.map((step) => (
                  <div
                    key={step.step}
                    className="rounded-sm border border-[#11161F]/10 bg-white p-5 flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-xs font-semibold text-[#9A6E38] tabular-nums">
                        Step {step.step}
                      </span>
                      <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#11161F]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#555E6D]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 8. Auto Side-Scrolling Verbatim Google Reviews Carousel */}
        <ReviewsSection />

        {/* 9. FAQ Accordion */}
        <FaqSection />

        {/* 10. WhatsApp Quote Form & 11. Contact + Google Map */}
        <ContactSection
          place={place}
          loading={loading}
          prefilledService={prefilledService}
        />
      </main>

      {/* 12. Footer (address, phone, hours, email, logo + business name) */}
      <footer className="bg-[#11161F] text-white/75 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src={BUSINESS_INFO.logoPath}
                  alt="Hariom Furniture & Interior Designer logo"
                  width={48}
                  height={48}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-12 w-12 rounded-full object-cover ring-1 ring-[#D2A362]/50 bg-[#1C2638] shrink-0"
                />
                <span className="font-display text-2xl font-semibold text-white leading-tight">
                  {BUSINESS_INFO.name}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-white/70 max-w-sm">
                {BUSINESS_INFO.alternateSubtitle}. Full home interiors, modular kitchens, wardrobes, custom furniture, false ceilings, office interiors, and refurbishment.
              </p>
              <p className="text-xs text-[#D2A362] tabular-nums">
                Google Rating: {BUSINESS_INFO.googleRating.toFixed(1)} ({BUSINESS_INFO.googleReviewCount} reviews)
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold text-[#D2A362] mb-3">Quick Links</p>
              <ul className="space-y-2 text-sm">
                <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a></li>
                <li><a href="#reviews" className="hover:text-white transition-colors">Reviews</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#quote" className="hover:text-white transition-colors">Get Free Quote</a></li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-sm">
              <p className="text-xs font-semibold text-[#D2A362] mb-3">Contact &amp; Hours</p>
              <p className="leading-relaxed text-white/80">{BUSINESS_INFO.address}</p>
              <p className="text-white/75 tabular-nums">{BUSINESS_INFO.hoursSummary}</p>
              <p className="tabular-nums">
                Phone:{' '}
                <a href={BUSINESS_INFO.phoneHref} className="font-semibold text-white hover:text-[#D2A362] transition-colors">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
              <p className="tabular-nums">
                WhatsApp:{' '}
                <a
                  href={BUSINESS_INFO.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-[#D2A362] transition-colors"
                >
                  {BUSINESS_INFO.whatsappDisplay}
                </a>
              </p>
              <p>
                Email:{' '}
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="text-white/85 hover:text-[#D2A362] transition-colors"
                >
                  {BUSINESS_INFO.email}
                </a>
              </p>
              <div className="pt-2">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D2A362] hover:underline"
                >
                  <span>Directions on Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/50">
            <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href="https://maps.google.com/help/terms_maps/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white/80 transition-colors"
              >
                Google Maps End User Terms
              </a>
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white/80 transition-colors"
              >
                Google Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Call & WhatsApp Bar (height ~56px, well under 15% mobile viewport cap) */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-2 border-t border-white/15 bg-[#11161F] md:hidden shadow-2xl"
        role="region"
        aria-label="Quick contact actions"
      >
        <a
          href={BUSINESS_INFO.phoneHref}
          className="flex items-center justify-center gap-2 py-3.5 text-sm font-semibold text-white hover:bg-white/10 active:bg-white/15 border-r border-white/15"
        >
          <Phone className="h-4 w-4 text-[#D2A362]" />
          <span>Call Now</span>
        </a>
        <a
          href={BUSINESS_INFO.whatsappDefaultUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-[#1F7A4D] py-3.5 text-sm font-semibold text-white active:bg-[#19633e]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* Tap-to-Enlarge Portfolio Lightbox */}
      <PortfolioLightbox
        photos={visiblePhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </div>
  );
}

export default function App() {
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const handler = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handler);
    return () => window.removeEventListener('gmp-quota-exceeded', handler);
  }, []);

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '';

  return (
    <>
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <APIProvider
        apiKey={apiKey}
        libraries={['places', 'marker']}
        language="en"
        region="IN"
      >
        <SiteContent />
      </APIProvider>
    </>
  );
}
