import { useState } from 'react';
import {
  MapPin,
  Copy,
  Check,
  Navigation,
  Map as MapIcon,
  Compass,
  Phone,
  X,
} from 'lucide-react';
import type { StudioProfile } from '../types';

interface LocationSectionProps {
  studio: StudioProfile;
}

const ARRIVAL_MODES = [
  {
    id: 'bus',
    label: 'From Bus Port',
    distance: 'Directly Opposite',
    steps: [
      'Exit the main gate of Navsari Bus Port onto Seth Shapoorji Jokhi Marg.',
      'Cross directly to Ava Baug Shopping Center.',
      'Find Ahura Dessigns at Shop No. 6-7 on the ground-level arcade.',
    ],
  },
  {
    id: 'rail',
    label: 'From Railway Stn.',
    distance: '~1.5 km · 5–7 min',
    steps: [
      'Exit Navsari Railway Station toward Station Road / Bus Port direction.',
      'Take an auto or drive straight toward Navsari Bus Port.',
      'Ava Baug Shopping Center sits directly opposite the Bus Port.',
    ],
  },
  {
    id: 'car',
    label: 'By Car / Two-Wheeler',
    distance: 'Central Navsari',
    steps: [
      'Navigate using the exact GPS pin: 20.9452337, 72.9342497.',
      'Approach via Seth Shapoorji Jokhi Marg opposite Navsari Bus Port.',
      'Reference Shop 6-7, Ava Baug Shopping Center.',
    ],
  },
];

