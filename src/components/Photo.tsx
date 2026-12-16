import React from 'react';
import Image from 'next/image';
import { photoMeta } from '@/lib/photoMeta';
import { focalPoint } from '@/lib/artDirection';

interface PhotoProps {
  src: string;
  alt: string;
  /** largura efetiva por tela: define qual arquivo o navegador baixa */
  sizes: string;
  /** proporção do quadro; sem valor, usa a proporção original da foto */
  ratio?: number;
  ratioMobile?: number;
  focal?: string;
  focalMobile?: string;
  priority?: boolean;
  quality?: number;
  className?: string;
  /** ocupa todo o elemento pai */
  fill?: boolean;
}

/** Quadro de fotografia: reserva o espaço, preenche com a cor média e recorta no ponto focal. */
export default function Photo({ src, alt, sizes, ratio, ratioMobile, focal, focalMobile, priority = false, quality, className = '', fill = false }: PhotoProps) {
  const [width, height, tone] = photoMeta(src);
  const style: Record<string, string> = { '--tone': tone, '--fp': focal || focalPoint(src) };
  if (!fill) style['--ar'] = (ratio || width / height).toFixed(4);
  if (ratioMobile) style['--ar-m'] = String(ratioMobile);
  if (focalMobile) style['--fp-m'] = focalMobile;
  return (
    <div className={'photo ' + (fill ? 'photo--fill ' : '') + className} style={style as React.CSSProperties}>
      <Image src={src} alt={alt} fill sizes={sizes} quality={quality} {...(priority ? { priority: true } : { loading: 'lazy' as const })} />
    </div>
  );
}
