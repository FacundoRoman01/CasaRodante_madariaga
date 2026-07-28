// src/components/ProductCard.tsx
import React from 'react';
import { Link } from 'react-router-dom';
// Idealmente, usa la interfaz real aquí en lugar de 'any' para evitar esto
import { Product } from '../types'; 

export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  return (
    <Link 
      to={`/producto/${product.id}`}
      className="block group bg-white border border-[#E6E3DB] rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <img
          // CORRECCIÓN AQUÍ: Usamos product.images[0]
          src={product.images?.[0] || 'https://via.placeholder.com/400x300'}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.status && (
          <div className="absolute top-4 left-4 bg-[#F0A845] text-black text-xs font-bold px-3 py-1 rounded-full uppercase shadow-md relative z-10">
            {product.status}
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="font-['Bricolage_Grotesque'] font-bold text-xl text-[#17130D] mb-2">
          {product.name}
        </h3>
        
        <div className="flex gap-4 text-sm text-[#8A8175] mb-4 font-['Nunito_Sans']">
          <span>{product.capacity} pers.</span>
          <span>•</span>
          <span>{product.length} mts</span>
        </div>

        <div className="text-xl font-black text-[#C97F1E] font-['Nunito_Sans']">
          ${product.price.toLocaleString('es-AR')}
        </div>
      </div>
    </Link>
  );
};