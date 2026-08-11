import React, { useRef, useState, useEffect } from 'react';

interface Testimonial {
  id: string;
  image: string;
  alt: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    image: '/uploads/foto_de_clientes/foto-cliente-1.webp',
    alt: 'Familia Rossi con su Food Truck Personalizado',
  },
  {
    id: 't2',
    image: '/uploads/foto_de_clientes/foto-cliente2.webp',
    alt: 'Alberto y Graciela con su Patagonia 620',
  },
  {
    id: 't3',
    image: '/uploads/foto_de_clientes/foto-cliente3.webp',
    alt: 'Gastón & Equipo con su Food Truck Gastronómico',
  },
  {
    id: 't4',
    image: '/uploads/foto_de_clientes/foto-cliente4.webp',
    alt: 'Familia Benítez con su Costera 480',
  },
  {
    id: 't5',
    image: '/uploads/foto_de_clientes/foto-cliente5.webp',
    alt: 'Don Horacio con su Familiar 720',
  },
  {
    id: 't6',
    image: '/uploads/foto_de_clientes/foto-cliente6.webp',
    alt: 'Martín y Clara con su Nómade 520',
  },
];

export const TestimonialsSection: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Repeat testimonials array 3 times to make infinite smooth scroll
  const duplicatedItems = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    let speed = 0.8; // px per frame

    const step = () => {
      if (container && !isPaused) {
        container.scrollLeft += speed;

        // Reset scroll position seamlessly when reaching middle
        const maxScroll = container.scrollWidth / 3;
        if (container.scrollLeft >= maxScroll * 2) {
          container.scrollLeft -= maxScroll;
        } else if (container.scrollLeft <= 0) {
          container.scrollLeft += maxScroll;
        }
      }
      animationFrameRef.current = requestAnimationFrame(step);
    };

    animationFrameRef.current = requestAnimationFrame(step);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPaused]);

  const handleManualScroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const amount = 340;
    scrollContainerRef.current.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: 'smooth',
    });
  };

  return (
    <section className="bg-[#FAF9F5] py-20 px-4 md:px-8 border-y border-[#E8E5DC] overflow-hidden relative">
      {/* Background ambient accents */}
      <div className="aria-hidden pointer-events-none absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1200 600" fill="none">
          <path d="M0 300 C 400 200, 800 400, 1200 250" stroke="#C97F1E" strokeWidth="2" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="font-mono text-xs md:text-sm uppercase tracking-[0.25em] text-[#C97F1E] font-bold block">
            NUESTROS CLIENTES
          </span>
          <h2 className="font-['Bricolage_Grotesque'] font-black text-3xl sm:text-5xl md:text-6xl text-[#17130D] uppercase tracking-tight leading-[1.02]">
            CLIENTES QUE YA CONFIARON EN NOSOTROS
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative group/carousel">
          {/* Pause indicator badge */}
          <div
            className={`absolute top-2 right-4 z-20 bg-black/70 backdrop-blur-md text-white font-mono text-[10px] tracking-wider uppercase px-3 py-1 rounded-full transition-opacity duration-300 pointer-events-none flex items-center gap-1.5 ${
              isPaused ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#F0A845] animate-pulse" />
            Carrusel pausado
          </div>

          {/* Navigation Controls Left / Right */}
          {/* <button
            onClick={() => handleManualScroll('left')}
            aria-label="Anterior"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#17130D] shadow-xl border border-[#E8E5DC] flex items-center justify-center transition-all hover:scale-110 active:scale-95"
          >
            ‹
          </button>
          <button
            onClick={() => handleManualScroll('right')}
            aria-label="Siguiente"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#17130D] shadow-xl border border-[#E8E5DC] flex items-center justify-center transition-all hover:scale-110 active:scale-95"
          >
            ›
          </button> */}

          {/* Fade gradient edges */}
          <div className="pointer-events-none absolute top-0 bottom-0 left-0 w-12 sm:w-20 bg-gradient-to-r from-[#FAF9F5] to-transparent z-10" />
          <div className="pointer-events-none absolute top-0 bottom-0 right-0 w-12 sm:w-20 bg-gradient-to-l from-[#FAF9F5] to-transparent z-10" />

          {/* Scrolling Track */}
          <div
            ref={scrollContainerRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
            className="flex gap-5 overflow-x-auto scrollbar-none py-4 px-8 cursor-grab active:cursor-grabbing select-none"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {duplicatedItems.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="flex-none w-[260px] sm:w-[300px] h-[390px] sm:h-[440px] rounded-[1.8rem] overflow-hidden relative shadow-lg hover:shadow-2xl transition-all duration-500 border border-[#E8E5DC] group/card bg-[#18140E]"
              >
                {/* Photo */}
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover/card:scale-108 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};