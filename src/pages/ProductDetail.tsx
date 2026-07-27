import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PRODUCTS, WHATSAPP_NUMBER } from '../data/mockData';
import { ProductCard } from '../components/ProductCard';
import { ContactForm } from '../components/ContactForm';
import { pushToDataLayer } from '../utils/analytics';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const product = PRODUCTS.find((p) => p.id === id);

  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (product) {
      document.title = `${product.name} | Rodantes Madariaga`;

      pushToDataLayer('view_item', {
        currency: 'USD',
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

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id
  ).slice(0, 4);

  return (
    <main className="pt-24 pb-20 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Back Breadcrumb */}
      <div className="mb-6">
        <button
          onClick={() => navigate('/')}
          className="font-mono text-xs uppercase tracking-widest text-[#8A8175] hover:text-[#17130D] transition-colors flex items-center gap-1 font-bold"
        >
          ← VER TODAS LAS RODANTES
        </button>
      </div>

      {/* Main Grid: Gallery + Hero Info (Image 1 reference) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-20">
        {/* Left: Main Image Gallery Card with Vertical Thumbnails inside (7 Cols) */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#18140E] border border-[#E6E3DB] shadow-lg group">
            <img
              src={product.images[activeImgIndex]}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 cursor-zoom-in"
              onClick={() => setLightboxOpen(true)}
            />

            {/* Vertical Stacked Thumbnails on the LEFT edge inside main photo */}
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
                  <img src={img} alt="" className="w-full h-full object-cover" />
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

        {/* Right: Info & Specs (5 Cols) */}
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
              USD {product.price.toLocaleString('es-AR')}
            </p>
          </div>

          <p className="text-[#4A443B] text-base leading-relaxed font-light">
            {product.shortDesc}
          </p>

          {/* Key Specs Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 py-2">
            {product.specGrid.slice(0, 4).map((spec, i) => {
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

          {/* Highlights Box */}
          <div className="bg-[#FAF9F5] border border-[#ECEAE2] rounded-2xl p-4 space-y-2 text-xs text-[#524B3F] font-semibold">
            <div className="flex items-center gap-2">
              <span className="text-[#F0A845]">⭐</span>
              <span>Modelo más elegido por las familias</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#F0A845]">🛡️</span>
              <span>Construcción robusta para todo destino</span>
            </div>
          </div>
        </div>
      </div>

      {/* Video Section: "Descubrí tu próximo hogar sobre ruedas" (Image 2 reference) */}
      <section className="my-24">
        <div className="text-center mb-8">
          <h2 className="font-['Bricolage_Grotesque'] font-black text-2xl sm:text-4xl text-[#17130D] uppercase tracking-tight mb-2">
            Descubrí tu próximo hogar sobre ruedas
          </h2>
          <p className="text-[#8A8175] text-sm sm:text-base font-light">
            Mirá el recorrido completo por dentro de esta casilla.
          </p>
        </div>

        <div className="relative aspect-[16/9] sm:aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl bg-[#120F0A] border border-[#332C20] group cursor-pointer max-w-5xl mx-auto flex flex-col items-center justify-center">
          <img
            src={product.images[1] || product.images[0]}
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-black/40" />

          {/* Play Button */}
          <div className="relative z-10 flex flex-col items-center text-center p-6">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#F0A845] text-[#14100A] shadow-2xl flex items-center justify-center group-hover:scale-110 transition-transform mb-3 pl-1">
              <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <span className="font-mono text-xs text-[#F0A845] font-bold tracking-[0.2em] uppercase">
              ESPACIO PARA VIDEO
            </span>
          </div>
        </div>
      </section>

      {/* Included Equipment Section: "TODO LO QUE TRAE, DE UN VISTAZO" (Image 3 reference) */}
      <section className="my-24">
        <div className="mb-8">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C97F1E] font-bold mb-1 block">
            EQUIPAMIENTO
          </span>
          <h2 className="font-['Bricolage_Grotesque'] font-black text-3xl sm:text-5xl uppercase text-[#17130D] mb-2 tracking-tight">
            TODO LO QUE TRAE, DE UN VISTAZO
          </h2>
          <p className="text-[#8A8175] text-sm sm:text-base font-light">
            Mientras bajás, se despliega todo lo que incluye esta unidad.
          </p>
        </div>

        <div className="bg-[#18140E] border border-[#2B251B] rounded-3xl p-6 sm:p-12 text-[#F5EBD8] shadow-2xl relative overflow-hidden max-w-5xl mx-auto">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F0A845] font-bold mb-8 block">
            EQUIPAMIENTO INCLUIDO
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-12">
            {[
              { icon: '🛏️', label: 'Cama fija' },
              { icon: '🛁', label: 'Baño completo' },
              { icon: '🍳', label: 'Cocina equipada' },
              { icon: '🧊', label: 'Heladera' },
              { icon: '🔥', label: 'Anafe a gas' },
              { icon: '🚰', label: 'Tanque de agua' },
              { icon: '⚡', label: 'Instalación eléctrica' },
              { icon: '🪟', label: 'Ventanas con mosquitero' },
              { icon: '💡', label: 'Iluminación LED' },
              { icon: '📦', label: 'Espacios de guardado' },
              { icon: '🚚', label: 'Chasis reforzado' },
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-4 pb-4 border-b border-[#2C251A]">
                <div className="w-10 h-10 rounded-xl bg-[#261F16] border border-[#3A3022] text-[#F0A845] flex items-center justify-center text-lg flex-shrink-0">
                  {item.icon}
                </div>
                <span className="font-['Bricolage_Grotesque'] font-bold text-lg text-[#F5EBD8]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Contact & WhatsApp CTA Section: "¿TE LA IMAGINÁS EN TU PRÓXIMA SALIDA?" (Image 4 reference) */}
      <section className="relative bg-[#0C0A06] text-white py-24 px-4 my-24 -mx-4 md:-mx-8 overflow-hidden border-t border-[#1F1B12]">
        {/* Background image & gradient overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-25 mix-blend-luminosity">
          <img
            src={product.images[0]}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0C0A06] via-[#0C0A06]/75 to-[#0C0A06]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F0A845] font-bold block">
            {product.name.toUpperCase()} · USD {product.price.toLocaleString('es-AR')}
          </span>

          <h2 className="font-['Bricolage_Grotesque'] font-black text-3xl sm:text-5xl md:text-6xl uppercase text-[#F5EBD8] tracking-tight leading-tight">
            ¿TE LA IMAGINÁS EN TU PRÓXIMA SALIDA?
          </h2>

          <p className="text-[#C9C0B2] text-base sm:text-lg max-w-xl mx-auto font-light leading-relaxed">
            Escribinos y coordinamos una visita al taller en Madariaga, sin compromiso.
          </p>

          {/* Bright Green WhatsApp Button */}
          <div className="pt-2">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                `Hola! Quisiera consultar por el modelo ${product.name} (USD ${product.price}).`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#20BD5A] text-white font-extrabold text-base py-4 px-8 rounded-full shadow-2xl inline-flex items-center justify-center gap-3 w-full sm:w-[340px] transition-transform hover:scale-105"
            >
              <span className="text-xl">💬</span>
              <span>Consultar por WhatsApp</span>
            </a>
          </div>

          {/* Divider */}
          <div className="font-mono text-xs text-[#7A7163] uppercase tracking-[0.25em] pt-8 pb-2">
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

      {/* Related Products: "OTROS MODELOS QUE TE PUEDEN GUSTAR" (Image 5 reference) */}
      {relatedProducts.length > 0 && (
        <section className="pt-8">
          <h2 className="font-['Bricolage_Grotesque'] font-black text-2xl sm:text-4xl uppercase text-[#17130D] mb-8 tracking-tight">
            OTROS MODELOS QUE TE PUEDEN GUSTAR
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
        >
          <img
            src={product.images[activeImgIndex]}
            alt={product.name}
            className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl"
          />
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 right-6 text-white font-mono text-lg bg-white/20 w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/30"
          >
            ✕
          </button>
        </div>
      )}
    </main>
  );
};
