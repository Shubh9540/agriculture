'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { LuChevronLeft, LuChevronRight, LuStar } from 'react-icons/lu';
import { AgricultureTestimonials2 } from '@/types/templates.types';

interface TestimonialsProps {
  data: AgricultureTestimonials2;
}

export function Testimonials({ data }: TestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const total = data.items.length;
  const isSlider = total > 1;

  useEffect(() => {
    if (!isSlider || isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6000);
    return () => clearInterval(timer);
  }, [isSlider, isPaused, total]);

  const current = data.items[activeIndex] || data.items[0];

  return (
    <section
      id="testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="w-full overflow-hidden border-y border-[var(--color-border)] bg-[var(--color-card)] py-8 lg:py-14"
    >
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end lg:mb-10">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
              {data.eyebrow}
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-[var(--color-heading)] sm:text-4xl">
              {data.title}
            </h2>
          </div>

          {isSlider && (
            <div className="flex items-center gap-2 self-start md:self-end">
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev - 1 + total) % total)}
                aria-label={data.prevLabel}
                className="flex h-10 w-10 items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-bg-main)] text-[var(--color-heading)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white"
              >
                <LuChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % total)}
                aria-label={data.nextLabel}
                className="flex h-10 w-10 items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-bg-main)] text-[var(--color-heading)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white"
              >
                <LuChevronRight className="h-6 w-6" />
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Grower directory selector */}
          <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)] lg:col-span-4">
            {data.items.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={`${item.id}-tab-${idx}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`flex w-full items-center gap-3.5 px-3 py-4 text-left transition-colors ${
                    isSelected
                      ? 'bg-[var(--color-bg-soft)]'
                      : 'hover:bg-[var(--color-bg-main)]'
                  }`}
                >
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[var(--color-border)]">
                    <Image
                      src={item.avatar}
                      alt={item.name}
                      fill
                      unoptimized
                      sizes="44px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div
                      className={`truncate font-display text-base font-bold ${
                        isSelected ? 'text-[var(--color-primary)]' : 'text-[var(--color-heading)]'
                      }`}
                    >
                      {item.name}
                    </div>
                    <div className="truncate text-xs text-[var(--color-text-muted)]">
                      {item.farm} · {item.region}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Active grower story */}
          <div className="flex flex-col justify-between rounded-lg border-l-4 border-[var(--color-primary)] bg-[var(--color-bg-main)] p-6 sm:p-9 lg:col-span-8">
            <div>
              <div className="flex items-center gap-1">
                {Array.from({ length: current.rating }).map((_, starIdx) => (
                  <LuStar
                    key={`star-${current.id}-${starIdx}`}
                    className="h-5 w-5 fill-[var(--color-accent)] text-[var(--color-accent)]"
                  />
                ))}
              </div>

              <div className="mt-5 flex min-h-[160px] items-center sm:min-h-[135px]">
                <blockquote className="font-display text-xl font-medium leading-relaxed text-[var(--color-heading)] sm:text-2xl">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-4 border-t border-[var(--color-border)] pt-5">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[var(--color-border)]">
                <Image
                  src={current.avatar}
                  alt={current.name}
                  fill
                  unoptimized
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div>
                <div className="font-display text-lg font-bold text-[var(--color-heading)]">
                  {current.name}
                </div>
                <div className="text-sm text-[var(--color-text-muted)]">
                  {current.role}, {current.farm} ({current.region})
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
