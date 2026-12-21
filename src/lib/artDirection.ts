import type React from 'react';
import type { GalleryPhoto } from '@/lib/photoCatalog';

/** Direção de arte: função, proporção e ponto focal de cada fotografia.
 *  O acervo completo continua em photoCatalog.ts; aqui ficam só as escolhas de página. */

export type ArtPhoto = {
  src: string;
  alt: string;
  /** object-position a partir de 768px */
  focal?: string;
  /** object-position no celular */
  focalMobile?: string;
};

/** Pontos focais conferidos foto a foto, usados onde houver recorte. */
const FOCAL: Record<string, string> = {
  '/01-esphera-piscina-sede.webp': '42% 60%',
  '/02-esphera-criancas-brincando-por-do-sol.webp': '52% 45%',
  '/04-esphera-domos-passeio-a-cavalo.webp': '54% 60%',
  '/05-esphera-casal-fogueira-por-do-sol.webp': '48% 60%',
  '/06-esphera-domo-ofuro-por-do-sol.webp': '56% 62%',
  '/07-esphera-convivencia-gastronomia-por-do-sol.webp': '64% 60%',
  '/09-esphera-evento-corporativo-vista-aerea.webp': '52% 50%',
  '/casamentos/01-esphera-cerimonia-vista-geral.webp': '47% 40%',
  '/casamentos/02-esphera-sede-decorada-recepcao.webp': '62% 60%',
  '/casamentos/04-esphera-outro-casal-cerimonia-oliveiras.webp': '56% 50%',
  '/casamentos/05-esphera-noivos-celebrando-na-festa.webp': '50% 40%',
  '/casamentos/08-esphera-estrutura-externa-cerimonia.webp': '64% 55%',
  '/casamentos/12-esphera-saida-da-cerimonia.webp': '50% 44%',
  '/casamentos/13-esphera-detalhe-aliancas.webp': '48% 50%',
  '/casamentos/14-esphera-brinde-antes-da-cerimonia.webp': '50% 40%',
  '/casamentos/25-esphera-olhares-dos-noivos.webp': '50% 40%',
  '/casamentos/andre-danca.jpg': '50% 66%',
  '/eventos-corporativos-ambientacao/06-esphera-palestra-corporativa.webp': '56% 50%',
  '/eventos-corporativos-ambientacao/07-esphera-encontro-corporativo-noturno.webp': '58% 50%',
  '/gastronomia/01-esphera-assador-na-parrilla.webp': '54% 45%',
  '/gastronomia/05-esphera-assado-no-fogo-de-chao.webp': '62% 50%',
  '/o-espaco/07-esphera-balanco-ao-entardecer.webp': '48% 50%',
  '/o-espaco/andre-0089-sede-com-luminarias.jpg': '44% 50%',
  '/photography/celebracoes/andre-0083-festa-ao-ar-livre-iluminada.jpg': '50% 45%',
  '/retiros-e-reunioes-ambientacao/04-esphera-area-de-convivencia-por-do-sol.webp': '58% 50%',
  '/retiros-e-reunioes-ambientacao/andre-0079-convivencia-ao-redor-do-fogo.jpg': '48% 60%',
};

export function focalPoint(src: string): string {
  return FOCAL[src] || '50% 42%';
}

type HeroLayout = 'sky' | 'split' | 'arc' | 'base';

export type PageArt = {
  layout: HeroLayout;
  /** campo de cor da abertura */
  ground: 'sand' | 'night' | 'wine' | 'sage' | 'photo';
  hero: ArtPhoto;
  detail: ArtPhoto & { ratio: number; flip?: boolean };
  closing: ArtPhoto;
};

