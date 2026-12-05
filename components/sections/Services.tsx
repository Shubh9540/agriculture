'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import useEmblaCarousel from 'embla-carousel-react';
import { LuArrowRight, LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import { AgricultureServices2 } from '@/types/templates.types';

interface ServicesProps {
  data: AgricultureServices2;
}

export function Services({ data }: ServicesProps) {
  const isSlider = data.items.length > 1;
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
  });

  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || !isSlider) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, isSlider, onSelect]);

  useEffect(() => {
    if (!emblaApi || !isSlider || isPaused) return;
    const timer = setInterval(() => {
      emblaApi.scrollNext();
    }, 5500);
    return () => clearInterval(timer);
  }, [emblaApi, isSlider, isPaused]);

  const formattedIndex = String(selectedIndex + 1).padStart(2, '0');
  const formattedTotal = String(data.items.length).padStart(2, '0');

  return (
    <section id="services" className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14">
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end lg:mb-10">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
              {data.eyebrow}
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-[var(--color-heading)] sm:text-4xl">
              {data.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-text)]">
              {data.description}
            </p>
          </div>

          {isSlider && (
            <div className="flex items-center gap-4 self-start md:self-end">
              <span className="font-display text-sm font-semibold tracking-wider text-[var(--color-text-muted)]">
                {formattedIndex} / {formattedTotal}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => emblaApi?.scrollPrev()}
                  aria-label={data.prevLabel}
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-heading)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white"
                >
                  <LuChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={() => emblaApi?.scrollNext()}
                  aria-label={data.nextLabel}
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-heading)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white"
                >
                  <LuChevronRight className="h-6 w-6" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Clickable index strip */}
        <div className="mb-8 grid grid-cols-2 gap-2 border-y border-[var(--color-border)] py-3 sm:grid-cols-3 lg:grid-cols-6">
          {data.items.map((item, idx) => {
            const isActive = idx === selectedIndex;
            return (
              <button
                key={`${item.id}-tab-${idx}`}
                type="button"
                onClick={() => emblaApi?.scrollTo(idx)}
                className={`flex items-baseline gap-2 rounded-md px-3 py-2 text-left transition-colors ${
                  isActive
                    ? 'bg-[var(--color-primary)] text-white'
                    : 'text-[var(--color-text)] hover:bg-[var(--color-bg-soft)]'
                }`}
              >
                <span
                  className={`font-display text-xs font-bold ${
                    isActive ? 'text-[#f2d399]' : 'text-[var(--color-accent)]'
                  }`}
                >
                  {item.code}
                </span>
                <span className="truncate text-xs font-semibold sm:text-sm">
                  {item.category}
                </span>
              </button>
            );
          })}
        </div>

        {/* Split horizontal showcase carousel */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex">
              {data.items.map((item, idx) => (
                <div key={`${item.id}-${idx}`} className="min-w-0 flex-[0_0_100%]">
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-6">
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg">
                        <Image
                          src={item.image}
                          alt={item.imageAlt}
                          fill
                          unoptimized
                          sizes="(max-width: 1024px) 100vw, 600px"
                          className="object-cover"
                        />
                      </div>
                    </div>

                    <div className="lg:col-span-6">
                      <div className="flex items-center gap-3">
                        <span className="font-display text-2xl font-bold text-[var(--color-accent)]">
                          {item.code}
                        </span>
                        <span className="h-[1px] w-8 bg-[var(--color-border)]" />
                        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-primary)]">
                          {item.category}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-[var(--color-heading)] sm:text-3xl">
                        {item.title}
                      </h3>

                      <p className="mt-4 text-base leading-relaxed text-[var(--color-text)]">
                        {item.description}
                      </p>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)] pt-5">
                        <span className="font-display text-base font-bold text-[var(--color-primary)]">
                          {item.metric}
                        </span>

                        <Link
                          href={data.ctaHref}
                          className="inline-flex items-center gap-2 rounded-md bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
                        >
                          <span>{data.ctaLabel}</span>
                          <LuArrowRight className="h-5 w-5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {isSlider && (
            <div className="mt-8 flex items-center justify-center gap-2">
              {data.items.map((item, idx) => (
                <button
                  key={`${item.id}-dot-${idx}`}
                  type="button"
                  aria-label={item.title}
                  onClick={() => emblaApi?.scrollTo(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === selectedIndex
                      ? 'w-7 bg-[var(--color-primary)]'
                      : 'w-2 bg-[var(--color-border)] hover:bg-[var(--color-accent)]'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
