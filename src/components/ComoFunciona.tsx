import { motion } from "motion/react";
import { MessageSquare, CalendarRange, Sparkles, CornerDownRight } from "lucide-react";
import { Step } from "../data";

interface ComoFuncionaProps {
  steps: Step[];
  whatsappUrl: string;
}

export default function ComoFunciona({ steps, whatsappUrl }: ComoFuncionaProps) {
  return (
    <section 
      id="como-funciona-section"
      className="py-16 px-6 bg-[#FAF9F6] text-stone-900 border-b border-stone-200/50"
    >
      <div className="max-w-md mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-[0.2em] text-gold-600 uppercase font-mono mb-2 inline-block">
            Sem Burocracia
          </span>
          <h3 className="text-2xl font-serif font-medium text-stone-950">
            Sua Jornada até o Novo Sorriso
          </h3>
          <p className="text-xs text-stone-500 mt-2 font-light">
            Entenda como agendar sua primeira consulta de forma simples e segura
          </p>
        </div>

        {/* Steps display */}
        <div className="space-y-6">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="relative p-6 bg-white rounded-xl border border-stone-200/50 flex flex-col items-center text-center gap-3.5 shadow-sm"
            >
              {/* Step indicator circle */}
              <div className="w-10 h-10 rounded-full bg-stone-900 text-gold-400 border-2 border-gold-400 flex items-center justify-center font-mono text-xs font-bold shadow-md shrink-0">
                {step.number}
              </div>

              {/* Step Copy */}
              <div className="space-y-1.5">
                <h4 className="font-semibold text-sm leading-tight text-stone-900 uppercase tracking-wide flex items-center justify-center gap-2">
                  {step.title}
                  {index === 1 && (
                    <span className="text-[9px] bg-amber-100 text-amber-800 border border-amber-200 px-1.5 py-0.5 rounded font-mono font-bold uppercase shrink-0">
                      Exclusivo
                    </span>
                  )}
                </h4>
                <p className="text-xs text-stone-500 leading-relaxed font-light">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom micro CTA inside block */}
        <div className="mt-10 text-center bg-stone-100/60 p-5 rounded-xl border border-stone-200/40">
          <p className="text-xs text-stone-600 mb-3 font-light">
            Clique abaixo e garanta o seu horário na agenda desta semana.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-stone-900 font-bold text-xs uppercase tracking-wider hover:text-gold-700 transition-colors cursor-pointer"
          >
            Quero Agendar Minha Avaliação <CornerDownRight size={14} className="text-gold-500" />
          </a>
        </div>
      </div>
    </section>
  );
}
