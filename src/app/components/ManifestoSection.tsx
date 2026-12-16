import React from 'react';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import Photo from '@/components/Photo';
import Reveal from '@/components/Reveal';
import { IMAGES } from '@/components/siteData';

export default function ManifestoSection() {
  // Select the approved replacement when its local WebP has been uploaded.
  const replacement = '/o-espaco/manifesto-esphera.webp';
  const manifestoImage = existsSync(join(process.cwd(), 'public', 'o-espaco', 'manifesto-esphera.webp'))
    ? replacement
    : IMAGES.manifesto;
  return (
    <section id="manifesto" className="manifesto pb-[var(--section)]">
      <div className="manifesto__head">
        <p className="label mb-5 text-muted-foreground">Manifesto</p>
        <h2 className="t-xl">
          Um lugar para <em>encontrar pessoas</em> e viver o presente.
        </h2>
      </div>

      <div className="manifesto__body grid-12">
        <Reveal kind="photo" className="manifesto__photo">
          <Photo
            src={manifestoImage}
            alt="Ambiente coberto da sede do Esphera Glamping em Gravataí"
            sizes="(max-width: 899px) 94vw, 58vw"
            ratio={1.28}
            ratioMobile={0.95}
            focal="50% 50%"
            focalMobile="46% 50%"
          />
        </Reveal>
        <Reveal className="manifesto__text">
          <p className="t-lead">
            Imagine celebrar em meio à natureza, criar conexões e viver momentos inesquecíveis. Espaços especiais para eventos e a possibilidade de hospedagem nos domos, juntos ou separadamente. Porque algumas experiências merecem ser vividas sem pressa.
          </p>
        </Reveal>
        <blockquote className="manifesto__quote">
          <p className="t-xl italic" style={{ color: 'var(--burgundy)' }}>
            “Se desconectar para reconectar.”
          </p>
          <footer className="label mt-6 text-muted-foreground">Conceito da marca Esphera</footer>
        </blockquote>
      </div>
    </section>
  );
}
