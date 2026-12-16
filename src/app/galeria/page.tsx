import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileActionBar from '@/components/MobileActionBar';
import GalleryExperience from '@/components/GalleryExperience';
import Lattice from '@/components/Lattice';
import Photo from '@/components/Photo';
import { SITE_URL } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'Galeria de Fotos | Esphera Glamping Eventos em Gravataí',
  description: 'Explore registros do espaço Esphera Glamping Eventos em Gravataí, RS. Conheça a atmosfera, os ambientes e solicite uma visita presencial.',
  alternates: { canonical: '/galeria' },
  openGraph: {
    title: 'Galeria do Esphera Glamping Eventos',
    description: 'Explore os registros do Esphera e conheça o espaço de eventos em Gravataí.',
    url: '/galeria',
    locale: 'pt_BR',
    type: 'website',
    images: [{ url: '/casamentos/01-esphera-cerimonia-vista-geral.webp', alt: 'Cerimônia ao ar livre no Esphera Glamping' }],
  },
};

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Início', item: SITE_URL + '/' },
    { '@type': 'ListItem', position: 2, name: 'Galeria', item: SITE_URL + '/galeria' },
  ],
};

export default function GalleryPage() {
  return (
    <main id="conteudo" className="relative">
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, '\\u003c') }} />
      <section className="ground-night relative overflow-hidden">
        <Lattice className="absolute -bottom-px left-1/2 w-[230vw] max-w-none -translate-x-1/2 opacity-[0.14] md:w-[104vw]" />
        <div className="wrap relative pb-[clamp(4rem,8vw,8rem)] pt-[calc(var(--header)+clamp(1.5rem,5vw,5rem))] text-center">
          <nav aria-label="Caminho da página" className="crumbs mb-6">
            <Link href="/">Início</Link>
            <span aria-hidden="true" className="mx-2.5">/</span>
            <span aria-current="page">Galeria</span>
          </nav>
          <p className="label mb-4">Esphera em imagens</p>
          <h1 className="t-giant mx-auto max-w-[15ch]">A beleza de um lugar também está nos detalhes.</h1>
          <p className="t-lead mx-auto mt-8 max-w-xl">
            Uma seleção de registros do Esphera, onde arquitetura e natureza fazem parte da experiência de estar junto.
          </p>
          <a href="#fotografias" className="link mt-5">
            Explorar fotografias
          </a>
        </div>
      </section>

      <GalleryExperience />

      <section data-hide-sticky-actions className="closing">
        <Photo src="/o-espaco/09-esphera-domo-e-jardim.webp" alt="Domo e jardim no Esphera Glamping" fill sizes="(max-width: 767px) 100vw, 100vw" focal="50% 60%" focalMobile="52% 60%" className="drift" />
        <div className="wrap">
          <p className="label mb-4">Além das fotografias</p>
          <h2 className="t-xl max-w-[15ch]">O melhor jeito de conhecer o Esphera é estar aqui.</h2>
          <p className="t-lead mt-6 max-w-xl">
            Descubra os ambientes pessoalmente e converse com a equipe sobre as possibilidades para o seu encontro. As visitas são combinadas e confirmadas previamente.
          </p>
          <Link href="/agendar-visita" className="btn-accent mt-8">
            Solicitar uma visita
          </Link>
        </div>
      </section>

      <Footer />
      <MobileActionBar />
    </main>
  );
}
