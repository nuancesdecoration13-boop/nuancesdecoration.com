import { Fragment, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import { ArticleCard, ProjectBlock, RideauxPromoBlock } from '../components/BlogSections';
import { getArticle, type Article, type ArticleBodyBlock, type FaqItem } from '../data/articles';
import { SHOW_BLOG } from '../config';

const SITE_URL = 'https://nuancesdecoration.com';

function renderInline(text: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, index) => {
    const boldMatch = /^\*\*([^*]+)\*\*$/.exec(part);
    if (boldMatch) return <strong key={index} className="font-medium text-[#3D2314]">{boldMatch[1]}</strong>;
    const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      return href.startsWith('/')
        ? <Link key={index} to={href} className="text-[#A0716B] underline underline-offset-[3px] hover:text-[#3D2314] transition-colors">{label}</Link>
        : <a key={index} href={href} className="text-[#A0716B] underline underline-offset-[3px] hover:text-[#3D2314] transition-colors">{label}</a>;
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

function autoLink(text: string): ReactNode {
  const parts = text.split(/\b(rideaux sur mesure|voilages sur mesure|stores sur mesure)\b/g);
  return parts.map((part, index) => {
    if (part === 'rideaux sur mesure') return <Link key={index} to="/realisations/rideaux/" className="text-[#A0716B] underline underline-offset-[3px] hover:text-[#3D2314] transition-colors">{part}</Link>;
    if (part === 'voilages sur mesure') return <Link key={index} to="/realisations/voilages/" className="text-[#A0716B] underline underline-offset-[3px] hover:text-[#3D2314] transition-colors">{part}</Link>;
    if (part === 'stores sur mesure') return <Link key={index} to="/realisations/stores/" className="text-[#A0716B] underline underline-offset-[3px] hover:text-[#3D2314] transition-colors">{part}</Link>;
    return <Fragment key={index}>{part}</Fragment>;
  });
}

function autoLinkMarkdown(text: string): ReactNode {
  const segments = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return segments.map((segment, index) => {
    if (/^\[[^\]]+\]\([^)]+\)$/.test(segment)) return <Fragment key={index}>{renderInline(segment)}</Fragment>;
    return <Fragment key={index}>{autoLink(segment)}</Fragment>;
  });
}

function BodyBlock({ block }: { block: ArticleBodyBlock }) {
  if (block.type === 'h2') return <h2 id={block.id} className="font-['FreeSerif'] font-black text-[26px] text-[var(--moka)] leading-[1.2] mt-16 mb-5 first:mt-0 scroll-mt-40">{renderInline(block.text)}</h2>;
  if (block.type === 'h3') return <h3 className="font-['FreeSerif'] font-black text-[19px] text-[var(--moka)] leading-[1.3] mt-10 mb-3 first:mt-0">{renderInline(block.text)}</h3>;
  if (block.type === 'p') return <p className="font-['MaisonNeue'] font-light text-[15px] text-[var(--moka)] leading-[1.9] mb-6">{autoLinkMarkdown(block.text)}</p>;
  return null;
}

function FaqSection({ items }: { items: FaqItem[] }) {
  return (
    <div id="faq" className="mt-20 scroll-mt-40">
      {items.map((item) => (
        <div key={item.q} className="mb-8 pb-8 border-b border-[#EAD9D5] last:border-b-0 last:pb-0 last:mb-0">
          <h3 className="font-['FreeSerif'] font-black text-[19px] text-[var(--moka)] leading-[1.3] mb-4">{item.q}</h3>
          {item.a.map((paragraph, index) => <p key={index} className="font-['MaisonNeue'] font-light text-[15px] text-[var(--moka)] leading-[1.9] mb-4">{autoLinkMarkdown(paragraph)}</p>)}        </div>
      ))}
    </div>
  );
}

