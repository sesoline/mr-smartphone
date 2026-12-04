/**
 * ============================================================
 *  CONFIGURACIÓN CENTRAL DEL NEGOCIO
 * ============================================================
 *  Este es el ÚNICO archivo donde debes cambiar el nombre,
 *  WhatsApp, dirección, horarios, redes y datos del negocio.
 *
 *  ⚠️ Los valores marcados como `isPlaceholder: true` son
 *  provisionales. Reemplázalos antes de publicar el sitio.
 * ============================================================
 */

export const business = {
  /** Nombre comercial que aparece en el sitio. */
  name: 'MR SmartPhone',

  /** Eslogan tomado del logo. */
  tagline: 'Tecnología a tu alcance',

  /** Descripción corta usada en SEO y en el footer. */
  description:
    'Reparación de celulares Android en Bucaramanga: cambio de pantalla, batería, diagnóstico técnico y soporte para iPhone con especialistas aliados.',

  /** Dominio final. Debe coincidir con `site` en astro.config.mjs. */
  url: 'https://mr-smartphone.uk',

  locale: 'es_CO',
  currency: 'COP',

  /**
   * WhatsApp principal.
   * - `number`: solo dígitos, con código de país y SIN signos ni espacios.
   *   Ejemplo Colombia: 573001234567
   * - `display`: como se muestra en pantalla.
   */
  whatsapp: {
    number: '573204571816',
    display: '+57 320 457 1816',
    isPlaceholder: false,
  },

  /** Correo de contacto (opcional). Déjalo vacío si no aplica. */
  email: 'rojazmarlon11@gmail.com',

  /** Dirección física. */
  address: {
    street: 'Cra. 10 #28-28',
    city: 'Bucaramanga',
    region: 'Santander',
    country: 'Colombia',
    isPlaceholder: false,
  },

  /**
   * Coordenadas exactas para el mapa y las rutas.
   * Ejemplo: { lat: 4.7110, lng: -74.0721 }
   * Déjalas en null mientras no tengas la ubicación real.
   */
  coordinates: {
    lat: 7.121322 as number | null,
    lng: -73.132471 as number | null,
  },

  /**
   * Dirección escrita que se usa para "Cómo llegar" cuando aún
   * no hay coordenadas. Ej: 'Cra. 10 # 20-30, Bogotá'.
   */
  mapsDestination: 'Cra 10 #28-28, Bucaramanga, Santander, Colombia',

  /** Horarios de atención. */
  hours: [
    {
      days: 'Lunes a sábado',
      slots: ['8:00 a. m. – 12:00 p. m.', '2:00 p. m. – 7:00 p. m.'],
    },
  ],

  /**
   * Horario en formato para Google (datos estructurados). Mantenerlo
   * igual al de `hours`: días en inglés, horas en formato 24 h.
   */
  openingHoursSpec: [
    {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '08:00',
      closes: '12:00',
    },
    {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '14:00',
      closes: '19:00',
    },
  ],

  /** Redes sociales. Deja el valor vacío para ocultar el enlace. */
  social: {
    instagram: 'https://www.instagram.com/mr_smartphone_1/',
    facebook: 'https://www.facebook.com/profile.php?id=100083835849367',
    tiktok: 'https://www.tiktok.com/@servicio.tcnico.mr',
  },

  /** Nombres visibles de las redes sociales. */
  socialHandles: {
    instagram: '@mr_smartphone_1',
    facebook: 'Facebook',
    tiktok: 'TikTok',
  },

  /** Zona de atención (opcional, se muestra como dato de confianza). */
  serviceArea: 'Atención local y asesoría por WhatsApp',

  /** Metadatos SEO. */
  seo: {
    title: 'MR SmartPhone | Reparación de celulares en Bucaramanga',
    description:
      'Reparación de celulares en Bucaramanga: pantallas, baterías y diagnóstico. Venta de celulares, accesorios y financiación de iPhone. Escríbenos por WhatsApp.',
    ogImage: '/og-tienda.jpg',
    ogImageAlt: 'Mesa de trabajo con herramientas de reparación de celulares y el logo de MR SmartPhone',
  },

  /**
   * Mensajes de WhatsApp por contexto.
   * Evita escribir el número o los mensajes dentro de los componentes.
   */
  whatsappMessages: {
    general:
      'Hola, vi su página web y quisiera obtener información sobre sus servicios.',
    repair:
      'Hola, necesito ayuda con la reparación de mi celular.',
    diagnosis:
      'Hola, quisiera solicitar un diagnóstico para mi celular.',
    device:
      'Hola, quisiera conocer los celulares disponibles.',
    financing:
      'Hola, quisiera información sobre la financiación de iPhone.',
    accessories:
      'Hola, quisiera conocer los accesorios disponibles.',
    location:
      'Hola, quisiera conocer los horarios de atención y la ubicación.',
    apple:
      'Hola, necesito asistencia para un iPhone. ¿Me pueden orientar?',
  },
} as const;

export type Business = typeof business;

/** Devuelve el nombre del negocio listo para mostrar. */
export const businessName = business.name;

/** Año actual para el copyright del footer. */
export const currentYear = new Date().getFullYear();
