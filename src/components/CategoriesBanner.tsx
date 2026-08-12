import React from 'react';
import { ProductType } from '../types';

interface CategoriesBannerProps {
  onTypeSelect: (type: ProductType) => void;
}

export const CategoriesBanner: React.FC<CategoriesBannerProps> = ({ onTypeSelect }) => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 w-full bg-[#0C0A06]">
      
      {/* Banner Casillas Rodantes */}
      <div
        onClick={() => onTypeSelect('casas')}
        className="relative min-h-[50vh] md:min-h-[650px] overflow-hidden cursor-pointer group border-b md:border-b-0 md:border-r border-black"
      >
        <img
          src="/uploads/fotos_genericas/imagen_generica_casas.webp" // Ejemplo de ruta corregida
          alt="Casillas Rodantes"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          onError={(e) => {
            e.currentTarget.src = '/uploads/Casilla-rodante-5-20mts-Full/casilla-1.webp';
          }}
        />
        {/* Gradiente más intenso para destacar la tipografía gigante */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
        
        <div className="absolute bottom-12 left-8 md:left-12">
          <h2 className="font-['Bricolage_Grotesque'] font-black text-6xl md:text-7xl lg:text-[6rem] uppercase text-[#F5EBD8] leading-[0.85] tracking-tighter">
            CASILLAS <br />
            RODANTES
          </h2>
          <p className="text-[#E8DCC4] text-sm md:text-base mt-4 font-['Nunito_Sans']">
            Tu próxima aventura sobre ruedas.
          </p>
          {/* Flecha indicadora animada */}
          <div className="mt-4 text-[#F0A845] text-2xl transform group-hover:translate-x-3 transition-transform duration-300">
            →
          </div>
        </div>
      </div>

      {/* Banner Food Trucks */}
      <div
        onClick={() => onTypeSelect('food')}
        className="relative min-h-[50vh] md:min-h-[650px] overflow-hidden cursor-pointer group"
      >
        <img
          src="/uploads/fotos_genericas/imagen_generica_foodtrucks.webp" // Ejemplo de ruta corregida
          alt="Food Trucks"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          onError={(e) => {
            e.currentTarget.src = '/uploads/food-truck-4-80mts-con-baño/foodtruck-4.webp';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
        
        <div className="absolute bottom-12 left-8 md:left-12">
          <h2 className="font-['Bricolage_Grotesque'] font-black text-6xl md:text-7xl lg:text-[6rem] uppercase text-[#F5EBD8] leading-[0.85] tracking-tighter">
            FOOD <br />
            TRUCKS
          </h2>
          <p className="text-[#E8DCC4] text-sm md:text-base mt-4 font-['Nunito_Sans']">
            Para arrancar tu negocio sobre ruedas.
          </p>
          <div className="mt-4 text-[#F0A845] text-2xl transform group-hover:translate-x-3 transition-transform duration-300">
            →
          </div>
        </div>
      </div>

    </section>
  );
};