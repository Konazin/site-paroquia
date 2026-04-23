import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';

export default function ContatoPage() {
  return (
    <main className="min-h-screen pt-[52px] flex flex-col bg-[var(--cream)]">
      <Navbar />

      <div className="flex-grow py-16 px-8 max-w-[860px] mx-auto w-full">
        <p className="section-label">Venha nos visitar</p>
        <h1 className="section-title">Contato e Localização</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10">
          
          {/* Informações de Contato */}
          <div className="space-y-8">
            <div>
              <div className="font-sans text-[10px] tracking-[0.1em] font-medium text-[var(--gold)] mb-1">ENDEREÇO</div>
              <div className="font-serif text-[18px]">Rua Mira Mangue, 754 — Planalto</div>
            </div>
            
            <div>
              <div className="font-sans text-[10px] tracking-[0.1em] font-medium text-[var(--gold)] mb-1">INSTAGRAM</div>
              <div className="font-serif text-[18px]">
                <a href="https://www.instagram.com/psambrosio_/" target='blank' className="hover:text-[var(--gold)] transition-colors">@psambrosio_</a>
              </div>
            </div>

            <div>
              <div className="font-sans text-[10px] tracking-[0.1em] font-medium text-[var(--gold)] mb-1">TELEFONE</div>
              <div className="font-serif text-[18px]">
                <a href="tel:+558432187512" target='blank' className="hover:text-[var(--gold)] transition-colors">+55 84 3218-7512</a>
              </div>
            </div>
            
            <div>
              <div className="font-sans text-[10px] tracking-[0.1em] font-medium text-[var(--gold)] mb-1">SECRETARIA</div>
              <div className="font-serif text-[18px]">Seg a Sex — 9h às 12h<br/>e 14h às 17h</div>
            </div>
          </div>

          {/* Mapa do Google */}
          <div className="h-[300px] md:h-full min-h-[250px] bg-gray-200 border border-black/10 p-1">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1173.5874108942246!2d-35.252995591410546!3d-5.8511767407123685!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7b255b6a2f433eb%3A0x8db58cda2fc26f6b!2sIgreja%20de%20Santo%20Ambr%C3%B3sio%20Francisco%20Ferro!5e0!3m2!1spt-BR!2sbr!4v1776918650982!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa de localização da Paróquia"
              className="grayscale-[30%] contrast-[1.1]" 
            ></iframe>
          </div>
          
        </div>
      </div>

      <Footer />
    </main>
  );
}