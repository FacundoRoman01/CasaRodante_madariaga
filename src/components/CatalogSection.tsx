import React from 'react';
import { FilterState } from '../types';
import { Filters } from './Filters';
import { ProductCard } from './ProductCard';

interface CatalogSectionProps {
  filters: FilterState;
  filteredProducts: any[]; // Podés cambiar 'any' por tu interfaz tipada de producto
  onFilterChange: (newFilters: FilterState) => void;
  onClearFilters: () => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  filters,
  filteredProducts,
  onFilterChange,
  onClearFilters,
}) => {
  return (
    <section id="catalogo" className="max-w-7xl mx-auto px-4 md:px-8 py-20">
      <div className="mb-10 text-center md:text-left">
        <p className="font-mono text-xs uppercase tracking-widest text-[#F0A845] font-bold mb-2">
          Modelos Disponibles
        </p>
        <h2 className="font-['Bricolage_Grotesque'] font-black text-3xl md:text-5xl uppercase text-[#17130D]">
          Catálogo de {filters.type === 'casas' ? 'Casillas Rodantes' : 'Food Trucks'}
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-3">
          <Filters
            filters={filters}
            onChange={onFilterChange}
            onClear={onClearFilters}
          />
        </div>

        <div className="lg:col-span-9">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-dashed border-[#E6E3DB] rounded-2xl p-12 text-center">
              <p className="text-xl font-bold text-[#17130D] mb-2">No se encontraron unidades</p>
              <p className="text-sm text-[#8A8175] mb-6">
                Intenta ajustar los filtros de precio o capacidad.
              </p>
              <button
                onClick={onClearFilters}
                className="bg-[#F0A845] text-[#14100A] font-bold px-6 py-2.5 rounded-full text-sm"
              >
                Restablecer Filtros
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};