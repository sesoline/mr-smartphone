export interface NavItem {
  label: string;
  href: string;
  /** Icono que reemplaza al texto en las pestañas móviles (el texto queda para lectores de pantalla). */
  mobileIcon?: string;
}

/** Cada enlace abre su propia página; Equipos y Accesorios viven en Inicio. */
export const navItems: NavItem[] = [
  { label: 'Inicio', href: '/', mobileIcon: 'House' },
  { label: 'Servicios', href: '/servicios/' },
  { label: 'Nosotros', href: '/nosotros/' },
  { label: 'Consejos', href: '/consejos/' },
  { label: 'Ubicación', href: '/ubicacion/' },
];

/** Normaliza una ruta para compararla (sin barra final). */
export function normalizePath(pathname: string): string {
  return pathname.replace(/\/+$/, '') || '/';
}
