import React, { useRef, useState, useEffect } from 'react';

interface Testimonial {
  id: string;
  image: string;
  clientName: string;
  location: string;
  model: string;
  headline?: string;
  pill?: string;
  bottomBadge?: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    image: 'https://images.unsplash.com/photo-1517457210348-703079e57d4b?w=800&q=80&auto=format&fit=crop',
    clientName: 'Familia Rossi',
    location: 'Mar del Plata',
    model: 'Food Truck Personalizado',
  },
  {
    id: 't2',
    image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800&q=80&auto=format&fit=crop',
    clientName: 'Alberto y Graciela',
    location: 'General Madariaga',
    model: 'Patagonia 620',
    headline: 'NUNCA ES TARDE',
    pill: 'PARA EMPEZAR A VIAJAR',
  },
  {
    id: 't3',
    image: 'https://images.unsplash.com/photo-1543807535-eceef0bc6599?w=800&q=80&auto=format&fit=crop',
    clientName: 'Gastón & Equipo',
    location: 'Tandil',
    model: 'Food Truck Gastronómico',
  },
  {
    id: 't4',
    image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=800&q=80&auto=format&fit=crop',
    clientName: 'Familia Benítez',
    location: 'Bahía Blanca',
    model: 'Costera 480',
  },
  {
    id: 't5',
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80&auto=format&fit=crop',
    clientName: 'Don Horacio',
    location: 'Balcarce',
    model: 'Familiar 720',
    headline: 'CADA ENTREGA',
    pill: 'ES UNA HISTORIA DIFERENTE',
    bottomBadge: '🔑 ¿TE IMAGINÁS RECIBIENDO LA TUYA?',
  },
  {
    id: 't6',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80&auto=format&fit=crop',
    clientName: 'Martín y Clara',
    location: 'Cariló',
    model: 'Nómade 520',
    headline: 'LIBERTAD TOTAL',
    pill: 'LISTOS PARA LA RUTA',
  },
  {
    id: 't7',
    image: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=800&q=80&auto=format&fit=crop',
    clientName: 'Lucas y Valeria',
    location: 'La Plata',
    model: 'Food Truck 4.5m',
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
          <button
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
          </button>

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
                  alt={item.clientName}
                  className="w-full h-full object-cover group-hover/card:scale-108 transition-transform duration-700"
                  loading="lazy"
                />

                {/* Dark Vignette / Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/20" />

                {/* Optional Headline overlay in center */}
                {item.headline && (
                  <div className="absolute inset-x-4 top-1/4 text-center space-y-2 z-10">
                    <h3 className="font-['Bricolage_Grotesque'] font-black text-2xl sm:text-3xl text-white uppercase tracking-tight leading-none drop-shadow-md">
                      {item.headline}
                    </h3>
                    {item.pill && (
                      <span className="inline-block bg-[#38bdf8]/90 text-[#0c4a6e] font-black text-[10px] sm:text-xs px-3 py-1 rounded-full uppercase tracking-wider shadow-lg backdrop-blur-md">
                        {item.pill}
                      </span>
                    )}
                  </div>
                )}

                {/* Bottom Card Content */}
                <div className="absolute bottom-0 inset-x-0 p-5 z-10 text-white space-y-1.5">
                  {item.bottomBadge && (
                    <div className="mb-2">
                      <span className="inline-block bg-[#F0A845] text-[#14100A] font-extrabold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md">
                        {item.bottomBadge}
                      </span>
                    </div>
                  )}

           
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
