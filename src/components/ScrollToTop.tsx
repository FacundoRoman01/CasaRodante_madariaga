// src/components/ScrollToTop.tsx
import React, { useState, useEffect } from 'react';

export const ScrollToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Revisa la posición del scroll para mostrar u ocultar el botón
  const toggleVisibility = () => {
    if (window.scrollY > 400) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  // Función para volver arriba con animación suave (smooth)
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    // Limpiamos el evento cuando el componente se desmonta
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <button
      onClick={scrollToTop}
      aria-label="Volver arriba"
      className={`fixed bottom-6 right-6 md:bottom-10 md:right-10 z-40 p-3 md:p-4 rounded-full bg-[#F0A845] text-[#14100A] shadow-xl border border-[#F0A845]/50 transition-all duration-300 hover:bg-[#E0983A] hover:scale-110 active:scale-95 flex items-center justify-center ${
        isVisible 
          ? 'opacity-100 translate-y-0 visible' 
          : 'opacity-0 translate-y-10 invisible'
      }`}
    >
      {/* Ícono de flecha apuntando hacia arriba */}
      <svg
        className="w-6 h-6 md:w-7 md:h-7"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={3}
          d="M5 15l7-7 7 7"
        />
      </svg>
    </button>
  );
};