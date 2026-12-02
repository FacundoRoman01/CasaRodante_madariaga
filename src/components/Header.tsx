// src/components/Header.tsx
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { WHATSAPP_NUMBER } from '../data/mockData';
import { pushToDataLayer } from '../utils/analytics'; 

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Función para rastrear clics en WhatsApp
  const handleWhatsAppClick = () => {
    pushToDataLayer('generate_lead', {
      method: 'whatsapp',
      location: 'header'
    });
  };

  // Función mejorada para detectar la ruta activa
  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path.startsWith('/catalogo') && location.pathname.startsWith('/catalogo')) {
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
    { name: 'Nosotros', path: '/#nosotros' },
    { name: 'Preguntas Frecuentes', path: '/#faq' },
  ];

  // Función para manejar los clics, el scroll suave Y LA ANALÍTICA
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string, name: string) => {
    setMobileMenuOpen(false); // Cierra el menú en móviles

    // Enviamos el evento al DataLayer
    pushToDataLayer('navigation_click', {
      menu_item: name,
      link_url: path
    });

    // Si es un link de sección (empieza con /#)
    if (path.startsWith('/#')) {
      e.preventDefault();
      const targetId = path.substring(2); 

      if (location.pathname === '/') {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        navigate('/');
        setTimeout(() => {
          const element = document.getElementById(targetId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100); 
      }
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#F7F7F5]/85 backdrop-blur-md border-b border-[#E6E3DB] transition-all">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex items-center justify-between">
 {/* Logo */}
        <Link 
          to="/" 
          className="flex items-center gap-3 group"
          onClick={() => {
            pushToDataLayer('navigation_click', { menu_item: 'Logo', link_url: '/' });
            // Hace el scroll suave hacia arriba cuando se hace clic en el logo
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <img
            src="/uploads/logo_rodantes.webp" 
            alt="Rodantes Madariaga"
            className="h-12 md:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            onError={(e) => {
              // Si falla el webp, intenta cargar el png como respaldo
              e.currentTarget.src = "/uploads/logo%20rodantes%20madariaga.png";
            }}
          />
          
          {/* Opcional: Si tu imagen es solo un ícono y querés que el nombre aparezca escrito en texto al lado, usá este span. Si tu imagen ya trae las letras, podés borrar esta etiqueta span por completo */}
          <span className="hidden sm:block font-['Bricolage_Grotesque'] font-black text-xl text-[#17130D] uppercase tracking-tight">
            Rodantes Madariaga
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={(e) => handleLinkClick(e, link.path, link.name)} 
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

        {/* Action Button Desktop (MEJORADO) */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWhatsAppClick}
            className="group inline-flex items-center gap-2 bg-[#25D366] text-white font-bold text-xs px-5 py-2.5 rounded-full hover:bg-[#20BD5A] transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"
          >
            {/* Ícono de WhatsApp SVG */}
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            <span>Consultar</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Abrir Menú"
          className="md:hidden flex flex-col justify-center gap-1.5 w-10 h-10 p-2 rounded-xl border border-[#E6E3DB] bg-white"
        >
          <span className={`block h-0.5 bg-[#17130D] transition-transform ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block h-0.5 bg-[#17130D] transition-opacity ${mobileMenuOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 bg-[#17130D] transition-transform ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Drawer (MEJORADO) */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F7F7F5] border-b border-[#E6E3DB] px-6 py-4 space-y-3 shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={(e) => handleLinkClick(e, link.path, link.name)}
              className="block font-bold text-sm uppercase tracking-wider text-[#17130D] py-3 border-b border-[#E6E3DB] last:border-none"
            >
              {link.name}
            </Link>
          ))}
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWhatsAppClick}
            className="flex justify-center items-center gap-2 bg-[#25D366] text-white font-bold text-sm py-3.5 px-6 rounded-full mt-6 shadow-md hover:bg-[#20BD5A] transition-all active:scale-95"
          >
            {/* Ícono de WhatsApp SVG para móvil */}
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            <span>Contacto por WhatsApp</span>
          </a>
        </div>
      )}
    </header>
  );
};