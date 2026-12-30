import { Link } from 'react-router-dom';
import CategoryPage from './CategoryPage';
import { drawFolds, drawWeave } from '../utils/canvasDrawing';
import RealisationsGrid from '../components/RealisationsGrid';
import RideauxConfigurator from '../components/RideauxConfigurator';
import { rideauxGallery } from '../data/galleryItems';
import { buildFaqJsonLd } from '../data/faqs';

export default function Rideaux() {
  return (
    <CategoryPage
      title="Rideaux"
      h1Suffix="sur mesure"
      seoTitle="Rideaux sur mesure à Marseille — Nuances Décoration"
      seoDescription="Rideaux sur mesure confectionnés dans notre atelier à Marseille. Lin, velours, doublures occultantes ou thermiques. Conseil, mesures et pose à domicile."
      description="Nous confectionnons vos rideaux sur mesure, dans notre atelier. Tout commence par un rendez-vous, en showroom ou chez vous : nous choisissons ensemble le tissu, le tombé, les finitions et la doublure, thermique ou occultante. Nous prenons les mesures, réalisons la confection, puis assurons la pose."
      features={[
        'Confection sur mesure adaptée à vos dimensions',
        'Large choix de tissus haute qualité et matières nobles',
        'Conseils personnalisés pour le style et les finitions',
        'Doublures thermiques et occultantes disponibles',
        'Pose professionnelle et installation complète',
        'Service de retouches et d\'entretien',
      ]}
      heroDraw={(c) => drawFolds(c, '#C0A890', '#D8C8B4', '#A89070', 8)}
      heroImage={`${import.meta.env.BASE_URL}rideaux-hero.jpg`}
      hideFeatures
      heroActions={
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
      }
      galleryDraws={[
        (c) => drawFolds(c, '#C8B4A0', '#D8C8B4', '#A89078', 6),
        (c) => drawFolds(c, '#B8A090', '#CCBCAC', '#988078', 7),
        (c) => drawWeave(c, '#C0A890', '#A08870'),
        (c) => drawFolds(c, '#D0C4B4', '#E0D8CC', '#B0A090', 5),
        (c) => drawFolds(c, '#A89888', '#C0B0A0', '#887868', 6),
        (c) => drawWeave(c, '#B0A090', '#907060'),
      ]}
      extraContent={
        <div>
          <RideauxConfigurator />
          <RealisationsGrid items={rideauxGallery} />
        </div>
      }
      faqPageKey="rideaux"
      extraJsonLd={buildFaqJsonLd('rideaux')}
    />
  );
}
