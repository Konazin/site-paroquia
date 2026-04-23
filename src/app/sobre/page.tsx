import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Image from 'next/image';
import Button from '../../components/ui/Button';

export default function SobrePage() {
  // Lista de pastorais com seus respectivos links
  const pastorais = [
    { nome: "Catequese", link: "/contato" },
    { nome: "Crisma", link: "/contato" },
    { nome: "EJC (Jovens)", link: "https://www.instagram.com/psambrosio_/" },
    { nome: "Terço dos Homens", link: "/contato" },
    { nome: "Pastoral do Dízimo", link: "/contato" },
    { nome: "Ministros", link: "/contato" },
    { nome: "Liturgia", link: "/contato" },
    { nome: "Coroinhas", link: "/contato" },
    { nome: "Pastoral Familiar", link: "/contato" },
  ];

  return (
    <main className="min-h-screen pt-[52px] flex flex-col bg-[var(--cream)]">
      <Navbar />

      <div className="flex-grow">
        
        {/* Seção 1: Cabeçalho e História */}
        <section className="py-16 px-6 sm:px-8 max-w-[860px] mx-auto w-full text-center">
          <p className="section-label">Nossa Raiz</p>
          <h1 className="section-title">Nossa História</h1>
          <div className="font-sans text-[14px] text-[#444] leading-relaxed space-y-4 text-justify sm:text-center mt-8">
            <p>
              A Paróquia Santo Ambrósio, localizada no coração do bairro Planalto, é mais do que um templo de pedra; é uma comunidade viva de fé. Desde a nossa fundação, temos sido um farol de esperança e acolhimento para todas as famílias da região.
            </p>
            <p>
              Nossa caminhada começou pequena, mas através da dedicação de muitos fiéis, construímos o espaço sagrado que hoje nos abriga para celebrar os mistérios de Cristo. (Adicione mais detalhes históricos reais aqui).
            </p>
          </div>
        </section>

        {/* Seção 2: O Padroeiro e O Pároco */}
        <section className="bg-white py-16 border-y border-black/5">
          <div className="px-6 sm:px-8 max-w-[960px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            {/* O Padroeiro */}
            <div className="text-center md:text-left">
              <h2 className="font-serif text-[28px] text-[var(--navy)] mb-4">Santo Ambrósio</h2>
              <p className="font-sans text-[13px] text-[#666] leading-relaxed mb-4">
                Bispo de Milão e um dos quatro grandes Doutores da Igreja do Ocidente. Conhecido por sua eloquência, caridade e por ter sido fundamental na conversão de Santo Agostinho.
              </p>
              <div className="font-sans text-[10px] tracking-[0.1em] font-medium text-[var(--gold)] uppercase">
                Festa Padroeira: 07 de Dezembro
              </div>
            </div>

            {/* O Pároco */}
            <div className="bg-[var(--cream)] p-6 md:p-8 rounded-[3px] border border-black/5 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
              <div className="w-[100px] h-[100px] bg-gray-200 rounded-full shrink-0 overflow-hidden relative">
                {/* Substitua pela foto do Padre depois, colocando em public/padre.jpg */}
                <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-xs">Foto</div>
                {/* <Image src="/padre.jpg" alt="Foto do Pe. Gutemberg" fill className="object-cover" /> */}
              </div>
              <div>
                <p className="font-sans text-[10px] tracking-[0.1em] font-medium text-[var(--gold)] mb-1 uppercase">Nosso Pároco</p>
                <h3 className="font-serif text-[22px] text-[var(--navy)] mb-2">Pe. Gutemberg</h3>
                <p className="font-sans text-[12px] text-[#666] leading-relaxed">
                  "Semeando a palavra e guiando nossa comunidade com amor e sabedoria através do evangelho."
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* Seção 3: Pastorais e Movimentos */}
        <section className="py-16 px-6 sm:px-8 max-w-[860px] mx-auto w-full text-center">
          <h2 className="section-title">Forças Vivas da Paróquia</h2>
          <p className="font-sans text-[13px] text-[#666] max-w-lg mx-auto mb-10">
            Nossa igreja é feita de pessoas. Clique em uma pastoral para saber como participar ou entrar em contato.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {pastorais.map((item, index) => (
              <Button 
                key={index} 
                href= {item.link} 
                variant="outline" 
                className="w-full !py-4 !text-[11px] hover:!bg-[var(--cream)]"
              >
                {item.nome}
              </Button>
            ))}
          </div>
        </section>

      </div>

      <Footer />
    </main>
  );
}