import Image from 'next/image';
import Link from 'next/link';
import { LuMail, LuMapPin, LuPhone } from 'react-icons/lu';
import { FooterData } from '@/types/templates.types';

interface FooterProps {
  data: FooterData;
}

export function Footer({ data }: FooterProps) {
  return (
    <footer className="w-full overflow-hidden border-t-4 border-[var(--color-accent)] bg-[var(--color-primary-deep)] text-white">
      <div className="mx-auto max-w-[1280px] px-4 py-12 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link href="/#hero" className="inline-block">
              <Image
                src={data.logo.src}
                alt={data.logo.alt}
                width={data.logo.width}
                height={data.logo.height}
                unoptimized
                className="h-12 w-auto object-contain sm:h-14"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#c6d8cc]">
              {data.summary}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-bold text-white">
              {data.quickLinksTitle}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {data.quickLinks.map((link, idx) => (
                <li key={`${link.id}-${idx}`}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#c6d8cc] transition-colors hover:text-[#e8b468]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-bold text-white">
              {data.usefulLinksTitle}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {data.usefulLinks.map((link, idx) => (
                <li key={`${link.id}-${idx}`}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#c6d8cc] transition-colors hover:text-[#e8b468]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-bold text-white">
              {data.contactTitle}
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-[#c6d8cc]">
              <li>
                <a
                  href={data.phoneHref}
                  className="flex items-center gap-3 transition-colors hover:text-[#e8b468]"
                >
                  <LuPhone className="h-5 w-5 shrink-0 text-[var(--color-accent)]" />
                  <span className="font-medium text-white">{data.phoneValue}</span>
                </a>
              </li>
              <li>
                <a
                  href={data.emailHref}
                  className="flex items-center gap-3 transition-colors hover:text-[#e8b468]"
                >
                  <LuMail className="h-5 w-5 shrink-0 text-[var(--color-accent)]" />
                  <span className="font-medium text-white">{data.emailValue}</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <LuMapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent)]" />
                <span className="font-medium text-white">{data.addressValue}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[#1e3b2b] pt-6 text-center text-xs text-[#a5bfb0] sm:text-left">
          <p>
            {data.copyrightText} {data.poweredByPrefix}{' '}
            <a
              href={data.poweredByUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#e8b468] underline-offset-4 hover:underline"
            >
              {data.poweredByLabel}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
