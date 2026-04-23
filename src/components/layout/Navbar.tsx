import Link from 'next/link';
import Image from 'next/image'; // <-- Importe o componente Image
import Button from '../../components/ui/Button';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] bg-white/95 backdrop-blur-sm border-b-[0.5px] border-black/10 flex items-center justify-between px-6 sm:px-8 h-[52px]">
      
      {/* Lado Esquerdo: Logo em Imagem */}
      <Link href="/" className="flex items-center gap-3 transition-opacity hover:opacity-80">
        <Image 
          src="/logo.jpg" /* Aponta para public/logo.png */
          alt="Logo Paróquia Santo Ambrósio" 
          width={36} /* Ajuste o tamanho conforme achar melhor */
          height={36} 
          className="object-contain rounded-full" /* rounded-full deixa redondinho, tire se a logo for quadrada/transparente */
        />
        {/* Opcional: Texto ao lado da logo, some em telas muito pequenas */}
        <span className="font-serif text-[14px] tracking-[0.15em] text-[var(--navy)] uppercase hidden sm:block">
          Santo Ambrósio
        </span>
      </Link>

      {/* Lado Direito: Links e Botão */}
      <div className="hidden md:flex items-center gap-6">
        <Link href="/" className="font-sans text-[12px] tracking-[0.06em] text-[var(--text)] transition-colors hover:text-[var(--gold)]">Início</Link>
        <Link href="/cultos" className="font-sans text-[12px] tracking-[0.06em] text-[var(--text)] transition-colors hover:text-[var(--gold)]">Cultos</Link>
        <Link href="/eventos" className="font-sans text-[12px] tracking-[0.06em] text-[var(--text)] transition-colors hover:text-[var(--gold)]">Eventos</Link>
        <Link href="/contato" className="font-sans text-[12px] tracking-[0.06em] text-[var(--text)] transition-colors hover:text-[var(--gold)]">Contato</Link>
        
        <Button href="/sobre" variant="primary">
          Primeira visita
        </Button>
      </div>
      
      {/* Botão do Menu Mobile (Hamburguer) - Placeholder caso não tenha feito ainda */}
      <div className="md:hidden flex items-center">
        <button className="text-[var(--navy)] p-2">
          <svg fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
      </div>
      
    </nav>
  );
}