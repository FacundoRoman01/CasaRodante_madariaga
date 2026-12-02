
import { Product } from '../types';

export const WHATSAPP_NUMBER = '5492267468745';

export const PRODUCTS: Product[] = [
  {
    id: 'modelo-250', // Podés cambiarlo por el nombre real del modelo
    type: 'casas',
    name: 'Modelo 2.50m', // Podés actualizar este nombre
    price: 5800000,
    status: 'nuevo',
    year: 2024,
    length: 2.5,
    capacity: 2,
    beds: 1,
    specLine: '2.50 M · 2 PERS',
    specGrid: [
      { label: 'LARGO', value: '2.50 M' },
      { label: 'ANCHO', value: '1.60 M' },
      { label: 'ALTO', value: '1.85 M' },
      { label: 'CAPACIDAD', value: '2 PERSONAS' },
      { label: 'AÑO', value: '2024' },
      { label: 'BAÑO', value: 'INODORO QUÍMICO' },
    ],
    shortDesc: 'La opción ideal y compacta para parejas. Cuenta con el equipamiento estándar necesario para que el viaje sea cómodo y práctico.',
    descParas: [
      'Una rodante versátil y liviana pensada especialmente para dos personas. Su diseño optimizado en 2.50 metros de largo te permite viajar con agilidad sin sacrificar la comodidad de un buen descanso.',
      'Viene lista para salir a la ruta: cuenta con cama matrimonial, anafe doble hornalla y sistema de tanques de aguas blancas y grises, además de inodoro químico.'
    ],
    images: [
      '/uploads/casillarodante_2_5_metros/casilla-5c.webp',
      '/uploads/casillarodante_2_5_metros/casilla-5.webp',
      '/uploads/casillarodante_2_5_metros/casilla-5b.webp',

    ],
    youtubeVideoId: '', // Reemplazar por el ID real de YouTube
    highlights: [
      { icon: '⭐', text: 'Diseño compacto y liviano ideal para 2 personas' },
      { icon: '💧', text: 'Autonomía con tanques de aguas blancas y grises' }
    ],
    equipment: [
      { icon: '🛏️', label: 'Cama matrimonial' },
      { icon: '🍳', label: 'Anafe doble hornalla' },
      { icon: '🚽', label: 'Inodoro químico' },
      { icon: '💧', label: 'Tanque de aguas blancas' },
      { icon: '🚰', label: 'Tanque de aguas grises' }
    ]
  },
  {
    id: 'modelo-350', // Podés cambiarlo por el nombre real del modelo
    type: 'casas',
    name: 'Modelo 3.50m', // Podés actualizar este nombre
    price: 8400000,
    status: 'nuevo',
    year: 2024,
    length: 3.5,
    capacity: 4,
    beds: 3, // 1 matrimonial + 2 individuales
    specLine: '3.50 M · 4 PERS',
    specGrid: [
      { label: 'LARGO', value: '3.50 M' },
      { label: 'ANCHO', value: '1.90 M' },
      { label: 'ALTO', value: '1.85 M' },
      { label: 'CAPACIDAD', value: '4 PERSONAS' },
      { label: 'AÑO', value: '2024' },
      { label: 'BAÑO', value: 'INODORO QUÍMICO' }
    ],
    shortDesc: 'La opción perfecta para la familia. Con 3.50 metros, ofrece comodidad para 4 personas con todo el equipamiento necesario para disfrutar.',
    descParas: [
      'Una rodante pensada para la comodidad familiar. Su diseño de 3.50 metros de largo permite que 4 personas viajen y descansen cómodamente sin perder maniobrabilidad en la ruta.',
      'Viene equipada con todo lo necesario para salir: cama matrimonial más dos camas individuales, anafe doble hornalla, inodoro químico y una excelente autonomía gracias a su tanque de aguas blancas de 80 litros.'
    ],
    images: [
      '/uploads/casilla_rodante_3.50mts_puerta lateral/casillarodante_3.5mts_a.webp',
      '/uploads/casilla_rodante_3.50mts_puerta lateral/casillarodante_3.5mts_b.webp',
      '/uploads/casilla_rodante_3.50mts_puerta lateral/casillarodante_3.5mts_c.webp',
      '/uploads/casilla_rodante_3.50mts_puerta lateral/casillarodante_3.5mts_d.webp',
      '/uploads/casilla_rodante_3.50mts_puerta lateral/casillarodante_3.5mts_e.webp',
      '/uploads/casilla_rodante_3.50mts_puerta lateral/casillarodante_3.5mts_f.webp',
      '/uploads/casilla_rodante_3.50mts_puerta lateral/casillarodante_3.5mts_g.webp',
      '/uploads/casilla_rodante_3.50mts_puerta lateral/casillarodante_3.5mts_h.webp',
      '/uploads/casilla_rodante_3.50mts_puerta lateral/casillarodante_3.5mts_i.webp',
      '/uploads/casilla_rodante_3.50mts_puerta lateral/casillarodante_3.5mts_j.webp',
      '/uploads/casilla_rodante_3.50mts_puerta lateral/casillarodante_3.5mts_k.webp',
    ],
    youtubeVideoId: '', // Reemplazar por el ID real de YouTube
    highlights: [
      { icon: '👨‍👩‍👧‍👦', text: 'Espacio optimizado para 4 personas' },
      { icon: '💧', text: 'Gran autonomía con tanque de 80L' }
    ],
    equipment: [
      { icon: '🛏️', label: 'Cama matrimonial + 2 individuales' },
      { icon: '🍳', label: 'Anafe doble hornalla' },
      { icon: '🚽', label: 'Inodoro químico' },
      { icon: '💧', label: 'Tanque 80L de aguas blancas' },
      { icon: '🚰', label: 'Tanque de aguas grises' }
    ]
  },
  {
    id: 'modelo-350-b', // Podés ajustar este ID según necesites
    type: 'casas',
    name: 'Modelo 3.50m', // Podés actualizar este nombre
    price: 8400000,
    status: 'nuevo', // Lo pasé a 'nuevo', cambialo a 'usado' si es de segunda mano
    year: 2024,
    length: 3.5,
    capacity: 4,
    beds: 3,
    specLine: '3.50 M · 4 PERS',
    specGrid: [
      { label: 'LARGO', value: '3.50 M' },
      { label: 'ANCHO', value: '1.90 M' },
      { label: 'ALTO', value: '1.80 M' },
      { label: 'CAPACIDAD', value: '4 PERSONAS' },
      { label: 'AÑO', value: '2024' },
      { label: 'BAÑO', value: 'INODORO QUÍMICO' }
    ],
    shortDesc: 'Una rodante compacta pero familiar. Cuatro plazas reales, excelente autonomía y lista para salir a la ruta.',
    descParas: [
      'La opción ideal para la familia que busca agilidad sin perder comodidad. En sus 3.50 metros ofrece un espacio optimizado con cuatro plazas reales para un descanso confortable.',
      'Está completamente equipada para tu viaje: cuenta con cama matrimonial y dos camas individuales, anafe doble, inodoro químico y una excelente autonomía gracias a su tanque de aguas blancas de 80 litros.'
    ],
    images: [
      '/uploads/casilla_rodante_3_50mts_puerta_trasera/casilla-6.webp',
      '/uploads/casilla_rodante_3_50mts_puerta_trasera/casilla-6a.webp',
      '/uploads/casilla_rodante_3_50mts_puerta_trasera/casilla-6b.webp',
      '/uploads/casilla_rodante_3_50mts_puerta_trasera/casilla-6c.webp'
    ],
    youtubeVideoId: '',
    highlights: [
      { icon: '👨‍👩‍👧‍👦', text: 'Capacidad real para 4 personas cómodas' },
      { icon: '💧', text: 'Tanque de 80L para mayor autonomía' }
    ],
    equipment: [
      { icon: '🛏️', label: 'Cama matrimonial + 2 individuales' },
      { icon: '🍳', label: 'Anafe doble hornalla' },
      { icon: '🚽', label: 'Inodoro químico' },
      { icon: '💧', label: 'Tanque 80L de aguas blancas' },
      { icon: '🚰', label: 'Tanque de aguas grises' }
    ]
  },
  {
    id: 'modelo-300', // Podés ajustar este ID
    type: 'casas',
    name: 'Modelo 3.00m', // Podés actualizar este nombre
    price: 7200000,
    status: 'nuevo',
    year: 2024,
    length: 3.0,
    capacity: 2,
    beds: 1,
    specLine: '3.00 M · 2 PERS',
    specGrid: [
      { label: 'LARGO', value: '3.00 M' },
      { label: 'ANCHO', value: '2.00 M' },
      { label: 'ALTO', value: '1.90 M' },
      { label: 'CAPACIDAD', value: '2 PERSONAS' },
      { label: 'AÑO', value: '2024' },
      { label: 'BAÑO', value: 'INODORO QUÍMICO' }
    ],
    shortDesc: 'El equilibrio ideal entre comodidad y maniobrabilidad para viajar en pareja. Cuenta con todo lo básico y necesario para tu próxima aventura.',
    descParas: [
      'Una rodante de 3.00 metros de largo diseñada exclusivamente para dos personas. Su amplitud de 2.00 metros de ancho te brinda un interior espacioso y confortable para disfrutar de tus escapadas.',
      'Viene equipada lista para usar con anafe doble hornalla, inodoro químico y sistema de tanques de aguas blancas y grises, brindándote la autonomía necesaria para viajar sin preocupaciones.'
    ],
    images: [
      '/uploads/Casilla_rodante_3mts/casilla-3.webp',
      '/uploads/Casilla_rodante_3mts/casilla-3a.webp',
      '/uploads/Casilla_rodante_3mts/casilla-3b.webp',
      '/uploads/Casilla_rodante_3mts/casilla-3d.webp',
      '/uploads/Casilla_rodante_3mts/casilla-3e.webp',
      '/uploads/Casilla_rodante_3mts/casilla-3f.webp',
      '/uploads/Casilla_rodante_3mts/casilla-3g.webp'
    ],
    youtubeVideoId: '',
    highlights: [
      { icon: '✨', text: 'Amplitud interior destacada con 2.00m de ancho' },
      { icon: '💧', text: 'Autonomía con tanques de aguas blancas y grises' }
    ],
    equipment: [
      { icon: '🛏️', label: 'Cama para 2 personas' },
      { icon: '🍳', label: 'Anafe doble hornalla' },
      { icon: '🚽', label: 'Inodoro químico' },
      { icon: '💧', label: 'Tanque de aguas blancas' },
      { icon: '🚰', label: 'Tanque de aguas grises' }
    ]
  },


  {
    id: 'modelo-250-compacto', // Podés ajustarlo a tu nomenclatura
    type: 'casas',
    name: 'Modelo 2.50m Compacto', // Podés actualizar este nombre
    price: 4300000,
    status: 'nuevo',
    year: 2024,
    length: 2.5,
    capacity: 2,
    beds: 1,
    specLine: '2.50 M · 2 PERS',
    specGrid: [
      { label: 'LARGO', value: '2.50 M' },
      { label: 'ANCHO', value: '1.30 M' },
      { label: 'CAPACIDAD', value: '2 PERSONAS' },
      { label: 'AÑO', value: '2024' },
      { label: 'BAÑO', value: 'INODORO QUÍMICO' },
    ],
    shortDesc: 'Nuestra opción más ligera y económica. Ultra compacta, fácil de remolcar con cualquier vehículo y con el equipamiento básico para salir.',
    descParas: [
      'Ideal para quienes buscan una rodante práctica y muy fácil de remolcar. Con 2.50 metros de largo y un ancho optimizado de 1.30 metros, te garantiza agilidad total en la ruta y bajo consumo de combustible.',
      'A pesar de su diseño súper compacto, no renuncia a lo esencial para el descanso: incluye cama matrimonial, anafe doble, inodoro químico y autonomía de agua.'
    ],
    images: [
      '/uploads/mini_casilla_rodante/casilla-4.webp',
      '/uploads/mini_casilla_rodante/casillaa-4.webp',
      '/uploads/mini_casilla_rodante/casillab-4.webp',
      '/uploads/mini_casilla_rodante/casillac-4.webp'
    ],
    youtubeVideoId: '', // Reemplazar por el ID real de YouTube
    highlights: [
      { icon: '🍃', text: 'Diseño aerodinámico ultra liviano (1.30m ancho)' },
      { icon: '💰', text: 'Excelente relación calidad-precio' }
    ],
    equipment: [
      { icon: '🛏️', label: 'Cama matrimonial' },
      { icon: '🍳', label: 'Anafe doble hornalla' },
      { icon: '🚽', label: 'Inodoro químico' },
      { icon: '💧', label: 'Tanque de aguas blancas' },
      { icon: '🚰', label: 'Tanque de aguas grises' }
    ]
  },

  {
    id: 'modelo-familiar-premium', // Podés ajustarlo a tu nomenclatura
    type: 'casas',
    name: 'Familiar Premium 6 Pers.', // Podés actualizar este nombre
    price: 23900000,
    status: 'nuevo',
    year: 2024,
    length: 6.0, // COMPLETAR: Valor estimado, actualizá con el largo real
    capacity: 6,
    beds: 3, // COMPLETAR: Ajustá según si tiene cuchetas o comedor convertible
    specLine: '6 PERS · FRENOS ELÉCTRICOS · HOMOLOGADA',
    specGrid: [
      { label: 'CAPACIDAD', value: '6 PERSONAS' },
      { label: 'SEGURIDAD', value: 'FRENOS ELÉCTRICOS' },
      { label: 'LEGAL', value: 'HOMOLOGADA Y PATENTADA' },
      { label: 'AGUA', value: 'TRIPLE TANQUE' },
      { label: 'AGUA CALIENTE', value: 'CALEFÓN A GAS' },
      { label: 'BAÑO', value: 'INODORO A GUILLOTINA' }
    ],
    shortDesc: 'La opción definitiva para familias numerosas. Equipamiento premium, frenos eléctricos y lista para rodar de forma 100% legal.',
    descParas: [
      'Pensada para grandes familias que buscan el máximo confort y seguridad en la ruta. Esta unidad premium cuenta con capacidad real para 6 personas y está equipada con frenos eléctricos para que el viaje sea súper seguro.',
      'Su nivel de equipamiento es superior: incluye inodoro a guillotina, calefón a gas y un sistema de triple tanque de agua para una autonomía excepcional. Además, se entrega completamente homologada y patentada, lista para enganchar y salir.'
    ],
    images: [
      '/uploads/Casilla-rodante-5-20mts-Full/casilla-1.webp',
      '/uploads/Casilla-rodante-5-20mts-Full/casilla-1a.webp',
      '/uploads/Casilla-rodante-5-20mts-Full/casilla-1b.webp',
      '/uploads/Casilla-rodante-5-20mts-Full/casilla-1c.webp',
      '/uploads/Casilla-rodante-5-20mts-Full/casilla-1d.webp',
      '/uploads/Casilla-rodante-5-20mts-Full/casilla-1e.webp',
      '/uploads/Casilla-rodante-5-20mts-Full/casilla-1f.webp',
      '/uploads/Casilla-rodante-5-20mts-Full/casilla-1g.webp',
      '/uploads/Casilla-rodante-5-20mts-Full/casilla-1h.webp',
      '/uploads/Casilla-rodante-5-20mts-Full/casilla-1i.webp'
    ],
    youtubeVideoId: '', // Reemplazar por el ID real de YouTube
    highlights: [
      { icon: '📝', text: 'Homologada y patentada, lista para circular' },
      { icon: '🛡️', text: 'Frenos eléctricos para máxima seguridad' }
    ],
    equipment: [
      { icon: '🚽', label: 'Inodoro a guillotina' },
      { icon: '💧', label: 'Triple tanque de agua' },
      { icon: '🔥', label: 'Calefón a gas' },
      { icon: '🛑', label: 'Frenos eléctricos' },
      { icon: '📄', label: 'Homologada y patentada' }
    ]
  },

  {
    id: 'modelo-520', // Podés ajustarlo a tu nomenclatura
    type: 'casas',
    name: 'Modelo 5.20m', // Podés actualizar este nombre
    price: 13200000,
    status: 'nuevo',
    year: 2024,
    length: 5.2,
    capacity: 5,
    beds: 4, // 1 matrimonial + 3 individuales
    specLine: '5.20 M · 5 PERS',
    specGrid: [
      { label: 'LARGO', value: '5.20 M' },
      { label: 'ANCHO', value: '1.95 M' },
      { label: 'ALTO', value: '1.85 M' },
      { label: 'CAPACIDAD', value: '5 PERSONAS' },
      { label: 'AÑO', value: '2024' },
      { label: 'BAÑO', value: 'INODORO QUÍMICO' },
    ],
    shortDesc: 'Amplitud y confort para toda la familia. Con 5.20 metros de largo, ofrece el espacio ideal para 5 personas y excelente autonomía.',
    descParas: [
      'Pensada para que las familias numerosas viajen con total comodidad sin sentirse apretados. Sus 5.20 metros de largo permiten acomodar a 5 personas en una distribución espaciosa, con un ancho de 1.95 metros que brinda una excelente habitabilidad interior.',
      'Incluye todo el equipamiento estándar para disfrutar del viaje: cama matrimonial y tres camas individuales, anafe doble hornalla, inodoro químico y una gran autonomía gracias a su tanque de aguas blancas de 80 litros.'
    ],
    images: [
      '/uploads/casilla_rodante_5-20mts/casilla-10.webp',
      '/uploads/casilla_rodante_5-20mts/casilla-10a.webp',
      '/uploads/casilla_rodante_5-20mts/casilla-10b.webp',
      '/uploads/casilla_rodante_5-20mts/casilla-10c.webp'
    ],
    youtubeVideoId: '', // Reemplazar por el ID real de YouTube
    highlights: [
      { icon: '👨‍👩‍👧‍👦', text: 'Espacio y distribución ideal para 5 personas' },
      { icon: '💧', text: 'Gran autonomía con tanque de 80L' }
    ],
    equipment: [
      { icon: '🛏️', label: 'Cama matrimonial + 3 individuales' },
      { icon: '🍳', label: 'Anafe doble hornalla' },
      { icon: '🚽', label: 'Inodoro químico' },
      { icon: '💧', label: 'Tanque 80L de aguas blancas' },
      { icon: '🚰', label: 'Tanque de aguas grises' }
    ]
  },

  {
    id: 'modelo-400', // Podés ajustarlo a tu nomenclatura
    type: 'casas',
    name: 'Modelo 4.00m', // Podés actualizar este nombre
    price: 9450000,
    status: 'nuevo',
    year: 2024,
    length: 4.0,
    capacity: 4,
    beds: 3, // 1 matrimonial + 2 individuales
    specLine: '4.00 M · 4 PERS',
    specGrid: [
      { label: 'LARGO', value: '4.00 M' },
      { label: 'ANCHO', value: '1.95 M' },
      { label: 'ALTO', value: '1.88 M' },
      { label: 'CAPACIDAD', value: '4 PERSONAS' },
      { label: 'AÑO', value: '2024' },
      { label: 'BAÑO', value: 'INODORO QUÍMICO' },
    ],
    shortDesc: 'El equilibrio perfecto entre espacio y maniobrabilidad. Cuatro metros de largo con comodidad absoluta para 4 personas.',
    descParas: [
      'Una rodante excelente para salir a la ruta en familia. Sus 4.00 metros de largo y 1.95 metros de ancho garantizan un habitáculo espacioso y un descanso confortable para 4 personas, sin volverse pesada ni difícil de maniobrar.',
      'Viene con todo el equipamiento estándar que necesitás para arrancar tu viaje: cama matrimonial, dos camas individuales, anafe doble hornalla, inodoro químico y sistema de tanques para aguas blancas y grises.'
    ],
    images: [
      '/uploads/casilla-rodante-4mts-para-4-personas/casillarodante_4mts_a.webp',
      '/uploads/casilla-rodante-4mts-para-4-personas/casillarodante_4mts_b.webp',
      '/uploads/casilla-rodante-4mts-para-4-personas/casillarodante_4mts_c.webp',
      '/uploads/casilla-rodante-4mts-para-4-personas/casillarodante_4mts_d.webp',
      '/uploads/casilla-rodante-4mts-para-4-personas/casillarodante_4mts_e.webp',
      '/uploads/casilla-rodante-4mts-para-4-personas/casillarodante_4mts_f.webp',
      '/uploads/casilla-rodante-4mts-para-4-personas/casillarodante_4mts_g.webp',
      '/uploads/casilla-rodante-4mts-para-4-personas/casillarodante_4mts_h.webp',
      '/uploads/casilla-rodante-4mts-para-4-personas/casillarodante_4mts_i.webp',
      '/uploads/casilla-rodante-4mts-para-4-personas/casillarodante_4mts_j.webp',
      '/uploads/casilla-rodante-4mts-para-4-personas/casillarodante_4mts_k.webp',

    ],
    youtubeVideoId: '', // Reemplazar por el ID real de YouTube
    highlights: [
      { icon: '👨‍👩‍👧‍👦', text: 'Distribución interior ideal para 4 personas' },
      { icon: '⚖️', text: 'Equilibrio perfecto entre tamaño y comodidad' }
    ],
    equipment: [
      { icon: '🛏️', label: 'Cama matrimonial + 2 individuales' },
      { icon: '🍳', label: 'Anafe doble hornalla' },
      { icon: '🚽', label: 'Inodoro químico' },
      { icon: '💧', label: 'Tanque de aguas blancas' },
      { icon: '🚰', label: 'Tanque de aguas grises' }
    ]
  },
  {
    id: 'modelo-450', // Podés ajustarlo a tu nomenclatura
    type: 'casas',
    name: 'Modelo 4.50m', // Podés actualizar este nombre
    price: 10500000,
    status: 'nuevo',
    year: 2024,
    length: 4.6,
    capacity: 4,
    beds: 3, // Ajustar según distribución real (ej. 1 matrimonial + 2 cuchetas)
    specLine: '4.60 M · 4 PERS',
    specGrid: [
      { label: 'LARGO', value: '4.60 M' },
      { label: 'ANCHO', value: '1.95 M' },
      { label: 'ALTO', value: '1.85 M' },
      { label: 'CAPACIDAD', value: '4 PERSONAS' },
      { label: 'AÑO', value: '2024' },
      { label: 'BAÑO', value: 'INODORO QUÍMICO' },
    ],
    shortDesc: 'Gran habitabilidad y confort para 4 personas. Con 4.60 metros de largo, disfrutarás de espacios más amplios y un viaje súper relajado.',
    descParas: [
      'Este modelo de 4.60 metros destaca por ofrecer un interior súper espacioso para 4 personas. Su largo extendido y su ancho de 1.95 metros garantizan mayor movilidad y comodidad para toda la familia durante las vacaciones.',
      'Incluye el equipamiento estándar esencial para salir a la ruta: camas para cuatro personas, anafe doble hornalla, inodoro químico y sistema de tanques para aguas blancas y grises.'
    ],
    images: [
      '/uploads/casilla-rodante-4-5mts/casilla-9.webp',
      '/uploads/casilla-rodante-4-5mts/casilla-9a.webp',
      '/uploads/casilla-rodante-4-5mts/casilla-9b.webp',
      '/uploads/casilla-rodante-4-5mts/casilla-9c.webp'
    ],
    youtubeVideoId: '', // Reemplazar por el ID real de YouTube
    highlights: [
      { icon: '🏕️', text: 'Gran habitabilidad interior por sus 4.50m de largo' },
      { icon: '👨‍👩‍👧‍👦', text: 'Comodidad total para 4 personas' }
    ],
    equipment: [
      { icon: '🛏️', label: 'Camas para 4 personas' }, // Ajustar distribución
      { icon: '🍳', label: 'Anafe doble hornalla' },
      { icon: '🚽', label: 'Inodoro químico' },
      { icon: '💧', label: 'Tanque de aguas blancas' },
      { icon: '🚰', label: 'Tanque de aguas grises' }
    ]
  },
  {
    id: 'modelo-380', // Podés ajustarlo a tu nomenclatura
    type: 'casas',
    name: 'Modelo 3.80m', // Podés actualizar este nombre
    price: 8200000,
    status: 'nuevo',
    year: 2024,
    length: 3.8,
    capacity: 4,
    beds: 3, // Asumo 1 matrimonial + 2 individuales
    specLine: '3.80 M · 4 PERS',
    specGrid: [
      { label: 'LARGO', value: '3.80 M' },
      { label: 'ANCHO', value: '1.95 M' },
      { label: 'ALTO', value: '1.85 M' },
      { label: 'CAPACIDAD', value: '4 PERSONAS' },
      { label: 'AÑO', value: '2024' },
      { label: 'BAÑO', value: 'INODORO QUÍMICO' },
    ],
    shortDesc: 'El tamaño intermedio ideal. Con 3.80 metros, encontrás el punto justo entre agilidad en la ruta y comodidad para 4 personas.',
    descParas: [
      'Esta rodante se ubica en el punto dulce de las dimensiones: sus 3.80 metros de largo y 1.95 metros de ancho te dan todo el espacio que 4 personas necesitan para descansar, manteniendo un peso y un tamaño súper amigables para remolcar.',
      'Viene preparada con todo el equipamiento para tus vacaciones: cama matrimonial y camas individuales, anafe doble hornalla, inodoro químico y una destacada autonomía gracias a su tanque de 80 litros de aguas blancas.'
    ],
    images: [
      '/uploads/casilla-rodante-3-80mts/casilla-8.webp',
      '/uploads/casilla-rodante-3-80mts/casilla-8a.webp',
      '/uploads/casilla-rodante-3-80mts/casilla-8b.webp',
      '/uploads/casilla-rodante-3-80mts/casilla-8c.webp'
    ],
    youtubeVideoId: 'bKtQY61i4d4', // Reemplazar por el ID real de YouTube
    highlights: [
      { icon: '⚖️', text: 'Dimensiones intermedias ideales (3.80m)' },
      { icon: '💧', text: 'Gran autonomía con tanque de 80L' }
    ],
    equipment: [
      { icon: '🛏️', label: 'Cama matrimonial + individuales' },
      { icon: '🍳', label: 'Anafe doble hornalla' },
      { icon: '🚽', label: 'Inodoro químico' },
      { icon: '💧', label: 'Tanque 80L de aguas blancas' },
      { icon: '🚰', label: 'Tanque de aguas grises' }
    ]
  },

  {
    id: 'modelo-450-full',
    type: 'casas',
    name: 'Casilla Rodante 4.50mts full',
    price: 18300000,
    status: 'nuevo',
    year: 2024, // Agregado para cumplir con la interfaz de TS  nuevooooooooooo
    length: 4.5,
    capacity: 4,
    beds: 0, // Completá con la cantidad de camas reales
    specLine: '4.50 M · 4 PERS',
    specGrid: [
      { label: 'LARGO', value: '4.50 M' },
      { label: 'CAPACIDAD', value: '4 PERSONAS' },
      { label: 'BAÑO', value: 'INODORO A GUILLOTINA' }
    ],
    shortDesc: 'Casilla rodante modelo 4.50mts full para 4 personas. Unidad completamente homologada y patentada, equipada con frenos eléctricos.',
    descParas: [
      'Modelo 4.50mts full diseñado con capacidad para 4 personas. Esta unidad se entrega completamente homologada y patentada, lista para salir a la ruta con total seguridad gracias a sus frenos eléctricos.',
      'Cuenta con un equipamiento destacado que incluye inodoro a guillotina, un sistema de triple tanque de agua y calefón a gas.'
    ],
    images: [
      '/uploads/casilla_4.50mts_full/4.50mts_premium1.webp',
      '/uploads/casilla_4.50mts_full/4.50mts_premium2.webp',
      '/uploads/casilla_4.50mts_full/4.50mts_premium3.webp',
      '/uploads/casilla_4.50mts_full/4.50mts_premium4.webp',
      '/uploads/casilla_4.50mts_full/4.50mts_premium5.webp',
      '/uploads/casilla_4.50mts_full/4.50mts_premium6.webp',
      '/uploads/casilla_4.50mts_full/4.50mts_premium7.webp',
      '/uploads/casilla_4.50mts_full/4.50mts_premium8.webp',
      '/uploads/casilla_4.50mts_full/4.50mts_premium9.webp',
      '/uploads/casilla_4.50mts_full/4.50mts_premium10.webp',
      '/uploads/casilla_4.50mts_full/4.50mts_premium11.webp',

    ],
    youtubeVideoId: '',
    highlights: [
      { icon: '👨‍👩‍👧‍👦', text: 'Capacidad para 4 personas' },
      { icon: '📄', text: 'Homologada y patentada' },
      { icon: '🛑', text: 'Frenos eléctricos' }
    ],
    equipment: [
      { icon: '🚽', label: 'Inodoro a guillotina' },
      { icon: '💧', label: 'Triple tanque de agua' },
      { icon: '🔥', label: 'Calefón a gas' },
      { icon: '🛑', label: 'Frenos eléctricos' },
      { icon: '✅', label: 'Homologada y patentada' }
    ]
  },


  {
    id: 'modelo-400-full',
    type: 'casas',
    name: 'Casilla Rodante 4.00mts Full',
    price: 17400000,
    status: 'nuevo',
    year: 2024, // Requerido por TypeScript nuevooooooooooooooooooooooooooo
    length: 4.0,
    capacity: 4,
    beds: 0, // Completá con la cantidad de camas reales
    specLine: '4.00 M · 4 PERS',
    specGrid: [
      { label: 'LARGO', value: '4.00 M' },
      { label: 'CAPACIDAD', value: '4 PERSONAS' },
      { label: 'BAÑO', value: 'INODORO A GUILLOTINA' }
    ],
    shortDesc: 'Casilla rodante modelo 4.00mts Full para 4 personas. Unidad completamente homologada y patentada, equipada con frenos eléctricos.',
    descParas: [
      'Modelo de 4.00mts Full diseñado con capacidad para 4 personas. Esta unidad se entrega completamente homologada y patentada, lista para salir a la ruta con total seguridad gracias a sus frenos eléctricos.',
      'Cuenta con un equipamiento destacado que incluye inodoro a guillotina, un sistema de triple tanque de agua y calefón a gas.'
    ],
    images: [
     
      '/uploads/casilla_4mts_full/casilla-4mts-full-1.jpg',
      '/uploads/casilla_4mts_full/casilla-4mts-full-2.jpg',
      '/uploads/casilla_4mts_full/casilla-4mts-full-3.jpg',
      '/uploads/casilla_4mts_full/casilla-4mts-full-4.jpg',
      '/uploads/casilla_4mts_full/casilla-4mts-full-5.jpg',
      '/uploads/casilla_4mts_full/casilla-4mts-full-6.jpg',
      '/uploads/casilla_4mts_full/casilla-4mts-full-7.jpg',
      '/uploads/casilla_4mts_full/casilla-4mts-full-8.jpg',
      '/uploads/casilla_4mts_full/casilla-4mts-full-9.jpg',
      '/uploads/casilla_4mts_full/casilla-4mts-full-10.jpg',
      '/uploads/casilla_4mts_full/casilla-4mts-full-11.jpg',
  
    ],
    youtubeVideoId: '',
    highlights: [
      { icon: '👨‍👩‍👧‍👦', text: 'Capacidad para 4 personas' },
      { icon: '📄', text: 'Homologada y patentada' },
      { icon: '🛑', text: 'Frenos eléctricos' }
    ],
    equipment: [
      { icon: '🚽', label: 'Inodoro a guillotina' },
      { icon: '💧', label: 'Triple tanque de agua' },
      { icon: '🔥', label: 'Calefón a gas' },
      { icon: '🛑', label: 'Frenos eléctricos' },
      { icon: '✅', label: 'Homologada y patentada' }
    ]
  },
  {
    id: 'modelo-450-agregados',
    type: 'casas',
    name: 'Casilla Rodante 4.50mts con Agregados',
    price: 13800000,
    status: 'nuevo',
    year: 2026,
    length: 4.5,
    capacity: 0, // Completar
    beds: 0, // Completar
    specLine: '4.50 M',
    specGrid: [
      { label: 'LARGO', value: '4.50 M' },
      { label: 'CALEFÓN', value: 'A GAS 6L' },
      { label: 'COLCHONES', value: 'TRIPLE DENSIDAD' }
    ],
    shortDesc: 'Casilla rodante 4.50mts con agregados: calefón a gas 6L, ventanas especiales y colchones triple densidad.',
    descParas: [
      'Casilla rodante de 4.50mts nueva con agregados incluidos: calefón a gas de 6 litros, ventanas especiales y colchones triple densidad.'
    ],
    images: [
      '/uploads/casilla-rodante-4.5mts-con-agregados/casilla-4.5mts-con-agregados-1.jpg',
      '/uploads/casilla-rodante-4.5mts-con-agregados/casilla-4.5mts-con-agregados-2.jpg',
      '/uploads/casilla-rodante-4.5mts-con-agregados/casilla-4.5mts-con-agregados-3.jpg',
      '/uploads/casilla-rodante-4.5mts-con-agregados/casilla-4.5mts-con-agregados-4.jpg',
      '/uploads/casilla-rodante-4.5mts-con-agregados/casilla-4.5mts-con-agregados-5.jpg',
      '/uploads/casilla-rodante-4.5mts-con-agregados/casilla-4.5mts-con-agregados-6.jpg',
      '/uploads/casilla-rodante-4.5mts-con-agregados/casilla-4.5mts-con-agregados-7.jpg',
      '/uploads/casilla-rodante-4.5mts-con-agregados/casilla-4.5mts-con-agregados-8.jpg',
      '/uploads/casilla-rodante-4.5mts-con-agregados/casilla-4.5mts-con-agregados-9.jpg',
      '/uploads/casilla-rodante-4.5mts-con-agregados/casilla-4.5mts-con-agregados-10.jpg',
      '/uploads/casilla-rodante-4.5mts-con-agregados/casilla-4.5mts-con-agregados-11.jpg'
    ],
    youtubeVideoId: '',
    highlights: [
      { icon: '🔥', text: 'Calefón a gas 6L' },
      { icon: '🪟', text: 'Ventanas especiales' },
      { icon: '🛏️', text: 'Colchones triple densidad' }
    ],
    equipment: [
      { icon: '🔥', label: 'Calefón a gas 6L' },
      { icon: '🪟', label: 'Ventanas especiales' },
      { icon: '🛏️', label: 'Colchones triple densidad' }
    ]
  },
  {
    id: 'mini-casilla-xxl-bano-externo',
    type: 'casas',
    name: 'Mini Casilla XXL con Baño Externo',
    price: 5400000,
    status: 'nuevo', // Completar ('nuevo' o 'usado')
    year: 0, // Completar
    length: 0, // Completar
    capacity: 0, // Completar
    beds: 0, // Completar
    specLine: 'BAÑO EXTERNO',
    specGrid: [
      { label: 'MODELO', value: 'MINI CASILLA XXL' },
      { label: 'BAÑO', value: 'EXTERNO' }
    ],
    shortDesc: 'Mini casilla XXL con baño externo.',
    descParas: [
      'Mini casilla XXL equipada con baño externo.'
    ],
    images: [
      '/uploads/mini-casilla-XXL-con-baño-externo/mini-casilla-XXL-con-baño-externo-1.jpg',
      '/uploads/mini-casilla-XXL-con-baño-externo/mini-casilla-XXL-con-baño-externo-2.jpg',
      '/uploads/mini-casilla-XXL-con-baño-externo/mini-casilla-XXL-con-baño-externo-3.jpg',
      '/uploads/mini-casilla-XXL-con-baño-externo/mini-casilla-XXL-con-baño-externo-4.jpg',
      '/uploads/mini-casilla-XXL-con-baño-externo/mini-casilla-XXL-con-baño-externo-5.jpg',
      '/uploads/mini-casilla-XXL-con-baño-externo/mini-casilla-XXL-con-baño-externo-6.jpg',
      '/uploads/mini-casilla-XXL-con-baño-externo/mini-casilla-XXL-con-baño-externo-7.jpg',
      '/uploads/mini-casilla-XXL-con-baño-externo/mini-casilla-XXL-con-baño-externo-8.jpg',
      '/uploads/mini-casilla-XXL-con-baño-externo/mini-casilla-XXL-con-baño-externo-9.jpg',
      '/uploads/mini-casilla-XXL-con-baño-externo/mini-casilla-XXL-con-baño-externo-10.jpg'
    ],
    youtubeVideoId: '',
    highlights: [
      { icon: '🚿', text: 'Baño externo' }
    ],
    equipment: [
      { icon: '🚿', label: 'Baño externo' }
    ]
  },
  {
    id: 'mini-rodante-bano-externo',
    type: 'casas',
    name: 'Mini Rodante con Baño Externo',
    price: 4300000,
    status: 'nuevo', // Completar ('nuevo' o 'usado')
    year: 0, // Completar
    length: 0, // Completar
    capacity: 0, // Completar
    beds: 0, // Completar
    specLine: 'BAÑO EXTERNO',
    specGrid: [
      { label: 'MODELO', value: 'MINI RODANTE' },
      { label: 'BAÑO', value: 'EXTERNO' }
    ],
    shortDesc: 'Mini rodante con baño externo.',
    descParas: [
      'Mini rodante equipada con baño externo.'
    ],
    images: [
      '/uploads/mini-rodante-con-baño-externo/mini-rodante-con-baño-externo-1.jpg',
      '/uploads/mini-rodante-con-baño-externo/mini-rodante-con-baño-externo-2.jpg',
      '/uploads/mini-rodante-con-baño-externo/mini-rodante-con-baño-externo-3.jpg',
      '/uploads/mini-rodante-con-baño-externo/mini-rodante-con-baño-externo-4.jpg',
      '/uploads/mini-rodante-con-baño-externo/mini-rodante-con-baño-externo-5.jpg',
      '/uploads/mini-rodante-con-baño-externo/mini-rodante-con-baño-externo-6.jpg',
      '/uploads/mini-rodante-con-baño-externo/mini-rodante-con-baño-externo-7.jpg',
      '/uploads/mini-rodante-con-baño-externo/mini-rodante-con-baño-externo-8.jpg',
    ],
    youtubeVideoId: '',
    highlights: [
      { icon: '🚿', text: 'Baño externo' }
    ],
    equipment: [
      { icon: '🚿', label: 'Baño externo' }
    ]
  },

  {
    id: 'foodtruck-300',
    type: 'food',
    name: 'Food Truck 3.00m',
    price: 7800000,
    status: 'nuevo',
    year: 2024,
    length: 3.0,
    capacity: null,
    beds: null,
    specLine: '3.00 M · 2.00 M ANCHO',
    specGrid: [
      { label: 'LARGO', value: '3.00 M' },
      { label: 'ANCHO', value: '2.00 M' },
      { label: 'ALTO', value: '1.90 M' }
    ],
    shortDesc: 'Unidad gastronómica de 3.00 metros de largo por 2.00 metros de ancho.',
    descParas: [
      'Food truck con dimensiones de 3.00 metros de largo, 2.00 metros de ancho y 1.90 metros de alto.'
    ],
    images: [
      '/uploads/Food_truck_3mts/foodtruck-1.webp',
      '/uploads/Food_truck_3mts/foodtruck-1a.webp',
      '/uploads/Food_truck_3mts/foodtruck-1b.webp',
      '/uploads/Food_truck_3mts/foodtruck-1c.webp'
    ],
    youtubeVideoId: 'RHy1iDGIU_M',
    highlights: [
      { icon: '📏', text: 'Dimensiones: 3.00m x 2.00m x 1.90m' }
    ],
    equipment: [] // Vacío para no incluir datos irreales
  },
  {
    id: 'foodtruck-480',
    type: 'food',
    name: 'Food Truck 4.80m',
    price: 11200000,
    status: 'nuevo',
    year: 2024,
    length: 4.8,
    capacity: null,
    beds: null,
    specLine: '4.80 M · 2.00 M ANCHO',
    specGrid: [
      { label: 'LARGO', value: '4.80 M' },
      { label: 'ANCHO', value: '2.00 M' },
      { label: 'ALTO', value: '1.90 M' }
    ],
    shortDesc: 'Unidad gastronómica de 4.80 metros de largo por 2.00 metros de ancho.',
    descParas: [
      'Food truck con dimensiones de 4.80 metros de largo, 2.00 metros de ancho y 1.90 metros de alto.'
    ],
    images: [
      '/uploads/food-truck-4-80mts/foodtruck-2.webp',
      '/uploads/food-truck-4-80mts/foodtruck-2a.webp',
      '/uploads/food-truck-4-80mts/foodtruck-2b.webp',
      '/uploads/food-truck-4-80mts/foodtruck-2c.webp',
      '/uploads/food-truck-4-80mts/foodtruck-2d.webp',
      '/uploads/food-truck-4-80mts/foodtruck-2e.webp',
      '/uploads/food-truck-4-80mts/foodtruck-2f.webp',
    ],
    youtubeVideoId: '',
    highlights: [
      { icon: '📏', text: 'Dimensiones: 4.80m x 2.00m x 1.90m' }
    ],
    equipment: []
  },
  {
    id: 'foodtruck-400',
    type: 'food',
    name: 'Food Truck 4.00m',
    price: 9000000,
    status: 'nuevo',
    year: 2024, // Asumo 2024 por los anteriores, modificalo si es distinto
    length: 4.0,
    capacity: null,
    beds: null,
    specLine: '4.00 M · 1.96 M ANCHO',
    specGrid: [
      { label: 'LARGO', value: '4.00 M' },
      { label: 'ANCHO', value: '1.96 M' },
      { label: 'ALTO', value: '1.88 M' }
    ],
    shortDesc: 'Unidad gastronómica de 4.00 metros de largo por 1.96 metros de ancho.',
    descParas: [
      'Food truck con dimensiones de 4.00 metros de largo, 1.96 metros de ancho y 1.88 metros de alto.'
    ],
    images: [
      '/uploads/food-truck-4mts/foodtruck-3.webp',
      '/uploads/food-truck-4mts/foodtruck-3a.webp',
      '/uploads/food-truck-4mts/foodtruck-3b.webp',
      '/uploads/food-truck-4mts/foodtruck-3c.webp',
      '/uploads/food-truck-4mts/foodtruck-3d.webp',
      '/uploads/food-truck-4mts/foodtruck-3e.webp'
    ],
    youtubeVideoId: '',
    highlights: [
      { icon: '📏', text: 'Dimensiones: 4.00m x 1.96m x 1.88m' }
    ],
    equipment: []
  },
  {
    id: 'foodtruck-480-196',
    type: 'food',
    name: 'Food Truck 4.80m con baño',
    price: 11900000,
    status: 'nuevo',
    year: 2024,
    length: 4.8,
    capacity: null,
    beds: null,
    specLine: '4.80 M · 1.96 M ANCHO',
    specGrid: [
      { label: 'LARGO', value: '4.80 M' },
      { label: 'ANCHO', value: '1.96 M' },
      { label: 'ALTO', value: '1.88 M' }
    ],
    shortDesc: 'Unidad gastronómica de 4.80 metros de largo por 1.96 metros de ancho.',
    descParas: [
      'Food truck con dimensiones de 4.80 metros de largo, 1.96 metros de ancho y 1.88 metros de alto.'
    ],
    images: [
      '/uploads/food-truck-4-80mts-con-baño/foodtruck-4.webp',
      '/uploads/food-truck-4-80mts-con-baño/foodtruck-4a.webp',
      '/uploads/food-truck-4-80mts-con-baño/foodtruck-4b.webp',
      '/uploads/food-truck-4-80mts-con-baño/foodtruck-4c.webp'
    ],
    youtubeVideoId: '',
    highlights: [
      { icon: '📏', text: 'Dimensiones: 4.80m x 1.96m x 1.88m' }
    ],
    equipment: []
  },
  {
    id: 'food-truck-4mts-bano',
    type: 'food', // Completar (ej. 'foodtrucks' según tu catálogo)
    name: 'Food Truck 4mts con Baño',
    price: 9700000,
    status: 'nuevo',
    year: 2026,
    length: 4.0,
    capacity: 0, // Completar
    beds: 0,
    specLine: '4.00 M · CON BAÑO',
    specGrid: [
      { label: 'LARGO', value: '4.00 M' },
      { label: 'BAÑO', value: 'CON BAÑO' },
      { label: 'INCLUYE', value: 'INODORO QUÍMICO DE REGALO' }
    ],
    shortDesc: 'Food truck de 4mts nuevo con baño. Incluye inodoro químico de regalo.',
    descParas: [
      'Food truck de 4mts nuevo equipado con baño. Incluye inodoro químico de regalo.'
    ],
    images: [
      '/uploads/food-truck-4mts-con-baño/Food-truck-4mts-con-baño-2.jpg',
      '/uploads/food-truck-4mts-con-baño/Food-truck-4mts-con-baño-1.jpg',
      '/uploads/food-truck-4mts-con-baño/Food-truck-4mts-con-baño-3.jpg',
      '/uploads/food-truck-4mts-con-baño/Food-truck-4mts-con-baño-4.jpg',
      '/uploads/food-truck-4mts-con-baño/Food-truck-4mts-con-baño-5.jpg',
      '/uploads/food-truck-4mts-con-baño/Food-truck-4mts-con-baño-6.jpg',
      '/uploads/food-truck-4mts-con-baño/Food-truck-4mts-con-baño-7.jpg',
      '/uploads/food-truck-4mts-con-baño/Food-truck-4mts-con-baño-8.jpg',
      '/uploads/food-truck-4mts-con-baño/Food-truck-4mts-con-baño-9.jpg',
      '/uploads/food-truck-4mts-con-baño/Food-truck-4mts-con-baño-10.jpg',
    ],
    youtubeVideoId: '',
    highlights: [
      { icon: '🚿', text: 'Con baño' },
      { icon: '🚽', text: 'Inodoro químico de regalo' }
    ],
    equipment: [
      { icon: '🚿', label: 'Baño' },
      { icon: '🚽', label: 'Inodoro químico de regalo' }
    ]
  },
  {
    id: 'food-truck-6mts-doble-eje',
    type: 'food', // Completar (ej. 'foodtrucks' según tu catálogo)
    name: 'Food Truck 6mts Doble Eje',
    price: 14000000,
    status: 'nuevo',
    year: 2026,
    length: 6.0,
    capacity: 0, // Completar
    beds: 0,
    specLine: '6.00 M · DOBLE EJE',
    specGrid: [
      { label: 'LARGO', value: '6.00 M' },
      { label: 'EJES', value: 'DOBLE EJE' }
    ],
    shortDesc: 'Food truck de 6mts doble eje nuevo.',
    descParas: [
      'Food truck de 6mts doble eje, unidad nueva.'
    ],
    images: [
     '/uploads/Food-Truck-6.00mts-doble-eje/Food-Truck-6.00mts-doble-eje-1.jpg',
     '/uploads/Food-Truck-6.00mts-doble-eje/Food-Truck-6.00mts-doble-eje-2.jpg',
     '/uploads/Food-Truck-6.00mts-doble-eje/Food-Truck-6.00mts-doble-eje-3.jpg',
     '/uploads/Food-Truck-6.00mts-doble-eje/Food-Truck-6.00mts-doble-eje-4.jpg',
     '/uploads/Food-Truck-6.00mts-doble-eje/Food-Truck-6.00mts-doble-eje-5.jpg',
     '/uploads/Food-Truck-6.00mts-doble-eje/Food-Truck-6.00mts-doble-eje-6.jpg',
     '/uploads/Food-Truck-6.00mts-doble-eje/Food-Truck-6.00mts-doble-eje-7.jpg',
     '/uploads/Food-Truck-6.00mts-doble-eje/Food-Truck-6.00mts-doble-eje-8.jpg',
     
    ],
    youtubeVideoId: '',
    highlights: [
      { icon: '🛞', text: 'Doble eje' }
    ],
    equipment: [
      { icon: '🛞', label: 'Doble eje' }
    ]
  },
  {
    id: 'food-truck-5mts-full-naranja',
    type: 'food', // Completar (ej. 'foodtrucks' según tu catálogo)
    name: 'Food Truck 5mts Full Naranja',
    price: 13500000,
    status: 'nuevo',
    year: 2026,
    length: 5.0,
    capacity: 0, // Completar
    beds: 0,
    specLine: '5.00 M · FULL NARANJA',
    specGrid: [
      { label: 'LARGO', value: '5.00 M' },
      { label: 'REVESTIMIENTO', value: 'CHAPA BRASILEÑA ACM' },
      { label: 'COLOR', value: 'NARANJA' }
    ],
    shortDesc: 'Food truck de 5mts full naranja nuevo con chapa brasileña ACM.',
    descParas: [
      'Food truck de 5mts full naranja nuevo, construido con chapa brasileña ACM.'
    ],
    images: [
       '/uploads/Food-truck-5mts-naranja-full/Food-truck-5mts-naranja-full-1.jpg',
      '/uploads/Food-truck-5mts-naranja-full/Food-truck-5mts-naranja-full-2.jpg',
      '/uploads/Food-truck-5mts-naranja-full/Food-truck-5mts-naranja-full-3.jpg',
      '/uploads/Food-truck-5mts-naranja-full/Food-truck-5mts-naranja-full-4.jpg',
      '/uploads/Food-truck-5mts-naranja-full/Food-truck-5mts-naranja-full-5.jpg',
      '/uploads/Food-truck-5mts-naranja-full/Food-truck-5mts-naranja-full-6.jpg',
      '/uploads/Food-truck-5mts-naranja-full/Food-truck-5mts-naranja-full-7.jpg',
      '/uploads/Food-truck-5mts-naranja-full/Food-truck-5mts-naranja-full-8.jpg',
    ],
    youtubeVideoId: '',
    highlights: [
      { icon: '🛡️', text: 'Chapa brasileña ACM' },
      { icon: '🟠', text: 'Full naranja' }
    ],
    equipment: [
      { icon: '🛡️', label: 'Chapa brasileña ACM' }
    ]
  }

];



export const FAQS = [

  {
    q: '¿Se puede financiar?',
    a: 'Sí. Podés pagar en 3 cuotas sin interés con tarjeta de crédito.'
  },
  {
    q: '¿Fabrican a medida?',
    a: 'Sí. Podemos fabricar casillas rodantes y food trucks adaptados a tus necesidades.'
  },
  {
    q: '¿Cuánto demora una fabricación a medida?',
    a: 'El tiempo estimado de fabricación es de 20 días.'
  },
  {
    q: '¿Las unidades cuentan con garantía?',
    a: 'Sí. Todas nuestras unidades cuentan con garantía por fallos de fabricación.'
  },
  {
    q: '¿Cómo inicio la compra?',
    a: 'Escribinos por WhatsApp o dejanos tus datos desde la web. Te asesoraremos personalmente y te acompañaremos durante todo el proceso de compra.'
  }
];
