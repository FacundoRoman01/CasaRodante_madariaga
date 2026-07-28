
import { Product } from '../types';

export const WHATSAPP_NUMBER = '5492267554433'; 

export const PRODUCTS: Product[] = [
  {
    id: 'patagonia-620',
    type: 'casas',
    name: 'Patagonia 620',
    price: 28500,
    status: 'nuevo',
    year: 2024,
    length: 6.2,
    capacity: 4,
    beds: 2,
    specLine: '6.20 M · 4 PERS · 2 EJES',
    specGrid: [
      { label: 'LARGO', value: '6.20 M' },
      { label: 'ANCHO', value: '2.20 M' },
      { label: 'CAPACIDAD', value: '4 PERSONAS' },
      { label: 'EJES', value: '2' },
      { label: 'AÑO', value: '2024' },
      { label: 'BAÑO', value: 'BAÑO COMPLETO' },
    ],
    shortDesc: 'La rodante para la familia que no se quiere privar de nada. Baño completo, cocina full y dos ambientes bien separados.',
    descParas: [
      'La rodante para la familia que no se quiere privar de nada. Baño completo, cocina full y dos ambientes bien separados para que el viaje largo sea descanso, no aguante.',
      'Chasis reforzado para la ruta a la costa y terminaciones de taller: la fabricamos y la probamos nosotros antes de entregártela.'
    ],
    images: [
      'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80&auto=format&fit=crop'
    ],
    youtubeVideoId: 'L_jWHffIx5E', // Reemplazar por el ID real de YouTube
    highlights: [
      { icon: '⭐', text: 'El modelo más elegido por las familias' },
      { icon: '🛡️', text: 'Chasis reforzado doble eje para ruta' }
    ],
    equipment: [
      { icon: '🛏️', label: 'Cama matrimonial + 2 literas' },
      { icon: '🛁', label: 'Baño completo con ducha' },
      { icon: '🍳', label: 'Cocina con anafe de 2 hornallas' },
      { icon: '🧊', label: 'Heladera trial' },
      { icon: '⚡', label: 'Instalación 220v y 12v' },
      { icon: '🪟', label: 'Ventanas levadizas con mosquitero' }
    ]
  },
  {
    id: 'costera-480',
    type: 'casas',
    name: 'Costera 480',
    price: 19900,
    status: 'nuevo',
    year: 2023,
    length: 4.8,
    capacity: 2,
    beds: 1,
    specLine: '4.80 M · 2 PERS · 1 EJE',
    specGrid: [
      { label: 'LARGO', value: '4.80 M' },
      { label: 'ANCHO', value: '2.10 M' },
      { label: 'CAPACIDAD', value: '2 PERSONAS' },
      { label: 'EJES', value: '1' },
      { label: 'AÑO', value: '2023' },
      { label: 'EQUIPAMIENTO', value: 'KITCHENETTE' }
    ],
    shortDesc: 'Liviana, ágil y perfecta para escapadas de dos. Entra en cualquier lugar y la remolcás sin drama.',
    descParas: [
      'Liviana, ágil y perfecta para escapadas de dos. Entra en cualquier lugar de Cariló o Villa Gesell y la remolcás sin drama.',
      'Kitchenette equipada, cama fija y todo lo que necesitás para el fin de semana largo.'
    ],
    images: [
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80&auto=format&fit=crop'
    ],
    youtubeVideoId: 'L_jWHffIx5E',
    highlights: [
      { icon: '🍃', text: 'Súper liviana, ideal para vehículos chicos' },
      { icon: '⚡', text: 'Lista para enganchar y salir' }
    ],
    equipment: [
      { icon: '🛏️', label: 'Cama matrimonial fija' },
      { icon: '🍳', label: 'Kitchenette integrada' },
      { icon: '🚽', label: 'Baño químico' },
      { icon: '💡', label: 'Iluminación LED bajo consumo' }
    ]
  },
  {
    id: 'familiar-720',
    type: 'casas',
    name: 'Familiar 720',
    price: 24000,
    status: 'usado',
    year: 2022,
    length: 7.2,
    capacity: 6,
    beds: 3,
    specLine: '7.20 M · 6 PERS · 2 EJES',
    specGrid: [
      { label: 'LARGO', value: '7.20 M' },
      { label: 'ANCHO', value: '2.30 M' },
      { label: 'CAPACIDAD', value: '6 PERSONAS' },
      { label: 'EJES', value: '2' },
      { label: 'AÑO', value: '2022' },
      { label: 'ESTADO', value: 'REVISADA' }
    ],
    shortDesc: 'La grande de la familia, usada y en excelente estado. Seis plazas reales, litera doble y living amplio.',
    descParas: [
      'La grande de la familia, usada y en excelente estado. Seis plazas reales, litera doble y living amplio.',
      'Revisada punto por punto en nuestro taller de Madariaga. Se entrega lista para salir a la ruta.'
    ],
    images: [
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1200&q=80&auto=format&fit=crop'
    ],
    youtubeVideoId: 'L_jWHffIx5E',
    highlights: [
      { icon: '👨‍👩‍👧‍👦', text: 'Capacidad real para 6 personas cómodas' },
      { icon: '🔧', text: 'Unidad usada 100% revisada en taller' }
    ],
    equipment: [
      { icon: '🛏️', label: 'Cama matrimonial + 4 literas' },
      { icon: '🍽️', label: 'Comedor convertible en cama' },
      { icon: '🛁', label: 'Baño amplio' },
      { icon: '🍳', label: 'Cocina de 4 hornallas con horno' }
    ]
  },
  {
    id: 'nomade-520',
    type: 'casas',
    name: 'Nómade 520',
    price: 22400,
    status: 'nuevo',
    year: 2024,
    length: 5.2,
    capacity: 3,
    beds: 2,
    specLine: '5.20 M · 3 PERS · 1 EJE',
    specGrid: [
      { label: 'LARGO', value: '5.20 M' },
      { label: 'ANCHO', value: '2.10 M' },
      { label: 'CAPACIDAD', value: '3 PERSONAS' },
      { label: 'EJES', value: '1' },
      { label: 'AÑO', value: '2024' },
      { label: 'ENERGÍA', value: 'PANEL SOLAR' }
    ],
    shortDesc: 'Para el que se va lejos y sin apuro. Panel solar, batería auxiliar y tanque de agua generoso.',
    descParas: [
      'Para el que se va lejos y sin apuro. Panel solar, batería auxiliar y tanque de agua generoso para el que hace camping salvaje.',
      'El equilibrio justo entre tamaño y autonomía.'
    ],
    images: [
      'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80&auto=format&fit=crop'
    ],
    youtubeVideoId: 'L_jWHffIx5E',
    highlights: [
      { icon: '☀️', text: 'Autonomía energética (Panel solar)' },
      { icon: '🏕️', text: 'Preparada para camping salvaje' }
    ],
    equipment: [
      { icon: '🔋', label: 'Batería de ciclo profundo' },
      { icon: '☀️', label: 'Panel solar 150W' },
      { icon: '🚰', label: 'Tanque de aguas blancas 100L' },
      { icon: '🛏️', label: 'Cama matrimonial + 1 litera' }
    ]
  },
  {
    id: 'gastro-420',
    type: 'food',
    name: 'Gastro 420',
    price: 26000,
    status: 'nuevo',
    year: 2024,
    length: 4.2,
    capacity: null,
    beds: null,
    specLine: '4.20 M · COCINA FULL · 2024',
    specGrid: [
      { label: 'LARGO', value: '4.20 M' },
      { label: 'ANCHO', value: '2.10 M' },
      { label: 'EQUIPAMIENTO', value: 'COCINA COMPLETA' },
      { label: 'AÑO', value: '2024' },
      { label: 'EXTRACCIÓN', value: 'CAMPANA' },
      { label: 'HABILITACIÓN', value: 'HABILITABLE' }
    ],
    shortDesc: 'El food truck para el que va en serio. Cocina completa, campana de extracción y espacio pensado para trabajar cómodo.',
    descParas: [
      'El food truck para el que va en serio. Cocina completa, campana de extracción y espacio de trabajo pensado por gente que cocinó adentro de uno.',
      'Sale listo para gestionar la habilitación bromatológica. Vos ponés el menú, nosotros el fierro.'
    ],
    images: [
      'https://images.unsplash.com/photo-1565123409695-7b5ef63a2efb?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1567103472667-6898f3a79cf2?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200&q=80&auto=format&fit=crop'
    ],
    youtubeVideoId: 'L_jWHffIx5E',
    highlights: [
      { icon: '👩‍🍳', text: 'Diseñado por gastronómicos' },
      { icon: '📄', text: 'Listo para habilitación bromatológica' }
    ],
    equipment: [
      { icon: '🔥', label: 'Plancha lomitera doble' },
      { icon: '🍟', label: 'Freidora 8L' },
      { icon: '💨', label: 'Campana extractora industrial' },
      { icon: '🧊', label: 'Heladera mostrador de acero' },
      { icon: '🚰', label: 'Bacha lavamanos con bomba' }
    ]
  },
  {
    id: 'cafe-320',
    type: 'food',
    name: 'Café Móvil 320',
    price: 17800,
    status: 'nuevo',
    year: 2023,
    length: 3.2,
    capacity: null,
    beds: null,
    specLine: '3.20 M · BARRA + ESPRESSO · 2023',
    specGrid: [
      { label: 'LARGO', value: '3.20 M' },
      { label: 'ANCHO', value: '2.00 M' },
      { label: 'EQUIPAMIENTO', value: 'BARRA CAFETERA' },
      { label: 'AÑO', value: '2023' },
      { label: 'MÁQUINA', value: 'ESPRESSO' },
      { label: 'HABILITACIÓN', value: 'HABILITABLE' }
    ],
    shortDesc: 'Barra de café rodante, compacto y hermoso. Todo el equipamiento de cafetería de especialidad.',
    descParas: [
      'Barra de café rodante, compacto y hermoso. Todo el equipamiento de cafetería de especialidad en el espacio justo.',
      'Perfecto para ferias, eventos y la rambla en temporada.'
    ],
    images: [
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1565123409695-7b5ef63a2efb?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1567103472667-6898f3a79cf2?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200&q=80&auto=format&fit=crop'
    ],
    youtubeVideoId: 'L_jWHffIx5E',
    highlights: [
      { icon: '☕', text: 'Especial para cafetería al paso' },
      { icon: '📏', text: 'Tamaño compacto, entra en ferias' }
    ],
    equipment: [
      { icon: '☕', label: 'Barra mostrador de madera' },
      { icon: '⚡', label: 'Instalación eléctrica reforzada' },
      { icon: '🚰', label: 'Sistema de agua para máquina espresso' },
      { icon: '📦', label: 'Estantes para vasos y descartables' }
    ]
  },
  {
    id: 'parrillero-480',
    type: 'food',
    name: 'Parrillero 480',
    price: 23500,
    status: 'usado',
    year: 2022,
    length: 4.8,
    capacity: null,
    beds: null,
    specLine: '4.80 M · PARRILLA + CAMPANA · 2022',
    specGrid: [
      { label: 'LARGO', value: '4.80 M' },
      { label: 'ANCHO', value: '2.20 M' },
      { label: 'EQUIPAMIENTO', value: 'PARRILLA Y PLANCHA' },
      { label: 'AÑO', value: '2022' },
      { label: 'EXTRACCIÓN', value: 'CAMPANA REFORZADA' },
      { label: 'ESTADO', value: 'REVISADO' }
    ],
    shortDesc: 'Choripán, bondiola y todo lo que salga de la parrilla. Usado, revisado y con la parrilla curtida.',
    descParas: [
      'Choripán, bondiola y todo lo que salga de la parrilla. Usado, revisado y con la parrilla ya curtida de laburo.',
      'Un clásico que nunca falla en la costa atlántica.'
    ],
    images: [
      'https://images.unsplash.com/photo-1567103472667-6898f3a79cf2?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1565123409695-7b5ef63a2efb?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200&q=80&auto=format&fit=crop'
    ],
    youtubeVideoId: 'L_jWHffIx5E',
    highlights: [
      { icon: '🥩', text: 'Especializado en carnes y choripán' },
      { icon: '💨', text: 'Doble campana extractora' }
    ],
    equipment: [
      { icon: '🔥', label: 'Parrilla a gas de 1.5m' },
      { icon: '🍳', label: 'Plancha hamburguesera' },
      { icon: '💨', label: 'Doble sistema de extracción' },
      { icon: '🧊', label: 'Heladera exhibidora vertical' }
    ]
  }
];



