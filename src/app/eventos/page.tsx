import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Image from 'next/image';
import Button from '../../components/ui/Button';

// Simulação de como os dados virão do Banco de Dados (Backend)
const EVENTOS_MOCK = [
  {
    id: 1,
    titulo: "Retiro Espiritual 2024",
    data: "15 de Outubro",
    horario: "08:00 - 18:00",
    descricao: "Um dia de profunda oração e renovação espiritual para toda a nossa comunidade paroquial no Centro de Treinamento.",
    imagemUrl: "", // Campo vazio para simular placeholder
    categoria: "Espiritualidade"
  },
  {
    id: 2,
    titulo: "Festa do Padroeiro Santo Ambrósio",
    data: "07 de Dezembro",
    horario: "19:00",
    descricao: "Nossa grande celebração anual com missa solene seguida de quermesse e apresentações culturais.",
    imagemUrl: "", 
    categoria: "Festa"
  },
  {
    id: 3,
    titulo: "Missa com as Crianças",
    data: "Todo 2º Domingo",
    horario: "09:00",
    descricao: "Celebração lúdica e especial dedicada aos pequenos da nossa catequese e suas famílias.",
    imagemUrl: "",
    categoria: "Liturgia"
  }
];

export default function EventosPage() {
  return (
    <main className="min-h-screen pt-[52px] flex flex-col bg-[var(--cream)]">
      <Navbar />

      <div className="flex-grow py-16 px-6 sm:px-8 max-w-[1100px] mx-auto w-full">
        {/* Cabeçalho */}
        <div className="text-center mb-16">
          <p className="section-label">Acompanhe nossa agenda</p>
          <h1 className="section-title">Próximos Eventos</h1>
          <div className="w-16 h-[1px] bg-[var(--gold)] mx-auto mt-4"></div>
        </div>

        {/* Grid de Eventos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {EVENTOS_MOCK.map((evento) => (
            <div key={evento.id} className="bg-white border border-black/5 group hover:shadow-xl transition-all duration-500 flex flex-col">
              
              {/* Container da Imagem / Placeholder */}
              <div className="relative h-[220px] w-full bg-gray-100 overflow-hidden">
                {evento.imagemUrl ? (
                  <Image 
                    src={evento.imagemUrl} 
                    alt={evento.titulo}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  // Placeholder caso não haja imagem no banco
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-[var(--navy)]/5 border-b border-black/5">
                    <svg className="w-10 h-10 text-[var(--gold)]/30 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="font-sans text-[9px] tracking-widest text-[var(--navy)]/40 uppercase font-medium">Paróquia Santo Ambrósio</span>
                  </div>
                )}
                
                {/* Tag de Categoria */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="font-sans text-[10px] font-semibold text-[var(--gold)] uppercase tracking-wider">
                    {evento.categoria}
                  </span>
                </div>
              </div>

              {/* Conteúdo do Evento */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-2 mb-3">
                  <svg className="w-3.5 h-3.5 text-[var(--gold)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="font-sans text-[11px] font-medium text-[var(--navy)]/60 uppercase tracking-tighter">
                    {evento.data} • {evento.horario}
                  </span>
                </div>

                <h3 className="font-serif text-[22px] text-[var(--navy)] mb-3 leading-tight group-hover:text-[var(--gold)] transition-colors">
                  {evento.titulo}
                </h3>

                <p className="font-sans text-[13px] text-[#666] leading-relaxed mb-6 line-clamp-3">
                  {evento.descricao}
                </p>

                <div className="mt-auto pt-4 border-t border-black/5">
                  <Button 
                    href={`/eventos/${evento.id}`} 
                    variant="outline" 
                    className="w-full !text-[10px] !py-3"
                  >
                    Ver detalhes do evento
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}