export interface Testimonial {
  id: string;
  /** Título editorial de la reseña (opcional). */
  title?: string;
  /** Nombre o iniciales del cliente. */
  name: string;
  /** Texto de la reseña. */
  quote: string;
  /** Calificación de 1 a 5. Déjala en null si no hay reseña verificada. */
  rating: number | null;
  /** Muestra una etiqueta “Recomendado”. */
  recommended?: boolean;
  /** Muestra un icono de usuario en lugar de iniciales. */
  anonymous?: boolean;
  /** Marca los testimonios de ejemplo para no presentarlos como reales. */
  isPlaceholder: boolean;
}

/**
 * Reseñas reales compartidas por el negocio.
 * Los nombres se muestran como “Cliente” porque no se proporcionaron
 * nombres o iniciales autorizados.
 */
export const showTestimonialsSection = true;

export const testimonials: Testimonial[] = [
  {
    id: 'atencion-confianza',
    title: 'Buena atención y confianza',
    name: 'Cliente',
    quote:
      'Llevé mi celular porque estaba fallando y la verdad, muy buena atención. Me explicaron qué tenía, me dieron una solución y quedó funcionando súper bien. Se nota que saben lo que hacen. ¡Muy recomendados!',
    rating: 5,
    recommended: true,
    anonymous: true,
    isPlaceholder: false,
  },
  {
    id: 'reparacion-cumplimiento',
    title: 'Reparación y cumplimiento',
    name: 'Cliente',
    quote:
      'Tenía un problema con mi Samsung y ya estaba preocupado porque no me funcionaba bien y en otro lado me habían dicho que era mejor comprar un celular nuevo. Marlon lo revisó, el arreglo no salió caro y quedó funcionando ok. ¡Volvería sin pensarlo!',
    rating: 5,
    anonymous: true,
    isPlaceholder: false,
  },
  {
    id: 'carga-iphone',
    title: 'Soluciones cuando más se necesitan',
    name: 'Cliente',
    quote:
      'Se me había presentado un problema con la carga de mi iPhone y pensé que me tocaba comprar otro. Por fortuna encontré este servicio técnico. Salió muy barato y me atendieron muy bien, encontraron el problema y me dieron solución frente a mí, sin tener que dejar nada. ¡Buena atención y trabajo de calidad!',
    rating: 5,
    anonymous: true,
    isPlaceholder: false,
  },
  {
    id: 'tecnico-aliado',
    title: 'Confianza y buenos precios',
    name: 'Cliente',
    quote:
      'Llevé mi celular porque tenía un daño que necesitaba un equipo especializado para poder repararlo. Marlon me explicó la situación y me ayudó gestionando el arreglo con uno de sus técnicos aliados. Lo mejor fue que me salió mucho más económico que si hubiera ido directamente por mi cuenta. La verdad, se nota que busca ayudar al cliente y no simplemente cobrar por cobrar. ¡Mis próximos arreglos los hago con él, porque maneja muy buenos precios y es de confianza!',
    rating: 5,
    anonymous: true,
    isPlaceholder: false,
  },
];
