import Image from 'next/image';
import { AgricultureWhyChooseUs2 } from '@/types/templates.types';

interface WhyChooseUsProps {
  data: AgricultureWhyChooseUs2;
}

export function WhyChooseUs({ data }: WhyChooseUsProps) {
  return (
    <section id="why-choose-us" className="w-full overflow-hidden bg-[var(--color-bg-soft)] py-8 lg:py-14">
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
          <div className="space-y-4 lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg">
              <Image
                src={data.primaryImage}
                alt={data.primaryImageAlt}
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg sm:col-span-7 sm:aspect-auto sm:min-h-[150px]">
                <Image
                  src={data.secondaryImage}
                  alt={data.secondaryImageAlt}
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 280px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-center rounded-lg bg-[var(--color-primary)] p-5 text-white sm:col-span-5">
                <div className="font-display text-3xl font-bold text-[#f2d399]">
                  {data.collageStat.value}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#dceadf]">
                  {data.collageStat.label}
                </p>
              </div>
            </div>
          </div>

          <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)] lg:col-span-7">
            {data.features.map((feat, idx) => (
              <div
                key={`${feat.id}-${idx}`}
                className="flex flex-col gap-2 py-4 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <span className="shrink-0 font-display text-sm font-bold text-[var(--color-accent)]">
                  {feat.number}
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-[var(--color-heading)]">
                    {feat.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {feat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
