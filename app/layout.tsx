import type { Metadata } from 'next';
import type { CSSProperties, ReactNode } from 'react';
import rawData from '@/data/templates.json';
import { AgricultureTemplateData } from '@/types/templates.types';
import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'VerdantHarvest — Precision Regenerative Agriculture & AgriTech',
  description:
    'Sustainable precision agriculture, living soil science, automated micro-irrigation, and harvest supply chain solutions for modern growers.',
  icons: {
    icon: '/main logo/header logo.webp',
  },
};

function buildGoogleFontsUrl(bodyFont: string, displayFont: string): string {
  const body = encodeURIComponent(bodyFont);
  const display = encodeURIComponent(displayFont);
  return `https://fonts.googleapis.com/css2?family=${display}:opsz,wght@9..144,500;9..144,600;9..144,700&family=${body}:wght@400;500;600;700&display=swap`;
}

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const data = rawData as AgricultureTemplateData;
  const sections = data.categories.Agriculture.sections;
  const bodyFont = data.common.theme.fontFamily;
  const displayFont = data.common.theme.displayFontFamily;
  const googleFontsHref = buildGoogleFontsUrl(bodyFont, displayFont);

  const fontStyle = {
    '--font-site': `'${bodyFont}', system-ui, sans-serif`,
    '--font-display-site': `'${displayFont}', Georgia, serif`,
    fontFamily: `'${bodyFont}', system-ui, sans-serif`,
  } as CSSProperties;

  return (
    <html lang="en" className="scroll-smooth overflow-x-clip w-full relative">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={googleFontsHref} />
      </head>
      <body style={fontStyle} className="antialiased overflow-x-clip w-full relative">
        <Header data={sections.Header.variants.AgricultureHeader2} />
        {children}
        <Footer data={data.common.Footer} />
      </body>
    </html>
  );
}
