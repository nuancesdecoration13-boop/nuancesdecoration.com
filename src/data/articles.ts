import rawData from './articles-nuances.json';

export type ArticleBodyBlock =
  | { type: 'h2'; id: string; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'faq' };

export interface FaqItem {
  q: string;
  a: string[];
}

export interface Article {
  slug: string;
  url: string;
  seoTitle: string;
  metaDescription: string;
  title: string;
  category: string;
  mainKeyword: string;
  secondaryKeywords: string;
  heroImage: string;
  heroImageAlt: string;
  authorName: string;
  datePublished: string;
  dateModified: string;
  related: string[];
  lead: string;
  intro: string[];
  blocks: ArticleBodyBlock[];
  faq: FaqItem[];
  conclusion: string[];
}

const image = (name: string) => `${import.meta.env.BASE_URL}${name}`;

type RawBlock = { type: string; id?: string; text?: string };
type RawArticle = {
  slug: string;
  url: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  category: string;
  mainKeyword: string;
  secondaryKeywords: string;
  heroImageAlt: string;
  authorName: string;
  datePublished: string;
  dateModified: string;
  related: string[];
  lead: string;
  intro: string[];
  blocks: RawBlock[];
  faq: { q: string; a: string[] }[];
  conclusion: string[];
};

// Photos d'en-tête choisies parmi les images déjà présentes dans le projet,
// selon le texte alternatif (heroImageAlt) de chaque article.
const HERO_IMAGES: Record<string, string> = {
  'tetes-de-rideaux': 'naunces-177.jpg',
  'types-de-stores': 'config-store-bateau.jpg',
  'doublure-rideau': 'naunces-200.jpg',
  'tringle-ou-rail-rideaux': 'A06E76D1-D8ED-442E-B697-76A033053A7F.JPG',
  'longueur-rideaux-tombe': 'header-rideaux.jpg',
};

const rawArticles = (rawData as { articles: RawArticle[] }).articles;

export const articles: Article[] = rawArticles.map((raw) => ({
  slug: raw.slug,
  url: raw.url,
  seoTitle: raw.seoTitle,
  metaDescription: raw.metaDescription,
  title: raw.h1,
  category: raw.category,
  mainKeyword: raw.mainKeyword,
  secondaryKeywords: raw.secondaryKeywords,
  heroImage: image(HERO_IMAGES[raw.slug] ?? 'header-rideaux.jpg'),
  heroImageAlt: raw.heroImageAlt,
  authorName: raw.authorName,
  datePublished: raw.datePublished,
  dateModified: raw.dateModified,
  related: raw.related,
  lead: raw.lead,
  intro: raw.intro,
  blocks: raw.blocks.map((block) => {
    if (block.type === 'h2') return { type: 'h2' as const, id: block.id ?? '', text: block.text ?? '' };
    if (block.type === 'h3') return { type: 'h3' as const, text: block.text ?? '' };
    if (block.type === 'faq') return { type: 'faq' as const };
    return { type: 'p' as const, text: block.text ?? '' };
  }),
  faq: raw.faq,
  conclusion: raw.conclusion,
}));

export const articleCategories = ['Tout', ...Array.from(new Set(articles.map((article) => article.category)))];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function formatArticleDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function readingTime(article: Article) {
  const texts = [
    article.lead,
    ...article.intro,
    ...article.blocks.map((block) => ('text' in block ? block.text : '')),
    ...article.faq.flatMap((item) => [item.q, ...item.a]),
    ...article.conclusion,
  ];
  const words = texts.join(' ').split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min de lecture`;
}
