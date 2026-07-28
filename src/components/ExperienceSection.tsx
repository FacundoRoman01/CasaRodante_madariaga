import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const ExperienceSection: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false);

  // Detectamos si es mobile para cambiar el dibujo de la curva
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const cards = [
    {
      id: '01',
      title: 'DESPERTAR FRENTE AL MAR',
      subtitle: 'Abrir la puerta y que la primera vista sea el agua.',
      image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800&q=80&auto=format&fit=crop',
      align: 'md:self-start md:ml-12 mx-auto',
      rotate: '-rotate-2',
    },
    {
      id: '02',
      title: 'FOGÓN EN EL BOSQUE',
      subtitle: 'El olor a leña y el silencio entre los árboles.',
      image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80&auto=format&fit=crop',
      align: 'md:self-center mx-auto',
      rotate: 'rotate-2',
    },
    {
      id: '03',
      title: 'MATES VIENDO EL ATARDECER',
      subtitle: 'Ese rato en que el día afloja y no hay apuro.',
      image: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800&q=80&auto=format&fit=crop',
      align: 'md:self-end md:mr-12 mx-auto',
      rotate: '-rotate-1',
    },
  ];

  // Path SVG para Desktop (Zig-zag ancho)
  const desktopPath = "M28 15 C 46 25, 46 38, 50 50 C 54 62, 54 75, 72 85";
  // Path SVG para Mobile (Casi recta vertical por el medio)
  const mobilePath = "M50 10 C 50 40, 50 60, 50 90";

  return (
    <section className="relative bg-[#0C0A06] text-[#F5EBD8] py-24 px-4 md:px-12 overflow-hidden border-t border-[#1F1B12]">
      
      {/* Background Image / Gradient - CORREGIDO PARA MOSTRAR COLOR */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <img
          src="https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1800&q=80&auto=format&fit=crop"
          alt="Atardecer"
          className="w-full h-full object-cover opacity-60"
        />
        {/* Gradiente cálido: oscuro arriba y abajo, pero deja pasar el sol en el medio */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0C0A06] via-[#3A1E04]/40 to-[#0C0A06]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto space-y-16">
        
        {/* Title & Subtitle con animación de entrada */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl space-y-6"
        >
          <h2 className="font-['Bricolage_Grotesque'] font-black text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight leading-[0.95]">
            <span className="text-[#F5EBD8] block">No es una casilla rodante.</span>
            <span className="text-[#F0A845] block mt-1">Es otra manera de vivir.</span>
          </h2>
          <p className="text-[#E8DCC4] text-base md:text-xl leading-relaxed max-w-2xl font-light">
            Elegir el destino el mismo día. Salir un viernes y volver cuando tengas ganas. Desayunar frente al mar sin depender de una reserva.
          </p>
        </motion.div>

        {/* Staggered Cards with Pin & Connecting Line */}
        <div className="relative max-w-4xl mx-auto py-8">
          
          {/* Dashed Connecting SVG Path animado */}
          <svg
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none text-[#F0A845]/50 block"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <motion.path
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              d={isMobile ? mobilePath : desktopPath}
              fill="none"
              stroke="currentColor"
              strokeWidth="0.8"        
              strokeDasharray="4 4"    
            />
          </svg>

          <div className="flex flex-col gap-16 md:gap-16">
            {cards.map((card, index) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                className={`relative z-10 w-full max-w-[320px] ${card.align} transition-transform duration-300 hover:scale-[1.03] ${card.rotate}`}
              >
                {/* Pin Icon */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 text-[#F0A845] drop-shadow-md">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 3a1 1 0 0 1 .117 1.993l-.117 .007v4.764l1.894 3.789a1 1 0 0 1 .1 .331l.006 .116v2a1 1 0 0 1 -.883 .993l-.117 .007h-4v4a1 1 0 0 1 -1.993 .117l-.007 -.117v-4h-4a1 1 0 0 1 -.993 -.883l-.007 -.117v-2a1 1 0 0 1 .06 -.34l.046 -.107l1.894 -3.791v-4.762a1 1 0 0 1 -.117 -1.993l.117 -.007h8z" />
                  </svg>
                </div>

                {/* Card Outer */}
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-white/10 group bg-[#17130D]">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                  {/* Card Content Overlay */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="font-mono text-xs text-[#F0A845] tracking-widest font-bold block mb-1">
                      {card.id}
                    </span>
                    <h3 className="font-['Bricolage_Grotesque'] font-black text-xl uppercase tracking-tight text-[#F5EBD8] leading-tight mb-2">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[#E4D9C6] leading-relaxed font-light">
                      {card.subtitle}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Button animado */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center pt-6"
        >
          <a
            href="/catalogo"
            className="inline-flex items-center gap-2 bg-[#F0A845] hover:bg-[#E0983A] text-[#14100A] font-extrabold text-base md:text-lg px-8 py-4 rounded-full transition-all duration-300 shadow-xl hover:scale-105"
          >
            <span>Quiero conocer los modelos</span>
            <span className="text-xl">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};