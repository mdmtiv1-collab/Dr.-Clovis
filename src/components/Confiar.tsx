import { motion } from "motion/react";
import { 
  Heart, 
  Sparkles, 
  ShieldCheck, 
  Eye, 
  Layers, 
  HelpCircle,
  Gem,
  Award,
  Fingerprint
} from "lucide-react";
import { Differential } from "../data";

interface ConfiarProps {
  differentials: Differential[];
}

export default function Confiar({ differentials }: ConfiarProps) {
  // Map index to elegant minimalist clinical icons
  const getIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Fingerprint className="text-gold-500 w-6 h-6" />;
      case 1:
        return <Eye className="text-gold-500 w-6 h-6" />;
      case 2:
        return <Gem className="text-gold-500 w-6 h-6" />;
      case 3:
        return <Layers className="text-gold-500 w-6 h-6" />;
      case 4:
        return <Award className="text-gold-500 w-6 h-6" />;
      default:
        return <ShieldCheck className="text-gold-500 w-6 h-6" />;
    }
  };

  return (
    <section 
      id="confiar-section"
      className="py-16 px-6 bg-stone-50 text-stone-900 border-t border-b border-stone-200/50"
    >
      <div className="max-w-md mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10">
          <span className="text-xs font-bold tracking-[0.2em] text-gold-600 uppercase font-mono mb-2 inline-block">
            Selo de Prática Honesta
          </span>
          <h3 className="text-2xl font-serif font-medium text-stone-950">
            Valores & Pilares Inegociáveis
          </h3>
          <p className="text-xs text-stone-500 mt-2 font-light max-w-xs mx-auto">
            A reabilitação ou estética bucal é uma decisão séria. Aqui tratamos sua saúde como obra de arte e engenharia.
          </p>
        </div>

        {/* Dynamic Cards Grid */}
        <div className="space-y-4">
          {differentials.map((diff, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: Math.min(index * 0.08, 0.4) }}
              className="p-5 bg-white rounded-xl border border-stone-200/70 hover:border-gold-300 transition-all shadow-sm hover:shadow-md flex flex-col items-center text-center gap-3"
            >
              {/* Top: Icon */}
              <div className="p-3 bg-stone-50 rounded-full w-12 h-12 flex items-center justify-center shrink-0">
                {getIcon(index)}
              </div>

              {/* Bottom: Copy */}
              <div className="space-y-1.5">
                <h4 className="font-semibold text-sm text-stone-900">
                  {diff.title}
                </h4>
                <p className="text-xs text-stone-500 leading-relaxed font-light">
                  {diff.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
