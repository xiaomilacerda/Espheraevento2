'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ALL_PHOTOS, CATEGORY_LABELS, type GalleryPhoto } from '@/lib/photoCatalog';
import { photoMeta, photoRatio } from '@/lib/photoMeta';
import { justify } from '@/lib/artDirection';
const BATCH = 12;

export default function GalleryExperience({ photos, sectionId = 'fotografias' }: { photos?: GalleryPhoto[]; sectionId?: string }) {
  const [category,setCategory] = useState('all');
  const [limit,setLimit] = useState(BATCH);
  const [selected,setSelected] = useState<number|null>(null);
  const [failed,setFailed] = useState<string[]>([]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement|null>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<{x:number;y:number}|null>(null);
  const list = useMemo(() => (photos || ALL_PHOTOS).filter(p => Boolean(photos) || category === 'all' || p.category === category), [photos, category]);
  const isAmbientCategory = !photos && (category === 'corporativos' || category === 'retiros-reunioes');
  const open = selected !== null;
  const change = (dir: number) => setSelected(i => i === null || !list.length ? null : (i + dir + list.length) % list.length);
  const close = () => setSelected(null);
  const markFailed = (src: string) => setFailed(prev => prev.includes(src) ? prev : [...prev,src]);
  useEffect(() => {
    if (!open) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        setSelected(i => i === null ? null : (i + (e.key === 'ArrowRight' ? 1 : -1) + list.length) % list.length);
      }
      if (e.key === 'Tab') {
        const buttons = dialog.current?.querySelectorAll<HTMLButtonElement>('button');
        if (!buttons?.length) return;
        const first = buttons[0], last = buttons[buttons.length-1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown',handler);
    return () => { document.body.style.overflow = overflow; document.removeEventListener('keydown',handler); requestAnimationFrame(() => { if (trigger.current?.isConnected) trigger.current.focus(); }); };
  },[open,list.length]);
  if (!list.length) return null;
  const current = selected === null ? null : list[selected];
  // Fileiras completas, calculadas a partir da proporção real de cada fotografia.
  const visible = justify(list.slice(0,limit), photoRatio, src => photoMeta(src)[2], BATCH);
  return <>
    <section id={sectionId} aria-labelledby={sectionId+'-title'} className="ground-sand sec">
      <div className="wrap">
        <div className="grid-12 items-end gap-y-4 pb-[clamp(2rem,4vw,4rem)]">
          <div className="col-span-12 lg:col-span-8">
            <p className="label mb-4 text-muted-foreground">Fotografias</p>
            <h2 id={sectionId+'-title'} className="t-xl max-w-[13ch]">{photos ? 'Mais detalhes para inspirar.' : 'Descubra o Esphera em imagens.'}</h2>
          </div>
          <p className="t-lead col-span-12 max-w-md lg:col-span-4 lg:pb-2">Explore os registros do espaço e amplie as fotografias para apreciar cada detalhe.</p>
        </div>
        {!photos && <div role="group" aria-label="Filtrar fotografias por categoria" className="filters mb-6">
          {Object.entries({all:'Todas',...CATEGORY_LABELS}).map(([key,label]) => <button key={key} type="button" aria-pressed={category===key} onClick={()=>{setCategory(key);setLimit(BATCH);setSelected(null);}}>{label}</button>)}
        </div>}
        {isAmbientCategory ? <p className="t-small mb-5 max-w-xl text-muted-foreground">Registros de ambientação e possibilidades de uso do espaço, não de eventos empresariais confirmados.</p> : null}
        <p className="t-small mb-4 text-muted-foreground" aria-live="polite">{Math.min(limit,list.length)} de {list.length} fotografias</p>
        <div className="editorial-gallery">
          {visible.map(({photo,style,sizes},index)=>(
            <figure key={photo.src} style={style}>
              <button type="button" onClick={e=>{trigger.current=e.currentTarget;setSelected(index);}} aria-label={'Ampliar: '+photo.label}>
                {failed.includes(photo.src) ? <span className="flex h-full items-center justify-center p-3 text-sm text-background">Imagem indisponível</span> :
                  <Image src={photo.src} alt={photo.alt} fill loading="lazy" sizes={sizes} onError={()=>markFailed(photo.src)} />}
              </button>
              <figcaption className="sr-only">{photo.label}</figcaption>
            </figure>
          ))}
        </div>
        {limit < list.length && <div className="mt-10 text-center"><button type="button" onClick={()=>setLimit(n=>n+BATCH)} className="btn-primary">Ver mais fotografias ({list.length-limit})</button></div>}
      </div>
    </section>
    {current && <div ref={dialog} data-gallery-dialog role="dialog" aria-modal="true" aria-label={`Fotografia ampliada: ${current.label}`} className="lightbox" onTouchStart={e=>{swipeStart.current={x:e.touches[0].clientX,y:e.touches[0].clientY};}} onTouchEnd={e=>{const start=swipeStart.current;swipeStart.current=null;if(!start)return;const dx=e.changedTouches[0].clientX-start.x;const dy=e.changedTouches[0].clientY-start.y;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4)change(dx<0?1:-1);}}>
      <div className="lightbox__row">
        <p className="tabular-nums">{(selected ?? 0)+1} / {list.length} · {CATEGORY_LABELS[current.category]}</p>
        <button ref={closeRef} type="button" aria-label="Fechar fotografia" onClick={close}><X size={22} aria-hidden="true" /></button>
      </div>
      <div className="lightbox__image" onMouseDown={e=>{if(e.target===e.currentTarget)close();}}>
        {failed.includes(current.src) ? <p className="flex h-full items-center justify-center">Imagem indisponível.</p> : <Image src={current.src} alt={current.alt} fill sizes="100vw" onError={()=>markFailed(current.src)} className="pointer-events-none object-contain" />}
      </div>
      <div className="lightbox__row">
        <button type="button" onClick={()=>change(-1)}><ChevronLeft size={20} aria-hidden="true" /> Anterior</button>
        <p className="hidden text-center sm:block" aria-live="polite">{current.label}</p>
        <button type="button" onClick={()=>change(1)}>Próxima <ChevronRight size={20} aria-hidden="true" /></button>
      </div>
      <p className="t-small pb-2 text-center sm:hidden">{current.label}</p>
    </div>}
  </>;
}
