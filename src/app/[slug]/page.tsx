import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileActionBar from '@/components/MobileActionBar';
import { IMAGES, buildWhatsAppLink } from '@/components/siteData';
import { experiences, EXPERIENCE_SLUGS } from '@/lib/experiences';
import { getExperienceFaqs } from '@/lib/experienceFaqs';
import ExperiencePhotoStrip, { ExperienceExtendedGallery } from '@/components/ExperiencePhotoStrip';
import WeddingStorySection from '@/components/WeddingStorySection';
import { SITE_URL } from '@/lib/siteConfig';
import { PAGE_COVERS } from '@/lib/photoCatalog';
import { PAGE_ART } from '@/lib/artDirection';
import ArcSteps from '@/components/ArcSteps';
import ExperienceHero from '@/components/ExperienceHero';
import Photo from '@/components/Photo';
import Reveal from '@/components/Reveal';

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return EXPERIENCE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = experiences[slug];
  if (!data) return {};
  const socialImage = PAGE_COVERS[slug]?.src || IMAGES[data.image as keyof typeof IMAGES] || IMAGES.hero;
  return {
    title: data.seoTitle,
    description: data.description,
    alternates: { canonical: '/' + slug },
    openGraph: {
      title: data.seoTitle,
      description: data.description,
      url: '/' + slug,
      type: 'website',
      locale: 'pt_BR',
      siteName: 'Esphera Glamping Eventos',
      images: [{ url: socialImage, alt: `Espaço do Esphera Glamping para ${data.title.toLowerCase()}` }],
    },
    twitter: { card: 'summary_large_image', title: data.seoTitle, description: data.description, images: [socialImage] },
  };
}

export default async function ExperiencePage({ params }: PageProps) {
  const { slug } = await params;
  const data = experiences[slug];
  if (!data) notFound();

  const whatsapp = buildWhatsAppLink(data.message);
  const art = PAGE_ART[slug];
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: SITE_URL + '/' },
      { '@type': 'ListItem', position: 2, name: data.title, item: SITE_URL + '/' + slug },
    ],
  };
  const service = {
    '@context': 'https://schema.org',
    '@type': slug === 'galeria' || slug === 'o-espaco' || slug === 'gastronomia' ? 'WebPage' : 'Service',
    name: data.title,
    description: data.description,
    url: SITE_URL + '/' + slug,
    ...(slug === 'galeria' || slug === 'o-espaco' || slug === 'gastronomia' ? {} : {
      provider: { '@id': SITE_URL + '/#organization' },
      areaServed: { '@type': 'City', name: 'Gravataí' },
    }),
  };
  return (
    <main id="conteudo" className="relative">
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service).replace(/</g, '\\u003c') }} />

      <ExperienceHero slug={slug} data={data} whatsapp={whatsapp} />

      <ExperiencePhotoStrip slug={slug} includeGallery={false} />

      <section className="ground-sand sec pt-0" aria-labelledby="experience-details-title">
        <div className="wrap">
          <div className="details grid-12" data-flip={Boolean(art.detail.flip)}>
            <div className="details__head">
              <p className="label mb-4 text-muted-foreground">Esphera · Experiências</p>
              <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
                <h2 id="experience-details-title" className="t-xl max-w-[13ch]">{slug === 'o-espaco' ? 'Espaços para celebrar e conviver.' : slug === 'casamentos' ? 'Seu casamento, do seu jeito.' : slug === 'eventos-corporativos' ? 'Experiências com propósito.' : slug === 'aniversarios' ? 'Celebre do seu jeito.' : 'Cada detalhe faz parte do encontro.'}</h2>
                <p className="t-lead max-w-md lg:pb-2">{slug === 'casamentos' ? 'Da cerimônia ao encontro entre pessoas queridas, descubra possibilidades para viver uma celebração com personalidade.' : slug === 'o-espaco' ? 'Conheça a sede principal, os ambientes ao ar livre e, por último, os domos que podem prolongar sua experiência.' : slug === 'eventos-corporativos' ? 'Explore formatos para equipes, lideranças, encontros estratégicos e confraternizações.' : slug === 'aniversarios' ? 'Um espaço de natureza, arquitetura e experiências que tornam cada ocasião memorável.' : 'Descubra as possibilidades e encontre um formato especial para sua ocasião.'}</p>
              </div>
            </div>
            <Reveal kind="photo" className="details__photo">
              <Photo src={art.detail.src} alt={art.detail.alt} ratio={art.detail.ratio} focal={art.detail.focal} focalMobile={art.detail.focalMobile} sizes="(max-width: 899px) 86vw, 42vw" />
            </Reveal>
            <div className="details__list">
              {data.highlights.map((item, index) => (
                <article key={item.title}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3 className="t-lg">{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
              <div className="next-step">
                <div>
                  <p className="label mb-2 text-muted-foreground">Próximo passo</p>
                  <h3 className="t-md">Venha conhecer de perto.</h3>
                </div>
                <Link href={'/agendar-visita?tipo=' + slug} className="btn-primary">Solicitar visita</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {slug === 'casamentos' && <WeddingStorySection />}

      <ExperienceExtendedGallery slug={slug} />

      <section className="ground-dune sec" aria-labelledby="experience-planning-title">
        <div className="wrap">
          <div className="mb-14 lg:mb-20 lg:text-center">
            <p className="label mb-4 text-muted-foreground">Planejamento personalizado</p>
            <h2 id="experience-planning-title" className="t-xl lg:mx-auto lg:max-w-[16ch]">Uma boa experiência começa com uma conversa.</h2>
          </div>
          <ArcSteps steps={data.planning} />
        </div>
      </section>

      <section className="ground-sand sec" aria-labelledby="experience-faq-title">
        <div className="wrap">
          <div className="grid-12 gap-y-10">
            <div className="col-span-12 lg:col-span-5">
              <p className="label mb-4 text-muted-foreground">Dúvidas frequentes</p>
              <h2 id="experience-faq-title" className="t-lg lg:sticky lg:top-28">O que vale saber antes de planejar.</h2>
            </div>
            <div className="faq col-span-12 lg:col-span-7">
              {getExperienceFaqs(slug).map((faq) => (
                <details key={faq.question}>
                  <summary className="t-md">{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section data-hide-sticky-actions className="closing">
        <Photo src={art.closing.src} alt={art.closing.alt} fill sizes="(max-width: 767px) 100vw, 100vw" focal={art.closing.focal} focalMobile={art.closing.focalMobile} className="drift" />
        <div className="wrap">
          <p className="label mb-4">Seu próximo encontro</p>
          <h2 className="t-xl max-w-[13ch]">O melhor jeito de imaginar é conhecer.</h2>
          <p className="t-lead mt-6 max-w-xl">Vamos conversar sobre o que você está planejando e combinar uma visita presencial?</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2">
            <Link href={'/agendar-visita?tipo=' + slug} className="btn-accent">Solicitar visita</Link>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="link">Conversar agora</a>
          </div>
        </div>
      </section>
      <Footer />
      <MobileActionBar />
    </main>
  );
}
