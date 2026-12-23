import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PortfolioPhoto } from '../data/studioData';

interface PortfolioLightboxProps {
  photos: PortfolioPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function PortfolioLightbox({
  photos,
  activeIndex,
  onClose,
  onNavigate,
}: PortfolioLightboxProps) {
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + photos.length) % photos.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, photos.length, onClose, onNavigate]);

  if (activeIndex === null || !photos[activeIndex]) return null;
  const photo = photos[activeIndex];

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta < 0) onNavigate((activeIndex + 1) % photos.length);
      else onNavigate((activeIndex - 1 + photos.length) % photos.length);
    }
    touchStartX.current = null;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0D1117]/92 backdrop-blur-sm p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="absolute right-4 top-4 z-20 flex items-center gap-3">
        <span className="text-xs text-white/70 tabular-nums">
          {activeIndex + 1} / {photos.length}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image preview"
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-white/10 text-white hover:bg-[#D2A362] hover:text-[#11161F] transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div
        className="relative flex w-full max-w-4xl items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {photos.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + photos.length) % photos.length)}
            aria-label="Previous photo"
            className="hidden sm:inline-flex mr-4 h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-white/10 text-white hover:bg-[#D2A362] hover:text-[#11161F] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <figure className="flex flex-col items-center max-h-[82vh] w-full">
          <img
            src={photo.imageUrl}
            alt={photo.imageAlt}
            referrerPolicy="no-referrer"
            className="max-h-[68vh] w-auto max-w-full rounded-sm object-contain shadow-2xl"
          />
          <figcaption className="mt-4 max-w-xl text-center">
            <p className="text-xs text-[#D2A362]">{photo.room}</p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-white">
              {photo.title}
            </h3>
            <p className="mt-1 text-sm text-white/75 leading-relaxed">{photo.caption}</p>
          </figcaption>
        </figure>

        {photos.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % photos.length)}
            aria-label="Next photo"
            className="hidden sm:inline-flex ml-4 h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-white/10 text-white hover:bg-[#D2A362] hover:text-[#11161F] transition-colors cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {photos.length > 1 && (
        <div
          className="mt-5 flex sm:hidden items-center gap-4"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + photos.length) % photos.length)}
            aria-label="Previous photo"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-white/10 text-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % photos.length)}
            aria-label="Next photo"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-white/10 text-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
