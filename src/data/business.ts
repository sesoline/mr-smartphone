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
    'Reparación de celulares Android, cambio de pantalla y batería, diagnóstico técnico y soporte para iPhone con especialistas aliados.',

  /** Dominio final. Debe coincidir con `site` en astro.config.mjs. */
  url: 'https://mrsmartphone.example',

  locale: 'es_CO',
  currency: 'COP',

  /**
   * WhatsApp principal.
   * - `number`: solo dígitos, con código de país y SIN signos ni espacios.
   *   Ejemplo Colombia: 573001234567
   * - `display`: como se muestra en pantalla.
   */
  whatsapp: {
    number: '573000000000',
    display: '+57 300 000 0000',
    isPlaceholder: true,
  },

  /** Correo de contacto (opcional). Déjalo vacío si no aplica. */
  email: '',

  /** Dirección física. */
  address: {
    street: 'Dirección por confirmar',
    city: 'Ciudad por confirmar',
    region: '',
    country: 'Colombia',
    isPlaceholder: true,
  },

  /**
   * Coordenadas exactas para el mapa y las rutas.
   * Ejemplo: { lat: 4.7110, lng: -74.0721 }
   * Déjalas en null mientras no tengas la ubicación real.
   */
  coordinates: {
    lat: null as number | null,
    lng: null as number | null,
  },

  /**
   * Dirección escrita que se usa para "Cómo llegar" cuando aún
   * no hay coordenadas. Ej: 'Cra. 10 # 20-30, Bogotá'.
   */
  mapsDestination: '',

  /** Horarios de atención. */
  hours: [
    { days: 'Lunes a sábado', hours: 'Horario por confirmar' },
  ],

  /** Redes sociales. Deja el valor vacío para ocultar el enlace. */
  social: {
    instagram: '',
    facebook: '',
    tiktok: '',
  },

  /** Zona de atención (opcional, se muestra como dato de confianza). */
  serviceArea: 'Atención local y asesoría por WhatsApp',

  /** Metadatos SEO. */
  seo: {
    title: 'MR SmartPhone | Reparación de celulares Android y iPhone',
    description:
      'Reparación de celulares Android, cambio de pantalla y batería, diagnóstico y soporte iPhone con especialistas aliados. Escríbenos por WhatsApp.',
    ogImage: '/og-image.jpg',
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
