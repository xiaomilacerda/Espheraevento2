'use client';

import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Photo from '@/components/Photo';
import Reveal from '@/components/Reveal';
import {
  FORM_URL,
  MAPS_URL,
  PHONE_DISPLAY,
  buildWhatsAppLink,
} from '@/components/siteData';

const EVENT_TYPES = [
  'Casamento / mini wedding',
  'Evento corporativo',
  'Reunião empresarial',
  'Retiro / imersão',
  'Aniversário / celebração',
  'Sou cerimonialista / produtor',
];

export default function VisitFormSection({ initialType = '', photo = false }: { initialType?: string; photo?: boolean }) {
  const [name, setName] = useState('');
  const [type, setType] = useState(initialType);
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !type) {
      setError('Informe seu nome e o tipo de evento para continuar.');
      return;
    }
    setError('');
    const lines = [
      'Olá! Gostaria de consultar as possibilidades de evento no Esphera Glamping e combinar uma visita.',
      '',
      `Nome: ${name.trim()}`,
      `Tipo de evento: ${type}`,
      date.trim() ? `Data ou período: ${date.trim()}` : '',
      guests.trim() ? `Convidados (estimativa): ${guests.trim()}` : '',
      notes.trim() ? `Observações: ${notes.trim()}` : '',
    ].filter(Boolean);
    // Direct navigation avoids popup blockers and keeps the prefilled message intact.
    const link = buildWhatsAppLink(lines.join('\n'));
    window.location.assign(link);
  };

  return (
    <section id="contato" className="ground-night relative">
      {photo && (
        <div className="visit-photo">
          <Photo
            src="/05-esphera-casal-fogueira-por-do-sol.webp"
            alt="Casal junto à fogueira ao pôr do sol no Esphera Glamping"
            sizes="(max-width: 767px) 100vw, 100vw"
            ratio={1.72}
            focal="50% 62%"
            focalMobile="49% 60%"
          />
        </div>
      )}

      <div className="wrap sec">
        <div className="visit-grid grid-12">
          <Reveal className="flex flex-col justify-between gap-12">
            <div>
              <p className="label mb-4">Solicite uma visita</p>
              <h2 className="t-xl">
                O próximo capítulo da sua história pode começar <em>aqui.</em>
              </h2>
              <p className="t-lead mt-7 max-w-lg">
                Vamos conversar sobre o encontro que você deseja realizar? A melhor forma de imaginar seu evento é conhecer o espaço pessoalmente.
              </p>
            </div>

            <div className="grid gap-4">
              <address className="not-italic">
                Estrada do Gravatá, 4800 — Barro Vermelho
                <br />
                Gravataí, RS ·{' '}
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold underline decoration-1 underline-offset-4">
                  Ver rota
                </a>
              </address>
              <p>{PHONE_DISPLAY}</p>
              <p>Segunda a sexta, das 14h às 18h</p>
              <p className="t-small opacity-80">
                Visitas sujeitas a agendamento e confirmação pela equipe.
              </p>
            </div>
          </Reveal>

          <Reveal>
          <form onSubmit={handleSubmit} noValidate className="visit-form">
            <h3 className="t-lg">Conte um pouco sobre seu evento</h3>
            <p className="mt-4">
              Preencha o essencial para preparar uma mensagem e conversar com a equipe pelo WhatsApp.
            </p>
            <p className="t-small mt-4 text-muted-foreground">
              Prefere enviar uma solicitação por formulário, sem abrir o WhatsApp?{' '}
              <a href={FORM_URL} target="_blank" rel="noopener noreferrer"
                className="font-semibold text-primary underline decoration-1 underline-offset-4">
                Preencher formulário oficial
              </a>.
              Escolha uma das opções antes de preencher, sem precisar repetir seus dados.
            </p>

            <div className="mt-9 grid gap-7">
              <div>
                <label htmlFor="name" className="label block">Nome <span aria-hidden="true">*</span></label>
                <input id="name" name="nome" value={name} onChange={(e) => { setName(e.target.value); if (error) setError(""); }} className="field" placeholder="Como podemos chamar você?" autoComplete="name" maxLength={100} required aria-required="true" aria-invalid={!!error && !name.trim()} aria-describedby={error && !name.trim() ? 'visit-form-error' : undefined} />
              </div>
              <div>
                <label htmlFor="type" className="label block">Tipo de evento <span aria-hidden="true">*</span></label>
                <select id="type" name="tipo_evento" value={type} onChange={(e) => { setType(e.target.value); if (error) setError(""); }} className="field" required aria-required="true" aria-invalid={!!error && !type} aria-describedby={error && !type ? 'visit-form-error' : undefined}>
                  <option value="">Selecione</option>
                  {EVENT_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div className="grid gap-7 sm:grid-cols-2">
                <div>
                  <label htmlFor="date" className="label block">Data ou período (opcional)</label>
                  <input id="date" name="periodo" value={date} onChange={(e) => setDate(e.target.value)} maxLength={100} className="field" placeholder="Ex.: março de 2027 ou a definir" />
                </div>
                <div>
                  <label htmlFor="guests" className="label block">Número aproximado (opcional)</label>
                  <input id="guests" name="convidados" value={guests} onChange={(e) => setGuests(e.target.value)} className="field" placeholder="Ex.: 30 pessoas ou a definir" maxLength={60} />
                </div>
              </div>
              <div>
                <label htmlFor="notes" className="label block">Informações adicionais (opcional)</label>
                <textarea id="notes" name="observacoes" value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} maxLength={700} className="field" placeholder="Descreva o formato ou alguma necessidade importante" />
              </div>
            </div>

            {error && (
              <p id="visit-form-error" role="alert" className="mt-5 font-semibold text-destructive">{error}</p>
            )}

            <div className="mt-9">
              <button type="submit" className="btn-primary w-full">
                Solicitar atendimento no WhatsApp
                <ArrowRight size={18} aria-hidden="true" />
              </button>
              <p className="t-small mt-4 text-muted-foreground">
                Ao continuar, o WhatsApp abrirá com os dados informados. Revise e envie a mensagem.
                A visita só será marcada após confirmação da equipe.
              </p>
            </div>
          </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
