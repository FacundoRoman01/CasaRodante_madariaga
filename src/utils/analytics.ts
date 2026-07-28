import { DataLayerPayload } from '../types';

declare global {
  interface Window {
    dataLayer?: Record<string, any>[];
  }
}

/**
 * Envía eventos al DataLayer de Google Tag Manager (GTM).
 * Compatible con GA4, Meta Pixel y Google Ads mediante GTM.
 */
export const pushToDataLayer = (eventName: string, payload: DataLayerPayload = {}): void => {
  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: eventName,
      ...payload,
    });
    // console.log(`[DataLayer Event] ${eventName}:`, payload);
  }
};
