import { useState } from 'react';
import { ArrowRight, Maximize2, Phone } from 'lucide-react';
import type { StudioProfile } from '../types';

interface HeroProps {
  studio: StudioProfile;
  onOpenLightbox: (index: number) => void;
}

export function Hero({ studio, onOpenLightbox }: HeroProps) {
  const plates = studio.core_services;
  const [activeIndex, setActiveIndex] = useState(5); // Default to Acrylic LED Sign (features Ahura's own 3D sign!)
  const activePlate = plates[activeIndex] ?? plates[0];

  return (
    <section
      id="top"
      className="relative border-b border-paper-rule bg-paper print-grid-subtle"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 border border-brand-ink bg-white px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-widest text-ink-primary">
              <span className="inline-flex gap-1" aria-hidden="true">
                <span className="h-2 w-2 bg-brand-red" />
                <span className="h-2 w-2 bg-brand-amber" />
                <span className="h-2 w-2 bg-brand-cyan" />
                <span className="h-2 w-2 bg-brand-green" />
              </span>
              Navsari · Est. {studio.founded_year}
            </div>

            <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-ink-primary sm:text-5xl lg:text-[56px]">
              The sign shop of{' '}
              <span className="italic text-brand-red">perfection</span> — logo,
              signage &amp; print.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-[17px]">
              Founded in {studio.founded_year} by <strong className="font-semibold text-ink-primary">{studio.founder}</strong> in
              Navsari, Gujarat. Three decades of workmanship across 3D acrylic LED
              signs, vehicle graphics, industrial safety signage, in-shop branding,
              and commercial printing.
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#services"
                className="inline-flex items-center gap-2 border border-brand-ink bg-brand-red px-5 py-3 text-sm font-semibold text-white shadow-plate-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-brand-red-dark"
              >
                Explore Services
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={`tel:${studio.contact.primary_phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 border border-brand-ink bg-white px-5 py-3 text-sm font-semibold text-ink-primary shadow-plate-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-paper-tint"
              >
                <Phone className="h-4 w-4 text-brand-red" />
                Call Studio Desk
              </a>
            </div>

            {/* Verified Milestones Strip */}
            <div className="mt-10 grid grid-cols-2 gap-px border border-brand-ink bg-brand-ink sm:grid-cols-4">
              {studio.milestones.map((m) => (
                <div key={m.label} className="bg-white px-3.5 py-3.5">
                  <div className="font-serif text-2xl font-semibold text-ink-primary sm:text-[26px]">
                    {m.value}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-ink-muted">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Interactive Studio Showcase Plate */}
          <div className="lg:col-span-6">
            <div className="border border-brand-ink bg-white p-3 shadow-plate sm:p-4">
              {/* Plate Header Bar */}
              <div className="mb-3 flex items-center justify-between border-b border-paper-rule pb-2.5">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5"
                    style={{ backgroundColor: activePlate.plate_color }}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-ink-primary">
                    {activePlate.code} · {activePlate.title}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenLightbox(activeIndex)}
                  aria-label="Open full-screen preview"
                  className="inline-flex items-center gap-1.5 border border-paper-rule bg-paper px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-primary transition-colors hover:border-brand-ink hover:bg-brand-ink hover:text-white"
                >
                  <Maximize2 className="h-3 w-3" />
                  Zoom
                </button>
              </div>

              {/* Authentic Work Photo */}
              <button
                type="button"
                onClick={() => onOpenLightbox(activeIndex)}
                className="group relative block w-full overflow-hidden border border-paper-rule bg-paper-tint text-left"
              >
                <img
                  src={activePlate.image}
                  alt={activePlate.title}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </button>

              {/* Plate Caption */}
              <div className="mt-3 flex flex-col gap-1 border-b border-paper-rule pb-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm font-medium text-ink-primary">{activePlate.short}</p>
                <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                  Plate 0{activeIndex + 1} / 0{plates.length}
                </span>
              </div>

              {/* Interactive Plate Switcher Tabs */}
              <div className="mt-3 grid grid-cols-3 gap-1.5 sm:grid-cols-6">
                {plates.map((plate, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={plate.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`border px-2 py-1.5 text-center font-mono text-[10px] font-medium uppercase tracking-wider transition-colors ${
                        isActive
                          ? 'border-brand-ink bg-brand-ink text-white'
                          : 'border-paper-rule bg-paper text-ink-muted hover:border-brand-ink hover:text-ink-primary'
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
