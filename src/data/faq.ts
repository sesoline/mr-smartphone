export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: '¿Qué marcas de celulares reparan?',
    answer:
      'Trabajamos principalmente con equipos Android de las marcas más comunes y damos asistencia para iPhone mediante técnicos especializados aliados. Escríbenos con el modelo exacto y te confirmamos si podemos atenderlo.',
  },
  {
    question: '¿Cuánto tarda una reparación?',
    answer:
      'Depende del diagnóstico y de la disponibilidad de repuestos. Antes de intervenir el equipo te informamos el tiempo estimado y las opciones disponibles, para que decidas con calma.',
  },
  {
    question: '¿Reparan iPhones?',
    answer:
      'Sí. La asistencia para iPhone se coordina con técnicos especializados en dispositivos Apple. Nosotros te orientamos, gestionamos la revisión y te acompañamos durante todo el proceso.',
  },
  {
    question: '¿Puedo solicitar un diagnóstico?',
    answer:
      'Claro. Escríbenos por WhatsApp con el modelo y los síntomas del equipo. Te damos una orientación inicial y, si hace falta, coordinamos una revisión presencial para confirmar la falla.',
  },
  {
    question: '¿Venden celulares?',
    answer:
      'Sí, cuando hay disponibilidad. En la sección de equipos mostramos una referencia de lo que puede haber en inventario; confirma siempre el stock y las características por WhatsApp.',
  },
  {
    question: '¿Cómo puedo pedir una cotización?',
    answer:
      'Envíanos por WhatsApp el modelo del celular, una descripción del problema y, si es posible, fotos del equipo. Con esa información te damos una orientación y coordinamos la revisión.',
  },
  {
    question: '¿Los repuestos tienen garantía?',
    answer:
      'Las condiciones de garantía dependen del tipo de repuesto y del trabajo realizado. Te las informamos por escrito antes de autorizar la reparación, sin letra pequeña.',
  },
  {
    question: '¿Qué debo hacer si mi celular se mojó?',
    answer:
      'Apágalo si es seguro hacerlo, no lo conectes al cargador, no uses calor ni lo pongas en arroz, y llévalo a revisión lo antes posible. En la sección de consejos encontrarás una guía más detallada.',
  },
];
