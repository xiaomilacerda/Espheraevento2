import React from 'react';
import Link from 'next/link';
import Photo from '@/components/Photo';
import Reveal from '@/components/Reveal';
import { IMAGES } from '@/components/siteData';

export default function SpaceAndTasteSection() {
  return (
    <>
      <section id="espaco" aria-labelledby="espaco-titulo" className="ground-night mt-[var(--section)] overflow-hidden pb-[var(--section)]">
        <div className="space-view">
          <Photo
            src="/03-esphera-vista-aerea-por-do-sol.webp"
            alt="Vista aérea do Esphera e dos domos durante o pôr do sol"
            sizes="(max-width: 767px) 100vw, 100vw"
            focal="50% 30%"
            focalMobile="66% 50%"
          />
          <div className="space-view__title">
            <p className="label mb-4">O espaço</p>
            <h2 id="espaco-titulo" className="t-xl mx-auto max-w-[14ch]">
              O espaço para <em>encontrar e celebrar.</em>
            </h2>
          </div>
        </div>

        <p className="space-eight">
          <span>8</span> <small>domos geodésicos</small>
        </p>

        <div className="wrap">
          <div className="space-body grid-12">
            <Reveal className="space-body__text">
              <p className="t-lead">
                A sede principal oferece 240 m² de área coberta, com capacidade para até 90 pessoas, conforme a configuração do evento. Jardins, açudes e áreas externas ampliam as possibilidades para celebrar e reunir pessoas em meio à natureza.
              </p>
              <p className="mt-6 max-w-[34rem] opacity-90">
                <strong className="font-semibold">Mais tempo para viver a experiência.</strong> Os oito domos geodésicos podem complementar sua celebração ou ser aproveitados em uma estadia independente. Para eventos maiores, a equipe avalia o uso das áreas externas e eventuais estruturas complementares.
              </p>
              <Link href="/o-espaco" className="link mt-6">Conhecer o espaço</Link>
            </Reveal>
            <Reveal kind="photo" className="space-body__photo">
              <Photo
                src="/04-esphera-domos-passeio-a-cavalo.webp"
                alt="Domo geodésico e deck em área verde do Esphera Glamping"
                sizes="(max-width: 899px) 100vw, 60vw"
                ratio={0.94}
                ratioMobile={0.9}
                focal="46% 70%"
                focalMobile="46% 70%"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section id="gastronomia" aria-labelledby="gastronomia-titulo" className="ground-wine sec overflow-hidden">
        <div className="wrap">
          <div className="fire grid-12">
            <div className="fire__title">
              <p className="label mb-4">Gastronomia</p>
              <h2 id="gastronomia-titulo" className="t-giant lg:max-w-[19ch]">
                A brasa também faz parte do <em>encontro.</em>
              </h2>
            </div>
            <Reveal kind="photo" className="fire__main">
              <Photo
                src={IMAGES.food}
                alt="Assador fatiando cortes de carne em bancada no espaço de eventos Esphera"
                sizes="(max-width: 899px) 100vw, 66vw"
                ratio={1.36}
                ratioMobile={0.9}
                focal="50% 60%"
                focalMobile="58% 45%"
              />
            </Reveal>
            <Reveal kind="photo" className="fire__side">
              <Photo
                src="/gastronomia/14-esphera-taca-ao-entardecer.webp"
                alt="Taça ao entardecer no Esphera Glamping"
                sizes="(max-width: 899px) 48vw, 25vw"
              />
            </Reveal>
            <div className="fire__note">
              <p className="t-md italic">O espaço da brasa.</p>
              <p className="t-small mt-1 opacity-80">Parrilla · Esphera</p>
            </div>
            <Reveal className="fire__text">
              <p className="t-lead">
                Parrilla uruguaia, forno a lenha e cozinha de apoio abrem possibilidades para churrascos, almoços, jantares e encontros ao redor do fogo. Cada celebração pode ganhar sabores e fornecedores escolhidos para a ocasião.
              </p>
              <p className="mt-5 opacity-85">Os serviços gastronômicos e os profissionais envolvidos são definidos em cada proposta.</p>
              <Link href="/gastronomia" className="link mt-6">Explorar gastronomia</Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
