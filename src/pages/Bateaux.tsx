import CategoryPage from './CategoryPage';
import { drawNautical } from '../utils/canvasDrawing';
import RealisationsGrid from '../components/RealisationsGrid';
import { bateauxGallery } from '../data/galleryItems';
import { buildFaqJsonLd } from '../data/faqs';

export default function Bateaux() {
  return (
    <CategoryPage
      title="Sellerie bateau"
      h1Suffix="sur mesure"
      seoTitle="Sellerie bateau sur mesure à Marseille — Nuances Décoration"
      seoDescription="Sellerie bateau sur mesure : banquettes de cockpit, bains de soleil, couchages et matelas de cabine. Confection dans notre atelier à Marseille."
      description="Vous souhaitez refaire certaines pièces sur votre bateau ? Banquettes, coussins de cockpit, bains de soleil, couchages et matelas de cabine. Prenez rendez-vous pour découvrir nos tissus nautiques techniques, spécialement conçus pour résister au soleil, à l’eau et au sel. Nous prenons ensuite les mesures directement à bord, réalisons la confection dans notre atelier, puis assurons l’installation."
      hideFeatures
      showHeroActions
      features={[
        'Banquettes de bateau',
        'Coussins de cockpit',
        'Bains de soleil',
        'Couchages & matelas de cabine',
        'Mousses sur mesure',
        'Large sélection de tissus nautiques techniques',
      ]}
      heroImage={`${import.meta.env.BASE_URL}img/realisations/bateaux/naunces_-_203.jpg`}
      heroAlt="Sellerie bateau sur mesure – Nuances Décoration"
      heroDraw={drawNautical}
      extraContent={<RealisationsGrid items={bateauxGallery} />}
      faqPageKey="bateau"
      extraJsonLd={buildFaqJsonLd('bateau')}
    />
  );
}
