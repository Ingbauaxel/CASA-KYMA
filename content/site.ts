// Todo el contenido del sitio vive aquí.
// Los valores marcados con TODO son placeholders: reemplazarlos con datos reales antes de publicar.

export const site = {
  name: "Hotel Kyma",
  tagline: "Hotel boutique en Playa del Carmen",
  address: {
    line1: "Manzana 468, Lote 014",
    line2: "Av. 15 Norte esquina Calle 92 Norte",
    city: "Playa del Carmen",
    region: "Quintana Roo",
    country: "México",
    mapsQuery: "Av. 15 Norte esquina Calle 92 Norte, Playa del Carmen, Quintana Roo, México",
  },
  contact: {
    phone: "TODO: +52 984 000 0000",
    phoneHref: "", // TODO: "tel:+529840000000"
    email: "TODO: reservas@hotelkyma.com",
    whatsapp: "", // TODO: número en formato internacional sin "+", ej. "529840000000"
  },
  social: {
    instagram: "", // TODO
    facebook: "", // TODO
  },
  beachMinutes: "TODO", // TODO: minutos caminando a la playa
};

export const nav = [
  { label: "Nosotros", href: "/#nosotros" },
  { label: "Habitaciones", href: "/#habitaciones" },
  { label: "Restaurante", href: "/#restaurante" },
  { label: "Rooftop", href: "/#rooftop" },
  { label: "Contacto", href: "/#ubicacion" },
];

export const hero = {
  title: "Kyma",
  titleSr: "Hotel Kyma, hotel boutique en Playa del Carmen",
  textLines: [
    "Hotel boutique en Playa del Carmen que une",
    "la calma del mar, la calidez mexicana",
    "y un servicio cercano.",
  ],
  // Recorte del edificio (sin cielo, ampliado x2) para el efecto de profundidad; el cielo es un degradado CSS.
  // TODO: regenerar ambos desde un render de fachada en alta resolución (≥ 2400 px) cuando exista.
  cutout: "/images/fachada-recorte.webp",
  imageAlt: "Fachada blanca del Hotel Kyma con base de piedra caliza, ventanas en arco y jardineras",
  thumb: "/images/suite-master.jpg",
  thumbAlt: "Suite con cama king, sala y tina exenta",
};

export type Amenity = { icon: string; label: string };

export type Room = {
  slug: string;
  name: string;
  short: string;
  heroSubtitle: string;
  headline: [string, string];
  description: string;
  image: string;
  gallery: { src: string; alt: string }[];
  guests: string;
  bed: string;
  size: string;
  feature: string;
  price: string;
  amenities: Amenity[];
  highlights: string[];
};

const baseAmenities: Amenity[] = [
  { icon: "AirVent", label: "Aire acondicionado" },
  { icon: "Fan", label: "Ventilador de techo" },
  { icon: "Tv", label: "Smart TV" },
  { icon: "ShowerHead", label: "Regadera de lluvia" },
  { icon: "Shirt", label: "Clóset abierto" },
  { icon: "BedDouble", label: "Cama King" },
];