export const PAGE_ART: Record<string, PageArt> = {
  casamentos: {
    layout: 'split',
    ground: 'sand',
    hero: { src: '/casamentos/12-esphera-saida-da-cerimonia.webp', alt: 'Noiva morena sorrindo e celebrando de mãos dadas com o noivo na saída da cerimônia no Esphera Glamping', focal: '60% 32%', focalMobile: '58% 40%' },
    detail: { src: '/casamentos/09-esphera-cerimonia-entre-flores.webp', alt: 'Cerimônia entre flores no Esphera Glamping', ratio: 0.75 },
    closing: { src: '/casamentos/08-esphera-casal-luzes-da-festa.webp', alt: 'Noiva morena e noivo juntos sob iluminação acolhedora de casamento no Esphera Glamping', focal: '52% 26%', focalMobile: '50% 25%' },
  },
  'o-espaco': {
    layout: 'sky',
    ground: 'photo',
    hero: { src: '/o-espaco/02-esphera-paisagem-ao-entardecer.webp', alt: 'Paisagem ao entardecer com os domos no campo do Esphera Glamping', focal: '50% 30%', focalMobile: '40% 50%' },
    detail: { src: '/o-espaco/andre-0089-sede-com-luminarias.jpg', alt: 'Sede com luminárias no Esphera Glamping', focal: '44% 50%', focalMobile: '42% 50%', ratio: 0.82 },
    closing: { src: '/05-esphera-casal-fogueira-por-do-sol.webp', alt: 'Casal junto à fogueira ao pôr do sol no Esphera Glamping', focal: '50% 55%', focalMobile: '49% 50%' },
  },
  'eventos-corporativos': {
    layout: 'arc',
    ground: 'sand',
    hero: { src: '/09-esphera-evento-corporativo-vista-aerea.webp', alt: 'Vista aérea de confraternização com convidados, gastronomia e sede do Esphera', focal: '50% 62%', focalMobile: '53% 60%' },
    detail: { src: '/eventos-corporativos-ambientacao/01-esphera-palestra-turismo-experiencia.webp', alt: 'Palestra na sede do Esphera Glamping', focal: '50% 60%', ratio: 0.75, flip: true },
    closing: { src: '/eventos-corporativos-ambientacao/novo-encontro-ar-livre.jpg', alt: 'Encontro ao ar livre no Esphera Glamping', focal: '50% 40%', focalMobile: '52% 50%' },
  },
  'reunioes-empresariais': {
    layout: 'sky',
    ground: 'photo',
    hero: { src: '/retiros-e-reunioes-ambientacao/04-esphera-area-de-convivencia-por-do-sol.webp', alt: 'Área de convivência por do sol no Esphera Glamping', focal: '50% 40%', focalMobile: '60% 50%' },
    detail: { src: '/eventos-corporativos-ambientacao/nova-mesa-posta.jpg', alt: 'Mesa posta na sede do Esphera Glamping', ratio: 0.72 },
    closing: { src: '/retiros-e-reunioes-ambientacao/02-esphera-fogueira-e-horizonte.webp', alt: 'Fogueira e horizonte no Esphera Glamping', focal: '50% 60%', focalMobile: '46% 50%' },
  },
  'retiros-corporativos': {
    layout: 'split',
    ground: 'night',
    hero: { src: '/retiros-e-reunioes-ambientacao/02-esphera-experiencia-no-domo-ao-entardecer.webp', alt: 'Experiencia no domo ao entardecer no Esphera Glamping', focal: '50% 40%', focalMobile: '50% 45%' },
    detail: { src: '/retiros-e-reunioes-ambientacao/03-esphera-fogueira-e-paisagem.webp', alt: 'Fogueira e paisagem no Esphera Glamping', focal: '50% 60%', ratio: 0.78, flip: true },
    closing: { src: '/retiros-e-reunioes-ambientacao/andre-0079-convivencia-ao-redor-do-fogo.jpg', alt: 'Convivência ao redor do fogo no Esphera Glamping', focal: '50% 55%', focalMobile: '48% 50%' },
  },
  aniversarios: {
    layout: 'arc',
    ground: 'wine',
    hero: { src: '/photography/celebracoes/andre-0083-festa-ao-ar-livre-iluminada.jpg', alt: 'Festa ao ar livre iluminada no Esphera Glamping', focal: '50% 46%', focalMobile: '48% 50%' },
    detail: { src: '/photography/celebracoes/07-esphera-danca-na-festa.webp', alt: 'Dança na festa no Esphera Glamping', focal: '50% 30%', ratio: 0.72 },
    closing: { src: '/02-esphera-criancas-brincando-por-do-sol.webp', alt: 'Crianças brincando no Esphera durante o pôr do sol', focal: '50% 38%', focalMobile: '52% 45%' },
  },
  gastronomia: {
    layout: 'base',
    ground: 'photo',
    hero: { src: '/gastronomia/01-esphera-assador-na-parrilla.webp', alt: 'Assador na parrilla no Esphera Glamping', focal: '50% 34%', focalMobile: '60% 40%' },
    detail: { src: '/gastronomia/14-esphera-taca-ao-entardecer.webp', alt: 'Taça ao entardecer no Esphera Glamping', focal: '50% 70%', ratio: 0.72, flip: true },
    closing: { src: '/gastronomia/andre-0090-encontro-a-mesa.jpg', alt: 'Encontro à mesa no Esphera Glamping', focal: '50% 45%', focalMobile: '48% 50%' },
  },
  cerimonialistas: {
    layout: 'split',
    ground: 'sage',
    hero: { src: '/cerimonialistas-ambientacao/02-esphera-arranjos-e-velas.webp', alt: 'Arranjos e velas no Esphera Glamping', focal: '50% 60%', focalMobile: '50% 62%' },
    detail: { src: '/cerimonialistas-ambientacao/06-esphera-mesa-posta-detalhe.webp', alt: 'Mesa posta detalhe no Esphera Glamping', ratio: 0.72 },
    closing: { src: '/casamentos/02-esphera-sede-decorada-recepcao.webp', alt: 'Sede decorada recepção no Esphera Glamping', focal: '50% 60%', focalMobile: '64% 60%' },
  },
};

