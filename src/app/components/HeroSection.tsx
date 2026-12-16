'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image, { getImageProps } from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import Lattice from '@/components/Lattice';
import { VISIT_MESSAGE, buildWhatsAppLink } from '@/components/siteData';

interface HeroScene {
  src: string;
  alt: string;
  /** recorte vertical próprio para telas em pé */
  portrait?: string;
  focal: string;
  focalMobile: string;
  /** cena sem céu aberto atrás do título: pede sombreado mais presente */
  plain?: boolean;
}

// A primeira cena é a que abre o site: o céu recebe o título e o domo fica inteiro abaixo dele.
const HERO_SCENES: HeroScene[] = [
  { src: '/06-esphera-domo-ofuro-por-do-sol.webp', portrait: '/abertura/domo-ofuro-vertical.webp', alt: 'Domo geodésico e ofurô privativo ao entardecer', focal: '50% 22%', focalMobile: '50% 52%' },
  { src: '/casamentos/01-esphera-cerimonia-vista-geral.webp', alt: 'Cerimônia de casamento em meio à natureza no Esphera', focal: '50% 46%', focalMobile: '47% 50%', plain: true },
  { src: '/07-esphera-convivencia-gastronomia-por-do-sol.webp', alt: 'Convidados convivendo na área externa com gastronomia ao entardecer', focal: '50% 50%', focalMobile: '63% 50%', plain: true },
  { src: '/03-esphera-vista-aerea-por-do-sol.webp', alt: 'Vista aérea do Esphera e dos domos durante o pôr do sol', focal: '50% 20%', focalMobile: '68% 50%', plain: true },
  { src: '/02-esphera-criancas-brincando-por-do-sol.webp', alt: 'Crianças brincando no Esphera durante o pôr do sol', focal: '50% 40%', focalMobile: '52% 50%', plain: true },
  { src: '/09-esphera-evento-corporativo-vista-aerea.webp', alt: 'Pessoas reunidas em um evento ao ar livre no Esphera Glamping', focal: '50% 60%', focalMobile: '52% 50%', plain: true },
];

const AUTOPLAY_MS = 6500;

