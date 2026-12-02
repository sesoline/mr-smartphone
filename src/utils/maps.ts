import { business } from '@/data/business';

/**
 * Enlaces de mapas construidos a partir de la configuración.
 * Si aún no hay dirección ni coordenadas, devuelven null para que
 * la interfaz muestre un estado alternativo (nunca una ubicación falsa).
 */

function hasCoordinates(): boolean {
  return business.coordinates.lat !== null && business.coordinates.lng !== null;
}

export function getCoordinatesQuery(): string | null {
  if (hasCoordinates()) {
    return `${business.coordinates.lat},${business.coordinates.lng}`;
  }
  if (business.mapsDestination.trim()) {
    return business.mapsDestination.trim();
  }
  return null;
}

/** Enlace de navegación paso a paso en Google Maps. */
export function getGoogleMapsDirectionsUrl(): string | null {
  const query = getCoordinatesQuery();
  if (!query) return null;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}

/** Enlace para abrir el punto en Google Maps. */
export function getGoogleMapsPlaceUrl(): string | null {
  const query = getCoordinatesQuery();
  if (!query) return null;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** URL del iframe embebido (no requiere API key). */
export function getGoogleMapsEmbedUrl(): string | null {
  const query = getCoordinatesQuery();
  if (!query) return null;
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=16&hl=es&output=embed`;
}

/** Enlace de navegación en Waze. */
export function getWazeUrl(): string | null {
  const query = getCoordinatesQuery();
  if (!query) return null;
  return `https://www.waze.com/ul?q=${encodeURIComponent(query)}&navigate=yes`;
}

/** Dirección legible en una sola línea. */
export function getFullAddress(): string {
  const { street, city, region, country } = business.address;
  return [street, city, region, country].filter(Boolean).join(', ');
}