/** Fotos já usadas na composição da página, para não repetir na galeria final. */
export function pageArtSources(slug: string): string[] {
  const art = PAGE_ART[slug];
  return art ? [art.hero.src, art.detail.src, art.closing.src] : [];
}

/** Aberturas em que o cabeçalho transparente fica sobre fundo claro. */
export function headerInk(pathname: string): 'light' | 'dark' {
  const art = PAGE_ART[pathname.replace(/^\//, '')];
  if (art) return art.ground === 'sand' || art.ground === 'sage' ? 'dark' : 'light';
  return pathname === '/' || pathname === '/galeria' ? 'light' : 'dark';
}

/* ---------------------------------------------------------------- Galeria */

export type GalleryCell = { photo: GalleryPhoto; style: React.CSSProperties; sizes: string };

type Row = { count: number; sum: number };

/** Divide as fotos em fileiras completas, alternando uma fileira de destaque e uma mais densa.
 *  A soma das proporções de cada fileira fica o mais perto possível do alvo da vez. */
function rowsFor(ratios: number[], targets: readonly [number, number], maxPerRow: number): Row[] {
  const n = ratios.length;
  // cost[turn][end]: menor desvio para as primeiras "end" fotos, quando a próxima fileira usa targets[turn]
  const cost = [0, 1].map(() => new Array<number>(n + 1).fill(Infinity));
  const prev = [0, 1].map(() => new Array<number>(n + 1).fill(0));
  cost[0][0] = 0;
  for (let end = 1; end <= n; end += 1) {
    let sum = 0;
    for (let start = end - 1; start >= 0 && end - start <= maxPerRow; start -= 1) {
      sum += ratios[start];
      for (const turn of [0, 1]) {
        const off = Math.log(sum / targets[turn]);
        const value = cost[turn][start] + off * off * (off < 0 ? 1.6 : 1);
        if (value < cost[1 - turn][end]) { cost[1 - turn][end] = value; prev[1 - turn][end] = start; }
      }
    }
  }
  const rows: Row[] = [];
  let turn = cost[0][n] <= cost[1][n] ? 0 : 1;
  for (let end = n; end > 0; ) {
    const start = prev[turn][end];
    rows.unshift({ count: end - start, sum: ratios.slice(start, end).reduce((a, b) => a + b, 0) });
    end = start;
    turn = 1 - turn;
  }
  return rows;
}

function cellsFor(ratios: number[], target: readonly [number, number], maxPerRow: number, minRow: number) {
  return rowsFor(ratios, target, maxPerRow).flatMap((row, rowIndex, rows) => {
    const start = rows.slice(0, rowIndex).reduce((total, item) => total + item.count, 0);
    return ratios.slice(start, start + row.count).map((ratio) => {
      const width = ratio / row.sum;
      // Fileira curta demais (ex.: um retrato sozinho) recebe altura limitada.
      return { n: row.count, width, aspect: width * Math.max(row.sum, minRow) };
    });
  });
}

export function justify(photos: GalleryPhoto[], ratioOf: (src: string) => number, toneOf: (src: string) => string, batch: number): GalleryCell[] {
  const groups: GalleryPhoto[][] = [];
  for (let i = 0; i < photos.length; i += batch) groups.push(photos.slice(i, i + batch));
  // Sobra pequena entra na última fornada, para nunca deixar foto órfã em uma fileira.
  if (groups.length > 1 && groups[groups.length - 1].length < 4) {
    const rest = groups.pop() as GalleryPhoto[];
    groups[groups.length - 1] = [...groups[groups.length - 1], ...rest];
  }
  return groups.flatMap((group) => {
    const ratios = group.map((photo) => ratioOf(photo.src));
    const mobile = cellsFor(ratios, [1.4, 2.35], 3, 0.95);
    const desktop = cellsFor(ratios, [2.75, 3.8], 5, 2.1);
    return group.map((photo, i) => ({
      photo,
      sizes: `(max-width: 767px) ${Math.ceil(mobile[i].width * 92)}vw, ${Math.ceil(desktop[i].width * 92)}vw`,
      style: {
        '--n-m': mobile[i].n, '--w-m': mobile[i].width.toFixed(5), '--a-m': mobile[i].aspect.toFixed(5),
        '--n-d': desktop[i].n, '--w-d': desktop[i].width.toFixed(5), '--a-d': desktop[i].aspect.toFixed(5),
        '--fp': focalPoint(photo.src), '--tone': toneOf(photo.src),
      } as React.CSSProperties,
    }));
  });
}
