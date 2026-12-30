import rawData from './faqs-nuances.json';

export interface FaqItem {
  q: string;
  a: string[];
}

export interface FaqPageData {
  key: string;
  label: string;
  url: string;
  title: string;
  qs: FaqItem[];
}

const raw = rawData as {
  sectionLabel: string;
  contactLabel: string;
  contactUrl: string;
  pages: FaqPageData[];
};

export const faqSectionLabel = raw.sectionLabel;
export const faqContactLabel = raw.contactLabel;
export const faqContactUrl = raw.contactUrl;

export function getFaqPage(pageKey: string): FaqPageData | undefined {
  return raw.pages.find((page) => page.key === pageKey);
}

export function buildFaqJsonLd(pageKey: string): object | undefined {
  const page = getFaqPage(pageKey);
  if (!page) return undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.qs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a.join(' ') },
    })),
  };
}
