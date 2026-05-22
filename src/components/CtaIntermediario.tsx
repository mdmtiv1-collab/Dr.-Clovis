import { motion } from "motion/react";
import { MessageSquare, ShieldAlert, Sparkles, Check } from "lucide-react";

interface CtaIntermediarioProps {
  whatsappUrl: string;
}

export default function CtaIntermediario({ whatsappUrl }: CtaIntermediarioProps) {
  return (
    <section 
      id="cta-intermediario-section"
      className="py-14 px-6 bg-dark-premium text-stone-100 overflow-hidden relative"
    >
      {/* Visual background lights */}
      <div className="absolute -top-10 -right-10 w-44 h-44 bg-gold-500/10 blur-[50px] pointer-events-none" />

      <div className="max-w-md mx-auto text-center relative z-10">
        <span className="text-[10px] font-bold tracking-[0.25em] text-gold-400 uppercase font-mono mb-2 inline-block">
          Chega de Incertezas
        </span>
        
        <h3 className="text-xl md:text-2xl font-serif font-medium leading-snug mb-4 text-stone-100">
          Medo da Dor ou de Resultados Artificiais?
        </h3>
        
        <p className="text-xs text-stone-400 font-light mb-6 max-w-sm mx-auto leading-relaxed">
          Nossos procedimentos de alta tecnologia contam com anestesia precisa e planejamento digital para você ver o design final do seu dente antes mesmo do início.
        </p>

        {/* Objection Breakers list */}
        <div className="bg-stone-900/60 p-4.5 rounded-xl border border-stone-800 text-center space-y-3 mb-8 max-w-xs mx-auto">
          <div className="flex flex-col items-center gap-1.5 text-stone-300">
            <Check size={14} className="text-gold-400 shrink-0" />
            <span className="text-xs font-light">Zero surpresas financeiras no tratamento</span>
          </div>
          <div className="flex flex-col items-center gap-1.5 text-stone-300">
            <Check size={14} className="text-gold-400 shrink-0" />
            <span className="text-xs font-light">Suporte e pós-atendimento total com o Expert</span>
          </div>
          <div className="flex flex-col items-center gap-1.5 text-stone-300">
            <Check size={14} className="text-gold-400 shrink-0" />
            <span className="text-xs font-light">Tratamentos rápidos com tecnologia avançada</span>
          </div>
        </div>

        {/* WhatsApp Link button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 w-full bg-gold-500 hover:bg-gold-600 active:bg-gold-700 text-stone-950 px-6 py-4 rounded-xl text-sm font-semibold tracking-wide transition-all shadow-xl hover:shadow-gold-500/10 active:translate-y-px"
        >
          <MessageSquare size={18} fill="currentColor" />
          Falar com Dr. Clóvis pelo WhatsApp
        </a>
        
        <p className="text-[10px] text-stone-500 mt-3 font-mono uppercase tracking-wide">
          Atendimento personalizado • Resposta com brevidade
        </p>
      </div>
    </section>
  );
}
