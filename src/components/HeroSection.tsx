import React from 'react';
import { WHATSAPP_NUMBER } from '../data/mockData';
import { pushToDataLayer } from '../utils/analytics'; 

export const HeroSection: React.FC = () => {
  const handleWhatsAppClick = () => {
    pushToDataLayer('generate_lead', {
      method: 'whatsapp',
      location: 'hero_section'
    });
  };

  return (
    <section className="relative min-h-[85vh] flex items-center bg-[#0C0A06] overflow-hidden">
      
      {/* Video Background */}
      <video
        src="uploads/video%20rodantes%20web%20home.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />
      
      {/* Gradientes para garantizar la lectura del texto sobre el video */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0C0A06] via-[#0C0A06]/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0C0A06]/90 via-[#0C0A06]/50 to-transparent" />

      {/* Contenedor Principal (Alineado a la izquierda) */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 pt-12 md:pt-20">
        <div className="max-w-4xl space-y-4 text-left">
          
          {/* Volanta (Texto pequeño arriba) */}
          <p className="font-mono text-[10px] md:text-xs tracking-[0.2em] text-[#F0A845] uppercase font-bold mb-3">
            Fabricado en Madariaga, Buenos Aires
          </p>
          
          {/* Título Principal Tipográfico */}
          <h1 className="font-['Bricolage_Grotesque'] uppercase text-[#F5EBD8]">
            <span className="block text-xl md:text-3xl lg:text-4xl font-bold mb-1 text-white/90 tracking-tight">
              Tu próximo viaje empieza en
            </span>
            <span className="block text-5xl md:text-7xl lg:text-[6.5rem] font-black leading-[0.9] tracking-tighter">
              Casas Rodantes
            </span>
            <span className="flex items-baseline gap-3 md:gap-4 mt-1 md:mt-2">
              <span className="text-2xl md:text-4xl lg:text-5xl font-bold text-white/50">
                Y
              </span>
              <span className="text-5xl md:text-7xl lg:text-[6.5rem] font-black leading-[0.9] tracking-tighter">
                Food Trucks
              </span>
            </span>
          </h1>
          
          {/* Descripción */}
          <p className="text-[#E8DCC4] text-sm md:text-base max-w-md leading-relaxed pt-6 font-['Nunito_Sans']">
            Fabricamos y vendemos en Madariaga. Cerramos todo por WhatsApp, como debe ser.
          </p>
          
          {/* Botones */}
          <div className="flex flex-wrap items-center gap-4 pt-6">
            <a
              href="#catalogo"
              className="bg-[#F0A845] hover:bg-[#E0983A] text-[#14100A] font-extrabold text-sm md:text-base px-8 py-3.5 rounded-full transition-all shadow-lg hover:scale-105"
            >
              Explorar Catálogo →
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola,%20estoy%20viendo%20la%20web%20y%20quisiera%20más%20info`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className="bg-[#25D366] hover:bg-[#20bd5a] text-[#0C0A06] font-bold text-sm md:text-base px-8 py-3.5 rounded-full transition-all shadow-lg"
            >
              Consulta Directa
            </a>
          </div>
          
        </div>
      </div>
    </section>
  );
};