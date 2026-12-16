import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Lattice from '@/components/Lattice';
import { MAPS_URL, PHONE_DISPLAY, VISIT_MESSAGE, buildWhatsAppLink } from '@/components/siteData';

const eventLinks = [
  ['Casamentos', '/casamentos'],
  ['Eventos corporativos', '/eventos-corporativos'],
  ['Reuniões empresariais', '/reunioes-empresariais'],
  ['Retiros corporativos', '/retiros-corporativos'],
  ['Aniversários', '/aniversarios'],
];

const knowLinks = [
  ['O espaço', '/o-espaco'],
  ['Gastronomia', '/gastronomia'],
  ['Galeria', '/galeria'],
  ['Cerimonialistas', '/cerimonialistas'],
  ['Solicitar visita', '/agendar-visita'],
];

export default function Footer() {
  return (
    <footer id="site-footer" className="ground-wine relative overflow-hidden">
      <div className="wrap relative z-[1] pb-8 pt-[clamp(4.5rem,9vw,9rem)]">
        <p className="label mb-3">Fale com o Esphera</p>
        <a href={buildWhatsAppLink(VISIT_MESSAGE)} target="_blank" rel="noopener noreferrer" aria-label={"Conversar no WhatsApp " + PHONE_DISPLAY} className="footer-phone -ml-[0.03em] inline-block">(51) 99296-4192</a>
        <div className="mt-5 flex flex-wrap gap-x-10 gap-y-1">
          <p>Atendimento: segunda a sexta, 14h às 18h</p>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-8 items-center font-semibold underline decoration-1 underline-offset-4">Como chegar</a>
        </div>

        <div className="grid-12 mt-[clamp(4rem,8vw,8rem)] gap-y-12">
          <div className="col-span-12 md:col-span-4">
            <Link href="/" className="inline-flex items-center" aria-label="Esphera Glamping Eventos — início">
              <Image src="/branding/esphera-wordmark-light.svg" alt="Esphera Glamping" width={185} height={72} className="h-[72px] w-auto" />
            </Link>
            <p className="mt-6 max-w-xs">
              Se desconectar para reconectar. Natureza, encontros e experiências em Gravataí, RS.
            </p>
          </div>

          <div className="col-span-6 md:col-span-3 xl:col-span-2 xl:col-start-6">
            <p className="label mb-3 opacity-75">Eventos</p>
            <ul>
              {eventLinks.map(([label, href]) => <li key={href}><Link href={href} className="inline-flex min-h-9 items-center leading-tight underline-offset-4 hover:underline">{label}</Link></li>)}
            </ul>
          </div>
          <div className="col-span-6 md:col-span-2">
            <p className="label mb-3 opacity-75">Conheça</p>
            <ul>
              {knowLinks.map(([label, href]) => <li key={href}><Link href={href} className="inline-flex min-h-9 items-center leading-tight underline-offset-4 hover:underline">{label}</Link></li>)}
            </ul>
          </div>

          <address className="col-span-12 not-italic md:col-span-3">
            <p className="label mb-3 opacity-75">Localização</p>
            Estrada do Gravatá, 4800<br />
            Barro Vermelho<br />
            Gravataí — RS, Brasil
            <p className="mt-4">Visitas mediante agendamento e confirmação.</p>
          </address>
        </div>

        <div className="t-small mt-[clamp(3.5rem,6vw,6rem)] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date()?.getFullYear()} Esphera Glamping Eventos</p>
          <div className="flex flex-wrap gap-6">
            <Link href="/politica-de-privacidade" className="inline-flex min-h-8 items-center underline decoration-1 underline-offset-4">Privacidade</Link>
            <a href="https://espheraglamping.com.br/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-8 items-center underline decoration-1 underline-offset-4">Site institucional</a>
          </div>
        </div>
      </div>
      <Lattice className="absolute -bottom-px right-[-28vw] w-[120vw] opacity-[0.13] md:right-[-14vw] md:w-[78vw]" />
    </footer>
  );
}
