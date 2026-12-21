import React from 'react';
import Link from 'next/link';
import Photo from '@/components/Photo';

// Quatro registros com proporções diferentes: a composição nasce do formato de cada um.
const photos = [
  { src: '/casamentos/14-esphera-retrato-preto-e-branco.webp', alt: 'Noiva morena sorrindo com o noivo em um retrato de casamento no Esphera Glamping', label: 'Casamentos', sizes: '(max-width: 767px) 70vw, 33vw', focal: '50% 44%', ratioMobile: 0.7 },
  { src: '/gastronomia/andre-0090-encontro-a-mesa.jpg', alt: 'Encontro gastronômico à mesa no Esphera Glamping', label: 'Gastronomia', sizes: '(max-width: 767px) 70vw, 25vw', focal: '50% 50%', ratioMobile: 0.72 },
  { src: '/o-espaco/03-esphera-arquitetura-geodesica-externa.webp', alt: 'Arquitetura geodésica externa no Esphera Glamping', label: 'Arquitetura', sizes: '(max-width: 767px) 100vw, 40vw', focal: '50% 50%', ratioMobile: 0.82 },
  { src: '/o-espaco/andre-0089-sede-com-luminarias.jpg', alt: 'Sede do Esphera Glamping com luminárias e ambiente de eventos', label: 'Ambientes', sizes: '(max-width: 767px) 70vw, 25vw', focal: '44% 50%', ratioMobile: 0.75 },
];

export default function GalleryTeaserSection() {
  return (
    <section aria-labelledby="gallery-teaser-title" className="ground-sand overflow-hidden pt-[var(--section)]">
      <div className="wrap grid-12 items-end gap-y-6 pb-[clamp(2.5rem,5vw,5rem)]">
        <div className="col-span-12 lg:col-span-8">
          <p className="label mb-4 text-muted-foreground">Atmosfera Esphera</p>
          <h2 id="gallery-teaser-title" className="t-xl max-w-[13ch]">Um lugar que merece ser visto de perto.</h2>
        </div>
        <div className="col-span-12 max-w-md lg:col-span-4">
          <p className="t-lead">Natureza, arquitetura e ambientes que convidam a imaginar o próximo encontro.</p>
          <Link href="/galeria" className="link mt-3">Explorar a galeria</Link>
        </div>
      </div>

      <p className="label px-[var(--gut)] pb-3 text-muted-foreground md:hidden">Deslize para explorar <span aria-hidden="true">→</span></p>
      <div aria-label="Prévia de fotografias do Esphera. Deslize para ver mais." role="region" className="teaser">
        {photos.map((photo) => (
          <Link href="/galeria" key={photo.src}>
            <Photo src={photo.src} alt={photo.alt} sizes={photo.sizes} focal={photo.focal} focalMobile={photo.focal} ratioMobile={photo.ratioMobile} />
            <span className="label">{photo.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
