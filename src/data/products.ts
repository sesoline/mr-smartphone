import type { ImageMetadata } from 'astro';
import iphone15ProMax from '@/assets/images/iphone-15-pro-max.png';
import iphone8Plus from '@/assets/images/iphone-8-plus.png';
import galaxyA17 from '@/assets/images/galaxy-a17.png';

export interface ProductDetail {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  brand: string;
  model: string;
  /** Datos clave del equipo: capacidad, estado, batería, etc. */
  details: ProductDetail[];
  /** Etiquetas cortas bajo los datos (ej. "Entrega inmediata"). */
  highlights?: string[];
  /** Etiqueta sobre la foto (ej. "Nuevo"). */
  badge?: string;
  /** Precio como texto. Déjalo en null para mostrar "Precio por confirmar". */
  price: string | null;
  /** Fotografía real del equipo. */
  image: ImageMetadata;
  /** Encuadre de la foto dentro de la tarjeta cuadrada (CSS object-position). */
  imagePosition?: string;
  /** Indica que el producto es un ejemplo y no inventario real. */
  isExample: boolean;
  available: boolean;
}

/**
 * Inventario mostrado en la sección de equipos.
 * Deja el arreglo vacío para mostrar el estado "inventario en actualización".
 */
export const showProductsSection = true;

export const products: Product[] = [
  {
    id: 'iphone-15-pro-max',
    brand: 'iPhone',
    model: 'iPhone 15 Pro Max',
    details: [
      { label: 'Capacidad', value: '256 GB' },
      { label: 'Estado', value: '10 de 10' },
      { label: 'Batería', value: 'Gris 90% · Azul 92%' },
    ],
    highlights: ['Disponible en gris y azul'],
    price: null,
    image: iphone15ProMax,
    imagePosition: 'center 65%',
    isExample: false,
    available: true,
  },
  {
    id: 'iphone-8-plus',
    brand: 'iPhone',
    model: 'iPhone 8 Plus',
    details: [
      { label: 'Capacidad', value: '64 GB' },
      { label: 'Estado', value: '9 de 10' },
      { label: 'Batería', value: '100%' },
    ],
    price: null,
    image: iphone8Plus,
    imagePosition: 'center 40%',
    isExample: false,
    available: true,
  },
  {
    id: 'galaxy-a17',
    brand: 'Samsung',
    model: 'Galaxy A17',
    details: [
      { label: 'Capacidad', value: '128 GB' },
      { label: 'Estado', value: 'Nuevo' },
    ],
    highlights: ['Entrega inmediata', 'Opción de financiamiento'],
    badge: 'Nuevo',
    price: null,
    image: galaxyA17,
    imagePosition: 'center',
    isExample: false,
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
