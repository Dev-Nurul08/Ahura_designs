import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'What types of signage and branding does Ahura Dessigns handle?',
    a: 'We design, fabricate, and print Acrylic LED signs, 3D acrylic letters, glow sign boards, industrial safety signage, flex banners, eco vinyl, ACP boards, hoardings, in-shop branding units, and custom vehicle graphics for bikes, cars, buses, and commercial fleets.',
  },
  {
    q: 'Do you handle both graphic design and final printing under one roof?',
    a: 'Yes. From logo creation, brochures, catalogs, flyers, and business stationery to large-format printing, glass/window films, stickers, PVC labels, and specialty prints like wedding cards and wallpapers, our studio handles both design and production.',
  },
  {
    q: 'How can I request a quote for my project?',
    a: 'Use the shortlist selector in Section 02 above to pick the services you need, then submit the direct inquiry form below. You will receive an instant trackable Reference ID (e.g. AHR-XXXXXX), or you can call our studio desk directly at +91 98252 73377 or +91 82002 67180.',
  },
  {
    q: 'Where is the Ahura Dessigns studio located in Navsari?',
    a: 'We are located at 6-7, Ava Baug Shopping Center, Seth Shapoorji Jokhi Marg, directly opposite Navsari Bus Port, Navsari - 396445, Gujarat. Use the live map or Direction Card in Section 04 for exact GPS navigation.',
  },
  {
    q: 'How long has Ahura Dessigns been serving Navsari?',
    a: 'Founded in 1992 by Nevill Guarrd, Ahura Dessigns has built over three decades of experience serving automotive dealerships, hospitals, industrial plants, jewelers, and retail businesses across Navsari and Gujarat.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-b border-paper-rule bg-paper-tint py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 border-b border-paper-rule-dark pb-5 text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-red">
            05 · Common Questions
          </span>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink-primary sm:text-4xl">
            Everything you need to know before starting.
          </h2>
        </div>

        <div className="divide-y divide-brand-ink border border-brand-ink bg-white shadow-plate-sm">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-paper"
                >
                  <span className="flex items-center gap-3 font-serif text-base font-semibold text-ink-primary sm:text-lg">
                    <span className="font-mono text-xs text-brand-red">0{idx + 1}</span>
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-brand-ink transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-brand-red' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-paper-rule bg-paper/50 px-5 py-4 text-sm leading-relaxed text-ink-muted sm:pl-12">
                    {item.a}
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