export const rooms: Room[] = [
  {
    slug: "suite-kyma",
    name: "Suite Kyma",
    short: "Sala, barra y tina exenta junto a la regadera. Amplitud para parejas o familias.",
    heroSubtitle: "Amplitud, luz cálida y tina exenta",
    headline: ["Suite Kyma con", "sala y tina exenta"],
    description:
      "Nuestra suite más amplia reúne sala, barra y una tina exenta junto a la regadera de lluvia. Madera de parota, luz indirecta y espacio de sobra para descansar en pareja o en familia.",
    image: "/images/suite-master.jpg",
    gallery: [
      { src: "/images/suite-master.jpg", alt: "Suite Kyma con cama king, sala y tina exenta" },
      { src: "/images/bano.jpg", alt: "Baño con doble lavabo y regadera de cristal" },
    ],
    guests: "Hasta 4 huéspedes",
    bed: "Cama King",
    size: "TODO m²",
    feature: "Tina exenta",
    price: "TODO",
    amenities: [...baseAmenities, { icon: "Bath", label: "Tina exenta" }, { icon: "Droplets", label: "Doble lavabo" }],
    highlights: ["Sala independiente", "Barra con bancos", "Tina exenta", "Regadera de lluvia", "Luz cálida indirecta", "Muebles de parota"],
  },
  {
    slug: "habitacion-balcon",
    name: "Habitación Balcón",
    short: "Balcón privado con sillones de madera y luz natural todo el día.",
    heroSubtitle: "Balcón privado y luz natural",
    headline: ["Habitación Balcón", "con terraza privada"],
    description:
      "Un ventanal de piso a techo se abre a un balcón con sillones de madera. Cortinas de lino, cabecera de parota y la brisa de Playa del Carmen para empezar el día sin prisa.",
    image: "/images/habitacion-balcon.jpg",
    gallery: [
      { src: "/images/habitacion-balcon.jpg", alt: "Habitación con cama king y balcón con sillones de madera" },
      { src: "/images/bano.jpg", alt: "Baño con doble lavabo y regadera de cristal" },
    ],
    guests: "2 huéspedes",
    bed: "Cama King",
    size: "TODO m²",
    feature: "Balcón privado",
    price: "TODO",
    amenities: [...baseAmenities, { icon: "Sun", label: "Balcón privado" }],
    highlights: ["Balcón con sillones", "Ventanal de piso a techo", "Cortinas de lino", "Cabecera de parota", "Luz natural", "Ideal para parejas"],
  },
  {
    slug: "habitacion-jardin",
    name: "Habitación Jardín",
    short: "Ventanal hacia la vegetación y cortinas de lino para despertar sin prisa.",
    heroSubtitle: "Vista a la vegetación",
    headline: ["Habitación Jardín", "entre verde y calma"],
    description:
      "Una ventana amplia enmarca la vegetación y llena el cuarto de luz suave. Muros color arena, plantas y madera natural para una estancia tranquila.",
    image: "/images/habitacion-jardin.jpg",
    gallery: [
      { src: "/images/habitacion-jardin.jpg", alt: "Habitación con cama king y ventana hacia árboles" },
      { src: "/images/bano.jpg", alt: "Baño con doble lavabo y regadera de cristal" },
    ],
    guests: "2 huéspedes",
    bed: "Cama King",
    size: "TODO m²",
    feature: "Vista al jardín",
    price: "TODO",
    amenities: baseAmenities,
    highlights: ["Ventana a la vegetación", "Cortinas de lino", "Plantas naturales", "Cabecera de parota", "Ambiente silencioso", "Luz suave"],
  },
  {
    slug: "habitacion-familiar",
    name: "Habitación Familiar",
    short: "Espacio amplio, clóset abierto y rincón de lectura para viajar en familia.",
    heroSubtitle: "Espacio para toda la familia",
    headline: ["Habitación Familiar", "amplia y luminosa"],
    description:
      "Espacio generoso con clóset abierto, sillón de lectura y un ventanal hacia los árboles. Pensada para que cada miembro de la familia encuentre su rincón.",
    image: "/images/habitacion-familiar.jpg",
    gallery: [
      { src: "/images/habitacion-familiar.jpg", alt: "Habitación amplia con sillón, clóset abierto y cama king" },
      { src: "/images/bano.jpg", alt: "Baño con doble lavabo y regadera de cristal" },
    ],
    guests: "3–4 huéspedes",
    bed: "Cama King",
    size: "TODO m²",
    feature: "Rincón de lectura",
    price: "TODO",
    amenities: baseAmenities,
    highlights: ["Espacio amplio", "Sillón de lectura", "Clóset abierto", "Ventanal a los árboles", "Ideal para familias", "Muebles de parota"],
  },
  {
    slug: "habitacion-selva",
    name: "Habitación Selva",
    short: "Plantas, madera y un espacio cómodo: ideal para viajes de trabajo.",
    heroSubtitle: "Calma para trabajar y descansar",
    headline: ["Habitación Selva", "para viajes de trabajo"],
    description:
      "Monsteras, madera de parota y luz cálida crean un ambiente sereno para trabajar de día y descansar de noche, a unos pasos de la Av. 15.",
    image: "/images/habitacion-plantas.jpg",
    gallery: [
      { src: "/images/habitacion-plantas.jpg", alt: "Habitación con monsteras, cama king y espejo" },
      { src: "/images/bano.jpg", alt: "Baño con doble lavabo y regadera de cristal" },
    ],
    guests: "2 huéspedes",
    bed: "Cama King",
    size: "TODO m²",
    feature: "Ambiente tranquilo",
    price: "TODO",
    amenities: baseAmenities,
    highlights: ["Plantas naturales", "Ambiente sereno", "Ubicación práctica", "Cabecera de parota", "Luz cálida", "Ideal para negocios"],
  },
];

