export interface Testimonial {
  id: string;
  /** Nombre o iniciales del cliente. */
  name: string;
  /** Texto del testimonio. */
  quote: string;
  /** Calificación de 1 a 5. Déjala en null si no hay reseña verificada. */
  rating: number | null;
  /** Marca los testimonios de ejemplo para no presentarlos como reales. */
  isPlaceholder: boolean;
}

/**
 * ⚠️ TESTIMONIOS DE EJEMPLO
 * No inventes reseñas. Cuando tengas testimonios reales (con autorización
 * del cliente), reemplaza el texto y cambia `isPlaceholder` a false.
 * Si el arreglo está vacío, la sección se oculta automáticamente.
 */
export const showTestimonialsSection = true;

export const testimonials: Testimonial[] = [
  {
    id: 'ejemplo-1',
    name: 'Cliente ejemplo',
    quote:
      'Espacio reservado para un testimonio real. Aquí aparecerá la experiencia del cliente con el diagnóstico y la reparación de su equipo.',
    rating: null,
    isPlaceholder: true,
  },
  {
    id: 'ejemplo-2',
    name: 'Cliente ejemplo',
    quote:
      'Espacio reservado para un testimonio real. Puedes incluir el nombre o las iniciales del cliente y una breve descripción de su caso.',
    rating: null,
    isPlaceholder: true,
  },
  {
    id: 'ejemplo-3',
    name: 'Cliente ejemplo',
    quote:
      'Espacio reservado para un testimonio real. Reemplaza este texto cuando tengas la autorización del cliente para publicarlo.',
    rating: null,
    isPlaceholder: true,
  },
];
