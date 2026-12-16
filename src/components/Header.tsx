'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_ITEMS } from '@/components/siteData';
import Lattice from '@/components/Lattice';
import { headerInk } from '@/lib/artDirection';

const secondaryLinks = [
  { label: 'Reuniões empresariais', href: '/reunioes-empresariais' },
  { label: 'Retiros corporativos', href: '/retiros-corporativos' },
  { label: 'Gastronomia', href: '/gastronomia' },
  { label: 'Cerimonialistas', href: '/cerimonialistas' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Sobre a abertura o cabeçalho é transparente. Depois dela, sai de cena ao descer
  // e volta assim que a pessoa rola para cima.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      setScrolled(y > 120);
      if (y < 120) setHidden(false);
      else if (Math.abs(y - last) > 6) setHidden(y > last);
      last = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1280px)');
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.espheraMenuOpen = open ? 'true' : 'false';
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const links = Array.from(panelRef.current?.querySelectorAll<HTMLAnchorElement>('a') || []);
    links[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (event.key !== 'Tab') return;
      const focusables = [toggleRef.current, ...links].filter((item): item is HTMLButtonElement | HTMLAnchorElement => item !== null);
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      document.documentElement.dataset.espheraMenuOpen = 'false';
    };
  }, [open]);

  const ink = headerInk(pathname);
  // Enquanto está descendo o cabeçalho continua transparente: só ganha fundo quando reaparece.
  const solid = scrolled && !hidden && !open;
  const lightLogo = open || (!solid && ink === 'light');
  return (
    <header
      className="site-header"
      data-solid={solid}
      data-hidden={hidden && !open}
      style={{ '--ink': lightLogo ? '#FBF7F1' : '#36384C' } as React.CSSProperties}
    >
      <div className="site-header__bar">
        <Link href="/" aria-label="Esphera Glamping Eventos — voltar ao início" className="site-header__logo">
          <Image src="/branding/esphera-wordmark-light.svg" width={146} height={57} priority alt="Esphera Glamping" style={{ opacity: lightLogo ? 1 : 0 }} />
          <Image src="/branding/esphera-wordmark-dark.svg" width={146} height={57} priority alt="" aria-hidden="true" style={{ opacity: lightLogo ? 0 : 1 }} />
          <span className="sr-only">Esphera Glamping Eventos</span>
        </Link>

        <nav aria-label="Navegação principal" className="site-nav">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/agendar-visita" className="btn-accent site-header__cta">
          Solicitar visita
        </Link>

        <button ref={toggleRef} type="button" onClick={() => setOpen((previous) => !previous)}
          aria-controls="esphera-mobile-nav" aria-expanded={open}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          className="menu-toggle">
          <span aria-hidden="true">{open ? 'Fechar' : 'Menu'}</span>
          <span aria-hidden="true" className="menu-toggle__mark" />
        </button>
      </div>

      <div id="esphera-mobile-nav" ref={panelRef} aria-hidden={!open} data-open={open} className="menu-panel">
        <Lattice className="absolute -bottom-1 left-1/2 w-[128vw] max-w-none -translate-x-1/2 opacity-[0.13]" />
        <nav aria-label="Menu para celular" className="relative flex min-h-full flex-col">
          <p className="label mb-3 opacity-70">Explore o Esphera</p>
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? 'page' : undefined} onClick={() => setOpen(false)} className="menu-main">
              {item.label}
            </Link>
          ))}
          <p className="label mb-1 mt-8 opacity-70">Outros formatos</p>
          <div className="grid grid-cols-2 gap-x-4">
            {secondaryLinks.map((item) => (
              <Link key={item.href} href={item.href} aria-current={pathname === item.href ? 'page' : undefined} onClick={() => setOpen(false)}
                className="flex min-h-11 items-center text-base leading-tight">
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-auto pt-8">
            <Link href="/agendar-visita" onClick={() => setOpen(false)} className="btn-accent w-full">Solicitar visita</Link>
            <p className="t-small mt-4 text-center opacity-75">Visitas mediante agendamento e confirmação.</p>
          </div>
        </nav>
      </div>
    </header>
  );
}
