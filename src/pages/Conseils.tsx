import { useMemo, useState } from 'react';
import Seo from '../components/Seo';
import { ArticleCard, ProjectBlock } from '../components/BlogSections';
import { articles, articleCategories } from '../data/articles';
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

  return (
    <main className="bg-white">
      <Seo title="Les conseils de l'équipe | Nuances Décoration" description="Les conseils de l'atelier pour choisir vos rideaux, stores et supports en toute confiance." path="/conseils/" noIndex={!SHOW_BLOG} jsonLd={{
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
              className={`bg-transparent border-0 p-0 cursor-pointer font-['MaisonNeue'] font-light text-[12px] tracking-[2.5px] uppercase transition-colors ${
                activeCategory === category
                  ? 'text-[var(--moka)] underline underline-offset-[6px] decoration-1'
                  : 'text-[var(--warm)] hover:text-[var(--moka)]'
              }`}
            >
              {CATEGORY_LABELS[category] ?? category}
            </button>
          ))}
        </nav>
      </section>

      <div className="max-w-6xl mx-auto px-6 md:px-12 py-10 md:py-14">
        <section aria-label="Tous les conseils">
          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
              {filteredArticles.map((article) => <ArticleCard key={article.slug} article={article} />)}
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
