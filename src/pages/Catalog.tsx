// src/pages/Catalog.tsx
import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PRODUCTS } from '../data/mockData';
import { FilterState, ProductType } from '../types';
import { CatalogSection } from '../components/CatalogSection';

export const Catalog: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialType = (searchParams.get('tipo') as ProductType) || 'casas';

  const [filters, setFilters] = useState<FilterState>({
    type: initialType,
    priceMax: 23900000, 
    capacityMin: 0,
    bedsMin: 0,
    status: 'todos',
  });

  // Efecto para escuchar si el usuario usa los botones de "atrás/adelante" del navegador
  useEffect(() => {
    const urlType = searchParams.get('tipo') as ProductType;
    if (urlType && urlType !== filters.type) {
      setFilters((prev) => ({ ...prev, type: urlType }));
    }
  }, [searchParams, filters.type]);

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    
    // CORRECCIÓN: Solo disparamos la navegación si el "tipo" realmente cambió
    const currentUrlType = searchParams.get('tipo');
    if (newFilters.type !== currentUrlType) {
      setSearchParams({ tipo: newFilters.type });
    }
  };

  const handleClearFilters = () => {
    const defaultFilters: FilterState = {
      type: 'casas',
      priceMax: 23900000,
      capacityMin: 0,
      bedsMin: 0,
      status: 'todos',
    };
    setFilters(defaultFilters);
    setSearchParams({ tipo: 'casas' });
  };

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (p.type !== filters.type) return false;
      if (filters.status !== 'todos' && p.status !== filters.status) return false;
      if (p.price > filters.priceMax) return false;
      if (filters.capacityMin > 0 && (p.capacity || 0) < filters.capacityMin) return false;
      return true;
    });
  }, [filters]);

  return (
    <div className="pt-24 min-h-screen bg-[#FDFCF8]">
      <CatalogSection 
        filters={filters} 
        filteredProducts={filteredProducts} 
        onFilterChange={handleFilterChange} 
        onClearFilters={handleClearFilters} 
      />
    </div>
  );
};