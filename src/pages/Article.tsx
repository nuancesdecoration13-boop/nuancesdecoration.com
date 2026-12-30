import { Fragment, useMemo, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import { ProjectBlock, ReassuranceStrip, ArticleCard } from '../components/BlogSections';
import { formatArticleDate, getArticle, readingTime, type Article, type ArticleBodyBlock, type FaqItem } from '../data/articles';
import { SHOW_BLOG } from '../config';

function renderInline(text: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, index) => {
    const boldMatch = /^\*\*([^*]+)\*\*$/.exec(part);
    if (boldMatch) return <strong key={index} className="font-bold text-[var(--moka)]">{boldMatch[1]}</strong>;
    const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      return href.startsWith('/')
        ? <Link key={index} to={href} className="text-[var(--moka)] underline underline-offset-[3px] decoration-[var(--primary)]">{label}</Link>
        : <a key={index} href={href} className="text-[var(--moka)] underline underline-offset-[3px] decoration-[var(--primary)]">{label}</a>;
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

function BodyBlock({ block }: { block: ArticleBodyBlock }) {
  if (block.type === 'h2') return <h2 id={block.id} className="font-['FreeSerif'] font-black text-[28px] md:text-[34px] text-[var(--moka)] leading-[1.1] mt-10 mb-4 scroll-mt-32">{renderInline(block.text)}</h2>;
  if (block.type === 'h3') return <h3 className="font-['FreeSerif'] font-bold text-[21px] md:text-[24px] text-[var(--moka)] leading-[1.2] mt-7 mb-3">{renderInline(block.text)}</h3>;
  if (block.type === 'p') return <p className="font-['MaisonNeue'] font-light text-[15px] text-[var(--charcoal)] leading-[1.8] mb-5">{renderInline(block.text)}</p>;
  return null;
}

function FaqSection({ items }: { items: FaqItem[] }) {
  return (
    <div className="mt-10">
      <h2 className="font-['FreeSerif'] font-black text-[28px] md:text-[34px] text-[var(--moka)] leading-[1.1] mb-4">Questions fréquentes</h2>
      {items.map((item) => (
        <div key={item.q} className="mb-5">
          <h3 className="font-['FreeSerif'] font-bold text-[21px] md:text-[24px] text-[var(--moka)] leading-[1.2] mb-2">{item.q}</h3>
          {item.a.map((paragraph, index) => <p key={index} className="font-['MaisonNeue'] font-light text-[15px] text-[var(--charcoal)] leading-[1.8] mb-3">{renderInline(paragraph)}</p>)}
        </div>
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

  if (!article) return <div className="min-h-[50vh] bg-[var(--linen)] px-6 py-20 text-center"><h1 className="font-['FreeSerif'] text-4xl text-[var(--moka)]">Article introuvable</h1><Link to="/conseils" className="inline-block mt-6 font-['MaisonNeue'] font-bold text-[10px] tracking-[2px] uppercase text-[var(--moka)] border-b border-[var(--primary)] pb-1 no-underline">TOUS LES CONSEILS</Link></div>;

  const headings = article.blocks.filter((block): block is Extract<ArticleBodyBlock, { type: 'h2' }> => block.type === 'h2');

  const body = (() => {
    const rendered: ReactNode[] = [];
    let faqDone = false;
    article.blocks.forEach((block, index) => {
      if (block.type === 'faq') {
        if (article.faq.length > 0 && !faqDone) {
          rendered.push(<FaqSection key={`faq-${index}`} items={article.faq} />);
          faqDone = true;
        }
        return;
      }
      rendered.push(<BodyBlock key={`${block.type}-${index}`} block={block} />);
    });
    return rendered;
  })();

  const dateLine = formatArticleDate(article.datePublished) + (article.dateModified !== article.datePublished ? ` · mis à jour le ${formatArticleDate(article.dateModified)}` : '');

  return <div className="bg-[var(--linen)]"><Seo title={`${article.seoTitle} — Nuances Décoration`} description={article.metaDescription} path={`/conseils/${article.slug}`} noIndex={!SHOW_BLOG} image={article.heroImage} />
    <div className="max-w-6xl mx-auto px-6 md:px-12 py-8 md:py-12"><nav className="font-['MaisonNeue'] text-[10px] text-[var(--primary)] mb-12" aria-label="Fil d’Ariane"><Link to="/" className="no-underline text-inherit">Accueil</Link><span className="mx-2">/</span><Link to="/conseils" className="no-underline text-inherit">Conseils</Link><span className="mx-2">/</span><span className="text-[var(--moka)]">{article.category}</span></nav>
      <header className="text-center max-w-4xl mx-auto mb-12"><p className="font-['MaisonNeue'] font-bold text-[9px] tracking-[3px] uppercase text-[var(--primary)] mb-5">{article.category}</p><h1 className="font-['FreeSerif'] font-black text-[38px] md:text-[56px] text-[var(--moka)] leading-[1.02] mb-6">{article.title}</h1><p className="font-['MaisonNeue'] font-light text-[16px] text-[var(--charcoal)] leading-[1.7] max-w-2xl mx-auto mb-5">{article.lead}</p><p className="font-['MaisonNeue'] text-[11px] text-[var(--primary)]">Par {article.authorName} <span className="mx-2">·</span> {dateLine} <span className="mx-2">·</span> {readingTime(article)}</p></header>
      <figure className="mb-12"><div className="relative aspect-[16/7] overflow-hidden"><img src={article.heroImage} alt={article.heroImageAlt} width={article.heroWidth} height={article.heroHeight} className="absolute inset-0 w-full h-full object-cover" /></div></figure>
      <div className="grid grid-cols-1 lg:grid-cols-[205px_1fr] gap-10 lg:gap-14 max-w-5xl mx-auto"><aside className="hidden lg:block"><div className="sticky top-32 border-t-2 border-[var(--primary)] pt-4"><p className="font-['MaisonNeue'] font-bold text-[9px] tracking-[2px] uppercase text-[var(--moka)] mb-5">DANS CET ARTICLE</p><nav className="space-y-3">{headings.map((heading, index) => <a key={heading.id} href={`#${heading.id}`} className={`block font-['MaisonNeue'] text-[11px] leading-[1.35] no-underline ${index === 0 ? 'font-bold text-[var(--moka)]' : 'text-[var(--primary)] hover:text-[var(--moka)]'}`}>{heading.text}</a>)}</nav></div></aside><article>{article.intro.map((paragraph, index) => <p key={`intro-${index}`} className="font-['MaisonNeue'] font-light text-[15px] text-[var(--charcoal)] leading-[1.8] mb-5">{renderInline(paragraph)}</p>)}{body}{article.conclusion.map((paragraph, index) => <p key={`conclusion-${index}`} className="font-['MaisonNeue'] font-light text-[15px] text-[var(--charcoal)] leading-[1.8] mb-5">{renderInline(paragraph)}</p>)}</article></div>
    </div>
    <section className="max-w-6xl mx-auto px-6 md:px-12 py-14 md:py-20"><div className="flex items-baseline justify-between mb-8"><h2 className="font-['FreeSerif'] font-black text-[34px] text-[var(--moka)]">À lire aussi</h2><Link to="/conseils" className="font-['MaisonNeue'] font-bold text-[10px] tracking-[2px] uppercase text-[var(--moka)] border-b border-[var(--primary)] pb-1 no-underline">TOUS LES CONSEILS</Link></div><div className="grid grid-cols-1 md:grid-cols-3 gap-8">{relatedArticles.map((relatedArticle) => <ArticleCard key={relatedArticle.slug} article={relatedArticle} />)}</div></section>
    <ProjectBlock />
    <ReassuranceStrip />
  </div>;
}
