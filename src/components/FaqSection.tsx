import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/studioData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section id="faq" className="bg-white py-20 sm:py-28 border-t border-[#11161F]/10 scroll-mt-16">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-medium tracking-wide text-[#9A6E38]">
            Common Questions
          </p>
          <h2
            className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#11161F] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Frequently asked questions
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#555E6D]">
            Helpful details on costs, timelines, site visits, materials, and areas served around Santacruz East.
          </p>
        </div>

        <div className="mt-12 divide-y divide-[#11161F]/12 border-y border-[#11161F]/12">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A6E38]"
                >
                  <span className="font-display text-xl sm:text-2xl font-semibold text-[#11161F]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#9A6E38] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="mt-3 pr-8 text-sm sm:text-base leading-relaxed text-[#3A4352]"
                  >
                    <p>{item.answer}</p>
                    <p className="mt-2 text-xs text-[#555E6D]">
                      Note: Subject to final confirmation after site visit.
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
