'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { CalendarDays, MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '@/components/siteData';

export default function MobileActionBar() {
  const [pastHero, setPastHero] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);
  const [keyboardActive, setKeyboardActive] = useState(false);

  // Avoid duplicating the primary CTA over the homepage hero.
  // Inner pages have no #hero and can display the bar after hydration.
  useEffect(() => {
    const hero = document.getElementById('hero') || document.querySelector<HTMLElement>('[data-experience-hero]');
    if (!hero || !('IntersectionObserver' in window)) {
      setPastHero(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      setPastHero(!entry.isIntersecting && entry.boundingClientRect.bottom <= 80);
    }, { threshold: 0, rootMargin: '-80px 0px 0px 0px' });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  // The sticky buttons should never compete with the contact form or closing CTA.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const footer = document.getElementById('site-footer');
    const targets = Array.from(document.querySelectorAll<HTMLElement>('#contato, [data-hide-sticky-actions]'));
    const visible = new Map<Element, boolean>();

    const footerObserver = footer && new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { threshold: 0 }
    );
    if (footer && footerObserver) footerObserver.observe(footer);

    const contactObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => visible.set(entry.target, entry.isIntersecting));
      setContactVisible([...visible.values()].some(Boolean));
    }, { threshold: 0, rootMargin: '0px 0px -12% 0px' });

    targets.forEach((target) => {
      visible.set(target, false);
      contactObserver.observe(target);
    });

    return () => {
      footerObserver?.disconnect();
      contactObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const update = () => {
      const active = document.activeElement;
      const typing = active instanceof HTMLElement &&
        (['INPUT', 'TEXTAREA', 'SELECT'].includes(active.tagName) || active.isContentEditable);
      const viewport = window.visualViewport;
      const keyboard = viewport ? window.innerHeight - viewport.height > 140 : false;
      setKeyboardActive(typing || keyboard);
    };
    const onFocusOut = () => window.requestAnimationFrame(update);
    document.addEventListener('focusin', update);
    document.addEventListener('focusout', onFocusOut);
    window.visualViewport?.addEventListener('resize', update);
    return () => {
      document.removeEventListener('focusin', update);
      document.removeEventListener('focusout', onFocusOut);
      window.visualViewport?.removeEventListener('resize', update);
    };
  }, []);

  if (!pastHero || footerVisible || contactVisible || keyboardActive) return null;

  return (
    <aside aria-label="Ações rápidas" className="mobile-action-bar fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 bg-background text-foreground xl:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <a href={buildWhatsAppLink('Olá! Gostaria de informações sobre o Esphera Glamping Eventos.')}
        target="_blank" rel="noopener noreferrer"
        className="flex min-h-[56px] items-center justify-center gap-2 text-[0.9375rem] font-semibold">
        <MessageCircle size={18} aria-hidden="true" /> WhatsApp
      </a>
      <Link href="/agendar-visita" className="flex min-h-[56px] items-center justify-center gap-2 bg-accent text-[0.9375rem] font-semibold text-accent-foreground">
        <CalendarDays size={18} aria-hidden="true" /> Solicitar visita
      </Link>
    </aside>
  );
}
