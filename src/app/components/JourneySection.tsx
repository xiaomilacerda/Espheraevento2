import React from 'react';
import ArcSteps from '@/components/ArcSteps';

const STEPS = [
  { number: '01', title: 'Conte sua ideia', text: 'Diga qual evento deseja realizar e, se já souber, a data e o número de convidados.' },
  { number: '02', title: 'Conheça o Esphera', text: 'Fale com a equipe e solicite uma visita presencial.' },
  { number: '03', title: 'Receba uma proposta', text: 'Receba uma proposta de acordo com o formato e as condições disponíveis.' },
];

export default function JourneySection() {
  return (
    <section id="jornada" className="ground-sand sec">
      <div className="wrap">
        <div className="mb-14 lg:mb-20 lg:text-center">
          <p className="label mb-4 text-muted-foreground">Como funciona</p>
          <h2 className="t-xl lg:mx-auto lg:max-w-[17ch]">
            Do primeiro contato ao seu próximo <em>grande encontro.</em>
          </h2>
        </div>
        <ArcSteps steps={STEPS} />
      </div>
    </section>
  );
}
