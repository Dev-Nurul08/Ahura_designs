import type { StudioProfile } from '../types';

interface BrandStoryProps {
  studio: StudioProfile;
}

export function BrandStory({ studio }: BrandStoryProps) {
  return (
    <section id="story" className="border-b border-paper-rule bg-paper-tint py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Index Header */}
        <div className="mb-10 flex flex-col gap-3 border-b border-paper-rule-dark pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-red">
              01 · Heritage &amp; Craft
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink-primary sm:text-4xl">
              Three decades of precision signage &amp; print.
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
            Navsari, Gujarat · Since {studio.founded_year}
          </p>
        </div>

        {/* Founder & Story Grid */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Founder Portrait */}
          <div className="lg:col-span-5">
            <div className="border border-brand-ink bg-white p-3 shadow-plate-red">
              <div className="overflow-hidden border border-paper-rule bg-paper-tint">
                <img
                  src="/assets/Nevillbhai.jpg"
                  alt={`${studio.founder}, Founder of ${studio.business_name}`}
                  className="aspect-square w-full object-cover object-top"
                />
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-paper-rule pt-3">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-ink-primary">
                    {studio.founder}
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Founder · {studio.business_name}
                  </p>
                </div>
                <span className="bg-brand-ink px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-widest text-white">
                  Est. {studio.founded_year}
                </span>
              </div>
            </div>
          </div>

          {/* Story Copy + 4 Why Choose Us Pillars */}
          <div className="lg:col-span-7">
            <p className="font-serif text-xl leading-relaxed text-ink-primary sm:text-2xl">
              “When we first started, our passion for creating the first sign shop of
              perfection drove us to start our own business.”
            </p>
            <p className="mt-5 text-base leading-relaxed text-ink-muted">
              {studio.story.body}
            </p>

            {/* Why Choose Us Grid */}
            <div className="mt-9 grid gap-px border border-brand-ink bg-brand-ink sm:grid-cols-2">
              {studio.why_choose_us.map((item, idx) => (
                <div key={item.id} className="bg-white p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-paper-rule bg-paper p-2">
                      <img
                        src={item.icon}
                        alt=""
                        aria-hidden="true"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <span className="font-mono text-[10px] font-medium text-ink-subtle">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-ink-primary">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
