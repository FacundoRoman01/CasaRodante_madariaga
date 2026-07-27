import React, { useState } from 'react';
import { pushToDataLayer } from '../utils/analytics';

interface ContactFormProps {
  productId?: string;
  productName?: string;
  productValue?: number;
  className?: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  productId,
  productName,
  productValue = 0,
  className = '',
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    category: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);

      pushToDataLayer('generate_lead', {
        method: 'form',
        value: productValue,
        currency: 'USD',
        item_id: productId || 'general_contact',
        item_name: productName || formData.category || 'Consulta General',
        lead_name: formData.name,
      });
    }, 800);
  };

  if (submitted) {
    return (
      <div className={`bg-[#13110D]/90 backdrop-blur-md border border-[#2B251B] rounded-3xl p-8 sm:p-12 text-center text-[#F5EBD8] shadow-2xl ${className}`}>
        <div className="w-14 h-14 rounded-full bg-[#F0A845]/20 text-[#F0A845] flex items-center justify-center mx-auto mb-4 text-3xl font-bold">
          ✓
        </div>
        <h3 className="font-black text-2xl md:text-3xl uppercase mb-3 font-['Bricolage_Grotesque'] text-[#F5EBD8]">
          ¡Consulta Enviada!
        </h3>
        <p className="text-[#C9C0B2] text-base max-w-md mx-auto">
          Gracias <strong className="text-white">{formData.name}</strong>, recibimos tu consulta{productName ? ` por el modelo ${productName}` : ''}. Te contactaremos a la brevedad.
        </p>
      </div>
    );
  }

  return (
    <div className={`relative z-10 w-full ${className}`}>
      {/* Title & Subtitle */}
      <div className="text-center space-y-4 mb-8 sm:mb-12">
        <h2 className="font-['Bricolage_Grotesque'] font-black text-3xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#F5EBD8] leading-tight">
          CONTANOS QUÉ ESTÁS BUSCANDO
        </h2>
        <p className="text-[#C9C0B2] text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed">
          Dejanos tu consulta y te contactamos. También podés escribirnos directo por WhatsApp, como más te quede cómodo.
        </p>
      </div>

      {/* Dark Translucent Card Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-[#13110D]/85 backdrop-blur-md border border-[#2B251B] rounded-3xl p-6 sm:p-10 space-y-5 text-left text-[#F5EBD8] shadow-2xl max-w-3xl mx-auto"
      >
        {productName && (
          <div className="bg-[#1E1912] border border-[#332C20] rounded-xl px-4 py-2.5 text-[#F0A845] font-mono text-xs flex items-center gap-2">
            <span className="text-[#8A8175]">🔒</span> Unidad seleccionada: <strong className="text-white">{productName}</strong>
          </div>
        )}

        {/* Inputs row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Tu nombre"
              className="w-full bg-[#1A1712] border border-[#332C20] focus:border-[#F0A845] rounded-xl px-4 py-3.5 text-sm text-[#F5EBD8] placeholder-[#736A5C] outline-none transition-colors"
            />
          </div>

          <div>
            <input
              type="tel"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="Teléfono / WhatsApp"
              className="w-full bg-[#1A1712] border border-[#332C20] focus:border-[#F0A845] rounded-xl px-4 py-3.5 text-sm text-[#F5EBD8] placeholder-[#736A5C] outline-none transition-colors"
            />
          </div>
        </div>

        {/* Option Select Dropdown */}
        <div className="relative">
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full bg-[#1A1712] border border-[#332C20] focus:border-[#F0A845] rounded-xl px-4 py-3.5 text-sm text-[#F5EBD8] outline-none transition-colors appearance-none cursor-pointer"
          >
            <option value="" disabled className="bg-[#1A1712] text-[#736A5C]">
              Seleccioná una opción
            </option>
            <option value="casilla" className="bg-[#1A1712] text-[#F5EBD8]">
              Quiero comprar una casilla rodante
            </option>
            <option value="foodtruck" className="bg-[#1A1712] text-[#F5EBD8]">
              Quiero comprar un food truck
            </option>
            <option value="financiacion" className="bg-[#1A1712] text-[#F5EBD8]">
              Consulta por financiación
            </option>
            <option value="equipamiento" className="bg-[#1A1712] text-[#F5EBD8]">
              Consulta técnica / equipamiento
            </option>
            <option value="otro" className="bg-[#1A1712] text-[#F5EBD8]">
              Otro
            </option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#736A5C]">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
              <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
            </svg>
          </div>
        </div>

        {/* Message Textarea */}
        <div>
          <textarea
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="Contanos qué estás buscando con más detalles (opcional)"
            className="w-full bg-[#1A1712] border border-[#332C20] focus:border-[#F0A845] rounded-xl px-4 py-3.5 text-sm text-[#F5EBD8] placeholder-[#736A5C] outline-none transition-colors resize-y"
          />
        </div>

        {/* Submit Button */}
        <div className="pt-2 text-center">
          <button
            type="submit"
            disabled={loading}
            className="bg-[#F0A845] hover:bg-[#E0983A] text-[#14100A] font-black text-base py-3.5 px-10 rounded-full transition-all duration-300 shadow-xl hover:scale-105 disabled:opacity-50 w-full sm:w-[300px] mx-auto block"
          >
            {loading ? 'Enviando...' : 'Enviar consulta'}
          </button>
        </div>
      </form>
    </div>
  );
};
