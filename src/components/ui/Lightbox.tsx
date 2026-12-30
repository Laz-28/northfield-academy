import React, { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
}

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChange: (nextIndex: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ items, activeIndex, onClose, onChange }) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChange((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChange((activeIndex - 1 + items.length) % items.length);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus();
    };
  }, [activeIndex, items.length, onClose, onChange]);

  if (activeIndex === null) return null;
  const current = items[activeIndex];
  if (!current) return null;

  return (
    <div
      className="fixed inset-0 z-50 h-[100dvh] bg-[#0E1E19]/96 flex flex-col items-center justify-center p-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`Image gallery viewer: ${current.caption}`}
      onClick={onClose}
    >
      <button
        ref={closeButtonRef}
        type="button"
        onClick={onClose}
        aria-label="Close gallery"
        className="absolute top-3 right-3 sm:top-5 sm:right-5 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#F7F6F0]/85 hover:text-white cursor-pointer transition-colors"
      >
        <X className="w-6 h-6" />
      </button>

      <div
        className="relative max-w-5xl w-full flex flex-col items-center mt-8 sm:mt-0"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
          const delta = endX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(delta) > 48) {
            if (delta < 0) onChange((activeIndex + 1) % items.length);
            else onChange((activeIndex - 1 + items.length) % items.length);
          }
        }}
      >
        <div className="relative w-full flex items-center justify-center">
          <button
            type="button"
            onClick={() => onChange((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous image"
            className="hidden sm:flex absolute left-0 -translate-x-12 p-2 text-[#F7F6F0]/75 hover:text-white cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>

          <img
            src={current.src}
            alt={current.alt}
            className="max-h-[62dvh] sm:max-h-[72vh] w-full sm:w-auto object-contain bg-[#102922]"
          />

          <button
            type="button"
            onClick={() => onChange((activeIndex + 1) % items.length)}
            aria-label="Next image"
            className="hidden sm:flex absolute right-0 translate-x-12 p-2 text-[#F7F6F0]/75 hover:text-white cursor-pointer transition-colors"
          >
            <ChevronRight className="w-7 h-7" />
          </button>
        </div>

        <div className="mt-4 sm:mt-5 w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[#F7F6F0] border-t border-white/15 pt-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#C8B282]">{current.category}</p>
            <p className="mt-1 font-serif text-[1.15rem] sm:text-[1.2rem] text-[#F7F6F0] leading-snug">
              {current.caption}
            </p>
          </div>
          <div className="flex items-center justify-between sm:justify-end gap-4">
            <button
              type="button"
              onClick={() => onChange((activeIndex - 1 + items.length) % items.length)}
              className="sm:hidden min-h-[40px] px-4 border border-white/25 text-[12px] uppercase tracking-[0.12em] text-[#F7F6F0] cursor-pointer"
            >
              Prev
            </button>
            <span className="text-[12px] tracking-[0.1em] text-[#BFC6C0]">
              {activeIndex + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={() => onChange((activeIndex + 1) % items.length)}
              className="sm:hidden min-h-[40px] px-4 border border-white/25 text-[12px] uppercase tracking-[0.12em] text-[#F7F6F0] cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