export const intro = {
  headline: ["Un refugio moderno", "con alma mexicana"],
  text: "En Kyma te recibimos como en casa: trato cercano, madera de parota, barro y ratán, luz cálida y la playa a unos pasos. Un hotel boutique pensado para descansar de verdad.",
  features: [`A ${site.beachMinutes} min de la playa`, "Familias, parejas y negocios", "Restaurante de cocina mexicana", "Rooftop con alberca"],
  gallery: [
    { src: "/images/habitacion-balcon.jpg", alt: "Habitación con balcón y cabecera de parota" },
    { src: "/images/restaurante.jpg", alt: "Restaurante con pérgola de madera y sillas de ratán" },
    { src: "/images/habitacion-jardin.jpg", alt: "Habitación con ventana hacia la vegetación" },
  ],
};

export const hotelAmenities: Amenity[] = [
  { icon: "AirVent", label: "Aire acondicionado" },
  { icon: "Fan", label: "Ventilador de techo" },
  { icon: "Tv", label: "Smart TV" },
  { icon: "ShowerHead", label: "Regadera de lluvia" },
  { icon: "Bath", label: "Tina exenta en suite" },
  { icon: "Droplets", label: "Doble lavabo" },
  { icon: "Shirt", label: "Clóset abierto" },
  { icon: "Sun", label: "Balcón en habitaciones selectas" },
];

export const restaurant = {
  headline: ["Sabores de México", "bajo la pérgola"],
  text: "Cocina mexicana de autor con ingredientes locales, servida entre mesas de madera, sillas de ratán y la luz que se filtra por los listones de la pérgola.",
  features: ["Cocina mexicana de autor", "Ingredientes locales", "Horario: TODO", "Abierto a visitantes: TODO"],
  gallery: [
    { src: "/images/restaurante.jpg", alt: "Restaurante con pérgola de listones de madera, palmeras y ventana en arco" },
    { src: "/images/restaurante-cancel.jpg", alt: "Restaurante con cancelería negra, mesas de madera y sillas de ratán" },
    { src: "/images/restaurante-2.jpg", alt: "Vista del restaurante con macetas de barro y palmeras" },
  ],
};

export const rooftop = {
  headline: ["Atardeceres", "desde el rooftop"],
  text: "Arriba, la ciudad se apaga despacio. Alberca en la azotea, palapa de carrizo con lámparas artesanales y una vista abierta para cerrar el día.",
  features: ["Alberca en azotea", "Palapa con lámparas artesanales", "Vista al atardecer", "Ideal para relajarse en pareja"],
  gallery: [
    { src: "/images/rooftop-atardecer.jpg", alt: "Rooftop al atardecer con apliques de luz sobre el pretil" },
    { src: "/images/rooftop-palapa.jpg", alt: "Palapa de carrizo con lámparas de fibra natural de noche" },
    { src: "/images/rooftop-alberca.jpg", alt: "Alberca en la azotea de noche" },
  ],
};

export const highlights = {
  audiences: {
    title: "Para quién es Kyma",
    items: ["Familias", "Parejas", "Viajes de negocios", "Escapadas de fin de semana", "Estancias largas (TODO)", "Grupos pequeños (TODO)"],
  },
  services: {
    title: "Servicios del hotel",
    items: ["Restaurante", "Rooftop con alberca", "Atención personalizada", "Recomendaciones locales", "Traslados (TODO)", "Estacionamiento (TODO)"],
  },
};

export const location = {
  nearby: ["Playa: TODO min caminando", "Quinta Avenida: TODO", "Aeropuerto de Cancún: TODO", "Cozumel ferry: TODO"],
};

export const reviews = { enabled: false, items: [] as { name: string; text: string }[] };
