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
  heroCard: string;
  heroWidth: number;
  heroHeight: number;
  cardWidth: number;
  cardHeight: number;
  heroPosition: string;
  cardPosition: string;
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
// Copies allégées (WebP) générées dans public/images/blog/ : 1600 px pour
// l'en-tête d'article, 800 px pour les cartes.
const BLOG_IMAGES: Record<string, { hero: string; card: string; heroWidth: number; heroHeight: number; cardWidth: number; cardHeight: number; heroPosition?: string; cardPosition?: string }> = {
  'tetes-de-rideaux': { hero: 'tetes-rideaux-anneaux-pinces.jpg', card: 'tetes-rideaux-anneaux-pinces-carte.jpg', heroWidth: 1600, heroHeight: 1600, cardWidth: 800, cardHeight: 800, heroPosition: 'center 62%', cardPosition: 'center 55%' },
  'types-de-stores': { hero: 'images/blog/types-de-stores-1600.webp', card: 'images/blog/types-de-stores-800.webp', heroWidth: 1067, heroHeight: 1600, cardWidth: 800, cardHeight: 1200 },
  'doublure-rideau': { hero: 'images/blog/doublure-rideau-1600.webp', card: 'images/blog/doublure-rideau-800.webp', heroWidth: 875, heroHeight: 1313, cardWidth: 800, cardHeight: 1200 },
  'tringle-ou-rail-rideaux': { hero: 'tringle-ou-rail-rideaux.jpg', card: 'tringle-ou-rail-rideaux-carte.jpg', heroWidth: 1080, heroHeight: 1350, cardWidth: 800, cardHeight: 1000, heroPosition: 'center top', cardPosition: 'center top' },
  'longueur-rideaux-tombe': { hero: 'longueur-rideaux-mesure.jpg', card: 'longueur-rideaux-mesure-carte.jpg', heroWidth: 1600, heroHeight: 2400, cardWidth: 800, cardHeight: 1200 },
};

const rawArticles = (rawData as { articles: RawArticle[] }).articles;
const fallbackImages = BLOG_IMAGES['longueur-rideaux-tombe'];

export const articles: Article[] = rawArticles.map((raw) => {
  const imgs = BLOG_IMAGES[raw.slug] ?? fallbackImages;
  return {
    slug: raw.slug,
    url: raw.url,
    seoTitle: raw.seoTitle,
    metaDescription: raw.metaDescription,
    title: raw.h1,
    category: raw.category,
    mainKeyword: raw.mainKeyword,
    secondaryKeywords: raw.secondaryKeywords,
    heroImage: image(imgs.hero),
    heroImageAlt: raw.heroImageAlt,
    heroCard: image(imgs.card),
    heroWidth: imgs.heroWidth,
    heroHeight: imgs.heroHeight,
    cardWidth: imgs.cardWidth,
    cardHeight: imgs.cardHeight,
    heroPosition: imgs.heroPosition ?? 'center',
    cardPosition: imgs.cardPosition ?? 'center',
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
  };
});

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
