import { business } from '@/data/business';

/**
 * Construye un enlace de WhatsApp con mensaje prellenado.
 * Centraliza el número y el formato wa.me.
 */
export function whatsappUrl(message?: string): string {
  const phone = business.whatsapp.number.replace(/\D/g, '');
  const text = message ?? business.whatsappMessages.general;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

/** Mensaje contextual para un servicio concreto. */
export function whatsappServiceUrl(serviceTitle: string): string {
  return whatsappUrl(
    `Hola, necesito ayuda con el servicio de ${serviceTitle.toLowerCase()} para mi celular. ¿Me pueden dar más información?`,
  );
}

/** Mensaje contextual para un consejo técnico. */
export function whatsappTipUrl(tipTitle: string): string {
  return whatsappUrl(
    `Hola, tengo un problema con mi celular: ${tipTitle.toLowerCase()}. ¿Me pueden ayudar con un diagnóstico?`,
  );
}

/** Mensaje contextual para un equipo en venta. */
export function whatsappProductUrl(productName: string): string {
  return whatsappUrl(
    `Hola, quisiera consultar la disponibilidad del ${productName}.`,
  );
}
