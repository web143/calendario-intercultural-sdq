export interface Activity {
  id: string;
  name: string;
  description: string;
  extendedDescription: string;
  location: string;
  time?: string;
  emoji: string;
}

export interface Day {
  date: string;
  dayName: string;
  activities: Activity[];
  isHighlighted?: boolean;
}

export const activitiesData: Day[] = [
  {
    date: "Dic 28",
    dayName: "Lunes",
    activities: [
      {
        id: "mon-1",
        name: "Tour Zona Colonial",
        emoji: "🏛️",
        description: "Recorrido histórico por la primera ciudad de América.",
        extendedDescription: "Un paseo guiado por las calles empedradas de la Ciudad Colonial, visitando monumentos emblemáticos como el Alcázar de Colón y la Calle Las Damas.",
        location: "Zona Colonial, Santo Domingo"
      },
      {
        id: "mon-2",
        name: "Museo del Hombre Dominicano",
        emoji: "🎭",
        description: "Explora las raíces de la cultura dominicana.",
        extendedDescription: "Este museo ofrece una visión profunda de la herencia indígena, española y africana que conforma la identidad del pueblo dominicano.",
        location: "Plaza de la Cultura, Av. Máximo Gómez"
      }
    ]
  },
  {
    date: "Dic 29",
    dayName: "Martes",
    activities: [
      {
        id: "tue-1",
        name: "Taller de Merengue",
        emoji: "💃",
        description: "Aprende los pasos básicos del baile nacional.",
        extendedDescription: "Clases interactivas con instructores locales para dominar el ritmo y la alegría del merengue, símbolo de la República Dominicana.",
        location: "Centro Cultural de España, Zona Colonial"
      },
      {
        id: "tue-2",
        name: "Mercado Modelo",
        emoji: "🛍️",
        description: "Compras de artesanía y productos locales.",
        extendedDescription: "El mercado más iconico de la ciudad para comprar arte, cigarros, ámbar, larimar y recuerdos auténticos de la isla.",
        location: "Av. Mella, San Carlos"
      }
    ]
  },
  {
    date: "Dic 30",
    dayName: "Miércoles",
    activities: [
      {
        id: "wed-1",
        name: "Clase de Cocina Criolla",
        emoji: "🍲",
        description: "Aprende a preparar un Sancocho dominicano.",
        extendedDescription: "Una experiencia gastronómica práctica donde aprenderás los secretos de la 'Bandera Dominicana' y otros platos tradicionales.",
        location: "Restaurante Jalao, Calle El Conde"
      },
      {
        id: "wed-2",
        name: "Casa de Colón",
        emoji: "🏰",
        description: "Visita al palacio virreinal de Diego Colón.",
        extendedDescription: "También conocido como el Alcázar de Colón, fue la residencia del hijo de Cristóbal Colón y hoy es un museo histórico impresionante.",
        location: "Plaza de la Hispanidad, Zona Colonial"
      }
    ]
  },
  {
    date: "Dic 31",
    dayName: "Jueves",
    activities: [
      {
        id: "thu-1",
        name: "Los Tres Ojos",
        emoji: "🛶",
        description: "Visita a las cavernas de aguas cristalinas.",
        extendedDescription: "Un parque natural urbano compuesto por lagos subterráneos de agua azufrada y dulce en medio de una cueva.",
        location: "Parque Mirador del Este"
      },
      {
        id: "thu-2",
        name: "Malecón – Nochevieja",
        emoji: "🎆",
        description: "Celebración y fuegos artificiales frente al mar.",
        extendedDescription: "La fiesta más grande de la ciudad para despedir el año, con música en vivo y una vista espectacular del Mar Caribe.",
        location: "Av. George Washington (El Malecón)"
      }
    ]
  },
  {
    date: "Ene 1",
    dayName: "Viernes",
    isHighlighted: true,
    activities: [
      {
        id: "fri-1",
        name: "Bachata en Guácara Tainó",
        emoji: "🎶",
        description: "Baila bachata en una discoteca subterránea natural.",
        extendedDescription: "Ubicada en una cueva real, esta discoteca ofrece una atmósfera única para disfrutar del ritmo más popular de la isla.",
        location: "Mirador del Sur, Santo Domingo"
      },
      {
        id: "fri-2",
        name: "Cata de Ron Dominicano",
        emoji: "🥃",
        description: "Prueba los mejores añejos de la región.",
        extendedDescription: "Un recorrido por la historia del ron dominicano, degustando variedades de las marcas más prestigiosas como Brugal y Barceló.",
        location: "Ron del Barrilito Tasting Room, Ciudad Colonial"
      }
    ]
  },
  {
    date: "Ene 2",
    dayName: "Sábado",
    activities: [
      {
        id: "sat-1",
        name: "Playa Boca Chica",
        emoji: "🏖️",
        description: "Día de relax en la playa más famosa de Santo Domingo.",
        extendedDescription: "Aguas llanas y cristalinas perfectas para disfrutar en familia y probar el pescado frito con yaniqueque.",
        location: "Boca Chica, a 30 min de la ciudad"
      },
      {
        id: "sat-2",
        name: "Feria de Artesanos",
        emoji: "🎨",
        description: "Exposición de talento local en vivo.",
        extendedDescription: "Artesanos dominicanos muestran sus técnicas de tallado en madera, pintura y orfebrería con piedras locales.",
        location: "Parque Colón, Zona Colonial"
      }
    ]
  },
  {
    date: "Ene 3",
    dayName: "Domingo",
    activities: [
      {
        id: "sun-1",
        name: "Catedral Primada de América",
        emoji: "⛪",
        description: "Misa y visita a la primera catedral del Nuevo Mundo.",
        extendedDescription: "Un monumento arquitectónico de estilo gótico herreriano que data del siglo XVI, cargado de historia y espiritualidad.",
        location: "Calle Isabel La Católica, Zona Colonial"
      },
      {
        id: "sun-2",
        name: "Almuerzo Familiar Dominicano",
        emoji: "🍽️",
        description: "El tradicional cierre de semana con sazón casero.",
        extendedDescription: "Disfruta de un banquete típico con arroz, habichuelas, carne guisada y plátano frito en un ambiente acogedor.",
        location: "Restaurante El Conuco, Gazcue"
      }
    ]
  }
];
