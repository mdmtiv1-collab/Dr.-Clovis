import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ZoomIn, ArrowLeft, MessageSquare } from "lucide-react";

interface LightboxProps {
  isOpen: boolean;
  imageUrl: string;
  onClose: () => void;
  title: string;
  category?: string;
  whatsappUrl: string;
}

export default function Lightbox({
  isOpen,
  imageUrl,
  onClose,
  title,
  category,
  whatsappUrl,
}: LightboxProps) {
  // Prevent scrolling when lightbox is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          id="lightbox-container"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 p-4 backdrop-blur-md"
        >
          {/* Top Bar */}
          <div className="absolute top-4 left-0 right-0 flex items-center justify-between px-6 text-white z-10">
            <div className="flex flex-col">
              {category && (
                <span className="text-[10px] tracking-widest text-gold-400 uppercase font-semibold">
                  {category}
                </span>
              )}
              <h4 className="text-sm font-light text-stone-200">{title}</h4>
            </div>
            
            <button
              onClick={onClose}
              id="close-lightbox-btn"
              className="p-3 bg-stone-900/80 rounded-full border border-stone-800 text-stone-300 hover:text-white transition-all cursor-pointer"
              aria-label="Fechar galeria"
            >
              <X size={20} />
            </button>
          </div>

          {/* Core Image view */}
          <motion.div
            initial={{ scale: 0.95, y: 15 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 15 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="relative max-w-lg w-full aspect-[4/5] md:aspect-square flex items-center justify-center rounded-xl overflow-hidden shadow-2xl border border-stone-800"
          >
            <img
              src={imageUrl}
              alt={title}
              className="max-h-[70vh] w-auto object-contain rounded-lg"
              referrerPolicy="no-referrer"
            />
            
            {/* Elegant visual helper */}
            <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-stone-700/50 flex items-center gap-1">
              <ZoomIn size={12} className="text-gold-400" />
              <span className="text-[10px] text-stone-300 font-mono">Zoom Premium</span>
            </div>
          </motion.div>

          {/* Bottom Call-To-Action inside Lightbox */}
          <div className="mt-8 text-center max-w-sm px-4">
            <p className="text-xs text-stone-400 mb-4">
              Impressionado com a precisão do caso? Descubra o que é possível para sua face.
            </p>
            
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="lightbox-cta-btn"
              className="inline-flex items-center justify-center gap-2 w-full bg-gold-500 hover:bg-gold-600 active:bg-gold-700 text-stone-950 px-6 py-3 rounded-full text-sm font-semibold tracking-wide transition-all shadow-lg hover:shadow-gold-500/20 active:translate-y-px"
            >
              <MessageSquare size={16} fill="currentColor" />
              Enviar Caso no WhatsApp
            </a>
            
            <button 
              onClick={onClose}
              className="mt-4 text-stone-500 hover:text-stone-300 text-xs transition-colors flex items-center gap-1 mx-auto cursor-pointer"
            >
              <ArrowLeft size={12} /> Voltar aos resultados
            </button>
          </div>

          {/* Subtle Disclaimer under lightbox content */}
          <div className="absolute bottom-2 text-center w-full">
            <p className="text-[9px] text-stone-600">
              *Casos reais sob autorização. Resultados variam conforme diagnóstico profissional.
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
