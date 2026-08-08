
import { Product } from '../types';

export const WHATSAPP_NUMBER = '5492267554433';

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
    youtubeVideoId: 'L_jWHffIx5E', // Reemplazar por el ID real de YouTube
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
    price: 7800000,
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
      '/uploads/casilla_rodante_3.50mts_puerta lateral/casilla-7e.webp',
      '/uploads/casilla_rodante_3.50mts_puerta lateral/casilla-7.webp',
      '/uploads/casilla_rodante_3.50mts_puerta lateral/casilla-7b.webp',
      '/uploads/casilla_rodante_3.50mts_puerta lateral/casilla-7c.webp',
      '/uploads/casilla_rodante_3.50mts_puerta lateral/casilla-7d.webp',
      '/uploads/casilla_rodante_3.50mts_puerta lateral/casilla-7f.webp',
    ],
    youtubeVideoId: 'L_jWHffIx5E', // Reemplazar por el ID real de YouTube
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
    price: 7800000,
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
    youtubeVideoId: 'L_jWHffIx5E',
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
    price: 6900000,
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
    youtubeVideoId: 'L_jWHffIx5E',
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
    youtubeVideoId: 'L_jWHffIx5E', // Reemplazar por el ID real de YouTube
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
    youtubeVideoId: 'L_jWHffIx5E', // Reemplazar por el ID real de YouTube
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
    price: 12200000,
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
    youtubeVideoId: 'L_jWHffIx5E', // Reemplazar por el ID real de YouTube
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
    price: 8800000,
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
      '/uploads/casilla-rodante-4mts-para-4-personas/casilla-2.webp',
      '/uploads/casilla-rodante-4mts-para-4-personas/casilla-2a.webp',
      '/uploads/casilla-rodante-4mts-para-4-personas/casilla-2b.webp',
      '/uploads/casilla-rodante-4mts-para-4-personas/casilla-2d.webp',
      '/uploads/casilla-rodante-4mts-para-4-personas/casilla-2e.webp',
      '/uploads/casilla-rodante-4mts-para-4-personas/casilla-2f.webp'
    ],
    youtubeVideoId: 'L_jWHffIx5E', // Reemplazar por el ID real de YouTube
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
    id: 'modelo-460', // Podés ajustarlo a tu nomenclatura
    type: 'casas', 
    name: 'Modelo 4.60m', // Podés actualizar este nombre
    price: 9600000,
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
    youtubeVideoId: 'L_jWHffIx5E', // Reemplazar por el ID real de YouTube
    highlights: [
      { icon: '🏕️', text: 'Gran habitabilidad interior por sus 4.60m de largo' },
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
    youtubeVideoId: 'L_jWHffIx5E', // Reemplazar por el ID real de YouTube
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
