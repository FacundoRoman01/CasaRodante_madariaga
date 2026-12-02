// src/pages/ProductDetail.tsx
import { useState, useRef, useEffect } from 'react';

import { useParams, Link, useNavigate } from 'react-router-dom';
import { PRODUCTS, WHATSAPP_NUMBER } from '../data/mockData';
import { ProductCard } from '../components/ProductCard';
import { ContactForm } from '../components/ContactForm';
import { pushToDataLayer } from '../utils/analytics'; // Importar la función de analítica

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const product = PRODUCTS.find((p) => p.id === id);

  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Función para rastrear el clic en el botón de WhatsApp de esta página
  const handleWhatsAppClick = () => {
    pushToDataLayer('generate_lead', {
      method: 'whatsapp',
      location: 'product_detail_cta', // Ubicación específica para este botón
    });
  };

  useEffect(() => {
    if (product) {
      document.title = `${product.name} | Rodantes Madariaga`;

      pushToDataLayer('view_item', {
        currency: 'ARS',
        value: product.price,
        items: [
          {
            item_id: product.id,
            item_name: product.name,
            price: product.price,
            item_category: product.type === 'casas' ? 'Casilla Rodante' : 'Food Truck',
            item_brand: 'Rodantes Madariaga',
          },
        ],
      });
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-4 text-center max-w-xl mx-auto">
        <h2 className="text-3xl font-black uppercase text-[#17130D] mb-4">
          Producto no encontrado
        </h2>
        <p className="text-[#8A8175] mb-6">
          La unidad que estás buscando no existe o ya no se encuentra publicada.
        </p>
        <Link
          to="/"
          className="inline-block bg-[#F0A845] text-[#14100A] font-bold px-6 py-3 rounded-full"
        >
          Volver al Inicio
        </Link>
      </div>
    );
  }

  // Ahora filtra para que los relacionados sean del mismo tipo (ej: si mirás foodtruck, muestra foodtrucks)
  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && p.type === product.type
  ).slice(0, 4);



