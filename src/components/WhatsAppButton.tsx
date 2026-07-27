import React from 'react';
import { pushToDataLayer } from '../utils/analytics';
import { WHATSAPP_NUMBER } from '../data/mockData';

interface WhatsAppButtonProps {
  productId?: string;
  productName?: string;
  productValue?: number;
  message?: string;
  className?: string;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  productId,
  productName,
  productValue,
  message,
  className = '',
  label = 'WhatsApp',
  size = 'md',
}) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Disparar evento de conversión a GTM
    pushToDataLayer('generate_lead', {
      method: 'whatsapp',
      value: productValue || 0,
      currency: 'USD',
      item_id: productId || 'general',
      item_name: productName || 'Consulta General',
    });
  };

  const defaultMsg = productName
    ? `Hola! Vi el modelo ${productName} en la web y quiero más info.`
    : 'Hola! Quiero información sobre las casillas rodantes y food trucks.';

  const encodedText = encodeURIComponent(message || defaultMsg);
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs font-semibold',
    md: 'px-5 py-2.5 text-sm font-bold',
    lg: 'px-8 py-3.5 text-base font-bold',
  }[size];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] text-[#0C0A06] hover:bg-[#20bd5a] transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 ${sizeClasses} ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5 fill-current"
        aria-hidden="true"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.16 8.16 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23a8.2 8.2 0 0 1 8.22 8.24c0 4.54-3.69 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43-.14 0-.31-.01-.47-.01a.9.9 0 0 0-.65.3c-.22.25-.85.83-.85 2.02 0 1.19.87 2.35.99 2.51.12.17 1.71 2.61 4.15 3.66.58.25 1.03.4 1.38.51.58.19 1.11.16 1.53.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.17-.47-.29z" />
      </svg>
      <span>{label}</span>
    </a>
  );
};
