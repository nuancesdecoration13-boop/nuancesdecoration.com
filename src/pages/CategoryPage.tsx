import { Link, useLocation } from 'react-router-dom';
import CanvasImage from '../components/CanvasImage';
import Seo from '../components/Seo';
import CategoryDiscoverySection, { DiscoveryCard } from '../components/CategoryDiscoverySection';
import { ProjectBlock, ReassuranceStrip } from '../components/BlogSections';
import FaqSection from '../components/FaqSection';

interface CategoryPageProps {
  title: string;
  subtitle?: string;
  subtitleClassName?: string;
  description: string;
  features: string[];
  heroDraw: (canvas: HTMLCanvasElement) => void;
  heroImage?: string;
  heroAlt?: string;
  heroObjectPosition?: string;
  galleryDraws?: Array<(canvas: HTMLCanvasElement) => void>;
  hideFeatures?: boolean;
  showHeroActions?: boolean;
  heroActions?: React.ReactNode;
  discoveryTitle?: string;
  discoveryCards?: DiscoveryCard[];
  extraContent?: React.ReactNode;
  showProjectSections?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  h1Suffix?: string;
  faqPageKey?: string;
  extraJsonLd?: object;
}

function truncateAtSentence(text: string, max: number): string {
  if (text.length <= max) return text;
  const slice = text.slice(0, max);
  const lastStop = Math.max(slice.lastIndexOf('.'), slice.lastIndexOf('!'), slice.lastIndexOf('?'));
  if (lastStop > max * 0.5) return slice.slice(0, lastStop + 1).trim();
  const lastSpace = slice.lastIndexOf(' ');
  return slice.slice(0, lastSpace > 0 ? lastSpace : max).trim();
}

export default function CategoryPage({
  title,
  subtitle,
  subtitleClassName,
  description,
  features,
  heroDraw,
  heroImage,
  heroAlt,
  heroObjectPosition,
  hideFeatures = false,
  showHeroActions = false,
  heroActions,
  discoveryTitle,
  discoveryCards,
  extraContent,
  showProjectSections = true,
  seoTitle,
  seoDescription,
  h1Suffix,
  faqPageKey,
  extraJsonLd,
}: CategoryPageProps) {
  const { pathname } = useLocation();
  const finalSeoTitle = seoTitle ?? `${title} sur mesure — Nuances Décoration`;
  const finalSeoDescription = seoDescription ?? truncateAtSentence(description, 155);

  return (
    <>
    <Seo title={finalSeoTitle} description={finalSeoDescription} path={pathname} jsonLd={extraJsonLd} />
    <div className="min-h-screen">
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[60vh] bg-[var(--grege-p)]">
        <div className="flex flex-col justify-center px-8 py-16 md:px-16 md:py-20 order-2 md:order-1">
          {subtitle && (
            <span className={`font-['MaisonNeue'] font-thin ${subtitleClassName ?? 'text-[10px]'} tracking-[4px] uppercase text-[var(--primary)] mb-5 block`}>
              {subtitle}
            </span>
          )}
          <h1 className="font-['FreeSerif'] font-black text-[44px] md:text-[60px] text-[var(--moka)] leading-[1.05] mb-0">
            {title}
            {h1Suffix && (
              <span className="block font-['MaisonNeue'] font-light text-[10px] md:text-[14px] leading-[1.2] text-[#A0716B] uppercase tracking-[0.5em] mt-2 md:mt-3">{h1Suffix}</span>
            )}
          </h1>
          <div className="w-[120px] h-[3px] bg-[#A0716B] mt-8 mb-8"></div>
          <p className="font-['MaisonNeue'] font-light text-[14px] text-[var(--warm)] leading-[1.9] max-w-md">
            {description}
          </p>
          {heroActions ?? (showHeroActions && (
            <div className="mt-8 flex flex-col sm:flex-row gap-3 items-stretch sm:items-start">
              <Link
                to="/contact"
                className="inline-block w-full sm:w-auto text-center font-['MaisonNeue'] font-bold text-[12px] tracking-[2.5px] uppercase text-[var(--linen)] bg-[var(--moka)] border-none py-3 px-6 cursor-pointer no-underline transition-colors hover:bg-[var(--charcoal)]"
              >
                PRENDRE RENDEZ-VOUS
              </Link>
              <Link
                to="/contact"
                className="inline-block w-full sm:w-auto text-center font-['MaisonNeue'] font-bold text-[12px] tracking-[2.5px] uppercase text-[var(--moka)] bg-transparent border border-[var(--moka)] py-3 px-6 cursor-pointer no-underline transition-colors hover:bg-[var(--moka)] hover:text-[var(--linen)]"
              >
                NOUS CONTACTER
              </Link>
            </div>
          ))}
        </div>
        <div className="relative overflow-hidden aspect-[4/3] md:aspect-auto order-1 md:order-2">
          {heroImage ? (
            <img
                src={heroImage}
                alt={heroAlt ?? title}
                className="absolute inset-0 w-full h-full object-cover"
                style={heroObjectPosition ? { objectPosition: heroObjectPosition } : undefined}
              />
          ) : (
            <CanvasImage draw={heroDraw} className="absolute inset-0 w-full h-full block" />
          )}
        </div>
      </section>

      {!hideFeatures && (
        <section className="px-8 md:px-12 pt-8 pb-16 md:pt-10 md:pb-20 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="font-['FreeSerif'] font-black text-[40px] text-[var(--moka)] leading-[1.1] mb-4">
                Nos prestations
              </h3>
              <div className="w-12 h-[1px] bg-[var(--primary)] mx-auto"></div>
            </div>
            <div className="flex flex-col md:flex-row gap-12 md:gap-16 items-start">
              <div className="flex-1">
                <ul className="space-y-4">
                  {features.map((feature, i) => (
                    <li
                      key={i}
                      className="font-['MaisonNeue'] font-light text-[14px] text-[var(--warm)] leading-[1.7] flex items-start gap-3"
                    >
                      <span className="text-[var(--primary)] mt-1">•</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex-none md:w-64 flex flex-col gap-4 md:pt-10">
                <Link
                  to="/contact"
                  className="text-center font-['MaisonNeue'] font-bold text-[10px] tracking-[3px] uppercase bg-[var(--moka)] text-[var(--linen)] py-4 px-8 no-underline transition-colors hover:bg-[var(--charcoal)]"
                >
                  Prendre rendez-vous
                </Link>
                <Link
                  to="/contact"
                  className="text-center font-['MaisonNeue'] font-light text-[10px] tracking-[3px] uppercase border border-[var(--moka)] text-[var(--moka)] py-4 px-8 no-underline transition-colors hover:bg-[var(--moka)] hover:text-[var(--linen)]"
                >
                  Nous contacter
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {discoveryTitle && discoveryCards && (
        <CategoryDiscoverySection title={discoveryTitle} cards={discoveryCards} />
      )}

      {extraContent}

      {showProjectSections && (
        <>
          <ProjectBlock />
          <ReassuranceStrip />
        </>
      )}

      {faqPageKey && <FaqSection pageKey={faqPageKey} />}
    </div>
    </>
  );
}
