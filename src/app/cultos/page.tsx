import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';

export default function CultosPage() {
  return (
    <main className="min-h-screen pt-[52px] flex flex-col bg-[var(--cream)]">
      <Navbar />

      <div className="flex-grow py-16 px-6 sm:px-8 max-w-[860px] mx-auto w-full">
        {/* Cabeçalho da Página */}
        <div className="text-center mb-12">
          <p className="section-label">Nossos Encontros</p>
          <h1 className="section-title">Cultos e Sacramentos</h1>
          <p className="font-sans text-[13px] text-[#666] max-w-lg mx-auto leading-relaxed">
            Participe de nossas celebrações e vivencie a comunhão com Deus e com a comunidade. Todos são bem-vindos à nossa paróquia.
          </p>
        </div>

        {/* Grade de Horários */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Missas da Semana */}
          <div className="bg-white border border-black/10 p-8 rounded-[3px] text-center shadow-sm transition-transform hover:-translate-y-1 duration-300">
            <div className="font-sans text-[11px] tracking-[0.15em] font-medium text-[var(--gold)] mb-4">TERÇA A SÁBADO</div>
            <div className="font-serif text-[36px] mb-2 text-[var(--navy)]">19:00</div>
            <div className="font-sans text-[12px] text-[#666] mb-4">Missa Paroquial</div>
            <div className="w-12 h-[1px] bg-[var(--gold-light)] mx-auto"></div>
          </div>
          
          {/* Missas de Domingo */}
          <div className="bg-white border border-black/10 p-8 rounded-[3px] text-center shadow-sm transition-transform hover:-translate-y-1 duration-300">
            <div className="font-sans text-[11px] tracking-[0.15em] font-medium text-[var(--gold)] mb-4">DOMINGO</div>
            <div className="font-serif text-[36px] mb-2 text-[var(--navy)]">09:00 <span className="text-[20px] text-[#888] mx-1">&</span> 17:00</div>
            <div className="font-sans text-[12px] text-[#666] mb-4">Missa Dominical</div>
            <div className="w-12 h-[1px] bg-[var(--gold-light)] mx-auto"></div>
          </div>
        </div>

        {/* Quadro de Atendimento (Confissões e Secretaria) */}
        <div className="bg-[var(--navy)] text-white p-8 rounded-[3px] text-center">
          <h3 className="font-serif text-[24px] mb-4 text-[var(--gold)]">Atendimento e Confissões</h3>
          <p className="font-sans text-[13px] text-white/80 leading-relaxed mb-6 max-w-xl mx-auto">
            As confissões ocorrem normalmente antes das missas ou mediante agendamento prévio na secretaria paroquial.
          </p>
          <div className="inline-block border border-white/20 px-6 py-4 rounded-[2px] bg-white/5">
            <div className="font-sans text-[10px] tracking-[0.15em] font-medium text-[var(--gold-light)] mb-2 uppercase">Horário da Secretaria</div>
            <div className="font-sans text-[13px] text-white">Segunda a Sexta — 09:00 às 12:00 <span className="text-[var(--gold)] mx-1">/</span> 14:00 às 17:00</div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}