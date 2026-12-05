'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { LuArrowRight } from 'react-icons/lu';
import { AgricultureHero2 } from '@/types/templates.types';

interface HeroProps {
  data: AgricultureHero2;
}

export function Hero({ data }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const totalSlides = data.slides.length;

  useEffect(() => {
    if (totalSlides <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, 5200);
    return () => clearInterval(timer);
  }, [totalSlides, isPaused]);

  return (
    <section
      id="hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative flex min-h-[560px] w-full flex-col justify-between overflow-hidden bg-[var(--color-primary-deep)] text-white lg:min-h-[640px]"
    >
      {/* Full-width full-bleed background photography */}
      <div className="absolute inset-0 z-0">
        {data.slides.map((slide, idx) => (
          <div
            key={`${slide.id}-${idx}`}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === activeIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              unoptimized
              priority={idx === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        ))}

        {/* Directional readability scrim preserving full-color landscape on the right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(11, 28, 20, 0.86) 0%, rgba(11, 28, 20, 0.56) 52%, rgba(11, 28, 20, 0.22) 100%)',
          }}
        />
      </div>

      {/* Main editorial content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 items-center px-4 py-14 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e8b468]">
            {data.badge}
          </p>

          <h1 className="mt-4 font-display text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[58px]">
            {data.title}{' '}
            <span className="block font-normal italic text-[#f2d399]">
              {data.titleAccent}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#e6eee8] sm:text-lg">
            {data.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              href={data.primaryCta.href}
              className="inline-flex items-center gap-2.5 rounded-md bg-[var(--color-accent)] px-6 py-3.5 text-sm font-semibold text-[#111c15] transition-opacity duration-200 hover:opacity-90"
            >
              <span>{data.primaryCta.label}</span>
              <LuArrowRight className="h-5 w-5" />
            </Link>

            <Link
              href={data.secondaryCta.href}
              className="inline-flex items-center gap-2 border-b border-white pb-1 text-sm font-semibold text-white transition-colors hover:border-[#e8b468] hover:text-[#e8b468]"
            >
              <span>{data.secondaryCta.label}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Minimal bottom slide dots */}
      {totalSlides > 1 && (
        <div className="relative z-10 flex items-center justify-center gap-2.5 pb-6">
          {data.slides.map((slide, idx) => (
            <button
              key={`${slide.id}-dot-${idx}`}
              type="button"
              aria-label={slide.tag}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? 'w-8 bg-[#e8b468]'
                  : 'w-2 bg-white/50 hover:bg-white'
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
