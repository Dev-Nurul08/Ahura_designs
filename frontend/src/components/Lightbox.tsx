import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface LightboxItem {
  title: string;
  caption: string;
  code: string;
  image: string;
}

interface LightboxProps {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  useEffect(() => {
    if (index === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigate((index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [index, items.length, onClose, onNavigate]);

  if (index === null) return null;
  const item = items[index];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-brand-ink/95 p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`Preview: ${item.title}`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl border border-paper-rule/30 bg-paper p-3 shadow-plate-red md:p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between border-b border-paper-rule pb-3">
          <div className="flex items-center gap-3">
            <span className="bg-brand-ink px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-widest text-white">
              {item.code}
            </span>
            <h3 className="font-serif text-lg font-semibold text-ink-primary md:text-xl">
              {item.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="flex h-9 w-9 items-center justify-center border border-brand-ink bg-white text-brand-ink transition-colors hover:bg-brand-red hover:text-white hover:border-brand-red"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative overflow-hidden border border-paper-rule bg-paper-tint">
          <img
            src={item.image}
            alt={item.title}
            className="max-h-[65vh] w-full object-contain"
          />
        </div>

        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-muted">{item.caption}</p>
          <div className="flex items-center gap-2">
            <span className="mr-2 font-mono text-xs text-ink-subtle">
              {index + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={() => onNavigate((index - 1 + items.length) % items.length)}
              aria-label="Previous plate"
              className="flex h-9 w-9 items-center justify-center border border-brand-ink bg-white text-brand-ink transition-colors hover:bg-brand-ink hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate((index + 1) % items.length)}
              aria-label="Next plate"
              className="flex h-9 w-9 items-center justify-center border border-brand-ink bg-white text-brand-ink transition-colors hover:bg-brand-ink hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
