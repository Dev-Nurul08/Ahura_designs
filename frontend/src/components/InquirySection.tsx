import { useState, type FormEvent } from 'react';
import { Send, CheckCircle2, X, Search, AlertCircle } from 'lucide-react';
import type { StudioProfile } from '../types';

interface InquirySectionProps {
  studio: StudioProfile;
  selectedItems: string[];
  serviceCategory: string;
  onRemoveItem: (name: string) => void;
  onChangeCategory: (cat: string) => void;
  onClearItems: () => void;
}

interface SubmittedReceipt {
  referenceId: string;
  status: string;
  createdAt: string;
  serviceCategory: string;
  selectedItems: string[];
}

export function InquirySection({
  studio,
  selectedItems,
  serviceCategory,
  onRemoveItem,
  onChangeCategory,
  onClearItems,
}: InquirySectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);

  // Public Reference ID lookup state
  const [lookupId, setLookupId] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupResult, setLookupResult] = useState<SubmittedReceipt | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email,
          company,
          serviceCategory,
          selectedItems,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data?.fields) setFieldErrors(data.fields);
        setErrorMsg(data?.error || 'Please review the highlighted fields.');
        return;
      }
      setReceipt(data);
      setName('');
      setPhone('');
      setEmail('');
      setCompany('');
      setMessage('');
      onClearItems();
    } catch {
      setErrorMsg(
        `Unable to reach the inquiry server. Please call us directly at ${studio.contact.primary_phone}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleLookup = async (e: FormEvent) => {
    e.preventDefault();
    const cleaned = lookupId.trim().toUpperCase();
    if (!cleaned) return;
    setLookupLoading(true);
    setLookupError(null);
    setLookupResult(null);
    try {
      const res = await fetch(`/api/inquiries/${encodeURIComponent(cleaned)}`);
      const data = await res.json();
      if (!res.ok) {
        setLookupError(data?.error || 'Inquiry not found.');
        return;
      }
      setLookupResult(data);
    } catch {
      setLookupError('Unable to check status right now.');
    } finally {
      setLookupLoading(false);
    }
  };

  return (
    <section id="enquire" className="border-b border-paper-rule bg-paper py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-3 border-b border-paper-rule-dark pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-red">
              06 · Direct Studio Inquiry
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink-primary sm:text-4xl">
              Start your next signage or print project.
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
            Instant trackable reference ID
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Inquiry Form */}
          <div className="lg:col-span-8">
            <div className="border border-brand-ink bg-white p-6 shadow-plate sm:p-8">
              {receipt ? (
                <div className="py-6">
                  <div className="inline-flex items-center gap-2 bg-brand-green px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-white">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Inquiry Logged
                  </div>
                  <h3 className="mt-4 font-serif text-3xl font-semibold text-ink-primary">
                    Thank you — your brief is with our desk.
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted">
                    Save your reference ID below to track this inquiry anytime. For urgent signage or print work, call {studio.contact.primary_phone}.
                  </p>
                  <div className="mt-6 border border-brand-ink bg-paper p-5">
                    <div className="font-mono text-[11px] uppercase tracking-widest text-ink-subtle">
                      Reference ID
                    </div>
                    <div className="mt-1 font-mono text-3xl font-semibold tracking-wider text-brand-red">
                      {receipt.referenceId}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-4 border-t border-paper-rule pt-3 font-mono text-xs text-ink-muted">
                      <span>Status: <strong className="text-ink-primary">{receipt.status}</strong></span>
                      <span>Category: <strong className="text-ink-primary">{receipt.serviceCategory}</strong></span>
                    </div>
                    {receipt.selectedItems.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {receipt.selectedItems.map((item) => (
                          <span
                            key={item}
                            className="border border-paper-rule bg-white px-2 py-0.5 font-mono text-[10px] text-ink-primary"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="mt-6 border border-brand-ink bg-brand-ink px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-white hover:bg-brand-red hover:border-brand-red"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {errorMsg && (
                    <div className="flex items-start gap-2.5 border border-brand-red bg-brand-red/5 p-3 text-sm text-brand-red">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Selected Shortlist Chips */}
                  {selectedItems.length > 0 && (
                    <div className="border border-paper-rule bg-paper p-3.5">
                      <div className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-subtle">
                        Attached Shortlist ({selectedItems.length})
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedItems.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center gap-1.5 border border-brand-ink bg-white px-2.5 py-1 text-xs font-medium text-ink-primary"
                          >
                            {item}
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item)}
                              aria-label={`Remove ${item}`}
                              className="text-ink-subtle hover:text-brand-red"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inq-name" className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-primary">
                        Full Name *
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-1.5 w-full border border-paper-rule-dark bg-paper/40 px-3.5 py-2.5 text-sm text-ink-primary focus:border-brand-red focus:bg-white focus:outline-none"
                      />
                      {fieldErrors.name && (
                        <p className="mt-1 text-xs text-brand-red">{fieldErrors.name}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="inq-phone" className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-primary">
                        Mobile Number *
                      </label>
                      <input
                        id="inq-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="mt-1.5 w-full border border-paper-rule-dark bg-paper/40 px-3.5 py-2.5 text-sm text-ink-primary focus:border-brand-red focus:bg-white focus:outline-none"
                      />
                      {fieldErrors.phone && (
                        <p className="mt-1 text-xs text-brand-red">{fieldErrors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inq-email" className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-primary">
                        Email (Optional)
                      </label>
                      <input
                        id="inq-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-1.5 w-full border border-paper-rule-dark bg-paper/40 px-3.5 py-2.5 text-sm text-ink-primary focus:border-brand-red focus:bg-white focus:outline-none"
                      />
                      {fieldErrors.email && (
                        <p className="mt-1 text-xs text-brand-red">{fieldErrors.email}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="inq-company" className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-primary">
                        Business / Company (Optional)
                      </label>
                      <input
                        id="inq-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Shop, firm or organization"
                        className="mt-1.5 w-full border border-paper-rule-dark bg-paper/40 px-3.5 py-2.5 text-sm text-ink-primary focus:border-brand-red focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="inq-service" className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-primary">
                      Primary Service Category
                    </label>
                    <select
                      id="inq-service"
                      value={serviceCategory}
                      onChange={(e) => onChangeCategory(e.target.value)}
                      className="mt-1.5 w-full border border-paper-rule-dark bg-paper/40 px-3.5 py-2.5 text-sm text-ink-primary focus:border-brand-red focus:bg-white focus:outline-none"
                    >
                      <option value="General Design & Print">General Design &amp; Print</option>
                      {studio.core_services.map((srv) => (
                        <option key={srv.id} value={srv.title}>
                          {srv.title}
                        </option>
                      ))}
                      <option value="Corporate Stationery & Cards">Corporate Stationery &amp; Cards</option>
                      <option value="Wedding & Invitation Cards">Wedding &amp; Invitation Cards</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="inq-message" className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-primary">
                      Project Brief *
                    </label>
                    <textarea
                      id="inq-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share approximate size, quantity, material preference, or target timeline..."
                      className="mt-1.5 w-full resize-y border border-paper-rule-dark bg-paper/40 px-3.5 py-2.5 text-sm text-ink-primary focus:border-brand-red focus:bg-white focus:outline-none"
                    />
                    {fieldErrors.message && (
                      <p className="mt-1 text-xs text-brand-red">{fieldErrors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 border border-brand-ink bg-brand-red px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white shadow-plate-sm transition-colors hover:bg-brand-red-dark disabled:opacity-60 sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? 'Submitting...' : 'Submit Studio Inquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Track Reference ID Widget */}
          <div className="flex flex-col gap-6 lg:col-span-4">
            <div className="border border-brand-ink bg-paper-tint p-6">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-brand-red">
                Track Existing Request
              </span>
              <h3 className="mt-2 font-serif text-xl font-semibold text-ink-primary">
                Check Inquiry Status
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                Enter your reference code (format: <code className="font-mono text-ink-primary">AHR-XXXXXX</code>) to view current status without sharing personal details.
              </p>

              <form onSubmit={handleLookup} className="mt-4 flex gap-2">
                <input
                  type="text"
                  value={lookupId}
                  onChange={(e) => setLookupId(e.target.value.toUpperCase())}
                  placeholder="AHR-XXXXXX"
                  aria-label="Reference ID"
                  className="min-w-0 flex-1 border border-brand-ink bg-white px-3 py-2 font-mono text-xs uppercase text-ink-primary focus:border-brand-red focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={lookupLoading}
                  aria-label="Track reference ID"
                  className="inline-flex shrink-0 items-center justify-center border border-brand-ink bg-brand-ink px-3 py-2 text-white hover:bg-brand-red hover:border-brand-red"
                >
                  <Search className="h-4 w-4" />
                </button>
              </form>

              {lookupError && (
                <p className="mt-3 font-mono text-xs text-brand-red">{lookupError}</p>
              )}

              {lookupResult && (
                <div className="mt-4 border border-brand-ink bg-white p-3.5 text-xs">
                  <div className="flex items-center justify-between border-b border-paper-rule pb-2">
                    <span className="font-mono font-semibold text-ink-primary">
                      {lookupResult.referenceId}
                    </span>
                    <span className="bg-brand-green px-2 py-0.5 font-mono text-[10px] uppercase text-white">
                      {lookupResult.status}
                    </span>
                  </div>
                  <div className="mt-2 text-ink-muted">
                    Category: <span className="font-medium text-ink-primary">{lookupResult.serviceCategory}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Direct Contact Summary */}
            <div className="border border-brand-ink bg-white p-6">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-subtle">
                Prefer to talk directly?
              </div>
              <p className="mt-2 font-serif text-lg font-semibold text-ink-primary">
                Speak with {studio.founder} &amp; the Ahura Dessigns team.
              </p>
              <div className="mt-4 space-y-2 font-mono text-xs">
                <a
                  href={`tel:${studio.contact.primary_phone.replace(/\s+/g, '')}`}
                  className="block border border-paper-rule bg-paper px-3 py-2.5 text-ink-primary hover:border-brand-ink hover:text-brand-red"
                >
                  {studio.contact.primary_phone}
                </a>
                <a
                  href={`tel:${studio.contact.secondary_phone.replace(/\s+/g, '')}`}
                  className="block border border-paper-rule bg-paper px-3 py-2.5 text-ink-primary hover:border-brand-ink hover:text-brand-red"
                >
                  {studio.contact.secondary_phone}
                </a>
                <a
                  href={`mailto:${studio.contact.email}`}
                  className="block truncate border border-paper-rule bg-paper px-3 py-2.5 text-ink-muted hover:border-brand-ink hover:text-brand-red"
                >
                  {studio.contact.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
