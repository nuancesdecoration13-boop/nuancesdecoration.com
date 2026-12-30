import CategoryPage from './CategoryPage';
import { drawSheer, drawWeave } from '../utils/canvasDrawing';
import RealisationsGrid from '../components/RealisationsGrid';
import VoilagesConfigurator from '../components/VoilagesConfigurator';
import { rideauxGallery } from '../data/galleryItems';
import { buildFaqJsonLd } from '../data/faqs';

export default function Voilages() {
  return (
    <CategoryPage
      title="Voilages"
      h1Suffix="sur mesure"
      seoTitle="Voilages sur mesure à Marseille — Nuances Décoration"
      seoDescription="Voilages sur mesure confectionnés dans notre atelier à Marseille. Tissus légers, finitions au choix. Conseil, prise de mesures et pose à domicile."
      description="Nous confectionnons vos voilages sur mesure, dans notre atelier. Tout commence par un rendez-vous, en showroom ou chez vous : nous choisissons ensemble la matière, la transparence, le tombé et les finitions. Nous prenons les mesures, réalisons la confection, puis assurons la pose."
      hideFeatures
      showHeroActions
      features={[
        'Tissus légers et transparents de haute qualité',
        'Filtration optimale de la lumière naturelle',
        'Protection de l\'intimité tout en laissant passer la clarté',
        'Confection adaptée aux grandes hauteurs sous plafond',
        'Finitions soignées et discrètes',
        'Entretien facile et durable',
      ]}
      heroImage={`${import.meta.env.BASE_URL}voilage-cat.jpg`}
      heroDraw={drawSheer}
      galleryDraws={[
        drawSheer,
        (c) => drawWeave(c, '#E8E4DC', '#D8D4CC'),
        drawSheer,
        (c) => drawWeave(c, '#F0ECE4', '#E0DCD4'),
        drawSheer,
        (c) => drawWeave(c, '#E4E0D8', '#D4D0C8'),
      ]}
      extraContent={
        <>
          <VoilagesConfigurator />
          <RealisationsGrid items={rideauxGallery} />
        </>
      }
      faqPageKey="voilages"
      extraJsonLd={buildFaqJsonLd('voilages')}
    />
  );
}
