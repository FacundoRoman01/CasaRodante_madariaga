import React, { useState } from 'react';
import { FAQS, WHATSAPP_NUMBER } from '../data/mockData';
import { pushToDataLayer } from '../utils/analytics';

export const FaqSection: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleWhatsAppClick = () => {
    pushToDataLayer('generate_lead', {
      method: 'whatsapp',
      location: 'faq_footer_card'
    });
  };

  return (
    <section className="relative w-full pt-20 overflow-hidden bg-[#F7F7F5] font-['Nunito_Sans']">
      
      {/* 1. Contenedor de Preguntas y Tarjeta */}
      <div className="max-w-4xl mx-auto px-4 mb-24">
        
        {/* Acordeón de FAQs */}
        <h2 className="font-['Bricolage_Grotesque'] font-black text-3xl md:text-4xl uppercase text-center text-[#17130D] mb-10">
          Preguntas Frecuentes
        </h2>
        <div className="space-y-4 mb-16">
          {FAQS.map((faq, index) => (
            <div
              key={index}
              className="border border-[#E6E3DB] rounded-2xl overflow-hidden bg-white shadow-sm"
            >
              <button
                onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                className="w-full text-left p-5 font-bold text-base md:text-lg text-[#17130D] flex justify-between items-center transition-colors hover:bg-gray-50"
              >
                <span>{faq.q}</span>
                <span className="text-xl text-[#F0A845]">
                  {openFaqIndex === index ? '−' : '+'}
                </span>
              </button>
              {openFaqIndex === index && (
                <div className="px-5 pb-5 text-sm text-[#4A443B] leading-relaxed border-t border-[#F1F0EB] pt-3 bg-white">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 2. Tarjeta "¿Tenés otra pregunta?" */}
        <div className="bg-white border border-[#ECEAE2] rounded-[2.5rem] p-10 md:p-16 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
          <h3 className="font-['Bricolage_Grotesque'] font-black text-3xl md:text-4xl text-[#17130D] mb-3 tracking-tight">
            ¿Tenés otra pregunta?
          </h3>
          <p className="text-[#8A8175] text-base md:text-lg mb-8">
            Escribinos y lo vemos juntos, sin compromiso.
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola,%20estuve%20viendo%20la%20web%20y%20tengo%20una%20consulta`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWhatsAppClick}
            className="inline-flex items-center justify-center gap-2 bg-[#10C853] hover:bg-[#0ea545] text-[#17130D] font-bold text-base px-8 py-4 rounded-full transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
          >
            <span className="w-2 h-2 rounded-full bg-[#17130D]"></span>
            Escribinos por WhatsApp
          </a>
        </div>
      </div>

      {/* 3. Gran Manifiesto Final (Fondo claro con vectores sutiles) */}
      <div className="relative pt-24 pb-32 w-full text-center bg-[#F3F2ED] border-t border-[#ECEAE2]/60">
        
        {/* Decoración: Arbolitos y líneas sutiles de fondo imitando la imagen */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-end px-4 md:px-20 opacity-20">
          <svg className="w-full h-full absolute top-1/2 -translate-y-1/2 left-0 text-[#D8D4C7]" preserveAspectRatio="none" viewBox="0 0 100 100" fill="none">
             <path d="M0 50 Q 25 45 50 50 T 100 50" stroke="currentColor" strokeWidth="0.2" fill="none"/>
             <path d="M0 55 Q 25 60 50 55 T 100 55" stroke="currentColor" strokeWidth="0.1" fill="none"/>
          </svg>
          <svg width="40" height="60" viewBox="0 0 24 24" fill="currentColor" className="text-[#A79A86] mr-4 hidden md:block">
            <path d="M12 2L20 12H16L22 20H2L8 12H4L12 2Z" opacity="0.3"/>
          </svg>
          <svg width="30" height="45" viewBox="0 0 24 24" fill="currentColor" className="text-[#A79A86] hidden md:block">
            <path d="M12 2L20 12H16L22 20H2L8 12H4L12 2Z" opacity="0.2"/>
          </svg>
        </div>

        {/* Texto Gigante */}
        <h2 className="font-['Bricolage_Grotesque'] font-black text-5xl md:text-7xl lg:text-[5.5rem] uppercase tracking-tighter text-[#17130D] leading-[0.9] relative z-10 px-4">
          NO ESPERES <br />
          LAS VACACIONES <br />
          PARA SENTIRTE LIBRE.
        </h2>
      </div>

    </section>
  );
};