import { motion } from "motion/react";
import { Award, HeartHandshake, CheckCircle2, Star } from "lucide-react";

interface QuemSouProps {
  name: string;
  quemSouImage: string;
}

export default function QuemSou({ name, quemSouImage }: QuemSouProps) {
  return (
    <section 
      id="quem-sou-section"
      className="py-16 px-6 bg-[#FAF9F6] text-stone-900 overflow-hidden"
    >
      <div className="max-w-md mx-auto flex flex-col items-center">
        {/* Aesthetic Pre-header */}
        <span className="text-xs font-bold tracking-[0.2em] text-gold-600 uppercase font-mono mb-2">
          Construindo Confiança
        </span>
        
        <h3 className="text-2xl font-serif text-center font-medium mb-8 text-stone-950">
          O Profissional por Trás de Cada Transformação
        </h3>

        {/* Elegant Frame with image */}
        <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-xl border border-stone-200/80 mb-8">
          <img 
            src={quemSouImage} 
            alt={`Dr. Clóvis Torquato em atendimento clinically premium`}
            className="w-full h-full object-cover object-[center_20%]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
          
          {/* Subtle overlay float tag */}
          <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3.5 rounded-xl border border-stone-100 flex items-center gap-3">
            <div className="p-2 bg-gold-100 rounded-lg text-gold-700">
              <Award size={20} />
            </div>
            <div>
              <p className="text-[10px] text-stone-400 font-mono tracking-wider uppercase">Compromisso Supremo</p>
              <p className="text-xs font-bold text-stone-800">Assinatura Estética Personalizada</p>
            </div>
          </div>
        </div>

        {/* First Person Narrative Pitch */}
        <div className="space-y-4 text-stone-700 text-sm leading-relaxed text-center">
          <p>
            Olá, eu sou o <strong>{name}</strong>. Atuo em Colombo/PR, focado em transformar vidas através de sorrisos saudáveis e de alta estética.
          </p>
          <p>
            Há anos percebi que a odontologia tradicional muitas vezes foca em curativos rápidos ou soluções temporárias. Minha proposta é oposta: eu crio <strong>projetos de sorriso para a vida toda</strong>.
          </p>
          <p>
            Isso significa que cada etapa — desde a primeira conversa até a fixação dos materiais mais nobres do mercado mundial — é feita sob microscopia, com planejamento digital tridimensional e respeito total à sua identidade facial.
          </p>
        </div>

        {/* Distinctive Bullets */}
        <div className="mt-8 space-y-6 w-full border-t border-stone-200/60 pt-6">
          <h4 className="text-xs font-bold tracking-widest text-stone-400 uppercase font-mono mb-2 text-center">
            Padrões Inegociáveis:
          </h4>

          {/* Bullet 1 */}
          <div className="flex flex-col items-center text-center gap-2">
            <div className="text-gold-600">
              <CheckCircle2 size={18} />
            </div>
            <div>
              <h5 className="font-semibold text-xs text-stone-900 uppercase tracking-wide">
                Diagnóstico Baseado em Evidências
              </h5>
              <p className="text-xs text-stone-500 mt-0.5 leading-normal">
                Nada de adivinhações. Usamos imagens e escaneamento digital detalhado para tratar a causa real antes do aspecto estético.
              </p>
            </div>
          </div>

          {/* Bullet 2 */}
          <div className="flex flex-col items-center text-center gap-2">
            <div className="text-gold-600">
              <CheckCircle2 size={18} />
            </div>
            <div>
              <h5 className="font-semibold text-xs text-stone-900 uppercase tracking-wide">
                Nenhum Desgaste Desnecessário
              </h5>
              <p className="text-xs text-stone-500 mt-0.5 leading-normal">
                Preservação extrema da sua estrutura dental saudável. Só intervimos no estritamente necessário utilizando biomateriais adesivos.
              </p>
            </div>
          </div>

          {/* Bullet 3 */}
          <div className="flex flex-col items-center text-center gap-2">
            <div className="text-gold-600">
              <CheckCircle2 size={18} />
            </div>
            <div>
              <h5 className="font-semibold text-xs text-stone-900 uppercase tracking-wide">
                Acompanhamento Contínuo
              </h5>
              <p className="text-xs text-stone-500 mt-0.5 leading-normal">
                Você conta com planos preventivos estruturados após o procedimento para garantir que seu investimento permaneça perfeito por décadas.
              </p>
            </div>
          </div>
        </div>

        {/* Trust badge stamp */}
        <div className="mt-8 flex items-center justify-center gap-1.5 text-amber-500">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={15} fill="currentColor" />
          ))}
          <span className="text-stone-500 text-xs font-mono ml-1">5.0 (Google Business)</span>
        </div>
      </div>
    </section>
  );
}