export const FAQS = [
  {
    q: '¿Hacen envíos a otras provincias?',
    a: 'Sí. Coordinamos el traslado a cualquier punto del país. Contanos a dónde va y te pasamos el costo del flete.'
  },
  {
    q: '¿Se puede financiar?',
    a: 'Manejamos distintas formas de pago y planes según la unidad. Escribinos y armamos una propuesta a tu medida.'
  },
  {
    q: '¿Aceptan permutas?',
    a: 'En muchos casos sí, tomamos tu rodante o vehículo como parte de pago. Mandanos fotos y datos por WhatsApp para tasarlo.'
  },
  {
    q: '¿Hacen fabricación a medida?',
    a: 'Es lo que más nos gusta. Contanos qué buscás (medidas, distribución, equipamiento) y lo fabricamos desde cero en el taller de Madariaga.'
  },
  {
    q: '¿Los food trucks salen habilitados?',
    a: 'Los entregamos preparados para pasar la habilitación bromatológica de tu municipio. Te acompañamos con la documentación técnica necesaria.'
  },
  {
    q: '¿Dónde puedo ver las unidades?',
    a: 'En nuestro taller de General Madariaga, Buenos Aires. Coordinás una visita por WhatsApp y te mostramos todo en persona sin apuro.'
  }
];
