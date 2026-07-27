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
        <div className="bg-white border border-[#ECEAE2] rounded-[2.5rem] p-10 md:p-16 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative z-20">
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

      {/* 3. Gran Manifiesto Final (Fondo claro con vectores de paisaje) */}
      <div className="relative pt-24 pb-32 w-full text-center bg-[#F3F2ED] border-t border-[#ECEAE2]/60">
        
        {/* Decoración: Landscape SVG */}
        <div className="aria-hidden pointer-events-none absolute inset-0 opacity-25">
          <svg
            className="w-full h-full"
            viewBox="0 0 1200 800"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMin slice"
          >
            {/* Sun arc */}
            <circle cx="160" cy="110" r="70" fill="#EADCC2" opacity="0.6" />
            <circle cx="160" cy="540" r="90" fill="#EADCC2" opacity="0.6" />

            {/* Tree silhouettes */}
            <path d="M260 110 L270 135 H250 Z M260 125 L272 150 H248 Z M260 140 L275 170 H245 Z" fill="#C5BAA8" />
            <path d="M300 120 L308 140 H292 Z M300 132 L310 152 H290 Z M300 145 L312 168 H288 Z" fill="#D3C7B5" />
            <path d="M980 120 L988 140 H972 Z M980 132 L990 152 H970 Z M980 145 L992 168 H968 Z" fill="#D3C7B5" />
            <path d="M1020 100 L1030 125 H1010 Z M1020 115 L1032 140 H1008 Z M1020 130 L1035 160 H1005 Z" fill="#C5BAA8" />
            <path d="M1060 110 L1068 130 H1052 Z M1060 122 L1070 142 H1050 Z" fill="#D3C7B5" />

            <path d="M40 550 L48 570 H32 Z M40 562 L50 582 H30 Z" fill="#D3C7B5" />
            <path d="M70 530 L80 555 H60 Z M70 545 L82 570 H58 Z" fill="#C5BAA8" />

            {/* Wave/Road landscape lines */}
            <path d="M0 200 C 300 160, 600 240, 1200 190" stroke="#E2D7C3" strokeWidth="1.5" />
            <path d="M0 240 C 400 210, 800 260, 1200 220" stroke="#ECE3D3" strokeWidth="1" />
            <path d="M0 580 C 400 540, 700 610, 1200 560" stroke="#E2D7C3" strokeWidth="1.5" />
            <path d="M0 620 C 300 590, 800 630, 1200 600" stroke="#ECE3D3" strokeWidth="1" />
          </svg>

          {/* <span className="absolute top-44 right-12 font-mono text-[11px] tracking-[0.25em] text-[#B0A593]">
            37°00' S · 57°08' W
          </span>
          <span className="absolute bottom-64 right-16 font-mono text-[11px] tracking-[0.25em] text-[#B0A593]">
            37°00' S · 57°08' W
          </span> */}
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