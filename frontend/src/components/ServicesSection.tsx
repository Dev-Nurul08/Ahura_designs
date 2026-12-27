import { useState } from 'react';
import { Plus, Check, Maximize2, ArrowDownRight } from 'lucide-react';
import type { StudioProfile, CatalogItem } from '../types';

interface ServicesSectionProps {
  studio: StudioProfile;
  selectedItems: string[];
  onToggleItem: (name: string) => void;
  onSelectCategory: (category: string) => void;
  onOpenLightbox: (index: number) => void;
}

const CATEGORIES: Array<'All' | CatalogItem['category']> = [
  'All',
  'Signage',
  'Marketing',
  'Corporate',
  'Specialty',
];

export function ServicesSection({
  studio,
  selectedItems,
  onToggleItem,
  onSelectCategory,
  onOpenLightbox,
}: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | CatalogItem['category']>('All');

  const filteredCatalog =
    activeFilter === 'All'
      ? studio.full_service_catalog
      : studio.full_service_catalog.filter((item) => item.category === activeFilter);

  const handleRequestCore = (title: string) => {
    onSelectCategory(title);
    if (!selectedItems.includes(title)) {
      onToggleItem(title);
    }
    const target = document.getElementById('enquire');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="border-b border-paper-rule bg-paper py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-3 border-b border-paper-rule-dark pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-red">
              02 · Services &amp; Print Catalog
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink-primary sm:text-4xl">
              What we design, fabricate &amp; print.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-ink-muted">
            Select any specialty or catalog item below to pre-fill your quote request directly.
          </p>
        </div>

        {/* 6 Core Services Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {studio.core_services.map((service, idx) => {
            const isSelected = selectedItems.includes(service.title);
            return (
              <article
                key={service.id}
                className="flex flex-col border border-brand-ink bg-white shadow-plate-rule transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
              >
                {/* Top Color Registration Strip */}
                <div
                  className="h-1.5 w-full"
                  style={{ backgroundColor: service.plate_color }}
                  aria-hidden="true"
                />

                {/* Real Photo Header */}
                <div className="relative overflow-hidden border-b border-paper-rule bg-paper-tint">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 bg-brand-ink px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-widest text-white">
                    {service.code}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(idx)}
                    aria-label={`Zoom ${service.title}`}
                    className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center border border-brand-ink bg-white text-brand-ink transition-colors hover:bg-brand-ink hover:text-white"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-serif text-xl font-semibold text-ink-primary">
                    {service.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-brand-red">
                    {service.short}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-paper-rule pt-4 text-xs text-ink-primary">
                    {service.deliverables.map((del) => (
                      <li key={del} className="flex items-center gap-2">
                        <span
                          className="h-1.5 w-1.5 shrink-0"
                          style={{ backgroundColor: service.plate_color }}
                          aria-hidden="true"
                        />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      onClick={() => handleRequestCore(service.title)}
                      className={`flex w-full items-center justify-center gap-2 border px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                        isSelected
                          ? 'border-brand-ink bg-brand-ink text-white'
                          : 'border-brand-ink bg-paper text-ink-primary hover:bg-brand-red hover:border-brand-red hover:text-white'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Added — Go to Quote
                        </>
                      ) : (
                        <>
                          <ArrowDownRight className="h-3.5 w-3.5" />
                          Request Quote
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Full 32-Item Interactive Print & Design Catalog Configurator */}
        <div className="mt-16 border border-brand-ink bg-white p-5 shadow-plate sm:p-7">
          <div className="flex flex-col gap-4 border-b border-paper-rule pb-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-brand-red">
                Complete Index · {studio.full_service_catalog.length} Offerings
              </span>
              <h3 className="mt-1.5 font-serif text-2xl font-semibold text-ink-primary">
                Build your print &amp; branding shortlist
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                Click items you need — they attach automatically to your studio inquiry below.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter catalog by category">
              {CATEGORIES.map((cat) => {
                const isActive = activeFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(cat)}
                    className={`border px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider transition-colors ${
                      isActive
                        ? 'border-brand-ink bg-brand-ink text-white'
                        : 'border-paper-rule bg-paper text-ink-muted hover:border-brand-ink hover:text-ink-primary'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {filteredCatalog.map((item) => {
              const selected = selectedItems.includes(item.name);
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => onToggleItem(item.name)}
                  className={`flex items-center justify-between gap-2 border px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                    selected
                      ? 'border-brand-red bg-brand-red text-white'
                      : 'border-paper-rule bg-paper/60 text-ink-primary hover:border-brand-ink hover:bg-paper-tint'
                  }`}
                >
                  <span className="truncate">{item.name}</span>
                  {selected ? (
                    <Check className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <Plus className="h-3.5 w-3.5 shrink-0 text-ink-subtle" />
                  )}
                </button>
              );
            })}
          </div>

          {selectedItems.length > 0 && (
            <div className="mt-5 flex flex-col gap-3 border-t border-paper-rule pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-xs text-ink-primary">
                <strong className="text-brand-red">{selectedItems.length}</strong>{' '}
                {selectedItems.length === 1 ? 'item' : 'items'} shortlisted for your quote.
              </p>
              <a
                href="#enquire"
                className="inline-flex items-center justify-center gap-2 border border-brand-ink bg-brand-ink px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-wider text-white transition-colors hover:bg-brand-red hover:border-brand-red"
              >
                Proceed to Inquiry Form
                <ArrowDownRight className="h-3.5 w-3.5" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
