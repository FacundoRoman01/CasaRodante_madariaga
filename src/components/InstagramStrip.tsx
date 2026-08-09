import React from 'react';
import { Instagram } from 'lucide-react';

export const InstagramStrip: React.FC = () => {
  const instagramPhotos = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&q=80&auto=format&fit=crop',
      alt: 'Camping al amanecer',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=600&q=80&auto=format&fit=crop',
      alt: 'Vista desde la casilla rodante',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1537225228614-56cc3556d7ed?w=600&q=80&auto=format&fit=crop',
      alt: 'Casilla rodante en la naturaleza',
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=600&q=80&auto=format&fit=crop',
      alt: 'Atardecer en la ruta',
      hasIcon: false,
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80&auto=format&fit=crop',
      alt: 'Sendero en el bosque',
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&q=80&auto=format&fit=crop',
      alt: 'Noche estrellada en las montañas',
    },
  ];

  return (
    <section className="bg-[#F8F7F4] border-t border-[#E8E5DC]">
      {/* Top Banner */}
      <a
        href="https://www.instagram.com/rodantesmadariaga"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2.5 py-4 px-4 text-[#C97F1E] hover:text-[#A66412] transition-colors"
      >
        <span className="font-mono text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
          Seguinos en Instagram @rodantesmadariaga
        </span>
        <div className="w-6 h-6 rounded-full border border-[#C97F1E] flex items-center justify-center p-0.5">
          <Instagram className="w-3.5 h-3.5 text-[#C97F1E]" />
        </div>
      </a>

      {/* 6 Photo Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 w-full">
        {instagramPhotos.map((photo) => (
          <a
            key={photo.id}
            href="https://www.instagram.com/rodantesmadariaga"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative aspect-square overflow-hidden bg-[#1A1610] block"
          >
            <img
              src={photo.image}
              alt={photo.alt}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-90 group-hover:opacity-100"
            />
            {/* Dark overlay on hover */}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />

            {/* Central Instagram Icon for center tile or on hover */}
            {photo.hasIcon ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-white/90 shadow-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Instagram className="w-6 h-6 text-[#C97F1E]" />
                </div>
              </div>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-10 h-10 rounded-full bg-white/90 shadow-lg flex items-center justify-center">
                  <Instagram className="w-5 h-5 text-[#C97F1E]" />
                </div>
              </div>
            )}
          </a>
        ))}
      </div>
    </section>
  );
};
