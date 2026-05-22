import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Image as ImageIcon, Sparkles } from "lucide-react";
import { ExpertPhoto } from "../data";

interface MaisProvasProps {
  expertPhotos: ExpertPhoto[];
}

export default function MaisProvas({ expertPhotos }: MaisProvasProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % expertPhotos.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + expertPhotos.length) % expertPhotos.length);
  };

  return (
    <section 
      id="mais-provas-section"
      className="py-16 px-6 bg-stone-900 text-stone-100 overflow-hidden"
    >
      <div className="max-w-md mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10">
          <span className="text-xs font-bold tracking-[0.2em] text-gold-400 uppercase font-mono mb-2 inline-block">
            Autoridade e Bastidores
          </span>
          <h3 className="text-2xl font-serif font-medium text-stone-100">
            Ciência, Técnica & Arte
          </h3>
          <p className="text-xs text-stone-400 mt-2 font-light">
            Vivencie o rigor metodológico e a infraestrutura dos nossos bastidores
          </p>
        </div>

        {/* Carousel Window */}
        <div className="relative aspect-[4/5] bg-stone-950 rounded-2xl overflow-hidden border border-stone-800 shadow-2xl flex flex-col justify-between">
          {/* Animated Slide container */}
          <div className="relative w-full h-full">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentIndex}
                src={expertPhotos[currentIndex].url}
                alt={expertPhotos[currentIndex].caption}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
            
            {/* Dark contrast gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
          </div>

          {/* Quick indicator badge */}
          <div className="absolute top-4 left-4 bg-stone-900/90 backdrop-blur-md px-3 py-1 rounded-full border border-stone-800 flex items-center gap-1.5 text-[10px] text-stone-300 font-mono">
            <ImageIcon size={10} className="text-gold-400" />
            <span>Foto {currentIndex + 1} de {expertPhotos.length}</span>
          </div>

          {/* Nav Controls */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-3 pointer-events-none">
            <button
              onClick={handlePrev}
              id={`backstage-prev-btn`}
              aria-label="Foto anterior"
              className="pointer-events-auto p-2 rounded-full bg-stone-900/85 backdrop-blur-md border border-stone-800 text-stone-400 hover:text-white transition-all cursor-pointer shadow-lg active:scale-95"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={handleNext}
              id={`backstage-next-btn`}
              aria-label="Ver mais fotos"
              className="pointer-events-auto p-2 rounded-full bg-stone-900/85 backdrop-blur-md border border-stone-800 text-stone-400 hover:text-white transition-all cursor-pointer shadow-lg active:scale-95"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Bottom Caption and Pager Dots */}
          <div className="absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-stone-950 to-transparent pt-12 text-center pointer-events-none">
            {/* Dynamic Active Caption */}
            <p className="text-xs text-stone-200 mt-2 font-light leading-relaxed max-w-xs mx-auto mb-4 italic">
              "{expertPhotos[currentIndex].caption}"
            </p>

            {/* Pagination Dots */}
            <div className="flex justify-center gap-1.5 pointer-events-auto">
              {expertPhotos.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  id={`carousel-dot-${index}`}
                  aria-label={`Slide ${index + 1}`}
                  className={`w-1.5 h-1.5 rounded-full transition-all cursor-pointer ${
                    currentIndex === index 
                      ? "bg-gold-400 w-4" 
                      : "bg-stone-600 hover:bg-stone-400"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Brand statement under backstage */}
        <div className="mt-6 text-center">
          <p className="text-[10px] text-stone-500 font-mono tracking-widest uppercase flex items-center justify-center gap-1">
            <Sparkles size={10} className="text-gold-400" /> Tecnologia Importada da Alemanha & Suíça
          </p>
        </div>
      </div>
    </section>
  );
}
