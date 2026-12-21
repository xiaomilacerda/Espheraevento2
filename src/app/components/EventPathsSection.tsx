'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Photo from '@/components/Photo';
import { IMAGES } from '@/components/siteData';

interface EventItem {
  href: string;
  title: string;
  text: string;
  image: string;
  alt: string;
  tag: string;
  focal: string;
  focalMobile: string;
}

const ITEMS: EventItem[] = [
  {
    title: 'Casamentos e mini weddings',
    href: '/casamentos',
    text: 'Cerimônias e celebrações intimistas em um cenário de natureza e hospitalidade.',
    image: '/casamentos/05-esphera-casal-no-jardim.webp',
    alt: 'Noiva morena de cabelos longos em destaque ao lado do noivo no jardim do Esphera Glamping',
    tag: 'Casamentos',
    focal: '50% 18%',
    focalMobile: '55% 42%',
  },
  {
    title: 'Eventos corporativos',
    href: '/eventos-corporativos',
    text: 'Confraternizações e encontros de equipes fora da rotina.',
    image: '/eventos-corporativos-ambientacao/06-esphera-palestra-corporativa.webp',
    alt: 'Palestra corporativa na sede do Esphera Glamping em Gravataí',
    tag: 'Empresas',
    focal: '54% 48%',
    focalMobile: '52% 50%',
  },
  {
    title: 'Aniversários e celebrações',
    href: '/aniversarios',
    text: 'Momentos especiais em formatos planejados com a equipe.',
    image: '/photography/celebracoes/andre-0083-festa-ao-ar-livre-iluminada.jpg',
    alt: 'Área de convivência do Esphera Glamping em Gravataí',
    tag: 'Celebrações',
    focal: '50% 45%',
    focalMobile: '46% 50%',
  },
  {
    title: 'Reuniões empresariais',
    href: '/reunioes-empresariais',
    text: 'Conversas estratégicas e reuniões em um ambiente diferente.',
    image: IMAGES.meeting,
    alt: 'Ambiente coberto do Esphera Glamping em Gravataí',
    tag: 'Reuniões',
    focal: '50% 55%',
    focalMobile: '52% 50%',
  },
  {
    title: 'Retiros corporativos',
    href: '/retiros-corporativos',
    text: 'Encontros de imersão com possibilidades de hospedagem sob consulta.',
    image: '/retiros-e-reunioes-ambientacao/04-esphera-area-de-convivencia-por-do-sol.webp',
    alt: 'Área de convivência externa do Esphera Glamping',
    tag: 'Imersões',
    focal: '50% 55%',
    focalMobile: '62% 50%',
  },
];

export default function EventPathsSection() {
  const [active, setActive] = useState(0);
  return (
    <section id="eventos" className="ground-sand">
      <div className="wrap grid-12 items-end gap-y-6 pb-[clamp(2.5rem,5vw,5rem)]">
        <div className="col-span-12 lg:col-span-8">
          <p className="label mb-4 text-muted-foreground">Tipos de eventos</p>
          <h2 className="t-xl">
            Cada encontro tem sua <em>própria história.</em>
          </h2>
        </div>
        <p className="t-lead col-span-12 max-w-md lg:col-span-4 lg:pb-2">
          Explore os formatos e descubra como podemos planejar seu evento no Esphera.
        </p>
      </div>

      {/* Computador: um palco só, em que cada nome acende a sua fotografia.
          Celular: a mesma lista vira uma sequência de fotos com enquadramentos próprios. */}
      <div className="events-stage">
        {ITEMS.map((item, index) => (
          <React.Fragment key={item.href}>
            {index === 3 && <p className="events-more-label label">Outros formatos para empresas</p>}
            <Link
              href={item.href}
              className="event-item"
              data-active={index === active}
              onPointerEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
            >
              <Photo src={item.image} alt={item.alt} sizes="100vw" focal={item.focal} focalMobile={item.focalMobile} />
              <div className="event-item__text">
                <span className="label">{item.tag}</span>
                <h3 className="t-lg">{item.title}</h3>
                <div className="event-item__more">
                  <div>
                    <p>{item.text}</p>
                    <span className="link mt-1">Conhecer a experiência</span>
                  </div>
                </div>
              </div>
            </Link>
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}
