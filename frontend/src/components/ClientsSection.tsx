import { Quote } from 'lucide-react';
import type { StudioProfile } from '../types';

interface ClientsSectionProps {
  studio: StudioProfile;
}

export function ClientsSection({ studio }: ClientsSectionProps) {
  return (
    <section id="clients" className="border-b border-paper-rule bg-paper-tint py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-3 border-b border-paper-rule-dark pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-red">
              03 · Client Voices &amp; Roster
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink-primary sm:text-4xl">
              Trusted by leading brands across Navsari.
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
            Verified reviews from ahuradessigns.com
          </p>
        </div>

        {/* Verified Testimonial Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {studio.testimonials.map((t) => (
            <figure
              key={t.id}
              className="flex flex-col border border-brand-ink bg-white p-6 shadow-plate-rule"
            >
              <Quote className="h-6 w-6 text-brand-red" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 font-serif text-lg leading-relaxed text-ink-primary">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-4 border-t border-paper-rule pt-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden border border-paper-rule bg-white p-1">
                  <img
                    src={t.logo}
                    alt={`${t.client} logo`}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <div className="font-semibold text-ink-primary">{t.client}</div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                    {t.role}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Authentic Client Wall */}
        <div className="mt-12 border border-brand-ink bg-white p-6 shadow-plate-sm sm:p-8">
          <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-ink-primary">
              Selected Clients Served
            </h3>
            <span className="font-mono text-[11px] text-ink-subtle">
              Automotive · Healthcare · Industry · Retail · Exports
            </span>
          </div>
          <div className="overflow-hidden border border-paper-rule bg-white p-4">
            <img
              src="/assets/Ahura-Clients.png"
              alt="Ahura Dessigns Clients: Aai Shree Khodiyar Jewellers, HLE Glascoat, Neo Politan Pizza, Kataria Automobiles, Lions International, Raghuvanshi Honda, Prabhakunj, Mahendra Brothers Exports Pvt. Ltd."
              className="mx-auto max-h-64 w-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
