import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileActionBar from '@/components/MobileActionBar';
import { FORM_URL, VISIT_MESSAGE, buildWhatsAppLink } from '@/components/siteData';

export const metadata: Metadata = {
  title: 'Privacidade e Dados Pessoais | Esphera Glamping Eventos',
  description: 'Saiba como os contatos do site de eventos Esphera são encaminhados ao formulário oficial e ao WhatsApp comercial.',
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <main id="conteudo" className="min-h-screen bg-background">
      <Header />
      <article className="wrap mx-auto max-w-[52rem] pb-[var(--section)] pt-[calc(var(--header)+clamp(1.5rem,4vw,4rem))]">
        <Link href="/" className="t-small inline-flex min-h-11 items-center underline decoration-1 underline-offset-4">← Voltar ao início</Link>
        <p className="label mt-8 text-muted-foreground">Transparência · Versão de apresentação</p>
        <h1 className="t-xl mt-4">Privacidade e dados pessoais.</h1>
        <p className="t-lead mt-8">
          Esta página descreve o funcionamento da versão de apresentação do site de eventos. A política de privacidade definitiva, com identificação do controlador, finalidades, bases legais, prazo de retenção e direitos dos titulares, ainda precisa ser validada pelo responsável antes do lançamento oficial.
        </p>

        <section className="mt-14 space-y-4">
          <h2 className="t-lg">Contato e pré-atendimento</h2>
          <p>O formulário guiado neste site usa os dados fornecidos para montar uma mensagem no próprio navegador. A mensagem só chega ao Esphera se você escolher continuar e enviá-la pelo WhatsApp. O site não confirma automaticamente visitas, datas ou reservas.</p>
          <p>Também oferecemos o <a className="underline" href={FORM_URL} target="_blank" rel="noopener noreferrer">formulário oficial de eventos</a>. Ao acessá-lo, você utiliza um serviço externo do Google, sujeito às suas próprias políticas.</p>
        </section>

        <section className="mt-14 space-y-4">
          <h2 className="t-lg">Serviços externos e informações técnicas</h2>
          <p>Ao iniciar uma conversa pelo WhatsApp, o atendimento ocorre em um serviço da Meta. O ambiente de hospedagem e as ferramentas técnicas da plataforma podem tratar dados necessários ao funcionamento, segurança e diagnóstico do site, conforme a configuração utilizada.</p>
          <p>Antes do lançamento oficial, deverão ser verificados os fornecedores efetivamente ativos, as configurações de métricas e eventuais necessidades de consentimento.</p>
        </section>

        <section className="mt-14 space-y-4">
          <h2 className="t-lg">Contato</h2>
          <p>Para informações sobre o atendimento comercial ou os dados que você compartilhou nos canais oficiais, converse diretamente com a equipe do Esphera.</p>
          <a className="btn-primary mt-4" href={buildWhatsAppLink(VISIT_MESSAGE)} target="_blank" rel="noopener noreferrer">Conversar com o Esphera</a>
        </section>
      </article>
      <Footer />
      <MobileActionBar />
    </main>
  );
}
