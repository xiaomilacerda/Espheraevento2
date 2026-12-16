import React from 'react';
import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import '../styles/tailwind.css';
import StructuredData from '@/components/StructuredData';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { SITE_URL, INDEX_ENABLED } from '@/lib/siteConfig';

// Fontes hospedadas no projeto: sem requisição externa e sem bloquear a primeira dobra.
const fraunces = localFont({
  src: [
    { path: '../fonts/fraunces-display.woff2', weight: '300 400', style: 'normal' },
    { path: '../fonts/fraunces-display-italic.woff2', weight: '300 400', style: 'italic' },
  ],
  variable: '--font-fraunces',
  display: 'swap',
  fallback: ['Georgia', 'serif'],
  adjustFontFallback: 'Times New Roman',
});
const jakarta = localFont({
  src: [{ path: '../fonts/plus-jakarta-sans.woff2', weight: '400 700', style: 'normal' }],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
  fallback: ['Arial', 'sans-serif'],
  adjustFontFallback: 'Arial',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Espaço para Eventos em Gravataí | Esphera Glamping',
  description:
    'Casamentos, eventos corporativos e celebrações em meio à natureza em Gravataí. Conheça o Esphera Glamping e solicite uma visita.',
  robots: {
    index: INDEX_ENABLED, follow: INDEX_ENABLED,
    googleBot: { index: INDEX_ENABLED, follow: INDEX_ENABLED },
  },
  alternates: { canonical: '/' },
  openGraph: {
    siteName: 'Esphera Glamping Eventos',
    type: 'website', locale: 'pt_BR',
    url: '/',
    title: 'Espaço para Eventos em Gravataí | Esphera Glamping',
    description: 'Casamentos, eventos corporativos e celebrações na natureza em Gravataí, RS.',
    images: [{ url: '/casamentos/01-esphera-cerimonia-vista-geral.webp', alt: 'Casamento ao ar livre no Esphera Glamping' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/casamentos/01-esphera-cerimonia-vista-geral.webp'],
  },
  icons: {
    icon: [{ url: '/favicon.ico', type: 'image/x-icon' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={fraunces.variable + ' ' + jakarta.variable}>
      <body>
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-background focus:p-3 focus:text-primary">Ir para o conteúdo</a>
        <StructuredData />
        {children}
        <FloatingWhatsApp />

        {/* A versão publicada não carrega scripts do editor Rocket.new. */}

        <script type="module" async src="https://static.rocket.new/rocket-web.js?_cfg=https%3A%2F%2Fespheragla4493back.builtwithrocket.new&_be=https%3A%2F%2Fappanalytics.rocket.new&_v=0.1.21" />
        <script type="module" defer src="https://static.rocket.new/rocket-shot.js?v=0.0.3" /></body>
    </html>
  );
}