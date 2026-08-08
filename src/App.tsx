import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog'; 
import { ProductDetail } from './pages/ProductDetail';
import { usePageTracking } from './hooks/usePageTracking';


import { ScrollToTop } from './components/ScrollToTop'; 

// 2. RENOMBRAMOS ESTE COMPONENTE A "ScrollRestoration"
// Sirve para restaurar el scroll a cero al cambiar de ruta, sin chocar con el botón de arriba.
const ScrollRestoration: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

// Componente Wrapper para ejecutar el Hook de Analytics
const AppContent: React.FC = () => {
  // Tracking de Navegación SPA (GTM virtual_page_view)
  usePageTracking();

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#17130D] flex flex-col font-['Archivo',sans-serif]">
      {/* Usamos el componente renombrado */}
      <ScrollRestoration /> 
      
      <Header />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalog />} /> 
          <Route path="/producto/:id" element={<ProductDetail />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
      <Footer />

      {/* 3. AGREGAMOS EL BOTÓN VISUAL ACÁ AL FINAL */}
      <ScrollToTop />
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}