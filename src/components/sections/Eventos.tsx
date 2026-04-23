import eventosData from '../../data/eventos.json';

export default function Eventos() {
  return (
    <section id="eventos" className="bg-[var(--navy)] p-8">
      <div className="max-w-[860px] mx-auto">
        <p className="font-sans text-[9px] font-medium tracking-[0.2em] text-[var(--gold-light)] uppercase mb-1">Agenda</p>
        <h2 className="font-serif text-[clamp(22px,3vw,30px)] font-light leading-[1.2] mb-5 text-white">Próximos Eventos</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {eventosData.map((evento) => (
            <div key={evento.id} className="bg-white/5 border border-white/10 p-[1.1rem_1rem] rounded-sm">
              <div className="font-sans text-[9px] tracking-[0.15em] font-medium text-[var(--gold-light)] mb-1.5">
                {evento.data}
              </div>
              <div className="font-serif text-[18px] font-normal text-white leading-[1.3] mb-1.5">
                {evento.titulo}
              </div>
              <div className="font-sans text-[10px] leading-[1.6] text-white/50">
                {evento.descricao}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}