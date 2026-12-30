import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { ArticleCard, ProjectBlock } from '../components/BlogSections';
import { articles, articleCategories, type Article } from '../data/articles';
import { SHOW_BLOG } from '../config';

const CATEGORY_LABELS: Record<string, string> = {
  'Tout': 'Tous les conseils',
  'Rideaux': 'Rideaux',
  'Stores': 'Stores',
};

export default function Conseils() {
  const [activeCategory, setActiveCategory] = useState<(typeof articleCategories)[number]>('Tout');
  const filteredArticles = useMemo(
    () => activeCategory === 'Tout' ? articles : articles.filter((article) => article.category === activeCategory),
    [activeCategory],
  );
  const featuredArticle: Article | undefined = activeCategory === 'Tout' ? filteredArticles[0] : undefined;
  const gridArticles = featuredArticle ? filteredArticles.slice(1) : filteredArticles;

  return (
    <main className="bg-white">
      <Seo title="Les conseils de l'équipe | Nuances Décoration" description="Les conseils de l'atelier pour choisir vos rideaux, stores et supports en toute confiance." path="/conseils" noIndex={!SHOW_BLOG} jsonLd={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://nuancesdecoration.com/' },
          { '@type': 'ListItem', position: 2, name: 'Conseils', item: 'https://nuancesdecoration.com/conseils/' },
        ],
      }} />

      <section className="bg-[#F8F4F0] px-6 pt-14 pb-10 md:pt-20 md:pb-12 text-center">
        <h1 className="font-['FreeSerif'] font-black text-[44px] md:text-[60px] text-[var(--moka)] leading-[1.05]">Les conseils de l’équipe</h1>
        <div className="w-16 h-[3px] bg-[#A0716B] mx-auto mt-6 mb-8" aria-hidden="true" />
        <nav className="flex justify-center gap-8 md:gap-10 flex-wrap" aria-label="Filtrer les articles">
          {articleCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`bg-transparent border-0 p-0 pb-2 cursor-pointer font-['MaisonNeue'] font-bold text-[12px] tracking-[2.5px] uppercase transition-colors ${
                activeCategory === category
                  ? 'text-[var(--moka)] border-b-2 border-[var(--moka)]'
                  : 'text-[var(--warm)] border-b-2 border-transparent hover:text-[var(--moka)]'
              }`}
            >
              {CATEGORY_LABELS[category] ?? category}
            </button>
          ))}
        </nav>
      </section>

      <div className="max-w-6xl mx-auto px-6 md:px-12 py-10 md:py-14">
        {featuredArticle && (
          <section aria-label="Article à la une" className="bg-[#F8F4F0] mb-12 md:mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 items-center">
              <Link to={`/conseils/${featuredArticle.slug}`} className="relative block overflow-hidden aspect-[3/2] md:aspect-auto md:h-full group" aria-label={featuredArticle.title}>
                <img
                  src={featuredArticle.heroCard}
                  alt={featuredArticle.heroImageAlt}
                  width={featuredArticle.cardWidth}
                  height={featuredArticle.cardHeight}
                  style={featuredArticle.slug === 'longueur-rideaux-tombe' ? { objectPosition: 'center bottom' } : undefined}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <div className="p-8 md:p-12 text-center md:text-left">
                <span className="block font-['MaisonNeue'] font-bold text-[11px] uppercase tracking-[2.5px] text-[#A0716B] mb-4">{featuredArticle.category}</span>
                <h2 className="font-['FreeSerif'] font-black text-[26px] text-[var(--moka)] leading-[1.25] mb-5">
                  <Link to={`/conseils/${featuredArticle.slug}`} className="no-underline text-inherit hover:text-[#A0716B] transition-colors">{featuredArticle.title}</Link>
                </h2>
                <p className="font-['MaisonNeue'] font-light text-[14px] text-[var(--warm)] leading-[1.9] mb-6">{featuredArticle.lead}</p>
                <Link to={`/conseils/${featuredArticle.slug}`} className="inline-block font-['MaisonNeue'] font-bold text-[12px] uppercase tracking-[2.5px] text-[var(--moka)] border-b border-[#A0716B] pb-1 no-underline hover:text-[#A0716B] transition-colors">LIRE L'ARTICLE</Link>
              </div>
            </div>
          </section>
        )}

        <section aria-label="Tous les conseils">
          {gridArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
              {gridArticles.map((article) => <ArticleCard key={article.slug} article={article} />)}
            </div>
          ) : (
            <p className="font-['MaisonNeue'] font-light text-[14px] text-[var(--warm)] leading-[1.9] py-8 text-center">Aucun article dans cette rubrique pour le moment.</p>
          )}
        </section>
      </div>

      <ProjectBlock />
    </main>
  );
}
