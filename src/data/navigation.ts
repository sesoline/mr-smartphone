export interface NavItem {
  label: string;
  href: string;
}

/** Cada enlace abre su propia página; Equipos y Accesorios viven en Inicio. */
export const navItems: NavItem[] = [
  { label: 'Inicio', href: '/' },
  { label: 'Servicios', href: '/servicios' },
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'Consejos', href: '/consejos' },
  { label: 'Ubicación', href: '/ubicacion' },
];

/** Normaliza una ruta para compararla (sin barra final). */
export function normalizePath(pathname: string): string {
  return pathname.replace(/\/+$/, '') || '/';
}