export function LocationSection({ studio }: LocationSectionProps) {
  const [viewMode, setViewMode] = useState<'map' | 'guide'>('map');
  const [arrivalId, setArrivalId] = useState<'bus' | 'rail' | 'car'>('bus');
  const [copiedField, setCopiedField] = useState<'address' | 'gps' | null>(null);
  const [cardOpen, setCardOpen] = useState(false);

  const gpsText = `${studio.location.latitude}, ${studio.location.longitude}`;
  const activeArrival = ARRIVAL_MODES.find((m) => m.id === arrivalId) ?? ARRIVAL_MODES[0];

  const handleCopy = async (text: string, field: 'address' | 'gps') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <section id="location" className="border-b border-paper-rule bg-paper py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-3 border-b border-paper-rule-dark pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-red">
              04 · Visit the Studio
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink-primary sm:text-4xl">
              Find us opposite Navsari Bus Port.
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setViewMode('map')}
              className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider transition-colors ${
                viewMode === 'map'
                  ? 'border-brand-ink bg-brand-ink text-white'
                  : 'border-paper-rule bg-white text-ink-muted hover:border-brand-ink hover:text-ink-primary'
              }`}
            >
              <MapIcon className="h-3.5 w-3.5" />
              Live Map
            </button>
            <button
              type="button"
              onClick={() => setViewMode('guide')}
              className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider transition-colors ${
                viewMode === 'guide'
                  ? 'border-brand-ink bg-brand-ink text-white'
                  : 'border-paper-rule bg-white text-ink-muted hover:border-brand-ink hover:text-ink-primary'
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              Arrival Guide
            </button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Address & Controls Card */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="border border-brand-ink bg-white p-6 shadow-plate-sm">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand-red text-white">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-subtle">
                    Studio Address
                  </span>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-ink-primary">
                    {studio.location.full_address}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-paper-rule pt-4">
                <button
                  type="button"
                  onClick={() => handleCopy(studio.location.full_address, 'address')}
                  className="inline-flex items-center justify-center gap-1.5 border border-brand-ink bg-paper px-3 py-2 font-mono text-[11px] font-medium uppercase tracking-wider text-ink-primary transition-colors hover:bg-brand-ink hover:text-white"
                >
                  {copiedField === 'address' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-brand-green" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Address
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(gpsText, 'gps')}
                  className="inline-flex items-center justify-center gap-1.5 border border-brand-ink bg-paper px-3 py-2 font-mono text-[11px] font-medium uppercase tracking-wider text-ink-primary transition-colors hover:bg-brand-ink hover:text-white"
                >
                  {copiedField === 'gps' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-brand-green" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy GPS
                    </>
                  )}
                </button>
              </div>

              <div className="mt-3 font-mono text-[11px] text-ink-subtle">
                GPS: <span className="text-ink-primary">{gpsText}</span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={studio.location.maps_directions_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 border border-brand-ink bg-brand-red px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-red-dark"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Open Directions
                </a>
                <button
                  type="button"
                  onClick={() => setCardOpen(true)}
                  className="inline-flex items-center justify-center gap-2 border border-brand-ink bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-ink-primary transition-colors hover:bg-paper-tint"
                >
                  Direction Card
                </button>
              </div>
            </div>

            {/* Direct Phone Lines */}
            <div className="border border-brand-ink bg-brand-ink p-5 text-white">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-brand-amber">
                Direct Studio Phone Lines
              </div>
              <div className="mt-3 flex flex-col gap-2">
                {studio.contact.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2.5 font-mono text-base font-medium text-white transition-colors hover:text-brand-amber"
                  >
                    <Phone className="h-4 w-4 text-brand-red" />
                    {phone}
                  </a>
                ))}
              </div>
              <p className="mt-3 border-t border-white/15 pt-3 font-mono text-xs text-white/75">
                Email: {studio.contact.email}
              </p>
            </div>
          </div>

          {/* Right Map / Street Guide Switcher */}
          <div className="lg:col-span-7">
            <div className="h-full border border-brand-ink bg-white p-3 shadow-plate">
              {viewMode === 'map' ? (
                <div className="relative h-[360px] w-full overflow-hidden border border-paper-rule bg-paper-tint sm:h-[420px]">
                  <iframe
                    title="Ahura Dessigns Location Map"
                    src={studio.location.maps_embed_url}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              ) : (
                <div className="flex h-[360px] flex-col justify-between border border-paper-rule bg-paper p-5 sm:h-[420px] sm:p-7">
                  <div>
                    <div className="flex flex-wrap gap-2 border-b border-paper-rule pb-4">
                      {ARRIVAL_MODES.map((mode) => (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setArrivalId(mode.id as 'bus' | 'rail' | 'car')}
                          className={`border px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider transition-colors ${
                            arrivalId === mode.id
                              ? 'border-brand-ink bg-brand-red text-white'
                              : 'border-paper-rule bg-white text-ink-muted hover:border-brand-ink'
                          }`}
                        >
                          {mode.label}
                        </button>
                      ))}
                    </div>

                    <div className="mt-5">
                      <span className="inline-block bg-brand-ink px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-widest text-white">
                        {activeArrival.distance}
                      </span>
                      <h3 className="mt-3 font-serif text-2xl font-semibold text-ink-primary">
                        {activeArrival.label}
                      </h3>
                      <ol className="mt-4 space-y-3">
                        {activeArrival.steps.map((step, i) => (
                          <li key={step} className="flex items-start gap-3 text-sm text-ink-muted">
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-brand-ink bg-white font-mono text-xs font-semibold text-ink-primary">
                              {i + 1}
                            </span>
                            <span className="pt-0.5 leading-relaxed">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  <p className="border-t border-paper-rule pt-3 font-mono text-[11px] text-ink-subtle">
                    Landmark: Opp. Navsari Bus Port · Ava Baug Shopping Center, Shop 6-7
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Direction Card Modal */}
      {cardOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-ink/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Direction Card for Ahura Dessigns"
          onClick={() => setCardOpen(false)}
        >
          <div
            className="w-full max-w-md border border-brand-ink bg-paper p-6 shadow-plate-red"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-paper-rule pb-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-red">
                Shareable Direction Card
              </span>
              <button
                type="button"
                onClick={() => setCardOpen(false)}
                aria-label="Close direction card"
                className="flex h-8 w-8 items-center justify-center border border-brand-ink bg-white text-brand-ink hover:bg-brand-ink hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <h3 className="font-serif text-2xl font-semibold text-ink-primary">
                {studio.business_name}
              </h3>
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                {studio.tagline}
              </p>
              <p className="border-y border-paper-rule py-3 text-sm leading-relaxed text-ink-primary">
                {studio.location.full_address}
              </p>
              <div className="font-mono text-xs text-ink-muted">
                <div>GPS: {gpsText}</div>
                <div className="mt-1">Phone: {studio.contact.primary_phone}</div>
                <div>Alt: {studio.contact.secondary_phone}</div>
              </div>
            </div>

            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    `${studio.business_name}\n${studio.location.full_address}\nGPS: ${gpsText}\nPhone: ${studio.contact.primary_phone}`,
                    'address'
                  )
                }
                className="flex-1 border border-brand-ink bg-brand-ink px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-white hover:bg-brand-red hover:border-brand-red"
              >
                {copiedField === 'address' ? 'Copied Card!' : 'Copy Details'}
              </button>
              <a
                href={studio.location.maps_directions_url}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-brand-ink bg-white px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-ink-primary hover:bg-paper-tint"
              >
                Maps
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
