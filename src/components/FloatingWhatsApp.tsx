'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';

// Preserve the original contact destination and help content.
const WHATSAPP_URL = 'https://wa.me/5548988007389?text=Ol%C3%A1%21%20Vim%20pelo%20site%20do%20Esphera%20Glamping%20e%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es.';

export default function FloatingWhatsApp() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(true);
  const [closingVisible, setClosingVisible] = useState(false);
  const [balloonOpen, setBalloonOpen] = useState(false);
  const helpRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setBalloonOpen(false);
    setClosingVisible(false);
    const update = () => {
      const active = document.activeElement;
      const typing = active instanceof HTMLElement && (['INPUT','TEXTAREA','SELECT'].includes(active.tagName) || active.isContentEditable);
      const viewport = window.visualViewport;
      const keyboard = viewport ? window.innerHeight - viewport.height > 140 : false;
      setHidden(document.documentElement.dataset.espheraMenuOpen === 'true' || Boolean(document.querySelector('[data-gallery-dialog], [role="dialog"][aria-modal="true"]')) || typing || keyboard);
    };
    update();
    const onFocusOut = () => window.requestAnimationFrame(update);
    const observer = new MutationObserver(update);
    observer.observe(document.body, { childList: true, subtree: true });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-esphera-menu-open'] });
    document.addEventListener('focusin', update);
    document.addEventListener('focusout', onFocusOut);
    window.visualViewport?.addEventListener('resize', update);
    const seen = new Map<Element, boolean>();
    const targets = document.querySelectorAll('#site-footer, #contato, [data-hide-sticky-actions]');
    const io = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      entries.forEach(e => seen.set(e.target, e.isIntersecting));
      setClosingVisible(Array.from(seen.values()).some(Boolean));
    }) : null;
    targets.forEach(t => io?.observe(t));
    return () => {
      observer.disconnect();
      io?.disconnect();
      document.removeEventListener('focusin', update);
      document.removeEventListener('focusout', onFocusOut);
      window.visualViewport?.removeEventListener('resize', update);
    };
  }, [pathname]);

  useEffect(() => {
    if (hidden || closingVisible) setBalloonOpen(false);
  }, [hidden, closingVisible]);

  useEffect(() => {
    if (balloonOpen) closeRef.current?.focus();
  }, [balloonOpen]);

  const closeBalloon = () => {
    setBalloonOpen(false);
    requestAnimationFrame(() => helpRef.current?.focus());
  };

  if (hidden || closingVisible) return null;
  return (
    <div className="floating-whatsapp fixed bottom-6 right-6 z-[45] hidden flex-col items-end gap-3 xl:flex"
      onKeyDown={e => { if (e.key === 'Escape' && balloonOpen) { e.preventDefault(); closeBalloon(); } }}>
      {balloonOpen && (
        <div id="esphera-whatsapp-help" role="region" aria-label="Atendimento via WhatsApp"
          className="relative w-[17.5rem] bg-background p-6 pr-12 text-foreground">
          <button ref={closeRef} type="button" onClick={closeBalloon} aria-label="Fechar balão de atendimento"
            className="absolute right-1 top-1 flex h-11 w-11 items-center justify-center">
            <X size={18} aria-hidden="true" />
          </button>
          <p className="t-md">Atendimento pelo WhatsApp</p>
          <p className="t-small mt-2">Estamos aqui para ajudar você!</p>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="link t-small mt-2">
            Conversar no WhatsApp
          </a>
        </div>
      )}
      <div className="relative">
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Conversar no WhatsApp com o Esphera Glamping"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground transition-colors duration-300 hover:bg-background hover:text-foreground">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.55-3.7 8.24-8.23 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
          </svg>
        </a>
        <button ref={helpRef} type="button" onClick={() => balloonOpen ? closeBalloon() : setBalloonOpen(true)}
          aria-label={balloonOpen ? 'Fechar balão de atendimento' : 'Abrir balão de atendimento'}
          aria-expanded={balloonOpen} aria-controls={balloonOpen ? 'esphera-whatsapp-help' : undefined}
          className="absolute -left-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full">
          <span aria-hidden="true" className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">?</span>
        </button>
      </div>
    </div>
  );
}
