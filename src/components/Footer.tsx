import React from 'react';
import { Link } from 'react-router-dom';
import { WHATSAPP_NUMBER } from '../data/mockData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F1F0EB] border-t border-[#E6E3DB] pt-12 pb-8 px-4 md:px-12 text-[#17130D]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {/* Brand Column */}
        <div>
          <h2 className="font-['Bricolage_Grotesque'] font-black text-2xl uppercase tracking-tight mb-2">
            Rodantes <span className="text-[#F0A845]">Madariaga</span>
          </h2>
          <p className="text-sm text-[#8A8175] leading-relaxed max-w-sm">
            Fabricación y venta de casillas rodantes y food trucks en General Madariaga, Buenos Aires.
            Envíos a todo el país y calidad probada en ruta.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="font-mono text-xs uppercase tracking-widest text-[#F0A845] font-bold mb-4">
            Catálogo
          </h3>
          <ul className="space-y-2 text-sm text-[#4A443B]">
            <li>
              <Link to="/catalogo?tipo=casas" className="hover:text-[#F0A845] transition-colors">
                Casillas Rodantes
              </Link>
            </li>
            <li>
              <Link to="/catalogo?tipo=food" className="hover:text-[#F0A845] transition-colors">
                Food Trucks Comercial
              </Link>
            </li>
            {/* <li>
              <Link to="/#nosotros" className="hover:text-[#F0A845] transition-colors">
                Nuestra Historia & Taller
              </Link>
            </li> */}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-mono text-xs uppercase tracking-widest text-[#F0A845] font-bold mb-4">
            Contacto
          </h3>
          <ul className="space-y-2 text-sm text-[#4A443B]">
            <li>📍 General Madariaga, Provincia de Buenos Aires</li>
            <li>
              💬{' '}
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline font-bold text-[#25D366]"
              >
                WhatsApp Directo
              </a>
            </li>
            <li>🇦🇷 Envíos a toda la Argentina</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-[#E6E3DB] flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-[#8A8175]">
        <p>© {new Date().getFullYear()} Rodantes Madariaga. Todos los derechos reservados.</p>
        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6">
          <p>Fabricado con orgullo en General Madariaga 🛞</p>
          <p className="hidden md:block text-[#D4CFC4]">|</p>
          <p>
            Desarrollo web por{' '}
            <a
              href="https://mfstudio.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#F0A845] hover:text-[#C2661C] transition-colors"
            >
              MF Studio
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};