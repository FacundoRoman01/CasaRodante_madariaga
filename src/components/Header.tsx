// src/components/Header.tsx
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { WHATSAPP_NUMBER } from '../data/mockData';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Función mejorada para detectar la ruta activa
  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    // Si el path del enlace empieza con /catalogo y estamos en esa ruta
    if (path.startsWith('/catalogo') && location.pathname.startsWith('/catalogo')) {
       // Extraemos el parámetro 'tipo' del path del link para compararlo con la URL actual
       const urlParams = new URLSearchParams(location.search);
       const linkParams = new URLSearchParams(path.split('?')[1]);
       return urlParams.get('tipo') === linkParams.get('tipo');
    }
    return false;
  };

  const navLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Casillas Rodantes', path: '/catalogo?tipo=casas' },
    { name: 'Food Trucks', path: '/catalogo?tipo=food' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#F7F7F5]/85 backdrop-blur-md border-b border-[#E6E3DB] transition-all">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src="uploads/logo%20rodantes%20madariaga.png"
            alt="Rodantes Madariaga"
            className="h-10 md:h-12 w-auto object-contain"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <span className="font-['Bricolage_Grotesque'] font-black text-lg md:text-xl text-[#17130D] uppercase tracking-tight">
            Rodantes <span className="text-[#F0A845]">Madariaga</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-semibold text-xs tracking-wider uppercase transition-colors ${
                isActive(link.path)
                  ? 'text-[#F0A845] font-bold'
                  : 'text-[#17130D] hover:text-[#C2661C]'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] text-[#0C0A06] font-bold text-xs px-4 py-2 rounded-full hover:bg-[#20bd5a] transition-colors shadow-sm"
          >
            <span>WhatsApp Directo</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Abrir Menú"
          className="md:hidden flex flex-col justify-center gap-1.5 w-10 h-10 p-2 rounded-xl border border-[#E6E3DB] bg-white"
        >
          <span
            className={`block h-0.5 bg-[#17130D] transition-transform ${
              mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`block h-0.5 bg-[#17130D] transition-opacity ${
              mobileMenuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block h-0.5 bg-[#17130D] transition-transform ${
              mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F7F7F5] border-b border-[#E6E3DB] px-6 py-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className="block font-bold text-sm uppercase tracking-wider text-[#17130D] py-2 border-b border-[#E6E3DB] last:border-none"
            >
              {link.name}
            </Link>
          ))}
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center bg-[#25D366] text-[#0C0A06] font-bold text-sm py-3 rounded-full mt-4"
          >
            Contacto por WhatsApp
          </a>
        </div>
      )}
    </header>
  );
};