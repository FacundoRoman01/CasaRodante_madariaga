import React from 'react';
import { FilterState, ProductType } from '../types';

interface FiltersProps {
  filters: FilterState;
  onChange: (newFilters: FilterState) => void;
  onClear: () => void;
  className?: string;
}

export const Filters: React.FC<FiltersProps> = ({
  filters,
  onChange,
  onClear,
  className = '',
}) => {
  const handleTypeChange = (type: ProductType) => {
    onChange({ ...filters, type });
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...filters, priceMax: Number(e.target.value) });
  };

  const handleStatusChange = (status: 'todos' | 'nuevo' | 'usado') => {
    onChange({ ...filters, status });
  };

  const handleCapacityChange = (capacityMin: number) => {
    onChange({ ...filters, capacityMin });
  };

  return (
    <aside className={`bg-white border border-[#E6E3DB] rounded-2xl p-6 shadow-sm ${className}`}>
      <div className="flex items-center justify-between pb-4 border-b border-[#E6E3DB] mb-6">
        <h3 className="font-['Bricolage_Grotesque'] font-extrabold text-xl text-[#17130D]">
          Filtros
        </h3>
        <button
          onClick={onClear}
          className="text-xs font-bold text-[#F0A845] hover:text-[#C97F1E] transition-colors uppercase tracking-wider"
        >
          Limpiar
        </button>
      </div>

      <div className="space-y-6">
        {/* Tipo de producto */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#17130D] mb-3">
            Categoría
          </label>
          <div className="grid grid-cols-2 gap-2 bg-[#EFEEE9] p-1.5 rounded-full">
            <button
              onClick={() => handleTypeChange('casas')}
              className={`py-2 px-3 text-xs font-bold rounded-full transition-all ${
                filters.type === 'casas'
                  ? 'bg-[#F0A845] text-[#14100A] shadow-sm'
                  : 'text-[#4A443B] hover:text-black'
              }`}
            >
              Casillas
            </button>
            <button
              onClick={() => handleTypeChange('food')}
              className={`py-2 px-3 text-xs font-bold rounded-full transition-all ${
                filters.type === 'food'
                  ? 'bg-[#F0A845] text-[#14100A] shadow-sm'
                  : 'text-[#4A443B] hover:text-black'
              }`}
            >
              Food Trucks
            </button>
          </div>
        </div>

        {/* Estado */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#17130D] mb-3">
            Estado
          </label>
          <div className="flex flex-wrap gap-2">
            {(['todos', 'nuevo', 'usado'] as const).map((st) => (
              <button
                key={st}
                onClick={() => handleStatusChange(st)}
                className={`text-xs px-3.5 py-1.5 rounded-full border transition-all uppercase font-semibold ${
                  filters.status === st
                    ? 'border-[#F0A845] bg-[#F0A845]/10 text-[#F0A845]'
                    : 'border-[#E6E3DB] text-[#6b6357] hover:border-gray-400'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Precio Máximo */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-xs font-bold uppercase tracking-wider text-[#17130D]">
              Precio Máximo
            </label>
            <span className="font-mono text-xs font-bold text-[#F0A845]">
              {filters.priceMax >= 30000
                ? 'Sin tope'
                : `USD ${filters.priceMax.toLocaleString('es-AR')}`}
            </span>
          </div>
          <input
            type="range"
            min="12000"
            max="30000"
            step="1000"
            value={filters.priceMax}
            onChange={handlePriceChange}
            className="w-full accent-[#F0A845] cursor-pointer"
          />
          <div className="flex justify-between font-mono text-[10px] text-[#8A8175] mt-1">
            <span>USD 12k</span>
            <span>USD 30k</span>
          </div>
        </div>

        {/* Capacidad (Solo para casillas) */}
        {filters.type === 'casas' && (
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#17130D] mb-2">
              Capacidad mínima (personas)
            </label>
            <div className="flex gap-2">
              {[0, 2, 4, 6].map((num) => (
                <button
                  key={num}
                  onClick={() => handleCapacityChange(num)}
                  className={`flex-1 py-1.5 rounded-lg border text-xs font-mono font-bold transition-all ${
                    filters.capacityMin === num
                      ? 'border-[#F0A845] bg-[#F0A845] text-black'
                      : 'border-[#E6E3DB] text-[#4A443B] hover:bg-gray-50'
                  }`}
                >
                  {num === 0 ? 'Todas' : `${num}+`}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
