import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Grid,
  LayoutGrid,
  Moon,
  SlidersHorizontal,
  Sun,
} from 'lucide-react';
import {
  FILM_FILTERS,
  GALLERY_CATEGORIES,
  GALLERY_PLATES,
  type FilmFilterId,
  type GalleryCategory,
  type GalleryPlate,
  type LayoutMode,
} from './data/galleryPlates';
import { GalleryCard } from './components/GalleryCard';
import { LightboxModal } from './components/LightboxModal';

function getEditorialSpanClass(index: number): string {
  const spanPattern = [
    'sm:col-span-2 lg:col-span-8',
    'sm:col-span-1 lg:col-span-4',
    'sm:col-span-1 lg:col-span-6',
    'sm:col-span-1 lg:col-span-6',
    'sm:col-span-1 lg:col-span-4',
    'sm:col-span-2 lg:col-span-8',
  ];

  return spanPattern[index % spanPattern.length] ?? 'sm:col-span-1 lg:col-span-6';
}

export default function App() {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>('All');
  const [activeFilter, setActiveFilter] = useState<FilmFilterId>('original');
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('featured');
  const [highlightedIndex, setHighlightedIndex] = useState<number>(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const saved = window.localStorage.getItem('gallery-theme');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem('gallery-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [isDark]);

  const filteredPlates = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_PLATES;
    return GALLERY_PLATES.filter((plate) => plate.category === selectedCategory);
  }, [selectedCategory]);

  const getSpanClass = useCallback(
    (plate: GalleryPlate, index: number) => {
      if (filteredPlates.length === 2) {
        const hasPortrait = filteredPlates.some((p) => p.aspectRatio === '3:4');
        if (hasPortrait) {
          return plate.aspectRatio === '3:4'
            ? 'sm:col-span-1 lg:col-span-4'
            : 'sm:col-span-1 lg:col-span-8';
        }
        return 'sm:col-span-1 lg:col-span-6';
      }
      return getEditorialSpanClass(index);
    },
    [filteredPlates]
  );

  const activeFilterObj = useMemo(
    () => FILM_FILTERS.find((f) => f.id === activeFilter) ?? FILM_FILTERS[0],
    [activeFilter]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<GalleryCategory, number> = {
      All: GALLERY_PLATES.length,
      Buildings: 0,
      Nature: 0,
      'Still Life': 0,
    };
    for (const plate of GALLERY_PLATES) {
      counts[plate.category] += 1;
    }
    return counts;
  }, []);

  const safeHighlightedIndex =
    highlightedIndex < filteredPlates.length ? highlightedIndex : 0;
  const highlightedPlate =
    filteredPlates[safeHighlightedIndex] ?? filteredPlates[0];

  const handleCategoryChange = (category: GalleryCategory) => {
    setSelectedCategory(category);
    setHighlightedIndex(0);
    setLightboxIndex(null);
  };

  const handleStepSequence = (direction: 'prev' | 'next') => {
    if (filteredPlates.length === 0) return;
    setHighlightedIndex((prev) => {
      const current = prev < filteredPlates.length ? prev : 0;
      if (direction === 'next') {
        return (current + 1) % filteredPlates.length;
      }
      return (current - 1 + filteredPlates.length) % filteredPlates.length;
    });
  };

  const handleOpenPlate = (plate: GalleryPlate) => {
    const idx = filteredPlates.findIndex((p) => p.id === plate.id);
    if (idx !== -1) {
      setHighlightedIndex(idx);
      setLightboxIndex(idx);
    }
  };

  const handleLightboxPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredPlates.length === 0) return prev;
      const nextIdx =
        (prev - 1 + filteredPlates.length) % filteredPlates.length;
      setHighlightedIndex(nextIdx);
      return nextIdx;
    });
  }, [filteredPlates.length]);

  const handleLightboxNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredPlates.length === 0) return prev;
      const nextIdx = (prev + 1) % filteredPlates.length;
      setHighlightedIndex(nextIdx);
      return nextIdx;
    });
  }, [filteredPlates.length]);

  const handleLightboxSelect = useCallback((index: number) => {
    setLightboxIndex(index);
    setHighlightedIndex(index);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F7F5] text-zinc-950 dark:bg-[#0D0D0F] dark:text-zinc-100 transition-colors duration-200">
        {/* Top Bar: 3 zones separated by gap-8 */}
        <header className="border-b border-zinc-200/90 dark:border-zinc-800 bg-[#F7F7F5] dark:bg-[#0D0D0F] transition-colors duration-200">
          <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-5 py-4 sm:px-8">
            <a
              href="#top"
              className="font-display text-xl font-semibold tracking-tight text-zinc-950 dark:text-white whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C83228]"
            >
              Daylight Gallery
            </a>

            <nav
              aria-label="Page sections"
              className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-400"
            >
              <a
                href="#top"
                className="transition-colors duration-150 hover:text-zinc-950 dark:hover:text-white whitespace-nowrap shrink-0"
              >
                Top
              </a>
              <a
                href="#photos"
                className="transition-colors duration-150 hover:text-zinc-950 dark:hover:text-white whitespace-nowrap shrink-0"
              >
                Photos
              </a>
              <a
                href="#photo-list"
                className="transition-colors duration-150 hover:text-zinc-950 dark:hover:text-white whitespace-nowrap shrink-0"
              >
                List
              </a>
              <a
                href="#about"
                className="transition-colors duration-150 hover:text-zinc-950 dark:hover:text-white whitespace-nowrap shrink-0"
              >
                About
              </a>
            </nav>

            <div className="flex items-center shrink-0">
              <button
                type="button"
                onClick={() => setLightboxIndex(safeHighlightedIndex)}
                className="rounded-lg bg-zinc-950 dark:bg-zinc-100 px-4 py-2 text-xs font-medium text-white dark:text-zinc-950 transition-colors duration-150 hover:bg-[#C83228] dark:hover:bg-[#F26B62] dark:hover:text-zinc-950 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C83228] focus-visible:ring-offset-2"
              >
                Full View
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1280px] px-5 sm:px-8">
          {/* Intro */}
          <section
            id="top"
            className="border-b border-zinc-200/80 dark:border-zinc-800 py-10 lg:py-14"
          >
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-medium tracking-wide text-[#C83228] dark:text-[#F26B62]">
                  2026 Collection
                </p>
                <h1 className="mt-3 font-display text-[clamp(2.25rem,4.2vw,3.6rem)] font-semibold leading-[1.08] tracking-tight text-zinc-950 dark:text-white [text-wrap:balance]">
                  Light, Shapes, and Quiet Places
                </h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Six photos showing how sunlight falls on stone walls, open
                  land, and quiet rooms.
                </p>
              </div>

              {/* Photo count and Next / Prev stepper */}
              <div className="flex flex-col items-start gap-3 lg:items-end">
                <p className="font-mono text-xs text-zinc-600 dark:text-zinc-400 tabular-nums">
                  {String(filteredPlates.length).padStart(2, '0')} Photos Shown ·
                  Click any photo to zoom
                </p>

                {highlightedPlate && (
                  <div className="flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#16161A] p-1.5 shadow-2xs">
                    <button
                      type="button"
                      onClick={() => handleStepSequence('prev')}
                      aria-label="Previous photo"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-md text-zinc-700 dark:text-zinc-300 transition-colors duration-150 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C83228]"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setLightboxIndex(safeHighlightedIndex)}
                      className="flex h-10 items-center gap-2.5 rounded-md px-2.5 text-left transition-colors duration-150 hover:bg-zinc-50 dark:hover:bg-zinc-800/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C83228]"
                    >
                      <span className="font-mono text-xs font-medium text-zinc-950 dark:text-white tabular-nums whitespace-nowrap">
                        {String(safeHighlightedIndex + 1).padStart(2, '0')} /{' '}
                        {String(filteredPlates.length).padStart(2, '0')}
                      </span>
                      <span className="max-w-[180px] truncate text-xs font-medium text-zinc-700 dark:text-zinc-300">
                        {highlightedPlate.title}
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-[#C83228] dark:text-[#F26B62]"
                        aria-hidden="true"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleStepSequence('next')}
                      aria-label="Next photo"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-md text-zinc-700 dark:text-zinc-300 transition-colors duration-150 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C83228]"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Controls: Categories, Color Filters, Layout, and Light/Dark Mode */}
          <section
            id="controls"
            aria-label="Gallery filters and settings"
            className="py-6"
          >
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              {/* Category Buttons */}
              <div
                role="group"
                aria-label="Photo groups"
                className="flex flex-wrap items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-[#16161A] p-1"
              >
                {GALLERY_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => handleCategoryChange(category)}
                      aria-pressed={isActive}
                      className={`inline-flex h-10 items-center gap-2 rounded-md px-3.5 text-xs font-medium transition-[background-color,color,box-shadow] duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C83228] ${
                        isActive
                          ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                          : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                      }`}
                    >
                      <span>{category}</span>
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isActive
                            ? 'text-[#C83228] dark:text-[#F26B62]'
                            : 'text-zinc-400 dark:text-zinc-500'
                        }`}
                      >
                        {String(categoryCounts[category]).padStart(2, '0')}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Filter, Layout & Theme Switch */}
              <div className="flex flex-wrap items-center gap-3">
                <div
                  role="group"
                  aria-label="Photo color filters"
                  className="flex flex-wrap items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#16161A] p-1"
                >
                  <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 text-xs text-zinc-500 dark:text-zinc-400 whitespace-nowrap shrink-0">
                    <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Filter</span>
                  </span>
                  {FILM_FILTERS.map((preset) => {
                    const isActive = activeFilter === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setActiveFilter(preset.id)}
                        aria-pressed={isActive}
                        className={`h-9 rounded-md px-3 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C83228] ${
                          isActive
                            ? 'bg-zinc-950 dark:bg-zinc-100 text-white dark:text-zinc-950'
                            : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-white'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>

                {/* Grid Layout Toggle */}
                <div
                  role="group"
                  aria-label="Grid layout"
                  className="flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#16161A] p-1"
                >
                  <button
                    type="button"
                    onClick={() => setLayoutMode('featured')}
                    aria-pressed={layoutMode === 'featured'}
                    aria-label="Featured layout"
                    className={`inline-flex h-9 items-center gap-1.5 rounded-md px-3 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C83228] ${
                      layoutMode === 'featured'
                        ? 'bg-zinc-950 dark:bg-zinc-100 text-white dark:text-zinc-950'
                        : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-white'
                    }`}
                  >
                    <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Featured</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLayoutMode('uniform')}
                    aria-pressed={layoutMode === 'uniform'}
                    aria-label="Equal grid layout"
                    className={`inline-flex h-9 items-center gap-1.5 rounded-md px-3 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C83228] ${
                      layoutMode === 'uniform'
                        ? 'bg-zinc-950 dark:bg-zinc-100 text-white dark:text-zinc-950'
                        : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-white'
                    }`}
                  >
                    <Grid className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Equal Grid</span>
                  </button>
                </div>

                {/* Dark / Light Mode Toggle */}
                <button
                  type="button"
                  onClick={() => setIsDark((prev) => !prev)}
                  aria-pressed={isDark}
                  aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                  className="inline-flex h-[46px] items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#16161A] px-3.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 transition-colors duration-150 hover:bg-zinc-100 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C83228]"
                >
                  {isDark ? (
                    <>
                      <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
                      <span>Light Mode</span>
                    </>
                  ) : (
                    <>
                      <Moon className="h-4 w-4 text-zinc-700" aria-hidden="true" />
                      <span>Dark Mode</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              <span>
                Filter:{' '}
                <strong className="font-medium text-zinc-800 dark:text-zinc-200">
                  {activeFilterObj.label}
                </strong>{' '}
                — {activeFilterObj.note}
              </span>
              <span className="hidden sm:inline">
                Click any photo for full view · Use arrow keys to move next or
                back
              </span>
            </div>
          </section>

          {/* Responsive Photo Grid */}
          <section id="photos" aria-label="Photo gallery grid" className="pb-16">
            <div
              className={
                layoutMode === 'featured'
                  ? 'grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-12'
                  : 'grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3'
              }
            >
              <AnimatePresence mode="popLayout">
                {filteredPlates.map((plate, index) => (
                  <GalleryCard
                    key={plate.id}
                    plate={plate}
                    index={index}
                    cssFilter={activeFilterObj.cssFilter}
                    layoutMode={layoutMode}
                    editorialSpanClass={getSpanClass(plate, index)}
                    isSelected={index === safeHighlightedIndex}
                    onSelect={handleOpenPlate}
                    priority={index < 2}
                  />
                ))}
              </AnimatePresence>
            </div>
          </section>

          {/* Simple Photo List Table */}
          <section
            id="photo-list"
            className="border-t border-zinc-200 dark:border-zinc-800 py-14"
          >
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
                All Photos
              </h2>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 tabular-nums">
                Showing {filteredPlates.length} of {GALLERY_PLATES.length} photos
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    <th className="py-3 pr-4 font-medium">#</th>
                    <th className="py-3 pr-6 font-medium">Title</th>
                    <th className="py-3 pr-6 font-medium">Group</th>
                    <th className="py-3 pr-6 font-medium">Camera</th>
                    <th className="py-3 pr-6 font-medium">Place</th>
                    <th className="py-3 text-right font-medium">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200/70 dark:divide-zinc-800/80">
                  {filteredPlates.map((plate) => (
                    <tr
                      key={plate.id}
                      className="transition-colors duration-150 hover:bg-white dark:hover:bg-[#16161A]"
                    >
                      <td className="py-3.5 pr-4 font-mono text-xs text-zinc-700 dark:text-zinc-300 tabular-nums whitespace-nowrap">
                        {plate.plateNumber}
                      </td>
                      <td className="py-3.5 pr-6 font-display text-base font-medium text-zinc-950 dark:text-zinc-100">
                        {plate.title}
                      </td>
                      <td className="py-3.5 pr-6 text-xs text-zinc-600 dark:text-zinc-400 whitespace-nowrap">
                        {plate.category}
                      </td>
                      <td className="py-3.5 pr-6 font-mono text-xs text-zinc-600 dark:text-zinc-400 tabular-nums whitespace-nowrap">
                        {plate.camera} · {plate.exposure}
                      </td>
                      <td className="py-3.5 pr-6 text-xs text-zinc-600 dark:text-zinc-400 whitespace-nowrap">
                        {plate.location}, {plate.year}
                      </td>
                      <td className="py-3.5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleOpenPlate(plate)}
                          className="text-xs font-medium text-[#C83228] dark:text-[#F26B62] underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C83228]"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* About Section */}
          <section
            id="about"
            className="border-t border-zinc-200 dark:border-zinc-800 py-14"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-3xl [text-wrap:balance]">
                  About This Gallery
                </h2>
              </div>
              <div className="space-y-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 lg:col-span-8 lg:columns-2 lg:gap-8">
                <p>
                  From sunny concrete halls in Basel to misty cliffs in Norway
                  and quiet rooms in Kyoto, each photo captures how natural
                  light shapes everyday places and simple objects.
                </p>
                <p>
                  Switch between light and dark mode anytime, filter photos by
                  group, or test different color looks right inside the grid or
                  full-screen photo viewer.
                </p>
              </div>
            </div>
          </section>
        </main>

        {/* Simple Footer */}
        <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-[#F7F7F5] dark:bg-[#0D0D0F] transition-colors duration-200">
          <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 py-6 text-xs text-zinc-500 dark:text-zinc-400 sm:px-8">
            <p>© 2026 Daylight Gallery</p>
            <a
              href="#top"
              className="font-medium text-zinc-700 dark:text-zinc-300 transition-colors hover:text-zinc-950 dark:hover:text-white"
            >
              Back to top
            </a>
          </div>
        </footer>

        {/* Fullscreen Photo Lightbox */}
        <LightboxModal
          plates={filteredPlates}
          activeIndex={lightboxIndex}
          activeFilter={activeFilter}
          onChangeFilter={setActiveFilter}
          onClose={() => setLightboxIndex(null)}
          onPrev={handleLightboxPrev}
          onNext={handleLightboxNext}
          onSelectIndex={handleLightboxSelect}
        />
      </div>
    </MotionConfig>
  );
}
