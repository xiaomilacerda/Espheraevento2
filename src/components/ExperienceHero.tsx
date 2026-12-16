import React from 'react';
import Link from 'next/link';
import Photo from '@/components/Photo';
import { PAGE_ART } from '@/lib/artDirection';
import type { Experience } from '@/lib/experiences';

interface HeroProps { slug: string; data: Experience; whatsapp: string }

/** Abertura das páginas internas. A composição acompanha o que a fotografia oferece:
 *  sky   — céu aberto na foto recebe o título
 *  split — foto em pé, lado a lado com o campo de cor
 *  arc   — foto deitada sob o contorno de um domo
 *  base  — foto escura, texto apoiado embaixo */
export default function ExperienceHero({ slug, data, whatsapp }: HeroProps) {
  const art = PAGE_ART[slug];
  const ground = { sand: 'ground-sand', night: 'ground-night', wine: 'ground-wine', sage: 'ground-sage', photo: '' }[art.ground];

  const crumbs = (
    <nav aria-label="Caminho da página" className="crumbs mb-5">
      <Link href="/">Início</Link>
      <span aria-hidden="true" className="mx-2.5">/</span><span aria-current="page">{data.title}</span>
    </nav>
  );
  const eyebrow = <p className="label mb-4">{data.eyebrow}</p>;
  const actions = (
    <div className="xhero-actions mt-6">
      <Link href={'/agendar-visita?tipo=' + slug} className={art.ground === 'sage' ? 'btn-primary' : 'btn-accent'}>Solicitar visita</Link>
      <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="link">Conversar no WhatsApp</a>
    </div>
  );
  const photo = (sizes: string) => (
    <Photo src={art.hero.src} alt={art.hero.alt} fill priority quality={75} sizes={sizes} focal={art.hero.focal} focalMobile={art.hero.focalMobile} />
  );

  if (art.layout === 'sky') {
    return (
      <section data-experience-hero className="xhero xhero--sky">
        {photo('(max-width: 767px) 100vw, 100vw')}
        <div className="wrap xhero-top">
          {crumbs}
          {eyebrow}
          <h1 className="t-giant">{data.headline}</h1>
        </div>
        <div className="wrap xhero-bottom">
          <div className="xhero-row">
            <p>{data.intro}</p>
            {actions}
          </div>
        </div>
      </section>
    );
  }

  if (art.layout === 'base') {
    return (
      <section data-experience-hero className="xhero xhero--base">
        {photo('(max-width: 767px) 100vw, 100vw')}
        <div className="wrap xhero-bottom">
          {crumbs}
          {eyebrow}
          <h1 className="t-giant">{data.headline}</h1>
          <div className="xhero-row mt-6">
            <p>{data.intro}</p>
            {actions}
          </div>
        </div>
      </section>
    );
  }

  if (art.layout === 'arc') {
    return (
      <section data-experience-hero className={'xhero xhero--arc ' + ground}>
        <div className="wrap">
          {crumbs}
          {eyebrow}
          <h1 className="t-giant">{data.headline}</h1>
          <p className="mx-auto mt-6 max-w-2xl">{data.intro}</p>
          {actions}
        </div>
        <div className="xhero-photo">{photo('(max-width: 767px) 100vw, 100vw')}</div>
      </section>
    );
  }

  return (
    <section data-experience-hero className={'xhero xhero--split ' + ground}>
      <div className="xhero-copy">
        <div>
          {crumbs}
          {eyebrow}
          <h1 className="t-giant">{data.headline}</h1>
        </div>
        <div className="mt-6 max-w-xl min-[900px]:mt-0 min-[900px]:pr-10">
          <p>{data.intro}</p>
          {actions}
        </div>
      </div>
      <div className="xhero-photo">{photo('(max-width: 899px) 100vw, 42vw')}</div>
    </section>
  );
}
