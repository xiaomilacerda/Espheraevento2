import Link from 'next/link';
import Lattice from '@/components/Lattice';
import Photo from '@/components/Photo';
import Reveal from '@/components/Reveal';
import { FOTO_5_ALTAR } from '@/lib/weddingPhotos';

export default function WeddingStorySection() {
  return (
    <>
      <section aria-label="Cerimônia e recepção entre as oliveiras" className="ground-dune sec">
        <div className="wrap">
          <figure className="story story-altar grid-12">
            <Reveal kind="photo" className="mr-[22vw] min-[900px]:mr-0">
              <Photo src={FOTO_5_ALTAR.src} alt={FOTO_5_ALTAR.alt} sizes="(max-width: 899px) 70vw, 25vw" />
            </Reveal>
            <figcaption>
              <p className="label mb-5 text-muted-foreground">Cerimônia e recepção</p>
              <p className="t-xl italic">
                O altar, as oliveiras e o ambiente natural: o cenário já está pronto para receber o seu sim.
              </p>
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="mini-weddings-heading" className="ground-sand overflow-hidden">
        <div className="wrap sec">
          <div className="story story-mini grid-12">
            <div>
              <p className="label mb-4 text-muted-foreground">Casamentos intimistas · Mini weddings</p>
              <h2 id="mini-weddings-heading" className="t-xl">
                Menos convidados, <em>mais significado.</em>
              </h2>
              <div className="mt-8 grid max-w-[35rem] gap-5">
                <p className="t-lead">
                  O mini wedding é uma escolha para casais que preferem reunir familiares e amigos próximos, valorizando cada encontro e cada detalhe. A cerimônia ganha proximidade, a celebração fica mais pessoal e a experiência se conecta à história dos noivos.
                </p>
                <p>
                  No Esphera, árvores, campos, açudes e a luz natural compõem uma atmosfera acolhedora e elegante. O luxo está também em viver tudo com calma, sem pressa e sem a formalidade dos grandes eventos.
                </p>
              </div>
              <Link href="/agendar-visita?tipo=casamentos" className="link mt-6">
                Conhecer o espaço para meu mini wedding
              </Link>
            </div>
            <Reveal kind="photo" className="ml-[14vw] mr-[calc(var(--gut)*-1)] min-[900px]:ml-0">
              <Photo src="/casamentos/11-esphera-recepcao-mesas-e-arranjos.webp" alt="Mesas e arranjos da recepção de casamento no Esphera" sizes="(max-width: 899px) 86vw, 42vw" />
            </Reveal>
          </div>
        </div>

        <div className="wrap pb-[var(--section)]">
          <div className="story story-weekend grid-12">
            <div>
              <p className="label mb-4 text-muted-foreground">Muito além de uma festa</p>
              <h2 className="t-xl max-w-[16ch]">E se o casamento durasse o fim de semana inteiro?</h2>
            </div>
            <div className="story-pair ml-[calc(var(--gut)*-1)]">
              <Reveal kind="photo">
                <Photo src="/casamentos/03-esphera-noivos-no-altar.webp" alt="Noivos se beijando no altar ao ar livre do Esphera Glamping" sizes="(max-width: 899px) 56vw, 33vw" />
              </Reveal>
              <Reveal kind="photo" delay={120}>
                <Photo src="/o-espaco/06-esphera-interior-com-vista-externa.webp" alt="Ambiente interno acolhedor do Esphera Glamping integrado à natureza" sizes="(max-width: 899px) 40vw, 24vw" />
              </Reveal>
            </div>
            <div className="mt-8 grid gap-5 min-[900px]:mt-0">
              <p className="t-lead">
                Imagine reunir padrinhos, familiares e amigos mais próximos para compartilhar momentos antes e depois da cerimônia. A hospedagem nos domos pode transformar o casamento em uma experiência de convivência, conforme a modalidade contratada.
              </p>
              <p>
                Sexta-feira para chegar e se encontrar. Sábado para celebrar. Domingo para prolongar as conversas, apreciar a natureza e aproveitar cada instante. Uma inspiração de como a experiência pode acontecer, não um pacote de serviços previamente incluído.
              </p>
            </div>
          </div>
        </div>

        <div className="ground-sage relative overflow-hidden">
          <Lattice className="absolute -bottom-px left-1/2 w-[190vw] max-w-none -translate-x-1/2 opacity-[0.16] md:w-[92vw]" />
          <div className="wrap sec relative text-center">
            <p className="label mb-4">A natureza como protagonista</p>
            <h2 className="t-xl mx-auto max-w-[14ch]">A natureza faz parte da decoração.</h2>
            <p className="t-lead mx-auto mt-8 max-w-[40rem]">
              Sob as oliveiras, com o céu aberto e os caminhos em meio ao verde, cada casal encontra diferentes possibilidades para celebrar com autenticidade. A decoração pode dialogar com a paisagem, permitindo que o rústico e o sofisticado convivam de forma natural.
            </p>
            <p className="t-lg mx-auto mt-14 max-w-[24ch] italic">
              Porque o casamento não precisa ser apenas um dia inesquecível. Ele pode ser um fim de semana inteiro para guardar na memória.
            </p>
            <p className="label mt-10">
              Esphera Glamping · Onde a natureza também celebra o amor.
            </p>
          </div>
        </div>

        <div className="ground-night">
          <div className="wrap">
            <div className="story story-free grid-12 pb-[var(--section)] min-[900px]:pb-0">
              <Reveal kind="photo" className="ml-[calc(var(--gut)*-1)] mr-[14vw] min-[900px]:mr-0">
                <Photo src="/casamentos/08-esphera-casal-luzes-da-festa.webp" alt="Noivos de mãos dadas sob as luzes da festa no Esphera Glamping" sizes="(max-width: 899px) 86vw, 42vw" ratio={0.8} focal="50% 55%" />
              </Reveal>
              <div>
                <p className="label mb-5">Espontaneidade e liberdade</p>
                <p className="t-lg italic">
                  Celebrar com leveza, alegria e a liberdade de criar uma festa com a sua cara.
                </p>
                <Link href="/agendar-visita?tipo=casamentos" className="link mt-8">
                  Solicitar uma visita
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
