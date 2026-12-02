export interface Strength {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const strengths: Strength[] = [
  {
    id: 'experiencia',
    title: 'Experiencia técnica',
    description:
      'Conocimiento práctico en reparación de hardware y software, aplicado con cuidado a cada equipo que llega al taller.',
    icon: 'Wrench',
  },
  {
    id: 'atencion',
    title: 'Atención personalizada',
    description:
      'Hablas directamente con el técnico que revisa tu celular. Sin intermediarios ni respuestas automáticas.',
    icon: 'UserRound',
  },
  {
    id: 'diagnostico',
    title: 'Diagnóstico profesional',
    description:
      'Revisamos el equipo antes de proponer una reparación para identificar la causa real del problema.',
    icon: 'ScanSearch',
  },
  {
    id: 'android',
    title: 'Especialistas en Android',
    description:
      'Reparación directa de equipos Android, además de configuración, respaldos y mantenimiento.',
    icon: 'LifeBuoy',
  },
  {
    id: 'apple',
    title: 'Respaldo Apple',
    description:
      'Para iPhone coordinamos con técnicos especializados aliados y te acompañamos durante todo el proceso.',
    icon: 'Handshake',
  },
  {
    id: 'soluciones',
    title: 'Soluciones prácticas',
    description:
      'Buscamos la opción más sensata para tu equipo y tu presupuesto, explicándote siempre las alternativas.',
    icon: 'ShieldCheck',
  },
];
