import { Instagram, MapPin, Mail, Landmark } from "lucide-react";

interface FooterProps {
  name: string;
  instagramUrl: string;
  instagramHandles: string[];
  city: string;
}

export default function Footer({
  name,
  instagramUrl,
  instagramHandles,
  city,
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer 
      id="footer-section"
      className="bg-stone-950 text-stone-400 py-12 px-6 border-t border-stone-900 text-center"
    >
      <div className="max-w-md mx-auto space-y-8">
        {/* Identity block */}
        <div className="space-y-2">
          <h4 className="text-stone-200 font-serif font-medium text-lg tracking-wide">
            {name}
          </h4>
          <p className="text-xs text-stone-500 max-w-xs mx-auto">
            Cirurgião-Dentista • Projeto de Sorriso para a Vida Toda
          </p>
          <div className="flex items-center justify-center gap-1.5 text-xs text-gold-400/80 font-mono mt-2">
            <MapPin size={12} />
            <span>Atendimento em {city}</span>
          </div>
        </div>

        {/* Instagram/Social handles list */}
        <div className="space-y-3.5">
          <p className="text-[10px] font-mono tracking-widest text-stone-500 uppercase">
            Acompanhe no Instagram
          </p>
          
          <div className="flex flex-col items-center gap-1.5">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-stone-300 hover:text-gold-400 font-medium text-xs transition-colors bg-stone-900 px-4 py-2 rounded-full border border-stone-850"
            >
              <Instagram size={14} className="text-gold-400" />
              <span>@drclovistorquato</span>
            </a>
            
            <div className="flex flex-wrap items-center justify-center gap-2 mt-1">
              {instagramHandles.slice(1).map((handle, index) => (
                <a
                  key={index}
                  href={`https://www.instagram.com/${handle.substring(1)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] bg-stone-900/40 p-1.5 px-3 rounded text-stone-500 hover:text-stone-300 hover:bg-stone-900 transition-colors border border-stone-900"
                >
                  {handle}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Legal regulatory CRO information */}
        <div className="pt-6 border-t border-stone-900 text-[10px] text-stone-600 space-y-1">
          <p>
            CR-PR / Inscrição Municipal • Responsabilidade Técnica Atribuída.
          </p>
          <p className="max-w-xs mx-auto">
            A indicação de procedimentos cirúrgico-odontológicos decorre de estrito diagnóstico de competência profissional.
          </p>
        </div>

        {/* Copyright */}
        <div className="text-[10px] text-stone-700 font-mono">
          <p>© {currentYear} {name}. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
