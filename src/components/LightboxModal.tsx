import { useEffect, useRef, useState } from 'react';
import { LIGHTBOX_ITEMS } from '../data/config';
import { SafeImage } from './SafeImage';

interface LightboxModalProps {
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function LightboxModal({ activeIndex, onClose, onSelectIndex }: LightboxModalProps) {
  const [zoomed, setZoomed] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const isOpen = activeIndex !== null && LIGHTBOX_ITEMS.length > 0;
  const total = LIGHTBOX_ITEMS.length;
  const safeIndex = isOpen ? ((activeIndex % total) + total) % total : 0;
  const current = LIGHTBOX_ITEMS[safeIndex];

  useEffect(() => {
    setZoomed(false);
    if (stageRef.current) {
      stageRef.current.scrollTop = 0;
      stageRef.current.scrollLeft = 0;
    }
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onSelectIndex((safeIndex - 1 + total) % total);
      } else if (e.key === 'ArrowRight') {
        onSelectIndex((safeIndex + 1) % total);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, safeIndex, total, onClose, onSelectIndex]);

  if (!isOpen || !current) return null;

  const toggleZoom = () => {
    setZoomed((prev) => {
      const next = !prev;
      if (!next && stageRef.current) {
        stageRef.current.scrollTop = 0;
        stageRef.current.scrollLeft = 0;
      }
      return next;
    });
  };

  return (
    <div
      id="lightbox-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Image preview"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary-container/95 backdrop-blur-sm p-3 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-5xl w-full bg-surface-container rounded-xl overflow-hidden shadow-2xl border border-secondary/40 flex flex-col"
      >
        <div className="flex items-center justify-between gap-3 px-4 py-3 bg-primary text-on-primary border-b border-secondary/30">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="px-2.5 py-0.5 rounded-full bg-secondary text-on-secondary font-label text-label-sm font-extrabold tabular-nums shrink-0">
              {safeIndex + 1} / {total}
            </span>
            <span className="font-title text-label-lg sm:text-title-md font-bold text-on-primary truncate">
              {current.caption}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleZoom}
              aria-label="Toggle zoom"
              className="w-9 h-9 rounded-full border border-on-primary/30 flex items-center justify-center text-on-primary hover:bg-on-primary/15 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {zoomed ? 'zoom_out' : 'zoom_in'}
              </span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="w-9 h-9 rounded-full border border-on-primary/30 flex items-center justify-center text-on-primary hover:bg-secondary hover:text-on-secondary transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </div>

        <div
          ref={stageRef}
          onClick={onClose}
          className="relative flex items-center justify-center bg-surface-container-low overflow-auto max-h-[82vh] min-h-[300px]"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectIndex((safeIndex - 1 + total) % total);
            }}
            aria-label="Previous image"
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-primary/85 text-on-primary border border-secondary/60 flex items-center justify-center shadow-lg hover:bg-secondary hover:text-on-secondary transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              chevron_left
            </span>
          </button>

          <SafeImage
            src={current.src}
            alt={current.caption || 'Enlarged photo'}
            fallbackLabel={current.caption}
            onClick={(e) => {
              e.stopPropagation();
              toggleZoom();
            }}
            className={`transition-transform duration-200 select-none ${
              zoomed
                ? 'w-auto max-w-none scale-125 sm:scale-150 origin-center cursor-zoom-out my-8'
                : 'w-full max-h-[80vh] object-contain cursor-zoom-in'
            }`}
          />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectIndex((safeIndex + 1) % total);
            }}
            aria-label="Next image"
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-primary/85 text-on-primary border border-secondary/60 flex items-center justify-center shadow-lg hover:bg-secondary hover:text-on-secondary transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              chevron_right
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
