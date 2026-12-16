'use client';

import { PAGE_PHOTOS, PAGE_COVERS, getHighlights } from '@/lib/photoCatalog';
import GalleryExperience from '@/components/GalleryExperience';
import WeddingCarousel from '@/components/WeddingCarousel';
import { WEDDING_CAROUSEL } from '@/lib/weddingPhotos';
import { pageArtSources } from '@/lib/artDirection';

type Collection = { eyebrow: string; headline: string; intro: string; photos?: never };

const collections: Record<string, Collection> = {
  casamentos: {
    eyebrow: 'Casamentos ao ar livre',
    headline: 'Imagine o seu sim neste cenário.',
    intro: 'Cerimônias entre árvores, natureza e momentos reais para imaginar sua própria celebração.',
  },
  'o-espaco': {
    eyebrow: 'Conheça os ambientes',
    headline: 'A sede, a natureza e os domos.',
    intro: 'Conheça diferentes ambientes e imagine como cada um pode fazer parte da experiência.',
  },
  'eventos-corporativos': {
    eyebrow: 'Novas perspectivas',
    headline: 'Encontros fora da rotina.',
    intro: 'Registros de ambientação da sede e das áreas externas, para imaginar diferentes configurações de eventos.',
  },
  aniversarios: {
    eyebrow: 'Celebrações especiais',
    headline: 'Um lugar para guardar histórias.',
    intro: 'Ambientes acolhedores para comemorações, reuniões de amigos e momentos de convivência.',
  },
  gastronomia: {
    eyebrow: 'Experiências à mesa',
    headline: 'Encontros que também têm sabor.',
    intro: 'Preparos e espaços reais da gastronomia do Esphera.',
  },
  cerimonialistas: {
    eyebrow: 'Ideias que ganham forma',
    headline: 'Cenários para criar juntos.',
    intro: 'Cerimônia, sede e natureza para inspirar novos projetos.',
  },
  'reunioes-empresariais': {
    eyebrow: 'Encontros empresariais',
    headline: 'Outro cenário para boas ideias.',
    intro: 'Registros de ambientação para imaginar reuniões, conversas estratégicas e encontros de equipes.',
  },
  'retiros-corporativos': {
    eyebrow: 'Imersões e conexões',
    headline: 'Mais tempo para pensar e conviver.',
    intro: 'Registros de ambientação da natureza e dos domos, para imaginar experiências de imersão.',
  },
};

export default function ExperiencePhotoStrip({ slug, includeGallery = true }: { slug: string; includeGallery?: boolean }) {
  const collection = collections[slug];
  const highlights = getHighlights(slug).filter((photo) => !pageArtSources(slug).includes(photo.src));
  const remaining = (PAGE_PHOTOS[slug] || []).filter(p => p.src !== PAGE_COVERS[slug]?.src && !highlights.some(h => h.src === p.src));
  if (slug === 'casamentos') {
    const storyImages = ["/casamentos/06-esphera-altar-e-decoracao-externa.webp","/casamentos/11-esphera-recepcao-mesas-e-arranjos.webp","/casamentos/15-esphera-noiva-com-amigas.webp","/casamentos/31-esphera-noiva-e-amigas-na-festa.webp","/casamentos/14-esphera-brinde-antes-da-cerimonia.webp","/casamentos/34-esphera-noivos-com-convidados.webp", "/casamentos/03-esphera-noivos-no-altar.webp", "/casamentos/08-esphera-casal-luzes-da-festa.webp", ...WEDDING_CAROUSEL.map(p=>p.src)];
    const galleryPhotos = remaining.filter(p => !storyImages.includes(p.src));
    return <><WeddingCarousel />{includeGallery && galleryPhotos.length > 0 && <GalleryExperience photos={galleryPhotos} sectionId="mais-fotografias-casamentos" />}</>;
  }
  if (!collection || !highlights.length) return null;
  return <>
    <WeddingCarousel
      photos={highlights}
      eyebrow={collection.eyebrow}
      headline={collection.headline}
      intro={collection.intro}
      sectionId={'photography-'+slug}
    />
    {includeGallery && remaining.length > 0 && <GalleryExperience photos={remaining} sectionId={'mais-fotografias-'+slug} />}
  </>;
}

/** The long gallery follows the experience narrative, rather than hiding the
 *  service details below dozens of photographs. */
export function ExperienceExtendedGallery({slug}:{slug:string}) {
  const highlights = getHighlights(slug).filter((photo) => !pageArtSources(slug).includes(photo.src));
  const storyImages = slug === 'casamentos' ? ["/casamentos/06-esphera-altar-e-decoracao-externa.webp","/casamentos/11-esphera-recepcao-mesas-e-arranjos.webp","/casamentos/15-esphera-noiva-com-amigas.webp","/casamentos/31-esphera-noiva-e-amigas-na-festa.webp","/casamentos/14-esphera-brinde-antes-da-cerimonia.webp","/casamentos/34-esphera-noivos-com-convidados.webp", "/casamentos/03-esphera-noivos-no-altar.webp", "/casamentos/08-esphera-casal-luzes-da-festa.webp", ...WEDDING_CAROUSEL.map(p=>p.src)] : [];
  // Fotos que já conduzem a página (abertura, detalhe e encerramento) não se repetem aqui.
  const usedInPage = pageArtSources(slug);
  const remaining = (PAGE_PHOTOS[slug] || []).filter(p => !usedInPage.includes(p.src) && !highlights.some(h=>h.src===p.src) && !storyImages.includes(p.src));
  if (slug === 'casamentos') {
    const featuredIndex = remaining.findIndex(p => p.src === '/casamentos/04-esphera-noiva-na-paisagem.webp');
    if (featuredIndex >= 0 && remaining.length >= 3) {
      const [featured] = remaining.splice(featuredIndex, 1);
      remaining.splice(2, 0, featured);
    }
  }
  return remaining.length ? <GalleryExperience photos={remaining} sectionId={'mais-fotografias-'+slug} /> : null;
}