function SceneImage({ scene, first, active }: { scene: HeroScene; first: boolean; active: boolean }) {
  const style = { '--fp': scene.focal, '--fp-m': scene.focalMobile } as React.CSSProperties;
  const alt = active ? scene.alt : '';
  if (!scene.portrait) {
    return <Image src={scene.src} alt={alt} fill sizes="(max-aspect-ratio: 1/1) 100vw, 100vw" loading="lazy" style={style} />;
  }
  // Direção de arte: telas em pé baixam só o arquivo vertical; telas deitadas, só o original.
  const wide = getImageProps({ src: scene.src, alt, width: 1536, height: 1152, sizes: '100vw' }).props;
  const { srcSet, ...tall } = getImageProps({ src: scene.portrait, alt, width: 870, height: 1834, sizes: '104vw' }).props;
  return (
    <picture>
      <source media="(min-width: 768px) and (min-aspect-ratio: 1/1)" srcSet={wide.srcSet} sizes="100vw" />
      <source srcSet={srcSet} sizes="104vw" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img {...tall} alt={alt} loading={first ? 'eager' : 'lazy'} fetchPriority={first ? 'high' : 'auto'} decoding={first ? 'sync' : 'async'} style={style} />
    </picture>
  );
}

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const footRef = useRef<HTMLDivElement>(null);
  const latticeRef = useRef<HTMLDivElement>(null);
  const [activeScene, setActiveScene] = useState(0);
  const [loaded, setLoaded] = useState<number[]>([0]);
  const [isPaused, setIsPaused] = useState(false);

  const total = HERO_SCENES.length;
  const go = (direction: 1 | -1) => setActiveScene((index) => (index + direction + total) % total);

  // Só a cena atual e a próxima existem na página; as demais são baixadas quando chega a vez delas.
  useEffect(() => {
    setLoaded((list) => (list.includes(activeScene) ? list : [...list, activeScene]));
    const id = window.setTimeout(() => {
      const next = (activeScene + 1) % total;
      setLoaded((list) => (list.includes(next) ? list : [...list, next]));
    }, 3500);
    return () => window.clearTimeout(id);
  }, [activeScene, total]);

  useEffect(() => {
    if (isPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      // Para de trocar enquanto a pessoa já está rolando a página.
      if (!document.hidden && window.scrollY < window.innerHeight * 0.1) setActiveScene((index) => (index + 1) % total);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  // Passagem para o Manifesto: a foto se recolhe até a forma de um domo.
  useEffect(() => {
    const section = sectionRef.current;
    const photo = photoRef.current;
    const inner = innerRef.current;
    const title = titleRef.current;
    const foot = footRef.current;
    const lattice = latticeRef.current;
    if (!section || !photo || !inner || !title || !foot || !lattice) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let W = 0, H = 0, travel = 1, w = 0, h = 0, left = 0, top = 0, zoom = 1, shift = 0;
    let frame = 0;
    let lastP = -1;

    const measure = () => {
      W = photo.offsetWidth;
      H = photo.offsetHeight;
      travel = Math.max(1, H * 0.62);
      const portrait = H > W;
      w = portrait ? Math.min(W * 0.9, H * 0.62) : Math.min(W * 0.58, H * 1.02);
      h = w / 2;
      left = (W - w) / 2;
      top = portrait ? H * 0.17 : H * 0.14;
      // O assunto da foto (domo e deck) é levado para o centro da janela, sem deixar sobra nas bordas.
      zoom = portrait ? Math.max(0.72, w / W + 0.01) : 0.68;
      const tall = Math.max(H, (W * 1834) / 870);
      const subject = portrait ? tall * 0.6 - (tall - H) * 0.52 : H * 0.575;
      shift = top + h * 0.56 - subject * zoom;
      const minShift = top + h - H * zoom;
      shift = Math.min(top, Math.max(shift, minShift));
      lattice.style.width = `${w}px`;
      lattice.style.top = `${top}px`;
      lastP = -1;
    };

    const draw = () => {
      frame = 0;
      if (motion.matches) return;
      const p = clamp((window.scrollY - section.offsetTop) / travel);
      if (p === lastP) return;
      lastP = p;
      const e = ease(p);
      const fade = clamp(1 - p * 3.2);
      title.style.opacity = String(fade);
      title.style.transform = `translate3d(0, ${-p * H * 0.16}px, 0)`;
      foot.style.opacity = String(fade);
      foot.style.visibility = fade === 0 ? 'hidden' : '';
      if (p === 0) {
        photo.style.clipPath = '';
        inner.style.transform = '';
      } else {
        const t = top * e;
        const x = left * e;
        const b = (H - top - h) * e;
        const rx = ((W - 2 * x) / 2) * clamp(e * 1.15);
        const ry = (H - t - b) * clamp(e * 1.15);
        photo.style.clipPath = `inset(${t.toFixed(1)}px ${x.toFixed(1)}px ${b.toFixed(1)}px ${x.toFixed(1)}px round ${rx.toFixed(1)}px ${rx.toFixed(1)}px 0 0 / ${ry.toFixed(1)}px ${ry.toFixed(1)}px 0 0)`;
        inner.style.transform = `translate3d(0, ${(shift * e).toFixed(1)}px, 0) scale(${(1 + (zoom - 1) * e).toFixed(4)})`;
      }
      lattice.style.opacity = String(clamp((p - 0.62) / 0.3) * 0.62);
    };

    const request = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const onResize = () => { measure(); request(); };
    measure();
    draw();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(frame);
    };
  }, []);

  const current = HERO_SCENES[activeScene];

  return (
    <section id="hero" ref={sectionRef} data-pin="true" aria-label="Apresentação do Esphera Glamping Eventos" className="hero">
      <div className="hero-stage">
        <div ref={photoRef} className="hero-photo">
          <div ref={innerRef} className="hero-photo__inner">
            <div className="hero-photo__settle">
              {HERO_SCENES.map((scene, index) => (
                <div key={scene.src} aria-hidden={index !== activeScene} data-active={index === activeScene} className="hero-scene">
                  {loaded.includes(index) || index === activeScene ? <SceneImage scene={scene} first={index === 0} active={index === activeScene} /> : null}
                </div>
              ))}
            </div>
          </div>
          <div aria-hidden="true" className="hero-shade" data-plain={Boolean(current.plain)} />
        </div>

        <div ref={latticeRef} className="hero-lattice"><Lattice className="block h-auto w-full" strokeWidth={1.1} /></div>

        <div ref={titleRef} className="hero-title">
          <p className="label mb-3 sm:mb-5">
            <span>Esphera · Espaço para eventos</span> <span>· Gravataí, RS</span>
          </p>
          <h1 className="t-giant">
            Seu evento merece um cenário <em>extraordinário.</em>
          </h1>
        </div>

        <div ref={footRef} className="hero-foot">
          <div className="hero-lede">
            <p className="t-lead">
              Casamentos, encontros e celebrações em meio à natureza, com gastronomia e experiências sob medida.
            </p>
            <div className="hero-actions mt-4 sm:mt-6">
              <a href={buildWhatsAppLink(VISIT_MESSAGE)} target="_blank" rel="noopener noreferrer" className="btn-accent">
                Solicitar visita
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a href="#espaco" className="link">Conhecer o Esphera</a>
            </div>
          </div>

          <div className="flex items-center justify-between gap-6 md:justify-end">
            <div className="hero-controls -ml-3 md:ml-0" role="group" aria-label="Controles das imagens de apresentação">
              <button type="button" onClick={() => go(-1)} aria-label="Imagem anterior"><ChevronLeft size={20} aria-hidden="true" /></button>
              <span aria-live="off">{String(activeScene + 1).padStart(2, '0')}</span>
              <span aria-hidden="true" className="hero-bar"><i style={{ '--bar': (activeScene + 1) / total } as React.CSSProperties} /></span>
              <span><span className="sr-only">/ </span>{String(total).padStart(2, '0')}</span>
              <button type="button" onClick={() => go(1)} aria-label="Próxima imagem"><ChevronRight size={20} aria-hidden="true" /></button>
              <button type="button" onClick={() => setIsPaused((value) => !value)} aria-pressed={isPaused}>{isPaused ? 'Reproduzir' : 'Pausar'}</button>
            </div>
            <a href="#manifesto" aria-label="Rolar para o conteúdo" className="hero-cue">Rolar</a>
          </div>
        </div>
      </div>
    </section>
  );
}
