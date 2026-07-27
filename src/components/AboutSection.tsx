import React from 'react';
import { WHATSAPP_NUMBER } from '../data/mockData';
import { pushToDataLayer } from '../utils/analytics';

export const AboutSection: React.FC = () => {
  const handleMapClick = () => {
    pushToDataLayer('click_map', {
      location: 'about_section'
    });
  };

  const handleVisitClick = () => {
    pushToDataLayer('generate_lead', {
      method: 'whatsapp',
      location: 'about_section_visit'
    });
  };

  return (
    <section className="bg-[#FDFCF8] border-y border-[#ECEAE2] py-24 px-4 md:px-8 relative overflow-hidden font-['Nunito_Sans']">
      
      {/* Fondo con coordenadas y líneas sutiles */}
      <div className="absolute inset-0 pointer-events-none opacity-40 flex justify-between items-center px-10">
        <span className="font-mono text-[10px] tracking-widest text-[#A79A86] uppercase">
          37°00' S - 57°08' W
        </span>
      </div>

      <div className="max-w-7xl mx-auto space-y-32 relative z-10">
        
        {/* =========================================
            PARTE 1: MANIFIESTO E HISTORIA (Mantenido)
            ========================================= */}
        <div className="space-y-20">
          {/* Título Gran Manifiesto Centrado */}
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="font-['Bricolage_Grotesque'] font-black text-4xl md:text-6xl uppercase tracking-tight text-[#17130D] leading-[0.95]">
              LA RUTA EMPIEZA DONDE <br />
              TERMINA LA RUTINA.
            </h2>
          </div>

          {/* Grid de Contenido Principal */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Columna Izquierda: Texto e Historia (5 Cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#C2661C] font-bold mb-3">
                  NUESTRA HISTORIA
                </p>
                <h3 className="font-['Bricolage_Grotesque'] font-black text-3xl md:text-5xl uppercase text-[#17130D] leading-[0.95]">
                  EMPEZÓ CON UN <br />
                  CHASIS Y UNAS <br />
                  GANAS DE ANDAR
                </h3>
              </div>

              <p className="text-[#4A443B] text-base md:text-lg leading-relaxed pt-2">
                Esto arrancó en un galpón de General Madariaga, soldando de noche después del laburo. La primera rodante la hicimos para nosotros, para escaparnos a la costa un fin de semana. Los vecinos la vieron y quisieron la suya.
              </p>
              
              <p className="text-[#4A443B] text-base md:text-lg leading-relaxed">
                Nunca dejamos de fabricar como al principio: a mano, con paciencia y probando cada unidad en la ruta antes de entregarla.
              </p>

              {/* Métrica de Garantía / Años */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#ECEAE2] text-center">
                <div>
                  <p className="font-mono text-3xl md:text-4xl font-black text-[#C2661C]">+18</p>
                  <p className="text-[10px] md:text-xs font-mono uppercase text-[#A79A86] font-bold mt-1">Años en ruta</p>
                </div>
                <div>
                  <p className="font-mono text-3xl md:text-4xl font-black text-[#C2661C]">+430</p>
                  <p className="text-[10px] md:text-xs font-mono uppercase text-[#A79A86] font-bold mt-1">Unidades</p>
                </div>
                <div>
                  <p className="font-mono text-3xl md:text-4xl font-black text-[#C2661C]">100%</p>
                  <p className="text-[10px] md:text-xs font-mono uppercase text-[#A79A86] font-bold mt-1">Garantía</p>
                </div>
              </div>
            </div>

            {/* Columna Derecha: Imagen Principal (7 Cols) */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-xl border border-[#ECEAE2] bg-[#EFEEE9]">
                <img
                  src="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1200&q=80"
                  alt="Taller y aventura Rodantes Madariaga"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

          </div>
        </div>

        {/* =========================================
            PARTE 2: TARJETA DE UBICACIÓN (NUEVO)
            ========================================= */}
        <div className="bg-white rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#ECEAE2] overflow-hidden flex flex-col md:flex-row">
          
          {/* Bloque Izquierdo: Info (50%) */}
          <div className="w-full md:w-1/2 p-10 md:p-16 lg:p-20 flex flex-col justify-center">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#C2661C] font-bold mb-4">
              VENÍ A CONOCERNOS
            </p>
            <h3 className="font-['Bricolage_Grotesque'] font-black text-5xl md:text-6xl uppercase text-[#17130D] leading-[0.95] mb-6">
              GENERAL <br />
              MADARIAGA
            </h3>
            <p className="text-[#4A443B] text-lg leading-relaxed mb-10 max-w-md">
              Estamos en el corazón de la costa bonaerense. Te recibimos en el taller, te mostramos cada unidad y te tomás el tiempo que quieras.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://maps.app.goo.gl/t9v3Jqj6M1Xv5B8x7" // Reemplazar con el link real de Google Maps de la empresa
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleMapClick}
                className="inline-flex items-center justify-center gap-2 bg-[#5B7163] hover:bg-[#4a5c51] text-white font-bold text-base px-8 py-4 rounded-full transition-all shadow-md"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                Abrir en Google Maps
              </a>
              <a 
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola,%20quisiera%20coordinar%20una%20visita%20al%20taller`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleVisitClick}
                className="inline-flex items-center justify-center gap-2 bg-[#10C853] hover:bg-[#0ea545] text-[#17130D] font-bold text-base px-8 py-4 rounded-full transition-all shadow-md"
              >
                <span className="w-2 h-2 rounded-full bg-[#17130D]"></span>
                Coordinar una visita
              </a>
            </div>
          </div>

          {/* Bloque Derecho: Mapa (50%) */}
          <div className="w-full md:w-1/2 min-h-[400px] md:min-h-full bg-gray-200">
             {/* El iframe de Google Maps. 
                 Asegúrate de cambiar 'src' por el embed link real de Rodantes Madariaga */}
             <iframe
              title="Ubicación Rodantes Madariaga"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d102072.77587823522!2d-57.21731674483751!3d-36.99479367500589!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x959b85c15af55269%3A0xb35a0ccf6b2158f9!2sGral.%20Juan%20Madariaga%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses-419!2sar!4v1700000000000!5m2!1ses-419!2sar"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[400px]"
            ></iframe>
          </div>
          
        </div>

      </div>
    </section>
  );
};