export default function Article() {
  const { articleSlug = '' } = useParams();
  const article = getArticle(articleSlug);

  const relatedArticles = useMemo(
    () => (article ? article.related.map((slug) => getArticle(slug)).filter((relatedArticle): relatedArticle is Article => Boolean(relatedArticle)).slice(0, 3) : []),
    [article],
  );

  if (!article) return <main className="min-h-[50vh] bg-[#F8F4F0] px-6 py-20 text-center"><h1 className="font-['FreeSerif'] font-black text-[44px] text-[var(--moka)] leading-[1.05]">Article introuvable</h1><Link to="/conseils" className="inline-block mt-6 font-['MaisonNeue'] font-bold text-[12px] uppercase tracking-[2.5px] text-[var(--moka)] border-b border-[#A0716B] pb-1 no-underline">TOUS LES CONSEILS</Link></main>;

  const headings = article.blocks.filter((block): block is Extract<ArticleBodyBlock, { type: 'h2' }> => block.type === 'h2');
  const hasFaq = article.faq.length > 0 && article.blocks.some((block) => block.type === 'faq');
  const isStores = article.slug === 'types-de-stores';
  const tocIds = useMemo(() => {
    if (!article) return [];
    const ids = article.blocks.filter((block): block is Extract<ArticleBodyBlock, { type: 'h2' }> => block.type === 'h2').map((heading) => heading.id);
    return article.faq.length > 0 && article.blocks.some((block) => block.type === 'faq') ? [...ids, 'faq'] : ids;
  }, [article]);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    if (tocIds.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );
    tocIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [tocIds]);

  const body = (() => {
    const rendered: ReactNode[] = [];
    let faqDone = false;
    article.blocks.forEach((block, index) => {
      if (block.type === 'faq') {
        if (hasFaq && !faqDone) {
          rendered.push(<FaqSection key={`faq-${index}`} items={article.faq} />);
          faqDone = true;
        }
        return;
      }
      rendered.push(<BodyBlock key={`${block.type}-${index}`} block={block} />);
    });
    return rendered;
  })();

  return (
    <main className="bg-white">
      <Seo title={`${article.seoTitle} — Nuances Décoration`} description={article.metaDescription} path={`/conseils/${article.slug}`} noIndex={!SHOW_BLOG} image={article.heroImage} jsonLd={[
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.metaDescription,
          image: `${SITE_URL}${article.heroImage}`,
          author: { '@type': 'Organization', name: 'Nuances Décoration' },
          publisher: {
            '@type': 'Organization',
            name: 'Nuances Décoration',
            logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo_final.png` },
          },
          datePublished: article.datePublished,
          dateModified: article.dateModified,
          mainEntityOfPage: `${SITE_URL}/conseils/${article.slug}/`,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Conseils', item: `${SITE_URL}/conseils/` },
            { '@type': 'ListItem', position: 3, name: article.title, item: `${SITE_URL}/conseils/${article.slug}/` },
          ],
        },
        ...(article.faq.length > 0 ? [{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: article.faq.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a.join(' ') },
          })),
        }] : []),
      ]} />

      <div className="max-w-4xl mx-auto px-6 pt-10 md:pt-14">
        <nav className="font-['MaisonNeue'] font-bold text-[11px] uppercase tracking-[2.5px] text-[#A0716B] mb-12" aria-label="Fil d’Ariane">
          <Link to="/" className="no-underline text-inherit hover:text-[#A0716B] transition-colors">Accueil</Link>
          <span className="mx-2" aria-hidden="true">›</span>
          <Link to="/conseils" className="no-underline text-inherit hover:text-[#A0716B] transition-colors">Conseils</Link>
          <span className="mx-2" aria-hidden="true">›</span>
          <span>{article.category}</span>
        </nav>
      </div>

      <header className="bg-[#F8F4F0] px-6 pb-40 md:pb-52">
        <div className="max-w-4xl mx-auto text-center">
          <span className="block font-['MaisonNeue'] font-bold text-[11px] uppercase tracking-[2.5px] text-[#A0716B] mb-5">{article.category}</span>
          <h1 className="font-['FreeSerif'] font-black text-[34px] md:text-[44px] text-[var(--moka)] leading-[1.1] mb-6">{article.title}</h1>
          <div className="w-16 h-[3px] bg-[#A0716B] mx-auto mb-8" aria-hidden="true" />
          <p className="font-['MaisonNeue'] font-light text-[14px] text-[var(--warm)] leading-[1.9] max-w-2xl mx-auto mb-6">{article.lead}</p>
          <p className="font-['MaisonNeue'] font-light text-[13px] text-[var(--warm)]">Par {article.authorName}</p>
        </div>
      </header>

      <figure className="max-w-6xl mx-auto px-6 md:px-12 -mt-28 md:-mt-36 mb-14">
        <div className="relative aspect-[16/7] overflow-hidden">
          <img src={article.heroImage} alt={article.heroImageAlt} width={article.heroWidth} height={article.heroHeight} style={{ objectPosition: article.heroPosition }} className="absolute inset-0 w-full h-full object-cover" />
        </div>
        <figcaption className="sr-only">{article.heroImageAlt}</figcaption>
      </figure>

      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[220px_minmax(0,720px)] gap-10 lg:gap-14 justify-center items-start max-w-[1000px] mx-auto">
          <aside className="lg:self-start">
            <nav aria-label="Sommaire de l’article" className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto self-start border-l-2 border-[#A0716B] pl-5 mb-10 lg:mb-0">
              <p className="font-['MaisonNeue'] font-bold text-[12px] uppercase tracking-[2.5px] text-[#A0716B] mb-4">SOMMAIRE</p>
              <div className="space-y-3">
                {headings.map((heading) => (
                  <a key={heading.id} href={`#${heading.id}`} className={`block font-['MaisonNeue'] text-[14px] leading-[1.4] no-underline transition-colors ${activeId === heading.id ? 'text-[var(--moka)] font-normal' : 'text-[var(--warm)] font-light hover:text-[#A0716B]'}`}>{heading.text}</a>
                ))}
                {hasFaq && <a href="#faq" className={`block font-['MaisonNeue'] text-[14px] leading-[1.4] no-underline transition-colors ${activeId === 'faq' ? 'text-[var(--moka)] font-normal' : 'text-[var(--warm)] font-light hover:text-[#A0716B]'}`}>Questions fréquentes</a>}
              </div>
            </nav>
          </aside>

          <article>
            {article.intro.map((paragraph, index) => <p key={`intro-${index}`} className="font-['MaisonNeue'] font-light text-[15px] text-[var(--moka)] leading-[1.9] mb-6">{autoLinkMarkdown(paragraph)}</p>)}
            {body}
            <div className="border-t-2 border-[#3D2314] mt-20 pt-8">
              {article.conclusion.map((paragraph, index) => <p key={`conclusion-${index}`} className="font-['MaisonNeue'] font-light text-[15px] text-[var(--moka)] leading-[1.9] mb-6">{autoLinkMarkdown(paragraph)}</p>)}
            </div>
          </article>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 py-6">
        <RideauxPromoBlock variant={isStores ? 'stores' : 'rideaux'} />
      </div>

      <section className="max-w-6xl mx-auto px-6 md:px-12 py-14 md:py-16">
        <h2 className="font-['FreeSerif'] font-black text-[30px] md:text-[34px] text-[var(--moka)] leading-[1.1] mb-4">À lire aussi</h2>
        <div className="w-12 h-[1px] bg-[var(--primary)] mb-8" aria-hidden="true" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {relatedArticles.map((relatedArticle) => <ArticleCard key={relatedArticle.slug} article={relatedArticle} />)}
        </div>
      </section>

      <section className="bg-[var(--moka)] py-14 px-6 text-center">
        <h2 className="font-['FreeSerif'] font-black text-[26px] text-[var(--linen)] leading-[1.2] mb-8">Tous nos conseils pour vos rideaux et vos stores</h2>
        <Link to="/conseils" className="inline-block font-['MaisonNeue'] font-bold text-[12px] tracking-[2.5px] uppercase text-[var(--linen)] border border-[var(--linen)] py-3 px-6 no-underline transition-colors hover:bg-[var(--linen)] hover:text-[var(--moka)]">TOUS LES CONSEILS</Link>
      </section>

      <ProjectBlock />
    </main>
  );
}
