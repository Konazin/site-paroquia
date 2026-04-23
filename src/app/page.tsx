import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/ui/Button';
import Eventos from '../components/sections/Eventos';

export default function Home() {
  return (
    <main className="min-h-screen pt-[52px]">
      <Navbar />

      {/* Seção Hero */}
      <section id="hero" className="h-[60vh] min-h-[380px] flex items-center justify-center relative overflow-hidden">
        
        {/* Cruz de Fundo Minimalista */}
        <svg 
          className="absolute w-[420px] h-[420px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none text-[var(--gold)] opacity-26" 
          viewBox="0 0 100 100" 
          fill="currentColor"
        >
          <path d="M48 15 h4 v25 h25 v4 h-25 v41 h-4 v-41 h-25 v-4 h25 z" />
        </svg>

        {/* Círculos */}
        <div className="absolute w-[360px] h-[360px] rounded-full border border-black/5 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
        <div className="absolute w-[270px] h-[270px] rounded-full border border-black/5 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

        {/* Conteúdo Central */}
        <div className="text-center relative z-10 px-6">
          <p className="font-serif text-[13px] italic font-light tracking-[0.12em] text-[#666] mb-2.5">
            Onde sua alma se encontra acolhida
          </p>
          <div className="font-['Great_Vibes'] text-[clamp(44px,7vw,68px)] leading-[1.05] text-[var(--text)]">
            Um lugar de <span className="text-[var(--gold)]">fé,</span>
          </div>
          <div className="font-['Great_Vibes'] text-[clamp(44px,7vw,68px)] leading-[1.05] text-[var(--text)] mb-6">
            Amor e esperança
          </div>
          <div className="flex gap-2.5 justify-center flex-wrap">
            <Button href="/sobre" variant="gold">Conheça nossa história</Button>
            <Button href="/cultos" variant="outline">Horários dos cultos</Button>
          </div>
        </div>
      </section>

      {/* Seção de Horários */}
      <section id="horarios" className="py-[60px] px-8 max-w-[860px] mx-auto">
        <p className="section-label">Cultos & Sacramentos</p>
        <h2 className="section-title">Horários das Missas</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[15px]">
          <div className="border border-black/10 p-5 rounded-[2px] bg-[var(--cream)]">
            <div className="font-sans text-[10px] tracking-[0.15em] font-medium text-[var(--gold)] mb-2">TERÇA A SÁBADO</div>
            <div className="font-serif text-[24px] mb-1">19:00</div>
            <div className="font-sans text-[11px] text-[#666]">Missa paroquial</div>
          </div>
          
          <div className="border border-black/10 p-5 rounded-[2px] bg-[var(--cream)]">
            <div className="font-sans text-[10px] tracking-[0.15em] font-medium text-[var(--gold)] mb-2">DOMINGO</div>
            <div className="font-serif text-[24px] mb-1">09:00 <span className="text-[16px] text-[#888]">&amp;</span> 17:00</div>
            <div className="font-sans text-[11px] text-[#666]">Missa dominical</div>
          </div>
        </div>
      </section>

      {/* Seção de Eventos */}
      <Eventos />

      <Footer />
    </main>
  );
}