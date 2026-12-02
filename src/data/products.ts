import type { ImageMetadata } from 'astro';

export interface Product {
  id: string;
  brand: string;
  model: string;
  description: string;
  /** Precio como texto. Déjalo en null para mostrar "Consultar precio". */
  price: string | null;
  /** Fotografía real del equipo. Si es null se muestra un marcador limpio. */
  image: ImageMetadata | null;
  /** Indica que el producto es un ejemplo y no inventario real. */
  isExample: boolean;
  available: boolean;
}

/**
 * ⚠️ PRODUCTOS DE EJEMPLO
 * Reemplaza estos elementos con tu inventario real o deja el arreglo
 * vacío para mostrar el estado "inventario en actualización".
 */
export const showProductsSection = true;

export const products: Product[] = [
  {
    id: 'ejemplo-android',
    brand: 'Android',
    model: 'Gama media',
    description:
      'Equipo de ejemplo. Reemplaza este texto con el modelo, almacenamiento y estado real del celular.',
    price: null,
    image: null,
    isExample: true,
    available: true,
  },
  {
    id: 'ejemplo-iphone',
    brand: 'iPhone',
    model: 'Modelo por confirmar',
    description:
      'Equipo de ejemplo. Agrega la capacidad, la condición de la batería y los accesorios incluidos.',
    price: null,
    image: null,
    isExample: true,
    available: true,
  },
  {
    id: 'ejemplo-gama-alta',
    brand: 'Android',
    model: 'Gama alta',
    description:
      'Equipo de ejemplo. La disponibilidad cambia con frecuencia: confírmala siempre por WhatsApp.',
    price: null,
    image: null,
    isExample: true,
    available: true,
  },
];

/** Marcas que el negocio atiende y comercializa. Se muestran como texto. */
export const brands = ['Samsung', 'Xiaomi', 'Motorola', 'realme', 'Google'];

/** Categorías de accesorios disponibles. */
export const accessories = [
  { title: 'Forros y carcasas', icon: 'Smartphone' },
  { title: 'Cargadores y cables', icon: 'Plug' },
  { title: 'Audio', icon: 'Headset' },
  { title: 'Protección de pantalla', icon: 'ShieldCheck' },
];

/** Beneficios confirmados por el negocio para la financiación de iPhone. */
export const financingHighlights = ['36 meses', 'Sin codeudor', 'Aprobación inmediata'];

/** Sellos comerciales confirmados por el negocio. */
export const salesPromises = [
  { title: 'Garantía en todos los equipos', icon: 'ShieldCheck' },
  { title: 'Accesorios originales', icon: 'BadgeCheck' },
  { title: 'Calidad garantizada', icon: 'Sparkles' },
  { title: 'Servicio rápido', icon: 'Zap' },
];
