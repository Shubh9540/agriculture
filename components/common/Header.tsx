'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { LuMenu, LuX } from 'react-icons/lu';
import { AgricultureHeader2 } from '@/types/templates.types';

interface HeaderProps {
  data: AgricultureHeader2;
}

export function Header({ data }: HeaderProps) {
  const [activeHash, setActiveHash] = useState<string>('#hero');
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);

  const ctaHash = data.cta.href.replace(/^\//, '');

  useEffect(() => {
    const menuIds = data.menu
      .map((item) => item.href.replace(/^\/?#/, ''))
      .filter(Boolean);
    const ctaId = ctaHash.replace(/^#/, '');
    const sectionIds = ctaId && !menuIds.includes(ctaId) ? [...menuIds, ctaId] : menuIds;

    const handleScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (atBottom && ctaId) {
        setActiveHash(`#${ctaId}`);
        return;
      }

      const scrollY = window.scrollY + 140;
      let current = sectionIds[0] || 'hero';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveHash(`#${current}`);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [data.menu, ctaHash]);

  const isCtaActive = activeHash === ctaHash;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--color-border)] bg-[var(--color-card)]">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-4 py-2.5 lg:px-8 lg:py-3">
        <Link href="/#hero" className="flex shrink-0 items-center focus:outline-none">
          <Image
            src={data.logo.src}
            alt={data.logo.alt}
            width={data.logo.width}
            height={data.logo.height}
            unoptimized
            priority
            className="h-12 w-auto object-contain sm:h-14 lg:h-[60px]"
          />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
          {data.menu.map((item, idx) => {
            const itemHash = item.href.replace(/^\//, '');
            const isActive = activeHash === itemHash;
            return (
              <Link
                key={`${item.id}-${idx}`}
                href={item.href}
                className={`relative py-2 text-[15px] font-semibold tracking-wide transition-colors duration-200 ${
                  isActive
                    ? 'text-[var(--color-primary)]'
                    : 'text-[var(--color-text)] hover:text-[var(--color-primary)]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 h-[2px] w-full bg-[var(--color-primary)] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={data.cta.href}
            className={`hidden rounded-md px-5 py-2.5 text-sm font-semibold transition-colors duration-200 sm:inline-block ${
              isCtaActive
                ? 'bg-[var(--color-accent)] text-[#111c15]'
                : 'bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)]'
            }`}
          >
            {data.cta.label}
          </Link>

          <button
            type="button"
            aria-label={drawerOpen ? data.mobileCloseLabel : data.mobileMenuLabel}
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-bg-main)] text-[var(--color-heading)] lg:hidden"
          >
            {drawerOpen ? <LuX className="h-6 w-6" /> : <LuMenu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {drawerOpen && (
        <div className="absolute left-0 right-0 top-full z-50 border-t border-[var(--color-border)] bg-[var(--color-card)] px-4 py-4 shadow-lg lg:hidden">
          <nav className="flex flex-col divide-y divide-[var(--color-border)]">
            {data.menu.map((item, idx) => {
              const itemHash = item.href.replace(/^\//, '');
              const isActive = activeHash === itemHash;
              return (
                <Link
                  key={`${item.id}-mobile-${idx}`}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className={`py-3 text-base font-semibold ${
                    isActive ? 'text-[var(--color-primary)]' : 'text-[var(--color-text)]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <Link
            href={data.cta.href}
            onClick={() => setDrawerOpen(false)}
            className={`mt-4 block w-full rounded-md px-5 py-3 text-center text-sm font-semibold transition-colors ${
              isCtaActive
                ? 'bg-[var(--color-accent)] text-[#111c15]'
                : 'bg-[var(--color-primary)] text-white'
            }`}
          >
            {data.cta.label}
          </Link>
        </div>
      )}
    </header>
  );
}
