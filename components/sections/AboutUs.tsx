import Image from 'next/image';
import {
  LuDroplets,
  LuLeaf,
  LuShieldCheck,
  LuSun,
} from 'react-icons/lu';
import { AboutPillar, AgricultureAboutUs2 } from '@/types/templates.types';

interface AboutUsProps {
  data: AgricultureAboutUs2;
}

function renderPillarIcon(icon: AboutPillar['icon']) {
  switch (icon) {
    case 'leaf':
      return <LuLeaf className="h-6 w-6 text-[var(--color-primary)]" />;
    case 'droplet':
      return <LuDroplets className="h-6 w-6 text-[var(--color-primary)]" />;
    case 'sun':
      return <LuSun className="h-6 w-6 text-[var(--color-primary)]" />;
    case 'shield':
      return <LuShieldCheck className="h-6 w-6 text-[var(--color-primary)]" />;
  }
}

export function AboutUs({ data }: AboutUsProps) {
  return (
    <section id="about" className="w-full overflow-hidden bg-[var(--color-card)] py-8 lg:py-14">
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="mb-8 lg:mb-10">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                {data.eyebrow}
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-[var(--color-heading)] sm:text-4xl">
                {data.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--color-text)]">
                {data.description}
              </p>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-text-muted)]">
                {data.secondaryDescription}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-x-8 gap-y-6 border-t border-[var(--color-border)] pt-6 sm:grid-cols-2">
              {data.pillars.map((pillar, idx) => (
                <div key={`${pillar.id}-${idx}`} className="flex items-start gap-3.5">
                  <div className="mt-1 shrink-0 text-[var(--color-primary)]">
                    {renderPillarIcon(pillar.icon)}
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[var(--color-heading)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--color-text-muted)]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-lg">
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
        </div>
      </div>
    </section>
  );
}
