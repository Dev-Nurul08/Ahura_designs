import { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Menu, X, ArrowUpRight } from 'lucide-react';
import type { StudioProfile } from '../types';

interface NavbarProps {
  studio: StudioProfile;
  activeSection: string;
}

const NAV_LINKS = [
  { id: 'story', label: 'Story' },
  { id: 'services', label: 'Services' },
  { id: 'clients', label: 'Clients' },
  { id: 'location', label: 'Location' },
  { id: 'faq', label: 'FAQ' },
];

export function Navbar({ studio, activeSection }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Studio Info Ribbon — Solid Obsidian */}
      <div className="bg-brand-ink text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 overflow-hidden">
            <span className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider text-white/90">
              <span className="inline-block h-2 w-2 bg-brand-red" aria-hidden="true" />
              Est. {studio.founded_year}
            </span>
            <span className="hidden items-center gap-1.5 font-mono text-white/75 md:inline-flex">
              <MapPin className="h-3.5 w-3.5 text-brand-amber" />
              Opp. Navsari Bus Port, Gujarat
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${studio.contact.primary_phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 font-mono text-white/90 transition-colors hover:text-brand-amber"
            >
              <Phone className="h-3.5 w-3.5 text-brand-red" />
              <span>{studio.contact.primary_phone}</span>
            </a>
            <a
              href={`mailto:${studio.contact.email}`}
              className="hidden items-center gap-1.5 font-mono text-white/80 transition-colors hover:text-white sm:inline-flex"
            >
              <Mail className="h-3.5 w-3.5 text-brand-cyan" />
              <span>{studio.contact.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        className="border-b border-paper-rule bg-paper"
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[72px] lg:px-8">
          <a
            href="#top"
            className="flex shrink-0 items-center gap-3 focus-visible:outline-offset-4"
            aria-label={`${studio.business_name} Home`}
          >
            <img
              src="/assets/Ahura-Dessigns-Logo.png"
              alt={studio.business_name}
              className="logo-blend h-8 w-auto object-contain sm:h-9"
            />
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-brand-red'
                      : 'text-ink-primary hover:text-brand-red'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-brand-red"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
            <a
              href="#enquire"
              className="ml-4 inline-flex items-center gap-2 border border-brand-ink bg-brand-red px-4 py-2 text-sm font-semibold text-white shadow-plate-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-brand-red-dark"
            >
              Get a Quote
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            className="flex h-10 w-10 items-center justify-center border border-brand-ink bg-white text-brand-ink md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {/* Mobile Slide-Out Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <div
            className="fixed inset-0 bg-brand-ink/70"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 flex w-72 max-w-[85vw] flex-col border-l border-brand-ink bg-paper p-5">
            <div className="flex items-center justify-between border-b border-paper-rule pb-4">
              <img
                src="/assets/Ahura-Dessigns-Logo.png"
                alt={studio.business_name}
                className="logo-blend h-7 w-auto"
              />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-9 w-9 items-center justify-center border border-brand-ink bg-white text-brand-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 flex flex-col divide-y divide-paper-rule border-b border-paper-rule">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center justify-between py-3.5 text-base font-medium text-ink-primary transition-colors hover:text-brand-red"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-ink-subtle">0{idx + 1}</span>
                </a>
              ))}
            </div>

            <a
              href="#enquire"
              onClick={() => setDrawerOpen(false)}
              className="mt-6 flex items-center justify-center gap-2 border border-brand-ink bg-brand-red px-4 py-3 text-sm font-semibold text-white shadow-plate-sm"
            >
              Request Quote
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <div className="mt-auto space-y-2 border-t border-paper-rule pt-4 font-mono text-xs text-ink-muted">
              <p className="uppercase tracking-wider text-ink-subtle">Studio Desk</p>
              <a href={`tel:${studio.contact.primary_phone.replace(/\s+/g, '')}`} className="block text-ink-primary hover:text-brand-red">
                {studio.contact.primary_phone}
              </a>
              <a href={`tel:${studio.contact.secondary_phone.replace(/\s+/g, '')}`} className="block text-ink-primary hover:text-brand-red">
                {studio.contact.secondary_phone}
              </a>
              <a href={`mailto:${studio.contact.email}`} className="block truncate text-ink-muted hover:text-brand-red">
                {studio.contact.email}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
