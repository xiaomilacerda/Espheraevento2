import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileActionBar from '@/components/MobileActionBar';
import VisitFormSection from '@/app/components/VisitFormSection';

export const metadata: Metadata = {
  title: 'Solicitar Proposta e Visita | Esphera Glamping',
  description: 'Conte sobre seu evento em Gravataí e solicite uma proposta ou visita presencial, sujeita à confirmação da equipe.',
  alternates: { canonical: '/agendar-visita' },
  openGraph: {
    title: 'Solicitar Visita | Esphera Glamping Eventos',
    description: 'Converse sobre seu evento e solicite uma visita ao Esphera Glamping em Gravataí.',
    url: '/agendar-visita',
  },
};

const typeLabels: Record<string, string> = {
  casamentos: 'Casamento / mini wedding',
  'eventos-corporativos': 'Evento corporativo',
  'reunioes-empresariais': 'Reunião empresarial',
  'retiros-corporativos': 'Retiro / imersão',
  aniversarios: 'Aniversário / celebração',
  cerimonialistas: 'Sou cerimonialista / produtor',
};

export default async function AgendarVisitaPage({
  searchParams,
}: {
  searchParams: Promise<{ tipo?: string }>;
}) {
  const { tipo } = await searchParams;
  return (
    <main id="conteudo" className="min-h-screen bg-background">
      <Header />
      <section className="ground-dune">
        <div className="wrap pb-[clamp(3rem,6vw,6rem)] pt-[calc(var(--header)+clamp(1rem,3vw,3rem))]">
          <nav aria-label="Caminho da página" className="crumbs mb-6">
            <Link href="/">Início</Link>
            <span className="mx-2.5" aria-hidden="true">/</span>
            <span aria-current="page">Solicitar visita</span>
          </nav>
          <p className="label mb-4">Seu evento começa aqui</p>
          <div className="grid items-end gap-7 lg:grid-cols-[minmax(0,1fr)_26rem]">
            <h1 className="t-giant max-w-[11ch]">Solicite uma visita ao Esphera.</h1>
            <p className="t-lead lg:pb-3">Conte um pouco sobre o encontro que você está planejando. A equipe conversa sobre as possibilidades e combina uma visita presencial mediante confirmação.</p>
          </div>
        </div>
      </section>
      <VisitFormSection initialType={typeLabels[tipo || ''] || ''} />
      <Footer />
      <MobileActionBar />
    </main>
  );
}
