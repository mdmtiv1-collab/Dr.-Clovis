import { EXPERT_DATA } from "./data";
import Hero from "./components/Hero";
import QuemSou from "./components/QuemSou";
import Resultados from "./components/Resultados";
import Confiar from "./components/Confiar";
import CtaIntermediario from "./components/CtaIntermediario";
import ComoFunciona from "./components/ComoFunciona";
import MaisProvas from "./components/MaisProvas";
import CtaFinal from "./components/CtaFinal";
import Footer from "./components/Footer";

export default function App() {
  const {
    name,
    title,
    tagline,
    slogan,
    city,
    whatsappUrl,
    instagramUrl,
    instagramHandles,
    heroImage,
    quemSouImage,
    expertPhotos,
    socialProofImages,
    differentials,
    steps,
  } = EXPERT_DATA;

  return (
    <div className="min-h-screen bg-stone-100 md:bg-stone-200/40 flex justify-center">
      {/* 
        This is a true Mobile-First high-converting bounding box.
        On screens larger than mobile, it presents a polished digital device/brand frame.
        On mobile, it expands fluidly to take the entire screen with absolute zero distractions.
      */}
      <div className="w-full max-w-md bg-[#FAF9F6] shadow-xl md:shadow-2xl flex flex-col min-h-screen border-none md:border-x border-stone-300/40 relative">
        
        {/* HERO SECTION - First Fold Conversion */}
        <Hero
          name={name}
          title={title}
          tagline={tagline}
          slogan={slogan}
          city={city}
          whatsappUrl={whatsappUrl}
          heroImage={heroImage}
        />

        {/* QUEM SOU - Expert Authority & Persona Bio */}
        <QuemSou 
          name={name} 
          quemSouImage={quemSouImage} 
        />

        {/* CLINICAL RESULTS - Before and After Slider-Grid */}
        <Resultados
          socialProofImages={socialProofImages}
          whatsappUrl={whatsappUrl}
        />

        {/* REASONS TO TRUST - Expert Brand Differentials & Badges */}
        <Confiar 
          differentials={differentials} 
        />

        {/* INTERMEDIATE OBJECTION BUSTER - Middle Action Point */}
        <CtaIntermediario 
          whatsappUrl={whatsappUrl} 
        />

        {/* ROADMAP PROCESS - Steps to First Appointment */}
        <ComoFunciona 
          steps={steps} 
          whatsappUrl={whatsappUrl} 
        />

        {/* BACKSTAGE EVIDENCE - Expert clinic details & live equipment in carousel */}
        <MaisProvas 
          expertPhotos={expertPhotos} 
        />

        {/* CLOSING CALL TO DECISION - Closing Pitch with Scarcity */}
        <CtaFinal 
          name={name} 
          whatsappUrl={whatsappUrl} 
        />

        {/* HUMAN COMPLIANT FOOTER - Social handles, site map and legal references */}
        <Footer
          name={name}
          instagramUrl={instagramUrl}
          instagramHandles={instagramHandles}
          city={city}
        />
        
      </div>
    </div>
  );
}
