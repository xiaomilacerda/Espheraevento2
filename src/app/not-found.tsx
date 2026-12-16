import Link from 'next/link';
import Lattice from '@/components/Lattice';

export default function NotFound() {
  return (
    <main className="ground-night relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-[var(--gut)] py-20 text-center">
      <Lattice className="absolute -bottom-px left-1/2 w-[230vw] max-w-none -translate-x-1/2 opacity-[0.16] md:w-[104vw]" />
      <p className="label relative">Esphera Glamping Eventos</p>
      <p className="t-giant relative mt-4">404</p>
      <h1 className="t-lg relative mt-5">Não encontramos esta página.</h1>
      <p className="relative mt-4 max-w-md">O caminho pode ter mudado. Você pode voltar ao início ou conversar com nossa equipe sobre o seu evento.</p>
      <Link href="/" className="btn-accent relative mt-8">Voltar ao início</Link>
    </main>
  );
}
