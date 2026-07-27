import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { pushToDataLayer } from '../utils/analytics';

/**
 * Hook personalizado para trackear cambios de ruta en aplicaciones SPA
 * Dispara el evento `virtual_page_view` en el DataLayer de GTM
 */
export const usePageTracking = (): void => {
  const location = useLocation();

  useEffect(() => {
    pushToDataLayer('virtual_page_view', {
      page_path: location.pathname + location.search,
      page_location: window.location.href,
      page_title: document.title || 'Rodantes Madariaga',
    });
  }, [location]);
};
