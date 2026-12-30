import CategoryPage from './CategoryPage';
import { drawNautical, drawWeave } from '../utils/canvasDrawing';
import RealisationsGrid from '../components/RealisationsGrid';
import { outdoorGallery } from '../data/galleryItems';
import BanquettesConfigurator from '../components/BanquettesConfigurator';
import { buildFaqJsonLd } from '../data/faqs';

export default function BanquettesExterieurSurMesure() {
  return (
    <CategoryPage
      title="Banquettes d'extérieur"
      h1Suffix="sur mesure"
      seoTitle="Banquettes d'extérieur sur mesure à Marseille — Nuances Décoration"
      seoDescription="Banquettes, coussins, bains de soleil et transats d'extérieur sur mesure, en tissus d'extérieur. Confection dans notre atelier à Marseille."
      description="Nous confectionnons sur mesure vos banquettes, coussins, bains de soleil et transats d’extérieur, au sein de notre atelier à Marseille. Prenez rendez-vous pour découvrir notre sélection de tissus spécialement conçus pour l’extérieur, résistants aux UV et aux intempéries. Nous prenons ensuite les mesures sur place, réalisons la confection dans notre atelier, puis assurons la livraison et l’installation."
      hideFeatures
      showHeroActions
      features={[
        'Banquettes d\'extérieur',
        'Coussins de salon de jardin',
        'Bains de soleil & transats',
        'Mousses sur mesure',
        'Large sélection de tissus traités pour l\'extérieur : résistants aux UV, intempéries, imperméables, étanches...',
        'Conseils personnalisés style et finitions',
      ]}
      heroImage={`${import.meta.env.BASE_URL}outdoor-cat.jpg`}
      heroAlt="Banquettes et coussins d'extérieur sur mesure"
      heroDraw={drawNautical}
      galleryDraws={[
        drawNautical,
        (c) => drawWeave(c, '#8A9EA8', '#6B8090'),
        drawNautical,
        (c) => drawWeave(c, '#7A8E98', '#5B7080'),
        drawNautical,
        (c) => drawWeave(c, '#9AAEB8', '#7B90A0'),
      ]}
      extraContent={
        <>
          <BanquettesConfigurator variant="exterieur" />
          <RealisationsGrid items={outdoorGallery} />
        </>
      }
      faqPageKey="exterieur"
      extraJsonLd={buildFaqJsonLd('exterieur')}
    />
  );
}
