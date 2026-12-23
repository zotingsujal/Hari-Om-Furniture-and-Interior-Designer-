import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import {
  BUDGET_OPTIONS,
  BUSINESS_INFO,
  SERVICE_FORM_OPTIONS,
} from '../data/studioData';
import type { StudioPlaceDetails } from '../hooks/useStudioPlace';
import { ShowroomMap } from './ShowroomMap';

interface ContactSectionProps {
  place: StudioPlaceDetails | null;
  loading: boolean;
  prefilledService?: string;
}

interface QuotePreview {
  name: string;
  phone: string;
  service: string;
  budget: string;
  area: string;
  message: string;
  whatsappUrl: string;
}

export function ContactSection({
  place,
  loading,
  prefilledService,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(SERVICE_FORM_OPTIONS[0]);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [area, setArea] = useState('Santacruz East');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedQuote, setSubmittedQuote] = useState<QuotePreview | null>(null);

  useEffect(() => {
    if (prefilledService && SERVICE_FORM_OPTIONS.includes(prefilledService)) {
      setService(prefilledService);
      setSubmittedQuote(null);
    }
  }, [prefilledService]);

  const mapsUrl = place?.googleMapsURI ?? BUSINESS_INFO.googleMapsShareUrl;

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanArea = area.trim() || 'Santacruz East, Mumbai';
    const cleanMessage = message.trim();

    const textLines = [
      `Hello ${BUSINESS_INFO.name}, I would like a free quote.`,
      `Name: ${cleanName}`,
      `Phone: ${cleanPhone}`,
      `Service: ${service}`,
      `Budget: ${budget}`,
      `Area: ${cleanArea}`,
      cleanMessage ? `Message: ${cleanMessage}` : '',
    ].filter(Boolean);

    const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
      textLines.join('\n')
    )}`;

    setSubmittedQuote({
      name: cleanName,
      phone: cleanPhone,
      service,
      budget,
      area: cleanArea,
      message: cleanMessage,
      whatsappUrl,
    });

    // Open WhatsApp with pre-filled details (without window.alert)
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      {/* Section 10: Quote Form */}
      <section
        id="quote"
        className="bg-[#F8F7F4] py-20 sm:py-28 border-t border-[#11161F]/10 scroll-mt-16"
      >
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-medium tracking-wide text-[#9A6E38]">
              Free Quote Request
            </p>
            <h2
              className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#11161F] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Tell us about your space
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#555E6D]">
              Fill in the details below and submit to open WhatsApp with your project summary ready to send directly to us.
            </p>
          </div>

          <div className="mt-10 rounded-sm border border-[#11161F]/12 bg-white p-6 sm:p-10">
            {submittedQuote ? (
              <div className="py-4 text-center max-w-lg mx-auto">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#216E4E]/10 text-[#216E4E]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-3xl font-semibold text-[#11161F]">
                  Your quote message is ready
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#555E6D]">
                  WhatsApp has been prepared for{' '}
                  <strong className="text-[#11161F]">{submittedQuote.service}</strong> in{' '}
                  <strong className="text-[#11161F]">{submittedQuote.area}</strong>. If WhatsApp did not open automatically, tap the button below.
                </p>

                <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={submittedQuote.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm bg-[#1F7A4D] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#19633e] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Open WhatsApp Chat</span>
                  </a>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm border border-[#11161F]/20 px-6 py-3.5 text-sm font-semibold text-[#11161F] hover:border-[#9A6E38] hover:text-[#9A6E38] transition-colors whitespace-nowrap"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmittedQuote(null)}
                  className="mt-6 text-xs font-medium text-[#555E6D] hover:text-[#11161F] underline underline-offset-4 cursor-pointer"
                >
                  Edit details or send another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-xs font-semibold text-[#11161F] mb-1.5"
                    >
                      Name <span className="text-[#9A6E38]">*</span>
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      autoComplete="name"
                      className={`w-full rounded-sm border bg-[#F8F7F4]/60 px-3.5 py-3 text-sm text-[#11161F] placeholder:text-[#555E6D]/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9A6E38]/40 ${
                        errors.name ? 'border-[#8F3A2B]' : 'border-[#11161F]/15 focus:border-[#9A6E38]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-[#8F3A2B]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-xs font-semibold text-[#11161F] mb-1.5"
                    >
                      Phone <span className="text-[#9A6E38]">*</span>
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98XXX XXXXX"
                      autoComplete="tel"
                      className={`w-full rounded-sm border bg-[#F8F7F4]/60 px-3.5 py-3 text-sm text-[#11161F] placeholder:text-[#555E6D]/60 tabular-nums focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9A6E38]/40 ${
                        errors.phone ? 'border-[#8F3A2B]' : 'border-[#11161F]/15 focus:border-[#9A6E38]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-[#8F3A2B]">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label
                      htmlFor="quote-service"
                      className="block text-xs font-semibold text-[#11161F] mb-1.5"
                    >
                      Service
                    </label>
                    <select
                      id="quote-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full rounded-sm border border-[#11161F]/15 bg-[#F8F7F4]/60 px-3 py-3 text-sm text-[#11161F] focus:border-[#9A6E38] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9A6E38]/40"
                    >
                      {SERVICE_FORM_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-budget"
                      className="block text-xs font-semibold text-[#11161F] mb-1.5"
                    >
                      Budget
                    </label>
                    <select
                      id="quote-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full rounded-sm border border-[#11161F]/15 bg-[#F8F7F4]/60 px-3 py-3 text-sm text-[#11161F] focus:border-[#9A6E38] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9A6E38]/40"
                    >
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-area"
                      className="block text-xs font-semibold text-[#11161F] mb-1.5"
                    >
                      Area
                    </label>
                    <input
                      id="quote-area"
                      type="text"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder="e.g., Vakola, Santacruz East"
                      className="w-full rounded-sm border border-[#11161F]/15 bg-[#F8F7F4]/60 px-3.5 py-3 text-sm text-[#11161F] placeholder:text-[#555E6D]/60 focus:border-[#9A6E38] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9A6E38]/40"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-message"
                    className="block text-xs font-semibold text-[#11161F] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="quote-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share room count (1 BHK / 2 BHK / Office), furniture needed, or preferred timeline…"
                    className="w-full rounded-sm border border-[#11161F]/15 bg-[#F8F7F4]/60 px-3.5 py-3 text-sm text-[#11161F] placeholder:text-[#555E6D]/60 focus:border-[#9A6E38] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9A6E38]/40 resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm bg-[#1F7A4D] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#19633e] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send Quote via WhatsApp</span>
                  </button>
                  <p className="text-xs text-[#555E6D] text-center sm:text-right">
                    Opens WhatsApp ({BUSINESS_INFO.whatsappDisplay}) with your details filled in.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Section 11: Contact & Google Map */}
      <section
        id="contact"
        className="bg-white py-20 sm:py-28 border-t border-[#11161F]/10 scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#9A6E38]">
                  Visit Our Studio
                </p>
                <h2
                  className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#11161F] leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Find us in Vakola, Santacruz East
                </h2>

                <div className="mt-8 divide-y divide-[#11161F]/10 border-y border-[#11161F]/10">
                  <div className="flex items-start gap-3.5 py-4">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#9A6E38]" />
                    <div>
                      <p className="text-xs font-semibold text-[#11161F]">Address</p>
                      <p className="mt-1 text-sm leading-relaxed text-[#3A4352]">
                        {BUSINESS_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 py-4">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#9A6E38]" />
                    <div>
                      <p className="text-xs font-semibold text-[#11161F]">Opening Hours</p>
                      <p className="mt-1 text-sm font-medium text-[#1A202C] tabular-nums">
                        {BUSINESS_INFO.hoursSummary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 py-4">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#9A6E38]" />
                    <div>
                      <p className="text-xs font-semibold text-[#11161F]">Phone &amp; WhatsApp</p>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="mt-1 inline-block text-base font-semibold text-[#11161F] hover:text-[#9A6E38] transition-colors tabular-nums"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                      <p className="text-xs text-[#555E6D] tabular-nums">
                        WhatsApp: {BUSINESS_INFO.whatsappDisplay}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 py-4">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#9A6E38]" />
                    <div>
                      <p className="text-xs font-semibold text-[#11161F]">Email</p>
                      <a
                        href={`mailto:${BUSINESS_INFO.email}`}
                        className="mt-1 inline-block text-sm text-[#3A4352] hover:text-[#9A6E38] transition-colors"
                      >
                        {BUSINESS_INFO.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#11161F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#9A6E38] transition-colors whitespace-nowrap"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Now</span>
                </a>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#11161F]/20 px-6 py-3 text-sm font-semibold text-[#11161F] hover:border-[#9A6E38] hover:text-[#9A6E38] transition-colors whitespace-nowrap"
                >
                  <Navigation className="h-4 w-4" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <ShowroomMap place={place} loading={loading} />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#555E6D]">
                <span>Near Bridge, Kaveri Housing Society, Vakola, Santacruz East</span>
                <a
                  href={BUSINESS_INFO.googleMapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#9A6E38] hover:underline"
                >
                  <span>View on Google Maps</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
