import React, { useRef, useEffect } from 'react';
import { WHATSAPP_NUMBER } from '../data/mockData';
import { pushToDataLayer } from '../utils/analytics';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';

// --- NUEVO COMPONENTE: Efecto Máquina de Escribir ---
// Mantiene el tamaño del texto para que no salte el diseño y revela letra por letra.
const TypewriterText = ({ text, delay = 0, className = "" }: { text: string, delay?: number, className?: string }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const displayText = useTransform(rounded, (latest) => text.slice(0, latest));

  useEffect(() => {
    const controls = animate(count, text.length, {
      type: "tween",
      delay: delay,
      duration: text.length * 0.05, // Velocidad: 50ms por cada letra
      ease: "linear",
    });
    return controls.stop;
  }, [count, delay, text.length]);

  return (
    <span className={`relative ${className}`}>
      {/* Texto invisible para mantener el espacio exacto y evitar saltos */}
      <span className="invisible">{text}</span>
      {/* Texto animado que se escribe por encima */}
      <motion.span className="absolute top-0 left-0 w-full h-full text-inherit">
        {displayText}
      </motion.span>
    </span>
  );
};

export const HeroSection: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleWhatsAppClick = () => {
    pushToDataLayer('generate_lead', {
      method: 'whatsapp',
      location: 'hero_section'
    });
  };

  // Previene que la web se rompa si el celular bloquea el autoplay por ahorro de batería
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.log("El autoplay fue bloqueado por el navegador (comportamiento normal en dispositivos móviles con ahorro de energía).");
      });
    }
  }, []);

  return (
    <section className="relative min-h-[85vh] flex items-center bg-[#0C0A06] overflow-hidden">

      {/* Video Background Optimizado */}
      <video
        ref={videoRef}
        src="/uploads/Video-Casa-Rodante.mp4"
        poster="/uploads/Casilla-rodante-5-20mts-Full/casilla-1.webp"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover opacity-80 z-0" 
      />

      {/* Gradientes para garantizar la lectura del texto sobre el video */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0C0A06]/60 via-[#0C0A06]/10 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0C0A06]/60 via-[#0C0A06]/20 to-transparent z-10 pointer-events-none" />

      {/* Contenedor Principal (Alineado a la izquierda) */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 md:px-8 pt-12 md:pt-20">
        
        {/* Efecto Cascada general para los demás elementos */}
        <motion.div 
          className="max-w-4xl space-y-4 text-left"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2
              }
            }
          }}
        >

          {/* Volanta */}
          <motion.p 
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
            }}
            className="font-mono text-[10px] md:text-xs tracking-[0.2em] text-[#F0A845] uppercase font-bold mb-3"
          >
            Fabricado en Madariaga, Buenos Aires
          </motion.p>

          {/* Título Principal Tipográfico con Efecto Máquina de Escribir */}
          <motion.h1 
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { duration: 0.2 } }
            }}
            className="font-['Bricolage_Grotesque'] uppercase text-[#F5EBD8]"
          >
            <TypewriterText 
              text="Tu próximo viaje empieza en" 
              delay={0.4} // Arranca casi al instante
              className="block text-xl md:text-3xl lg:text-4xl font-bold mb-1 text-white/90 tracking-tight" 
            />
            <TypewriterText 
              text="Casas Rodantes" 
              delay={1.8} // Espera a que termine la frase anterior
              className="block text-5xl md:text-7xl lg:text-[6.5rem] font-black leading-[0.9] tracking-tighter" 
            />
            <span className="flex items-baseline gap-3 md:gap-4 mt-1 md:mt-2">
              <TypewriterText 
                text="Y" 
                delay={2.6} 
                className="text-2xl md:text-4xl lg:text-5xl font-bold text-white/50" 
              />
              <TypewriterText 
                text="Food Trucks" 
                delay={2.8} 
                className="text-5xl md:text-7xl lg:text-[6.5rem] font-black leading-[0.9] tracking-tighter" 
              />
            </span>
          </motion.h1>

          {/* Descripción */}
          <motion.p 
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
            }}
            className="text-[#E8DCC4] text-sm md:text-base max-w-md leading-relaxed pt-6 font-['Nunito_Sans']"
          >
            Entregamos unidades listas para salir a la ruta o poner en marcha tu negocio
          </motion.p>

          {/* Botones */}
          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
            }}
            className="flex flex-wrap items-center gap-4 pt-6"
          >
            {/* <Link
              to="/catalogo"
              className="bg-[#F0A845] hover:bg-[#E0983A] text-[#14100A] font-extrabold text-sm md:text-base px-8 py-3.5 rounded-full transition-all shadow-lg hover:scale-105"
            >
              Explorar Catálogo →
            </Link>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola,%20estoy%20viendo%20la%20web%20y%20quisiera%20más%20info`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className="bg-[#25D366] hover:bg-[#20bd5a] text-[#0C0A06] font-bold text-sm md:text-base px-8 py-3.5 rounded-full transition-all shadow-lg"
            >
              Consulta Directa
            </a> */}
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};