import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog'; // 1. Importamos la nueva página del catálogo
import { ProductDetail } from './pages/ProductDetail';
import { usePageTracking } from './hooks/usePageTracking';

// Componente para restaurar scroll al cambiar de página
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

// Componente Wrapper para ejecutar el Hook de Analytics
const AppContent: React.FC = () => {
  // 3. Tracking de Navegación SPA (GTM virtual_page_view)
  usePageTracking();

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#17130D] flex flex-col font-['Archivo',sans-serif]">
      <ScrollToTop />
      <Header />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalog />} /> {/* 2. Actualizamos el elemento a <Catalog /> */}
          <Route path="/producto/:id" element={<ProductDetail />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
      <Footer />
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