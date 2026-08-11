// src/pages/Home.tsx
import React, { Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeroSection } from '../components/HeroSection';
import { CategoriesBanner } from '../components/CategoriesBanner';
import { ProductType } from '../types';

// --- MEJORA DE RENDIMIENTO: Carga diferida de componentes ---
const AboutSection = React.lazy(() => import('../components/AboutSection').then(module => ({ default: module.AboutSection })));
const ExperienceSection = React.lazy(() => import('../components/ExperienceSection').then(module => ({ default: module.ExperienceSection })));
const TestimonialsSection = React.lazy(() => import('../components/TestimonialsSection').then(module => ({ default: module.TestimonialsSection })));
const FaqSection = React.lazy(() => import('../components/FaqSection').then(module => ({ default: module.FaqSection })));
const InstagramStrip = React.lazy(() => import('../components/InstagramStrip').then(module => ({ default: module.InstagramStrip })));
const ContactForm = React.lazy(() => import('../components/ContactForm').then(module => ({ default: module.ContactForm })));

// Un componente simple para mostrar mientras se carga el resto
const LoadingFallback = () => <div className="h-96 w-full bg-[#FAF9F5]" />;

export const Home: React.FC = () => {
  const navigate = useNavigate();

  const handleCategoryNavigation = (type: ProductType) => {
    // Navegamos a la nueva página pasándole el tipo por URL
    navigate(`/catalogo?tipo=${type}`);
  };

  return (
    <main className="pt-16">
      <HeroSection />

      <CategoriesBanner
        onTypeSelect={handleCategoryNavigation}
      />

      {/* Usamos Suspense para envolver los componentes diferidos */}
      <Suspense fallback={<LoadingFallback />}>
        <div id="nosotros" className="scroll-mt-16">
          <AboutSection />
        </div>
      </Suspense>

      <Suspense fallback={<LoadingFallback />}>
        <ExperienceSection />
      </Suspense>

      <Suspense fallback={<LoadingFallback />}>
        <TestimonialsSection />
      </Suspense>

      <Suspense fallback={<LoadingFallback />}>
        <div id="faq" className="scroll-mt-16">
          <FaqSection />
        </div>
      </Suspense>

      <Suspense fallback={<LoadingFallback />}>
        <InstagramStrip />
      </Suspense>

      <Suspense fallback={<LoadingFallback />}>
        {/* General Contact Lead Form */}
        <section className="relative text-white py-24 px-4 overflow-hidden border-t border-[#1F1B12]">

          {/* 1. IMAGEN DE FONDO */}
          <img
            src="/uploads/fotos_genericas/imagen_generica1.webp" // Reemplazá con la ruta de tu foto
            alt="Fondo de contacto"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* 2. OVERLAY / CAPA OSCURA (Fundamental para que resalte el texto del formulario) */}
          <div className="absolute inset-0 bg-[#0C0A06]/80 backdrop-blur-[2px]" />

          {/* 3. CONTENIDO PRINCIPAL */}
          <div className="relative z-10 max-w-4xl mx-auto">
            <ContactForm />
          </div>

        </section>
      </Suspense>
    </main>
  );
};