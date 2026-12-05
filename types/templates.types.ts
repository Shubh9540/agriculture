export interface HeaderMenuItem {
  id: string;
  label: string;
  href: string;
}

export interface AgricultureHeader2 {
  logo: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  menu: HeaderMenuItem[];
  cta: {
    label: string;
    href: string;
  };
  mobileMenuLabel: string;
  mobileCloseLabel: string;
}

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  tag: string;
}

export interface AgricultureHero2 {
  badge: string;
  title: string;
  titleAccent: string;
  description: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  slides: HeroSlide[];
}

export interface AboutPillar {
  id: string;
  title: string;
  description: string;
  icon: 'leaf' | 'droplet' | 'sun' | 'shield';
}

export interface AgricultureAboutUs2 {
  eyebrow: string;
  title: string;
  description: string;
  secondaryDescription: string;
  image: string;
  imageAlt: string;
  pillars: AboutPillar[];
}

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  metric: string;
}

export interface AgricultureServices2 {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  prevLabel: string;
  nextLabel: string;
  items: ServiceItem[];
}

export interface WhyChooseUsFeature {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface AgricultureWhyChooseUs2 {
  eyebrow: string;
  title: string;
  description: string;
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  collageStat: {
    value: string;
    label: string;
  };
  features: WhyChooseUsFeature[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  farm: string;
  region: string;
  avatar: string;
  rating: number;
}

export interface AgricultureTestimonials2 {
  eyebrow: string;
  title: string;
  prevLabel: string;
  nextLabel: string;
  items: TestimonialItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface AgricultureFaq2 {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  items: FaqItem[];
}

export interface ContactInfoRow {
  id: string;
  label: string;
  value: string;
  href: string;
  type: 'phone' | 'email' | 'address';
}

export interface AgricultureContact2 {
  eyebrow: string;
  title: string;
  description: string;
  hoursLabel: string;
  hoursValue: string;
  infoRows: ContactInfoRow[];
  form: {
    heading: string;
    subheading: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    acreageLabel: string;
    acreagePlaceholder: string;
    serviceLabel: string;
    serviceOptions: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    successTitle: string;
    successMessage: string;
    resetLabel: string;
  };
}

export interface FooterLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface FooterData {
  logo: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  summary: string;
  quickLinksTitle: string;
  quickLinks: FooterLinkItem[];
  usefulLinksTitle: string;
  usefulLinks: FooterLinkItem[];
  contactTitle: string;
  phoneValue: string;
  phoneHref: string;
  emailValue: string;
  emailHref: string;
  addressValue: string;
  copyrightText: string;
  poweredByPrefix: string;
  poweredByLabel: string;
  poweredByUrl: string;
}

export interface PageComponentRef {
  key: string;
  component: string;
}

export interface AgricultureTemplateData {
  common: {
    theme: {
      fontFamily: string;
      displayFontFamily: string;
      brandName: string;
    };
    Footer: FooterData;
  };
  categories: {
    Agriculture: {
      sections: {
        Header: {
          variants: {
            AgricultureHeader2: AgricultureHeader2;
          };
        };
        Hero: {
          variants: {
            AgricultureHero2: AgricultureHero2;
          };
        };
        AboutUs: {
          variants: {
            AgricultureAboutUs2: AgricultureAboutUs2;
          };
        };
        Services: {
          variants: {
            AgricultureServices2: AgricultureServices2;
          };
        };
        WhyChooseUs: {
          variants: {
            AgricultureWhyChooseUs2: AgricultureWhyChooseUs2;
          };
        };
        Testimonials: {
          variants: {
            AgricultureTestimonials2: AgricultureTestimonials2;
          };
        };
        Faq: {
          variants: {
            AgricultureFaq2: AgricultureFaq2;
          };
        };
        Contact: {
          variants: {
            AgricultureContact2: AgricultureContact2;
          };
        };
      };
    };
  };
  pages: {
    home: {
      components: PageComponentRef[];
    };
  };
}