const carouselRef = useRef<HTMLDivElement>(null); // También le decimos a TS que esto será un div

  // Le agregamos el tipo 'left' | 'right' a la variable direction
  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };
  return (
    <main className="pt-24 pb-20 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Back Breadcrumb */}
      <div className="mb-6">
        <button
          onClick={() => navigate('/catalogo')}
          className="font-mono text-xs uppercase tracking-widest text-[#8A8175] hover:text-[#17130D] transition-colors flex items-center gap-1 font-bold"
        >
          ← VER TODAS LAS RODANTES
        </button>
      </div>

      {/* Main Grid: Gallery + Hero Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-20">
        {/* Left: Main Image Gallery Card with Vertical Thumbnails */}
        {/* Left: Main Image Gallery Card with Vertical Thumbnails */}
        <div className="lg:col-span-7">
          
          {/* DINÁMICO: aspect-[3/4] para móvil (más alto), lg:aspect-[4/3] para desktop */}
          <div className="relative aspect-[3/4] lg:aspect-[4/3] rounded-3xl overflow-hidden bg-[#18140E] border border-[#E6E3DB] shadow-lg group">
            
            <img
              src={product.images[activeImgIndex]}
              alt={product.name}
              // No usamos lazy aquí porque es la imagen principal y debe cargar rápido.
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 cursor-zoom-in"
              onClick={() => setLightboxOpen(true)}
            />

            {/* Vertical Stacked Thumbnails */}
            <div className="absolute top-4 left-4 z-20 flex flex-col gap-2.5">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImgIndex(idx)}
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden border-2 shadow-xl transition-all duration-200 bg-[#1A1712] ${
                    activeImgIndex === idx
                      ? 'border-[#F0A845] ring-2 ring-[#F0A845]/50 scale-105'
                      : 'border-white/50 opacity-80 hover:opacity-100 hover:border-white'
                  }`}
                >
                  <img src={img} alt="" loading="lazy" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Zoom Button top right */}
            <button
              onClick={() => setLightboxOpen(true)}
              className="absolute top-4 right-4 z-20 bg-black/60 backdrop-blur-md text-white font-mono text-xs px-3.5 py-1.5 rounded-full flex items-center gap-1.5 shadow-md hover:bg-black/80 transition-colors"
            >
              <span>🔍</span> Ampliar
            </button>
          </div>
        </div>

        {/* Right: Info & Specs */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="inline-block bg-[#F0A845] text-[#14100A] font-extrabold text-xs px-3 py-1 rounded-full uppercase tracking-wider mb-3 shadow-sm">
              {product.status === 'nuevo' ? 'NUEVO' : product.status === 'usado' ? 'USADO' : 'VENDIDO'}
            </span>
            <span className="block font-mono text-xs uppercase tracking-[0.2em] text-[#8A8175] font-bold mb-1">
              {product.type === 'casas' ? 'CASILLA RODANTE' : 'FOOD TRUCK'}
            </span>
            <h1 className="font-['Bricolage_Grotesque'] font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-[#17130D] mb-2 leading-none">
              {product.name}
            </h1>
            <p className="font-['Nunito_Sans'] font-black text-3xl sm:text-4xl text-[#C2661C] mb-4">
              ARS {product.price.toLocaleString('es-AR')}
            </p>
          </div>

          <p className="text-[#4A443B] text-base leading-relaxed font-light">
            {product.shortDesc}
          </p>

          {/* Key Specs Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 py-2">
            {product.specGrid?.slice(0, 4).map((spec, i) => {
              const icons = ['📐', '↔️', '👥', '🚘'];
              return (
                <div key={i} className="bg-[#FAF9F5] border border-[#ECEAE2] p-3 rounded-2xl flex flex-col justify-center items-center text-center">
                  <span className="text-base mb-1">{icons[i % icons.length]}</span>
                  <p className="text-xs font-black text-[#17130D] uppercase leading-tight">
                    {spec.value}
                  </p>
                  <p className="text-[9px] font-mono uppercase text-[#A79A86] font-bold tracking-wider mt-0.5">
                    {spec.label}
                  </p>
                </div>
              );
            })}
          </div>

          {/* DINÁMICO: Highlights Box */}
          {product.highlights && product.highlights.length > 0 && (
            <div className="bg-[#FAF9F5] border border-[#ECEAE2] rounded-2xl p-4 space-y-2 text-xs text-[#524B3F] font-semibold">
              {product.highlights.map((highlight, index) => (
                <div key={index} className="flex items-center gap-2">
                  <span className="text-[#F0A845]">{highlight.icon}</span>
                  <span>{highlight.text}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* DINÁMICO: Video Section (Solo se muestra si hay un youtubeVideoId) */}
      {product.youtubeVideoId && (
        <section className="my-24">
          <div className="text-center mb-8">
            <h2 className="font-['Bricolage_Grotesque'] font-black text-2xl sm:text-4xl text-[#17130D] uppercase tracking-tight mb-2">
              Descubrí tu próximo hogar sobre ruedas
            </h2>
            <p className="text-[#8A8175] text-sm sm:text-base font-light">
              Mirá el recorrido completo por dentro de esta unidad.
            </p>
          </div>

          <div className="relative w-full max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-[#E6E3DB] bg-[#120F0A]">
            <div className="relative pb-[56.25%] h-0">
              <iframe
                src={`https://www.youtube.com/embed/${product.youtubeVideoId}?rel=0&modestbranding=1`}
                title={`Video de ${product.name}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute top-0 left-0 w-full h-full"
              ></iframe>
            </div>
          </div>
        </section>
      )}

      {/* DINÁMICO: Included Equipment Section */}
      {product.equipment && product.equipment.length > 0 && (
<section className="my-24 max-w-5xl mx-auto px-4 md:px-0">
          <div className="mb-12">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C97F1E] font-bold mb-1 block">
              EQUIPAMIENTO
            </span>
            <h2 className="font-['Bricolage_Grotesque'] font-black text-3xl sm:text-5xl uppercase text-[#17130D] mb-2 tracking-tight">
              ¿Qué incluye esta unidad?
            </h2>
            <p className="text-[#8A8175] text-sm sm:text-base font-light">
              Mientras bajás, se despliega todo lo que incluye esta unidad.
            </p>
          </div>

          {/* Grid limpio: sin fondos oscuros, sin bordes y con más espacio vertical */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-12">
            {product.equipment.map((item, index) => (
              <div key={index} className="flex items-center gap-4">
                
                {/* Ícono libre: sin caja de fondo, en color verde oscuro estilo forest */}
                <div className="text-[#1A4331] flex items-center justify-center text-2xl flex-shrink-0">
                  {item.icon}
                </div>
                
                {/* Texto oscuro para que contraste con el fondo claro de la página */}
                <span className="font-['Bricolage_Grotesque'] font-bold text-lg text-[#17130D]">
                  {item.label}
                </span>
                
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Final Contact & WhatsApp CTA Section */}
     <section className="relative bg-[#0C0A06] py-24 px-4 my-24 -mx-4 md:-mx-8 overflow-hidden border-t border-[#1F1B12]">
        {/* Background image & dark overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={product.images[0]}
            loading="lazy"
            alt=""
            className="w-full h-full object-cover"
          />
          {/* Capa oscura al 80% que oscurece la foto para leer el texto, PERO mantiene los colores originales */}
          <div className="absolute inset-0 bg-[#0C0A06]/60" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F0A845] font-bold block">
            {product.name.toUpperCase()} · ARS {product.price.toLocaleString('es-AR')}
          </span>

          <h2 className="font-['Bricolage_Grotesque'] font-black text-3xl sm:text-5xl md:text-6xl uppercase text-[#F5EBD8] tracking-tight leading-tight">
            El próximo paso es conocerla
          </h2>

          <p className="text-[#C9C0B2] text-base sm:text-lg max-w-xl mx-auto font-light leading-relaxed">
            Escribinos y coordinamos una visita al taller en Madariaga, sin compromiso.
          </p>

          {/* Bright Green WhatsApp Button */}
          <div className="pt-2">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                `Hola! Quisiera consultar por el modelo ${product.name} (ARS ${product.price}).`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className="bg-[#25D366] hover:bg-[#20BD5A] text-[#0C0A06] font-extrabold text-base py-4 px-8 rounded-full shadow-2xl inline-flex items-center justify-center gap-3 w-full sm:w-[340px] transition-transform hover:scale-105"
            >
              <span className="text-xl">💬</span>
              <span>Consultar por WhatsApp</span>
            </a>
          </div>

          {/* Divider */}
          <div className="font-mono text-xs text-[#C9C0B2] uppercase tracking-[0.25em] pt-8 pb-2">
            — O DEJANOS TUS DATOS —
          </div>

          {/* Contact Form */}
          <ContactForm
            productId={product.id}
            productName={product.name}
            productValue={product.price}
          />
        </div>
      </section>

{/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="pt-8 overflow-hidden">
          <h2 className="font-['Bricolage_Grotesque'] font-black text-2xl sm:text-4xl uppercase text-[#17130D] mb-8 tracking-tight">
            OTROS MODELOS QUE TE PUEDEN GUSTAR
          </h2>
          
          <div className="relative group">
            
            {/* Flecha Izquierda ajustada */}
            <button 
              onClick={() => scrollCarousel('left')}
              className="absolute left-0 top-[35%] -translate-y-1/2 -translate-x-2 md:-translate-x-4 z-10 bg-white/95 border border-[#ECEAE2] shadow-xl text-[#17130D] w-10 h-10 rounded-full flex items-center justify-center opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all hover:bg-[#FAF9F5] hover:scale-110"
              aria-label="Desplazar a la izquierda"
            >
              &#10094;
            </button>

            {/* Contenedor Flex */}
            <div 
              ref={carouselRef}
              className="flex overflow-x-auto gap-4 sm:gap-6 pb-6 snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
              {relatedProducts.map((rel) => (
                <div 
                  key={rel.id} 
                  className="w-[85vw] max-w-[320px] shrink-0 snap-start"
                >
                  <ProductCard product={rel} />
                </div>
              ))}
            </div>

            {/* Flecha Derecha ajustada */}
            <button 
              onClick={() => scrollCarousel('right')}
              className="absolute right-0 top-[35%] -translate-y-1/2 translate-x-2 md:translate-x-4 z-10 bg-white/95 border border-[#ECEAE2] shadow-xl text-[#17130D] w-10 h-10 rounded-full flex items-center justify-center opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all hover:bg-[#FAF9F5] hover:scale-110"
              aria-label="Desplazar a la derecha"
            >
              &#10095;
            </button>
            
          </div>
        </section>
      )}

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 cursor-zoom-out"
        >
          {/* Contenedor relativo para posicionar la imagen, flechas y contador */}
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="relative flex items-center justify-center w-full max-w-6xl h-full max-h-[90vh] cursor-default"
          >
            {/* Imagen central */}
            <img
              src={product.images[activeImgIndex]}
              alt={product.name}
              className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl select-none"
            />

            {/* Flecha Izquierda */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveImgIndex((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
              }}
              className="absolute left-2 md:-left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/80 text-white w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center text-xl md:text-2xl transition-all z-50 shadow-lg"
              aria-label="Imagen anterior"
            >
              &#10094;
            </button>

            {/* Flecha Derecha */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveImgIndex((prev) => (prev === product.images.length - 1 ? 0 : prev + 1));
              }}
              className="absolute right-2 md:-right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/80 text-white w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center text-xl md:text-2xl transition-all z-50 shadow-lg"
              aria-label="Siguiente imagen"
            >
              &#10095;
            </button>

            {/* Contador de Imágenes */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-white/90 font-mono text-sm tracking-widest bg-black/50 px-4 py-1.5 rounded-full z-50 backdrop-blur-md">
              {activeImgIndex + 1} / {product.images.length}
            </div>
          </div>

          {/* Botón de Cerrar */}
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 md:top-8 md:right-8 text-white font-mono text-xl bg-white/10 w-12 h-12 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer z-50 backdrop-blur-md"
            aria-label="Cerrar modal"
          >
            ✕
          </button>
        </div>
      )}
      
    </main>
  );
};