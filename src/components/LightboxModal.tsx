import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  ImageOff,
  Info,
  Pause,
  Play,
  X,
} from 'lucide-react';
import {
  FILM_FILTERS,
  type FilmFilterId,
  type GalleryPlate,
} from '../data/galleryPlates';

interface LightboxModalProps {
  plates: GalleryPlate[];
  activeIndex: number | null;
  activeFilter: FilmFilterId;
  onChangeFilter: (filter: FilmFilterId) => void;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSelectIndex: (index: number) => void;
}

export function LightboxModal({
  plates,
  activeIndex,
  activeFilter,
  onChangeFilter,
  onClose,
  onPrev,
  onNext,
  onSelectIndex,
}: LightboxModalProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showInfo, setShowInfo] = useState(true);
  const [erroredIds, setErroredIds] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const isOpen = activeIndex !== null && plates[activeIndex] !== undefined;
  const activePlate = isOpen ? plates[activeIndex] : null;
  const currentFilterObj =
    FILM_FILTERS.find((f) => f.id === activeFilter) ?? FILM_FILTERS[0];

  useEffect(() => {
    if (!isOpen) {
      setIsPlaying(false);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onPrev();
      } else if (
        event.key === ' ' &&
        !(event.target instanceof HTMLButtonElement)
      ) {
        event.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onNext, onPrev]);

  useEffect(() => {
    if (!isOpen || !isPlaying || plates.length <= 1) return;
    const interval = window.setInterval(() => {
      onNext();
    }, 4200);
    return () => window.clearInterval(interval);
  }, [isOpen, isPlaying, plates.length, onNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(delta) > 48) {
      if (delta < 0) {
        onNext();
      } else {
        onPrev();
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && activePlate && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo viewer: ${activePlate.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 flex flex-col bg-[#050505]/96 text-zinc-100 backdrop-blur-md"
        >
          {/* Top Lightbox Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <span className="font-mono text-xs text-zinc-400 tabular-nums whitespace-nowrap">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(plates.length).padStart(2, '0')}
              </span>
              <span className="text-zinc-600" aria-hidden="true">
                ·
              </span>
              <span className="truncate font-display text-lg font-semibold text-white sm:text-xl">
                {activePlate.title}
              </span>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <div
                role="group"
                aria-label="Color filter"
                className="hidden lg:flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 p-1"
              >
                {FILM_FILTERS.map((preset) => {
                  const active = preset.id === activeFilter;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => onChangeFilter(preset.id)}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                        active
                          ? 'bg-white text-zinc-950'
                          : 'text-zinc-300 hover:text-white'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-pressed={isPlaying}
                aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-medium text-zinc-200 transition-colors duration-150 hover:bg-white/12 hover:text-white whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Play</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setShowInfo((prev) => !prev)}
                aria-pressed={showInfo}
                aria-label="Show or hide photo info"
                className={`inline-flex h-10 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  showInfo
                    ? 'border-white/30 bg-white/15 text-white'
                    : 'border-white/15 bg-white/5 text-zinc-300 hover:bg-white/12 hover:text-white'
                }`}
              >
                <Info className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Info</span>
              </button>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close full view"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-zinc-200 transition-colors duration-150 hover:bg-white hover:text-zinc-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Center Stage with Prev / Image / Next */}
          <div
            className="relative flex flex-1 items-center justify-center overflow-hidden px-3 py-4 sm:px-16 sm:py-6"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                onClose();
              }
            }}
          >
            {plates.length > 1 && (
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous photo"
                className="absolute left-2 sm:left-5 z-20 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-sm transition-[background-color,transform] duration-150 hover:bg-white hover:text-zinc-950 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.figure
                key={activePlate.id}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="flex max-h-full max-w-full flex-col items-center justify-center"
              >
                {erroredIds[activePlate.id] ? (
                  <div className="flex h-[52vh] w-[72vw] max-w-2xl flex-col items-center justify-center gap-3 rounded-lg border border-white/10 bg-zinc-900 p-8 text-center">
                    <ImageOff className="h-8 w-8 text-zinc-500" aria-hidden="true" />
                    <p className="font-display text-xl font-medium text-zinc-200">
                      {activePlate.title}
                    </p>
                  </div>
                ) : (
                  <img
                    src={activePlate.src}
                    alt={activePlate.alt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setErroredIds((prev) => ({
                        ...prev,
                        [activePlate.id]: true,
                      }))
                    }
                    style={{
                      filter:
                        currentFilterObj.cssFilter === 'none'
                          ? undefined
                          : currentFilterObj.cssFilter,
                    }}
                    className="max-h-[64vh] w-auto max-w-full rounded-sm object-contain shadow-2xl transition-[filter] duration-300 sm:max-h-[68vh]"
                  />
                )}

                {showInfo && (
                  <figcaption className="mt-4 max-w-2xl px-4 text-center">
                    <p className="text-sm leading-relaxed text-zinc-300">
                      {activePlate.caption}
                    </p>
                    <p className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-mono text-xs text-zinc-400 tabular-nums">
                      <span>{activePlate.photographer}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {activePlate.camera} ({activePlate.lens})
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{activePlate.exposure}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {activePlate.location}, {activePlate.year}
                      </span>
                    </p>
                  </figcaption>
                )}
              </motion.figure>
            </AnimatePresence>

            {plates.length > 1 && (
              <button
                type="button"
                onClick={onNext}
                aria-label="Next photo"
                className="absolute right-2 sm:right-5 z-20 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-sm transition-[background-color,transform] duration-150 hover:bg-white hover:text-zinc-950 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Mobile color filter bar + Thumbnail strip */}
          <div className="border-t border-white/10 bg-black/60 px-4 py-3 sm:px-6">
            <div className="mb-2.5 flex items-center justify-center gap-1.5 overflow-x-auto lg:hidden">
              {FILM_FILTERS.map((preset) => {
                const active = preset.id === activeFilter;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onChangeFilter(preset.id)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-white text-zinc-950'
                        : 'bg-white/5 text-zinc-300 hover:text-white'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <div className="filmstrip-scroll mx-auto flex max-w-3xl items-center justify-start gap-2.5 overflow-x-auto py-1 sm:justify-center">
              {plates.map((plate, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={plate.id}
                    type="button"
                    onClick={() => onSelectIndex(idx)}
                    aria-label={`Jump to photo ${plate.plateNumber}: ${plate.title}`}
                    aria-current={isCurrent ? 'true' : undefined}
                    className={`relative h-12 w-16 shrink-0 overflow-hidden rounded transition-[opacity,transform] duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                      isCurrent
                        ? 'ring-2 ring-[#F26B62] opacity-100 scale-105'
                        : 'opacity-50 hover:opacity-85'
                    }`}
                  >
                    <img
                      src={plate.src}
                      alt=""
                      referrerPolicy="no-referrer"
                      style={{
                        filter:
                          currentFilterObj.cssFilter === 'none'
                            ? undefined
                            : currentFilterObj.cssFilter,
                      }}
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
