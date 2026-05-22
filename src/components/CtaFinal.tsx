import { motion } from "motion/react";
import { MessageSquare, Calendar, Sparkles, AlertCircle } from "lucide-react";

interface CtaFinalProps {
  name: string;
  whatsappUrl: string;
}

export default function CtaFinal({ name, whatsappUrl }: CtaFinalProps) {
  return (
    <section 
      id="cta-final-section"
      className="py-16 px-6 bg-stone-50 border-t border-stone-200"
    >
      <div className="max-w-md mx-auto text-center">
        {/* Urgency Trigger */}
        <div className="inline-flex items-center gap-1.5 bg-gold-100 text-gold-800 text-[10px] font-mono font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-6">
          <Calendar size={12} className="text-gold-700 animate-pulse" />
          <span>Vagas Limitadas para esta semana</span>
        </div>

        {/* Strong Core Headline */}
        <h3 className="text-2xl font-serif text-stone-950 leading-tight font-semibold mb-4 text-center">
          O Projeto de Sorriso para toda a Vida Começa Praticamente Agora
        </h3>
        
        <p className="text-xs text-stone-600 leading-relaxed max-w-sm mx-auto mb-8 font-light text-center">
          Dê o primeiro passo definitivo sem qualquer barreira ou compromisso. Agende sua primeira sessão de consulta e receba o diagnóstico completo do próprio <strong>{name}</strong>.
        </p>

        {/* Value List */}
        <div className="space-y-3.5 max-w-xs mx-auto bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm mb-8 flex flex-col items-center">
          <div className="flex flex-col items-center gap-1 text-center">
            <div className="w-1.5 h-1.5 rounded-full bg-gold-500 shrink-0 mb-1" />
            <span className="text-xs font-medium text-stone-800">1ª Consulta de Avaliação Completa</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-center">
            <div className="w-1.5 h-1.5 rounded-full bg-gold-500 shrink-0 mb-1" />
            <span className="text-xs font-medium text-stone-800">Avaliação Clinicamente Honesta</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-center">
            <div className="w-1.5 h-1.5 rounded-full bg-gold-500 shrink-0 mb-1" />
            <span className="text-xs font-medium text-stone-800">Atendimento Exponencial Direto</span>
          </div>
        </div>

        {/* Closing Action Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          id="cta-final-btn"
          className="group relative inline-flex items-center justify-center gap-3 w-full bg-gold-500 hover:bg-gold-600 active:bg-gold-700 text-stone-950 font-semibold py-4.5 rounded-xl shadow-xl transition-all hover:shadow-gold-500/10 active:translate-y-px text-sm tracking-wide"
        >
          <span className="absolute top-1/2 -translate-y-1/2 left-4 w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="absolute top-1/2 -translate-y-1/2 left-4 w-2 h-2 rounded-full bg-emerald-400" />
          
          <MessageSquare size={18} fill="currentColor" fillOpacity={1} className="ml-2" />
          <span>Falar Conosco no WhatsApp</span>
        </a>

        {/* Scarcity indicator note */}
        <div className="mt-4 flex items-center justify-center gap-1.5 text-stone-500 text-[10px] text-center">
          <AlertCircle size={12} className="text-stone-400 shrink-0" />
          <span>Apenas 5 horários exclusivos dedicados por semana.</span>
        </div>
      </div>
    </section>
  );
}
