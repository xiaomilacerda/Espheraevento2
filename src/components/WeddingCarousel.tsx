'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import Photo from '@/components/Photo';
import { photoRatio } from '@/lib/photoMeta';
import { focalPoint } from '@/lib/artDirection';
import { WEDDING_CAROUSEL } from '@/lib/weddingPhotos';
import type { GalleryPhoto } from '@/lib/photoCatalog';

const AUTOPLAY_MS = 6500;

type CarouselPhoto = Pick<GalleryPhoto, 'src' | 'alt' | 'label'> & { objectPosition?: string };
type CarouselProps = { photos?: CarouselPhoto[]; eyebrow?: string; headline?: string; intro?: string; sectionId?: string };

export default function WeddingCarousel({ photos = WEDDING_CAROUSEL, eyebrow = 'Casamentos reais no Esphera', headline = 'Imagine o seu sim neste cenário.', intro = 'Cerimônias entre oliveiras, natureza e momentos reais para imaginar a sua própria celebração.', sectionId = 'wedding-carousel-title' }: CarouselProps) {
  const total = photos.length;
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [paused, setPaused] = useState(false);
  const [manualPause, setManualPause] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [inView, setInView] = useState(false);
  const touchStart = useRef<number | null>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  indexRef.current = index;
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  /** Leva a faixa até a fotografia pedida, sem mexer na rolagem vertical da página. */
  const goTo = useCallback((target: number) => {
    const strip = stripRef.current;
    const slide = strip?.children[target] as HTMLElement | undefined;
    setIndex(target);
    if (!strip || !slide) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    strip.scrollTo({ left: slide.offsetLeft - (strip.clientWidth - slide.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
  }, []);

  const go = useCallback((dir: -1 | 1) => goTo((indexRef.current + dir + total) % total), [goTo, total]);

  // Arrastar ou deslizar também atualiza a fotografia atual.
  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    let timer = 0;
    const settle = () => {
      const center = strip.scrollLeft + strip.clientWidth / 2;
      let best = 0;
      let distance = Infinity;
      Array.from(strip.children).forEach((node, i) => {
        const slide = node as HTMLElement;
        const d = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center);
        if (d < distance) { distance = d; best = i; }
      });
      // Nas pontas, a primeira e a última foto encostam na margem em vez de centralizar.
      if (strip.scrollLeft < 8) best = 0;
      else if (strip.scrollLeft + strip.clientWidth > strip.scrollWidth - 8) best = total - 1;
      setIndex(best);
    };
    const onScroll = () => { window.clearTimeout(timer); timer = window.setTimeout(settle, 120); };
    strip.addEventListener('scroll', onScroll, { passive: true });
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(strip);
    return () => { strip.removeEventListener('scroll', onScroll); observer.disconnect(); window.clearTimeout(timer); };
  }, [total]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (total < 2 || reduced || paused || manualPause || lightbox || !inView) return;
    const id = window.setInterval(() => go(1), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [reduced, paused, manualPause, lightbox, inView, go, total]);

  useEffect(() => {
    if (!lightbox) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(false);
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'Tab') {
        const controls = dialogRef.current?.querySelectorAll<HTMLButtonElement>('button');
        if (!controls?.length) return;
        const first = controls[0], last = controls[controls.length-1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
      openerRef.current?.focus();
    };
  }, [lightbox, go]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.touches[0].clientX;
    setPaused(true);
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(delta) > 45) go(delta < 0 ? 1 : -1);
    touchStart.current = null;
    setPaused(false);
  };

  const onCarouselKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
  };

  const current = photos[index];

  return (
    <section aria-labelledby={sectionId} className="ground-sand sec overflow-hidden">
      <div className="wrap grid-12 items-end gap-y-5 pb-[clamp(2.25rem,4.5vw,4.5rem)]">
        <div className="col-span-12 lg:col-span-8">
          <p className="label mb-4 text-muted-foreground">{eyebrow}</p>
          <h2 id={sectionId} className="t-xl max-w-[14ch]">
            {headline}
          </h2>
        </div>
        <p className="t-lead col-span-12 max-w-md lg:col-span-4 lg:pb-2">
          {intro}
        </p>
      </div>

      <div
        role="group"
        aria-roledescription="carrossel"
        aria-label={headline}
        tabIndex={0}
        onKeyDown={onCarouselKey}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false); }}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
      >
        <div ref={stripRef} className="strip relative">
          {photos.map((photo, i) => {
            const ratio = photoRatio(photo.src);
            const portrait = ratio < 1;
            const focal = photo.objectPosition && photo.objectPosition !== '50% 50%' ? photo.objectPosition : focalPoint(photo.src);
            return (
              <div
                key={photo.src}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} de ${total}`}
                data-portrait={portrait}
                className="strip__slide"
              >
                <Photo src={photo.src} alt={photo.alt} sizes={portrait ? '(max-width: 767px) 66vw, 46svh' : '(max-width: 767px) 100vw, 100svh'} focal={focal} />
              </div>
            );
          })}
        </div>

        <div className="wrap strip-bar mt-5">
          <p className="t-md mr-auto min-h-[2.4em] w-full max-w-md md:min-h-0 md:w-auto" aria-live="polite">
            {current.label}
          </p>
          <div className="strip-dots" role="group" aria-label="Escolher fotografia">
            {photos.map((photo, i) => (
              <button key={photo.src} type="button" aria-pressed={i === index} aria-label={`Ir para a fotografia ${i + 1} de ${total}`} onClick={() => goTo(i)}>
                <span />
              </button>
            ))}
          </div>
          <div className="label flex items-center tabular-nums">
            <button type="button" onClick={() => go(-1)} aria-label="Fotografia anterior" className="-ml-3 md:ml-0"><ChevronLeft size={20} aria-hidden="true" /></button>
            <span aria-hidden="true">{index + 1} — {total}</span>
            <button type="button" onClick={() => go(1)} aria-label="Próxima fotografia"><ChevronRight size={20} aria-hidden="true" /></button>
          </div>
          {!reduced && <button type="button" onClick={() => setManualPause(p => !p)} aria-pressed={manualPause} className="label">{manualPause ? "Reproduzir carrossel" : "Pausar carrossel"}</button>}
          <button ref={openerRef} type="button" onClick={() => setLightbox(true)} aria-label="Ampliar fotografia em tela cheia" className="ml-auto -mr-3 md:ml-0"><Expand size={18} aria-hidden="true" /></button>
        </div>
      </div>

      {lightbox && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Fotografia ampliada"
          data-gallery-dialog
          className="lightbox"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="lightbox__row">
            <p className="tabular-nums">{index + 1} / {total}</p>
            <button ref={closeRef} type="button" onClick={() => setLightbox(false)} aria-label="Fechar ampliação"><X size={22} aria-hidden="true" /></button>
          </div>
          <div className="lightbox__image" onClick={(e) => { if (e.target === e.currentTarget) setLightbox(false); }}>
            <Image src={current.src} alt={current.alt} fill sizes="100vw" quality={85} className="object-contain" />
          </div>
          <div className="lightbox__row">
            <button type="button" onClick={() => go(-1)} aria-label="Fotografia anterior"><ChevronLeft size={22} aria-hidden="true" /></button>
            <p className="text-center">{current.label}</p>
            <button type="button" onClick={() => go(1)} aria-label="Próxima fotografia"><ChevronRight size={22} aria-hidden="true" /></button>
          </div>
        </div>
      )}
    </section>
  );
}
