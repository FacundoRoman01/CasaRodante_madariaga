import React, { useEffect, useRef } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { WHATSAPP_NUMBER } from '../data/mockData';
import { pushToDataLayer } from '../utils/analytics';

// Componente auxiliar para hacer el efecto de "contar desde cero"
const AnimatedCounter = ({ from = 0, to, prefix = "", duration = 2 }: { from?: number, to: number, prefix?: string, duration?: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView && ref.current) {
      const controls = animate(from, to, {
        duration: duration,
        ease: "easeOut", // Empieza rápido y frena suave al llegar al final
        onUpdate(value) {
          if (ref.current) {
            ref.current.textContent = `${prefix}${Math.round(value)}`;
          }
        }
      });
      return () => controls.stop();
    }
  }, [isInView, from, to, duration, prefix]);

  return <span ref={ref}>{prefix}{from}</span>;
};

export const AboutSection: React.FC = () => {
  // ACÁ ESTÁ EL CAMBIO: URL directa al mapa que pasaste
  const googleMapsUrl = 'https://maps.app.goo.gl/acdx3g5jVz2mDnhKA';
  
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hola! Quisiera coordinar una visita al taller en General Madariaga.'
  )}`;

  // Función para rastrear clics en los botones de esta sección
  const handleCTAClick = (location: string) => {
    pushToDataLayer('cta_click', {
      cta_location: 'about_section',
      cta_text: location === 'maps' ? 'Abrir en Google Maps' : 'Coordinar una visita',
    });
  };

  return (
    <section className="bg-[#FAF9F5] text-[#17130D] py-20 px-4 md:px-8 relative overflow-hidden border-y border-[#E8E5DC]">
      {/* Decorative top vector graphic elements */}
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
      </div>

      <div className="relative z-10 max-w-6xl mx-auto space-y-20">
        {/* Top Centered Statement */}
        <div className="text-center pt-4 pb-8 max-w-4xl mx-auto overflow-hidden">
          <motion.h2 
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ 
              duration: 0.9, 
              ease: [0.16, 1, 0.3, 1] // Curva de aceleración súper suave (estilo Apple)
            }}
            className="font-['Bricolage_Grotesque'] font-black text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight text-[#17130D] leading-[0.98]"
          >
            LA RUTA EMPIEZA DONDE TERMINA LA RUTINA.
          </motion.h2>
        </div>

        {/* History Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 lg:items-stretch">
          
          {/* Left Text */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#C97F1E] font-bold block">
              NUESTRA HISTORIA
            </span>
            <h3 className="font-['Bricolage_Grotesque'] font-black text-3xl sm:text-5xl uppercase tracking-tight text-[#17130D] leading-[0.98]">
              Una empresa familiar
              que acompaña
              nuevos comienzos
            </h3>

            <div className="space-y-4 text-[#3A3328] text-base leading-relaxed pt-2 font-normal">
              <p>
                Detrás de Rodantes Madariaga hay una familia que hace años trabaja acompañando a quienes sueñan con viajar o empezar un nuevo proyecto sobre ruedas.
              </p>

              <p>
                Con el tiempo fuimos creciendo, incorporando nuevos modelos, sumando food trucks y casillas rodantes, pero sin perder nuestra forma de trabajar: escuchar a cada cliente, asesorarlo y ayudarlo a encontrar la unidad indicada.
              </p>

              <p>
                Hoy seguimos estando del otro lado del teléfono, recibiendo a quienes nos visitan en Madariaga y acompañando cada entrega como si fuera la primera.
              </p>

              <p className="font-medium text-[#17130D]">
                Porque más que vender una casilla rodante o un food truck, creemos que estamos ayudando a comenzar una nueva etapa.
              </p>
            </div>
          </div>

          {/* Right Image */}
          <div className="lg:col-span-6">
            <div className="relative h-[400px] lg:h-full lg:min-h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl border border-[#E8E5DC] group bg-[#18140E]">
              <img
                src="/uploads/foto_nuestra_historia.webp"
                loading="lazy"
                alt="Tent camper in the woods"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-md rounded-2xl p-2 border border-white/20 shadow-xl flex items-center gap-2 text-white">
                <div className="w-8 h-8 rounded-full bg-[#F0A845] flex items-center justify-center font-black text-xs text-[#14100A]">
                  RM
                </div>
                <div className="pr-2">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#F0A845]">
                    RODANTES MADARIAGA
                  </p>
                  <p className="text-[9px] text-gray-300">Taller Artesanal</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Row */}
        <div className="relative pt-10 pb-6 border-t border-[#ECE7DA]">
          <div className="aria-hidden pointer-events-none absolute left-0 right-0 bottom-0 h-24 opacity-15 overflow-hidden">
            <svg viewBox="0 0 1200 120" className="w-full h-full fill-[#A89B85]" preserveAspectRatio="none">
              <polygon points="0,120 120,40 240,120 380,20 520,120 700,30 880,120 1040,10 1200,120" />
            </svg>
          </div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: 0 }}
            >
              <p className="font-mono text-5xl sm:text-6xl font-extrabold text-[#C97F1E] tracking-tight">
                {/* ACÁ SE APLICA EL CONTADOR ANIMADO */}
                <AnimatedCounter to={20} prefix="+" duration={2} />
              </p>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8A8175] font-bold mt-2">
                AÑOS EN EL RUBRO
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <p className="font-mono text-5xl sm:text-6xl font-extrabold text-[#C97F1E] tracking-tight">
                {/* ACÁ SE APLICA EL CONTADOR ANIMADO */}
                <AnimatedCounter to={50} prefix="+" duration={2.5} />
              </p>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8A8175] font-bold mt-2">
                UNIDADES ENTREGADAS
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <p className="font-mono text-5xl sm:text-6xl font-extrabold text-[#C97F1E] tracking-tight">
                {/* ACÁ SE APLICA EL CONTADOR ANIMADO */}
                <AnimatedCounter to={2} duration={1.5} />
              </p>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8A8175] font-bold mt-2">
                Generaciones al frente de la empresa
              </p>
            </motion.div>
          </div>
        </div>

        {/* Location / Visit Us Section Card */}
        <div className="bg-white border border-[#E8E5DC] rounded-3xl overflow-hidden shadow-xl max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Left info panel */}
          <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between space-y-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#C97F1E] font-bold block mb-2">
                VENÍ A CONOCERNOS
              </span>
              <h3 className="font-['Bricolage_Grotesque'] font-black text-3xl sm:text-5xl uppercase tracking-tight text-[#17130D] leading-tight mb-4">
                GENERAL MADARIAGA
              </h3>
              <p className="text-[#4A4337] text-sm sm:text-base leading-relaxed font-light">
                Estamos en el corazón de la costa bonaerense. Te recibimos en el taller, te mostramos cada unidad y te tomás el tiempo que quieras.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleCTAClick('maps')}
                className="inline-flex items-center gap-2 bg-[#556358] hover:bg-[#445047] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-full transition-all duration-300 shadow-md"
              >
                <span>📍</span>
                <span>Abrir en Google Maps</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleCTAClick('whatsapp')}
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-full transition-all duration-300 shadow-md"
              >
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                <span>Coordinar una visita</span>
              </a>
            </div>
          </div>

          {/* Right Map Embed */}
          <div className="lg:col-span-6 min-h-[280px] lg:min-h-[360px] relative bg-[#E5E3DD]">
            <iframe
              title="Ubicación Taller General Madariaga"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d25530.158309193165!2d-57.153722!3d-37.00032!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x959c252ef0e01297%3A0xbcae03507119e7ff!2sGeneral%20Juan%20Madariaga%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses!2sar!4v1710000000000!5m2!1ses!2sar"
              className="w-full h-full border-0 absolute inset-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};