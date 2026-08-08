// src/pages/Home.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { HeroSection } from '../components/HeroSection';
import { CategoriesBanner } from '../components/CategoriesBanner';
import { AboutSection } from '../components/AboutSection';
import { FaqSection } from '../components/FaqSection';
import { ContactForm } from '../components/ContactForm';
import { ProductType } from '../types';
import { ExperienceSection } from '../components/ExperienceSection';
import { InstagramStrip } from '../components/InstagramStrip';
import { TestimonialsSection } from '../components/TestimonialsSection';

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
      
      <div id="nosotros" className="scroll-mt-16">
        <AboutSection />
      </div>

      <ExperienceSection />


      <TestimonialsSection />
      
      <div id="faq" className="scroll-mt-16">
        <FaqSection />
      </div>

       {/* Instagram Strip */}
      <InstagramStrip />

      {/* General Contact Lead Form */}
      <section className="relative bg-[#0C0A06] text-white py-24 px-4 overflow-hidden border-t border-[#1F1B12]">
        {/* Background image & overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-30 mix-blend-luminosity">
          <img
            src="https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=1800&q=80&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0C0A06] via-[#0C0A06]/70 to-[#0C0A06]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <ContactForm />
        </div>
      </section>
    </main>
  );
};