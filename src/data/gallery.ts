import type { ImageMetadata } from 'astro';
import tallerReparacion from '@/assets/images/taller-reparacion.png';
import mesaReparacion from '@/assets/images/mesa-reparacion.png';
import localTaller from '@/assets/images/local-taller.png';

export interface GalleryItem {
  id: string;
  image: ImageMetadata;
  title: string;
  alt: string;
  /** Clases de recorte para la composición de la galería. */
  positionClass: string;
}

/**
 * Fotografías del taller.
 * Reemplaza los archivos en src/assets/images y actualiza este arreglo.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: 'herramientas',
    image: tallerReparacion,
    title: 'Herramientas de precisión',
    alt: 'Herramientas de microelectrónica y un celular abierto sobre la mesa de trabajo',
    positionClass: 'object-center',
  },
  {
    id: 'espacio',
    image: localTaller,
    title: 'Espacio de trabajo',
    alt: 'Estantería con accesorios y mesa de reparación del taller',
    positionClass: 'object-bottom',
  },
  {
    id: 'mesa',
    image: mesaReparacion,
    title: 'Equipos en revisión',
    alt: 'Varios celulares y una batería sobre la mesa de trabajo del taller',
    positionClass: 'object-center',
  },
];
