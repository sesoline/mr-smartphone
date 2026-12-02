export type ServiceBadge = 'Android' | 'iPhone' | 'Android e iPhone';

export interface Service {
  id: string;
  title: string;
  description: string;
  /** Nombre del icono definido en components/ui/Icon.astro */
  icon: string;
  badge: ServiceBadge;
}

export const services: Service[] = [
  {
    id: 'pantalla',
    title: 'Cambio de pantalla',
    description:
      'Reemplazo de pantallas y vidrios dañados, con revisión del táctil y de la respuesta del equipo.',
    icon: 'Smartphone',
    badge: 'Android e iPhone',
  },
  {
    id: 'bateria',
    title: 'Cambio de batería',
    description:
      'Baterías que no retienen carga o presentan hinchazón. Verificamos el consumo antes de reemplazar.',
    icon: 'BatteryCharging',
    badge: 'Android e iPhone',
  },
  {
    id: 'puerto-carga',
    title: 'Puerto de carga',
    description:
      'Limpieza y reemplazo del puerto cuando el celular no carga o el cable queda suelto.',
    icon: 'Plug',
    badge: 'Android e iPhone',
  },
  {
    id: 'electronica',
    title: 'Reparación electrónica',
    description:
      'Diagnóstico y reparación de placa, circuitos y componentes a nivel de microelectrónica.',
    icon: 'CircuitBoard',
    badge: 'Android',
  },
  {
    id: 'software',
    title: 'Soluciones de software',
    description:
      'Errores del sistema, bloqueos, actualizaciones y configuración para recuperar el rendimiento.',
    icon: 'Terminal',
    badge: 'Android e iPhone',
  },
  {
    id: 'diagnostico',
    title: 'Diagnóstico general',
    description:
      'Revisión completa del equipo para identificar la falla real antes de autorizar cualquier trabajo.',
    icon: 'ScanSearch',
    badge: 'Android e iPhone',
  },
  {
    id: 'android',
    title: 'Soporte Android',
    description:
      'Acompañamiento técnico, configuración, respaldos y solución de problemas en equipos Android.',
    icon: 'LifeBuoy',
    badge: 'Android',
  },
  {
    id: 'apple',
    title: 'Asistencia iPhone',
    description:
      'Coordinamos la revisión de equipos Apple con técnicos especializados aliados y te acompañamos en el proceso.',
    icon: 'Handshake',
    badge: 'iPhone',
  },
];
