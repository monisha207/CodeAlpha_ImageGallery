import { useState } from 'react';
import { motion } from 'motion/react';
import { ImageOff, Maximize2 } from 'lucide-react';
import type { GalleryPlate, LayoutMode } from '../data/galleryPlates';

interface GalleryCardProps {
  plate: GalleryPlate;
  index: number;
  cssFilter: string;
  layoutMode: LayoutMode;
  editorialSpanClass: string;
  isSelected: boolean;
  onSelect: (plate: GalleryPlate) => void;
  priority?: boolean;
}

export function GalleryCard({
  plate,
  index,
  cssFilter,
  layoutMode,
  editorialSpanClass,
  isSelected,
  onSelect,
  priority = false,
}: GalleryCardProps) {
  const [hasError, setHasError] = useState(false);

  const frameAspectClass =
    layoutMode === 'uniform'
      ? 'aspect-[4/3]'
      : plate.aspectRatio === '16:9'
        ? 'aspect-[16/10] lg:aspect-auto lg:h-[460px]'
        : plate.aspectRatio === '3:4'
          ? 'aspect-[3/4] lg:aspect-auto lg:h-[460px]'
          : 'aspect-[4/3] lg:h-[420px]';

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{
        duration: 0.28,
        delay: Math.min(index * 0.04, 0.2),
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`group flex flex-col ${
        layoutMode === 'featured' ? editorialSpanClass : 'col-span-1'
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(plate)}
        aria-label={`Open photo ${plate.plateNumber}: ${plate.title}`}
        className={`relative w-full overflow-hidden rounded-lg bg-zinc-200 dark:bg-zinc-900 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C83228] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F7F5] dark:focus-visible:ring-offset-[#0D0D0F] transition-shadow duration-200 ${frameAspectClass} ${
          isSelected
            ? 'ring-2 ring-[#C83228] dark:ring-[#F26B62] ring-offset-2 ring-offset-[#F7F7F5] dark:ring-offset-[#0D0D0F]'
            : ''
        }`}
      >
        {hasError ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-zinc-200 via-zinc-100 to-zinc-200 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900 p-6 text-center">
            <ImageOff
              className="h-6 w-6 text-zinc-500 dark:text-zinc-400"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                Photo {plate.plateNumber}
              </p>
              <p className="font-display text-lg font-medium text-zinc-800 dark:text-zinc-200">
                {plate.title}
              </p>
            </div>
          </div>
        ) : (
          <img
            src={plate.src}
            alt={plate.alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setHasError(true)}
            style={{ filter: cssFilter === 'none' ? undefined : cssFilter }}
            className="h-full w-full object-cover transition-[transform,filter] duration-500 gallery-ease group-hover:scale-[1.035]"
          />
        )}

        {/* Measured contrast scrim revealed smoothly on hover or keyboard focus */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-0 transition-opacity duration-300 gallery-ease group-hover:opacity-100 group-focus-visible:opacity-100"
        />

        {/* Hover overlay metadata & action prompt */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 opacity-0 translate-y-2 transition-[opacity,transform] duration-300 gallery-ease group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          <div className="min-w-0">
            <p className="truncate font-mono text-[11px] tracking-tight text-white/85 tabular-nums">
              {plate.camera} · {plate.exposure}
            </p>
            <p className="mt-1 line-clamp-1 text-sm text-white/95">
              {plate.photographer}
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-white/15 px-2.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View</span>
          </span>
        </div>
      </button>

      {/* Clean unboxed metadata beneath the frame */}
      <div className="mt-3.5 flex items-baseline justify-between gap-4">
        <div className="min-w-0">
          <h3 className="truncate font-display text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-100">
            {plate.title}
          </h3>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-zinc-600 dark:text-zinc-400 tabular-nums">
            <span className="font-mono text-zinc-800 dark:text-zinc-300">
              #{plate.plateNumber}
            </span>
            <span aria-hidden="true">·</span>
            <span>{plate.category}</span>
            <span aria-hidden="true">·</span>
            <span>
              {plate.location}, {plate.year}
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelect(plate)}
          className="shrink-0 text-xs font-medium text-zinc-700 dark:text-zinc-300 underline-offset-4 transition-colors duration-150 hover:text-[#C83228] dark:hover:text-[#F26B62] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C83228] focus-visible:ring-offset-2 whitespace-nowrap"
        >
          Open
        </button>
      </div>
    </motion.article>
  );
}
