import { useState } from "react";
import { motion } from "motion/react";
import { ZoomIn, Sparkles, AlertCircle } from "lucide-react";
import { SocialProof } from "../data";
import Lightbox from "./Lightbox";

interface ResultadosProps {
  socialProofImages: SocialProof[];
  whatsappUrl: string;
}

export default function Resultados({ socialProofImages, whatsappUrl }: ResultadosProps) {
  const [activeImage, setActiveImage] = useState<SocialProof | null>(null);

  return (
    <section 
      id="resultados-section"
      className="py-16 px-5 bg-stone-900 text-stone-100 overflow-hidden"
    >
      <div className="max-w-md mx-auto">
        {/* Aesthetic Header */}
        <div className="text-center mb-10">
          <span className="text-xs font-bold tracking-[0.2em] text-gold-400 uppercase font-mono mb-2 inline-block">
            Casos Clínicos & Evidências
          </span>
          <h3 className="text-2xl font-serif font-medium text-stone-100">
            Galeria de Resultados Reais
          </h3>
          <p className="text-xs text-stone-400 mt-2 font-light">
            Toque em qualquer imagem para ver em tela cheia na tecnologia de zoom
          </p>
        </div>

        {/* Clinical Grid */}
        <div className="grid grid-cols-2 gap-3.5">
          {socialProofImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: Math.min(index * 0.08, 0.4) }}
              onClick={() => setActiveImage(image)}
              id={`result-item-${index}`}
              className="group relative aspect-[4/5] bg-stone-950 rounded-xl overflow-hidden border border-stone-800/80 cursor-pointer hover:border-gold-500/50 transition-colors shadow-lg"
            >
              {/* Actual Image */}
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
                loading="lazy"
              />

              {/* Sophisticated Dark Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-transparent to-transparent pointer-events-none" />

              {/* Decorative category tag */}
              {image.category && (
                <div className="absolute top-2 left-2 bg-stone-900/90 backdrop-blur-md border border-stone-800 text-[8px] font-mono tracking-wider font-semibold text-gold-400 px-1.5 py-0.5 rounded-md">
                  {image.category}
                </div>
              )}

              {/* Title & Zoom Trigger bottom-left */}
              <div className="absolute bottom-2 left-2 right-2 flex items-end justify-between">
                <p className="text-[10px] text-stone-300 font-light line-clamp-1 leading-tight w-[80%]">
                  {image.title}
                </p>
                <div className="p-1 bg-gold-500/20 group-hover:bg-gold-500/40 rounded text-gold-300 shrink-0 transition-colors">
                  <ZoomIn size={10} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mandatory Regulation Disclaimer */}
        <div className="mt-8 flex items-start gap-2 bg-stone-950/60 p-3.5 rounded-lg border border-stone-800 text-stone-500 text-[10px] leading-relaxed">
          <AlertCircle size={14} className="text-gold-500/70 shrink-0 mt-0.5" />
          <p>
            <strong>Aviso Legal Importante:</strong> Resultados clínicos podem variar de pessoa para pessoa. Fotos ilustram o caso individual deste paciente específico sob consentimento livre e esclarecido. A indicação de qualquer intervenção estética depende de prévio diagnóstico presencial.
          </p>
        </div>
      </div>

      {/* Lightbox Trigger overlay */}
      {activeImage && (
        <Lightbox
          isOpen={activeImage !== null}
          imageUrl={activeImage.url}
          title={activeImage.title}
          category={activeImage.category}
          whatsappUrl={whatsappUrl}
          onClose={() => setActiveImage(null)}
        />
      )}
    </section>
  );
}
