'use client';

import { useState } from 'react';
import Image from 'next/image';
import { LuMinus, LuPlus } from 'react-icons/lu';
import { AgricultureFaq2 } from '@/types/templates.types';

interface FaqProps {
  data: AgricultureFaq2;
}

export function Faq({ data }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="faq" className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14">
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
        <div className="mb-8 max-w-2xl lg:mb-10">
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

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-lg">
              <Image
                src={data.image}
                alt={data.imageAlt}
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)] lg:col-span-7">
            {data.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={`${item.id}-${idx}`}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-display text-lg font-bold leading-snug text-[var(--color-heading)]">
                      {item.question}
                    </span>
                    <span className="shrink-0 text-[var(--color-primary)]">
                      {isOpen ? <LuMinus className="h-6 w-6" /> : <LuPlus className="h-6 w-6" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm leading-relaxed text-[var(--color-text)] sm:text-base">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
