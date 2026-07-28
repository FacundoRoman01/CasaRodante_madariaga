export type ProductType = 'casas' | 'food';
export type ProductStatus = 'nuevo' | 'usado' | 'vendido';

export interface ProductEquipment {
  id: string;
  title: string;
  description: string;
  icon?: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  type: ProductType;
  name: string;
  price: number;
  status: ProductStatus;
  year: number;
  length: number; // en metros
  capacity: number | null; // personas
  beds: number | null;
  specLine: string;
  specGrid: ProductSpec[];
  shortDesc: string;
  descParas: string[];
  images: string[];
  badge?: string;
  badgeBg?: string;
  badgeColor?: string;
  highlights?: { icon: string; text: string }[];
  equipment?: { icon: string; label: string }[];
  youtubeVideoId?: string;
}

export interface FilterState {
  type: ProductType;
  priceMax: number;
  capacityMin: number;
  bedsMin: number;
  status: 'todos' | 'nuevo' | 'usado';
}

export interface DataLayerPayload {
  [key: string]: any;
}
