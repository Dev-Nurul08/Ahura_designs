import { Phone, MapPin, Mail, MessageSquare } from 'lucide-react';
import type { StudioProfile } from '../types';

interface FooterProps {
  studio: StudioProfile;
}

export function Footer({ studio }: FooterProps) {
  return (
    <>
      <footer className="bg-brand-ink pb-24 text-white md:pb-12">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 border-b border-white/15 pb-10 md:grid-cols-12">
            {/* Brand Column */}
            <div className="md:col-span-5">
              <div className="inline-block bg-paper px-3 py-2">
                <img
                  src="/assets/Ahura-Dessigns-Logo.png"
                  alt={studio.business_name}
                  className="logo-blend h-8 w-auto"
                />
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
                {studio.subtitle}. Serving Navsari, Gujarat since{' '}
                {studio.founded_year} with logo design, acrylic LED signs, vehicle
                graphics, safety signage, in-shop branding, and commercial printing.
              </p>
              <div className="mt-4 flex gap-1.5" aria-hidden="true">
                <span className="h-2 w-6 bg-brand-red" />
                <span className="h-2 w-6 bg-brand-amber" />
                <span className="h-2 w-6 bg-brand-cyan" />
                <span className="h-2 w-6 bg-brand-green" />
              </div>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-amber">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>
                  <a href="#story" className="hover:text-white">
                    Heritage &amp; Story
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white">
                    Services &amp; Catalog
                  </a>
                </li>
                <li>
                  <a href="#clients" className="hover:text-white">
                    Clients &amp; Reviews
                  </a>
                </li>
                <li>
                  <a href="#location" className="hover:text-white">
                    Location &amp; Map
                  </a>
                </li>
                <li>
                  <a href="#enquire" className="hover:text-white">
                    Direct Inquiry
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Column */}
            <div className="md:col-span-4">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-amber">
                Studio Contact
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-white/80">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                  <span>{studio.location.full_address}</span>
                </li>
                <li className="flex items-center gap-2.5 font-mono text-xs">
                  <Phone className="h-4 w-4 shrink-0 text-brand-red" />
                  <a href={`tel:${studio.contact.primary_phone.replace(/\s+/g, '')}`} className="hover:text-white">
                    {studio.contact.primary_phone}
                  </a>
                  <span className="text-white/40">/</span>
                  <a href={`tel:${studio.contact.secondary_phone.replace(/\s+/g, '')}`} className="hover:text-white">
                    {studio.contact.secondary_phone}
                  </a>
                </li>
                <li className="flex items-center gap-2.5 font-mono text-xs">
                  <Mail className="h-4 w-4 shrink-0 text-brand-cyan" />
                  <a href={`mailto:${studio.contact.email}`} className="hover:text-white">
                    {studio.contact.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {studio.business_name}. Founded by{' '}
              {studio.founder}. All rights reserved.
            </p>
            <p className="font-mono text-[11px] uppercase tracking-wider">
              {studio.domain} · Navsari, Gujarat
            </p>
          </div>
        </div>
      </footer>

      {/* Sticky Thumb-Friendly Mobile Bottom Action Dock */}
      <div
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-brand-ink bg-brand-ink text-white md:hidden"
        role="navigation"
        aria-label="Quick actions"
      >
        <a
          href={`tel:${studio.contact.primary_phone.replace(/\s+/g, '')}`}
          className="flex flex-col items-center justify-center gap-1 border-r border-white/15 py-2.5 text-[11px] font-medium hover:bg-brand-ink-soft"
        >
          <Phone className="h-4 w-4 text-brand-amber" />
          Call
        </a>
        <a
          href={studio.location.maps_directions_url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 border-r border-white/15 py-2.5 text-[11px] font-medium hover:bg-brand-ink-soft"
        >
          <MapPin className="h-4 w-4 text-brand-cyan" />
          Directions
        </a>
        <a
          href="#enquire"
          className="flex flex-col items-center justify-center gap-1 bg-brand-red py-2.5 text-[11px] font-semibold text-white hover:bg-brand-red-dark"
        >
          <MessageSquare className="h-4 w-4" />
          Enquire
        </a>
      </div>
    </>
  );
}
