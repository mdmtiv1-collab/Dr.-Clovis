import { motion } from "motion/react";
import { MessageSquare, ShieldCheck, MapPin, Sparkles } from "lucide-react";

interface HeroProps {
  name: string;
  title: string;
  tagline: string;
  slogan: string;
  city: string;
  whatsappUrl: string;
  heroImage: string;
}

export default function Hero({
  name,
  title,
  tagline,
  slogan,
  city,
  whatsappUrl,
  heroImage,
}: HeroProps) {
  return (
    <section 
      id="hero-section"
      className="relative min-h-[92vh] flex flex-col justify-between bg-dark-premium text-stone-100 overflow-hidden pt-12 pb-16 px-5"
    >
      {/* Background ambient circular glow for luxury layout */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[350px] h-[350px] rounded-full bg-gold-500/10 blur-[90px] pointer-events-none" />
      
      {/* Subtle top indicator - No larping status lines, just neat localization */}
      <div className="relative z-10 mx-auto flex items-center gap-1.5 bg-stone-900/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-stone-800 text-gold-300 text-xs font-mono font-medium max-w-fit">
        <MapPin size={12} className="text-gold-500 animate-pulse" />
        <span>Colombo, PR • Atendimento Personalizado</span>
      </div>

      <div className="w-full max-w-md mx-auto flex flex-col items-center mt-6 relative z-10 text-center">
        {/* Modern Image Container with glowing decorative border */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative w-48 h-48 md:w-56 md:h-56 mb-8"
        >
          {/* Decorative glowing rings */}
          <div className="absolute inset-0 rounded-full border border-gold-500/30 -m-1 animate-pulse" />
          <div className="absolute inset-0 rounded-full border border-stone-800 -m-3" />
          
          <div className="w-full h-full rounded-full overflow-hidden border-2 border-gold-400 p-1 bg-stone-900 shadow-2xl">
            <img 
              src={heroImage} 
              alt={name}
              className="w-full h-full object-cover rounded-full object-[center_20%]"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Minimal badge */}
          <span className="absolute bottom-1 right-2 bg-gold-400 text-stone-950 px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase flex items-center gap-1 shadow-md">
            <Sparkles size={8} /> Expert
          </span>
        </motion.div>

        {/* Brand Headline in 1st Person */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="space-y-3"
        >
          <p className="text-gold-400 text-xs font-semibold tracking-[0.2em] uppercase font-mono">
            {title}
          </p>
          <h1 className="text-3xl md:text-4xl font-serif leading-tight font-medium tracking-tight">
            Eu sou o <span className="text-gold-300 font-semibold">{name}</span>
          </h1>
          <h2 className="text-lg md:text-xl text-stone-300 font-light italic max-w-sm mx-auto leading-relaxed">
            "{tagline}"
          </h2>
        </motion.div>

        {/* Slogan */}
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-5 text-sm md:text-base text-stone-400 max-w-xs font-mono border-t border-b border-stone-800 py-3"
        >
          {slogan}
        </motion.p>

        {/* Primary CTA and trust signals */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="mt-8 w-full px-2"
        >
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="hero-cta-btn"
            className="group relative flex items-center justify-center gap-3 w-full bg-gold-500 hover:bg-gold-600 active:bg-gold-700 text-stone-950 text-base font-semibold py-4 rounded-xl shadow-xl transition-all hover:shadow-gold-500/20 active:translate-y-px"
          >
            {/* Pulsing visual helper */}
            <span className="absolute top-1/2 -translate-y-1/2 left-4 w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping pointer-events-none" />
            <span className="absolute top-1/2 -translate-y-1/2 left-4 w-2.5 h-2.5 rounded-full bg-emerald-400 pointer-events-none" />

            <MessageSquare size={20} fill="currentColor" className="ml-4" />
            <span>Agendar primeira consulta</span>
          </a>
          
          {/* Microtext below button */}
          <div className="mt-3 flex items-center justify-center gap-2 text-stone-500 text-xs">
            <ShieldCheck size={14} className="text-gold-500/70" />
            <span>Resposta rápida no WhatsApp • Sem compromisso</span>
          </div>
        </motion.div>
      </div>

      {/* Decorative luxury indicators */}
      <div className="mt-10 pt-4 border-t border-stone-900/40 text-center w-full max-w-xs mx-auto">
        <p className="text-[10px] text-stone-500 tracking-wider">
          CO-RESPONSÁVEL TÉCNICO REGULARIZADO PELO CRO/PR
        </p>
      </div>
    </section>
  );
}
