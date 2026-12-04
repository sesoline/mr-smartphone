# MR SmartPhone — Sitio web

Landing page de una sola página para un taller local de reparación de celulares. Está construida con **Astro**, **TypeScript**, **Tailwind CSS** y **Lucide**, y se genera como sitio **100 % estático** para desplegarse en **Cloudflare Pages**.

El objetivo principal del sitio es convertir visitas en conversaciones de WhatsApp, con un diseño limpio, profesional y mobile-first.

---

## 1. Requisitos

- **Node.js 22.12 o superior** (recomendado: 22.22.1+ para evitar advertencias de `engine` del generador de sitemap).
- **npm 10 o superior**.
- No requiere backend, base de datos ni variables de entorno.

```bash
cd MRsmartphone
npm install
npm run dev
```

El sitio queda disponible en `http://localhost:4321`.

### Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga en caliente. |
| `npm run build` | Genera el sitio estático en `dist/`. |
| `npm run preview` | Sirve localmente el resultado de producción. |
| `npm run check` | Verifica tipos y errores de Astro/TypeScript. |
| `node scripts/generate-assets.mjs` | Regenera favicon PNG, apple-touch-icon y la imagen Open Graph. |

---

## 2. Estructura del proyecto

```text
MRsmartphone/
├── public/
│   ├── favicon.svg              # Símbolo de la marca
│   ├── favicon-32x32.png        # Generado con scripts/generate-assets.mjs
│   ├── apple-touch-icon.png     # Generado con scripts/generate-assets.mjs
│   ├── og-tienda.jpg            # Imagen para compartir en redes (1200×630)
│   ├── robots.txt               # Incluye el dominio (pendiente de actualizar)
│   ├── site.webmanifest
│   └── _headers                 # Cabeceras de caché y seguridad para Cloudflare
├── scripts/
│   └── generate-assets.mjs      # Favicon, apple-touch-icon y Open Graph
├── src/
│   ├── assets/images/           # Fotografías optimizadas por Astro
│   ├── components/
│   │   ├── ui/                  # Icon, Logo, WhatsAppIcon, SectionHeading
│   │   ├── Navbar.astro
│   │   ├── Hero.astro
│   │   ├── FeatureRow.astro
│   │   ├── Services.astro
│   │   ├── RepairTips.astro
│   │   ├── Products.astro
│   │   ├── WhyChooseUs.astro
│   │   ├── Gallery.astro
│   │   ├── Testimonials.astro
│   │   ├── Location.astro
│   │   ├── FAQ.astro
│   │   ├── WhatsAppFloat.astro
│   │   └── Footer.astro
│   ├── data/
│   │   ├── business.ts          # ⚠️ Configuración central del negocio
│   │   ├── services.ts
│   │   ├── repairTips.ts
│   │   ├── products.ts
│   │   ├── testimonials.ts
│   │   ├── faq.ts
│   │   ├── whyChooseUs.ts
│   │   └── gallery.ts
│   ├── layouts/MainLayout.astro # SEO, Open Graph, JSON-LD, estructura base
│   ├── pages/
│   │   ├── index.astro
│   │   └── 404.astro
│   ├── styles/global.css        # Tokens, tipografía y componentes del sistema
│   └── utils/
│       ├── whatsapp.ts          # Enlaces wa.me con mensajes contextuales
│       └── maps.ts              # Enlaces de Google Maps y Waze
├── astro.config.mjs             # Dominio del sitio + sitemap
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```

---

## 3. Configuración del negocio

Todo lo relacionado con el negocio vive en **`src/data/business.ts`**. No escribas el número de WhatsApp, la dirección ni los horarios dentro de los componentes.

| Campo | Qué controla |
|---|---|
| `name` | Nombre comercial en el logo, footer y datos estructurados. |
| `tagline` | Eslogan bajo el logo. |
| `description` | Descripción usada en SEO y footer. |
| `url` | URL canónica del negocio. Debe coincidir con `site` en `astro.config.mjs`. |
| `whatsapp.number` | Número en formato internacional, **solo dígitos** (ej. `573001234567`). |
| `whatsapp.display` | Número como se muestra en pantalla (ej. `+57 300 123 4567`). |
| `whatsapp.isPlaceholder` | `true` mientras el número sea provisional. |
| `address` | Calle, ciudad, región y país. |
| `address.isPlaceholder` | `true` mientras la dirección sea provisional. |
| `coordinates` | Latitud y longitud para el mapa y las rutas. |
| `mapsDestination` | Dirección escrita para Google Maps cuando no hay coordenadas. |
| `hours` | Días y horario de atención. |
| `social` | Instagram, Facebook y TikTok. Si están vacíos, no se muestran. |
| `socialHandles` | Nombres visibles de las redes (por ejemplo, `@mr_smartphone_1`). |
| `seo` | Título, descripción e imagen para buscadores y redes. |
| `whatsappMessages` | Mensajes prellenados por contexto (general, reparación, equipos, ubicación, etc.). |

### Datos ya configurados

- **WhatsApp:** `+57 320 457 1816` (`573204571816`).
- **Dirección:** Cra 10 #28-28, Bucaramanga, Santander, Colombia.
- **Coordenadas:** `7.121322, -73.132471`.
- **Horario:** lunes a sábado, 8:00 a. m. – 12:00 p. m. y 2:00 p. m. – 7:00 p. m.
- **Correo:** `rojazmarlon11@gmail.com`.
- **Instagram:** [@mr_smartphone_1](https://www.instagram.com/mr_smartphone_1/).
- **Facebook:** [MR SmartPhone](https://www.facebook.com/profile.php?id=100083835849367).
- **TikTok:** [@servicio.tcnico.mr](https://www.tiktok.com/@servicio.tcnico.mr).

### Datos pendientes

1. **Dominio final:** `https://mr-smartphone.uk` está configurado en `astro.config.mjs` y `business.ts`. El sitio es indexable: `robots.txt` permite el rastreo e incluye el sitemap, y `_headers` ya no envía `X-Robots-Tag`.
2. **Días y festivos:** confirmar si el horario aplica de lunes a sábado y si hay atención dominical o en festivos.
3. **Productos:** las tarjetas de equipos siguen siendo ejemplos; los testimonios ya son reseñas reales.
4. **Fotografías reales del taller:** recomendado reemplazar las imágenes actuales.

Las banderas `isPlaceholder` de WhatsApp y dirección ya están en `false`; por eso el JSON-LD publica `telephone`, `address`, `geo` y `hasMap`. Si cambias el número o la dirección, actualiza también esas banderas.

### Mapa y botones de navegación

- Si hay `coordinates`, “Cómo llegar” abre Google Maps con navegación paso a paso, y se habilita Waze.
- Si no hay coordenadas pero sí `mapsDestination`, se usa esa dirección.
- Si no hay ninguno de los dos, se muestra un panel elegante con un CTA de WhatsApp para solicitar la ubicación. **Nunca se muestra una ubicación inventada.**

### Horarios

Edita el arreglo `hours`:

```ts
hours: [
  {
    days: 'Lunes a viernes',
    slots: ['9:00 a. m. – 6:00 p. m.'],
  },
  {
    days: 'Sábado',
    slots: ['9:00 a. m. – 1:00 p. m.'],
  },
],
```

---

## 4. WhatsApp

- Toda la lógica está en `src/utils/whatsapp.ts`.
- El número se toma de `business.whatsapp.number` y se usa el formato `https://wa.me/<numero>?text=<mensaje>`.
- El mensaje se codifica con `encodeURIComponent`.
- Cada sección usa un mensaje contextual:
  - Servicios: incluye el nombre del servicio.
  - Consejos: incluye el problema descrito.
  - Equipos: incluye el equipo consultado.
  - Ubicación / FAQ / navbar / botón flotante: mensajes generales.
- Para cambiar los textos, edita `business.whatsappMessages`.

Para probar un enlace, abre el botón flotante o cualquier CTA y verifica que WhatsApp muestre el mensaje correcto.

---

## 5. Contenido editable

### Orden de las secciones

El orden de la página se define en `src/pages/index.astro`. Los fondos alternan entre `bg-white` y `bg-surface`; si mueves una sección, revisa su clase de fondo para no dejar dos secciones seguidas con el mismo color. El orden del menú se edita en `navItems`, dentro de `Navbar.astro` y `Footer.astro`.

### Servicios — `src/data/services.ts`

Cada servicio tiene `title`, `description`, `icon` y `badge` (`Android`, `iPhone` o `Android e iPhone`). Los iconos disponibles están en `src/components/ui/Icon.astro`.

### Consejos técnicos — `src/data/repairTips.ts`

Cada consejo incluye:

```ts
{
  id: 'mojado',
  title: 'Tu celular se mojó',
  icon: 'Droplets',
  summary: '...',
  do: ['...', '...'],
  avoid: ['...', '...'],
  note: '...', // opcional
}
```

Los consejos están redactados con criterio de seguridad: no se recomienda arroz, calor, cargadores dudosos ni abrir el equipo sin herramientas.

### Equipos, accesorios y financiación — `src/data/products.ts`

La sección de ventas contiene dos bloques: **Equipos disponibles** y **Accesorios**.

- `showProductsSection` permite ocultar toda la sección (`false`) sin tocar `index.astro`.
- Si el arreglo `products` queda vacío, se muestra un estado alternativo con CTA de WhatsApp.
- `isExample: true` agrega la etiqueta “Ejemplo”. Cámbialo a `false` solo con inventario real.
- `price: null` muestra “Precio por confirmar”.
- `brands` contiene las marcas que se muestran como texto: Samsung, Xiaomi, Motorola, realme y Google.
- `financingHighlights` contiene los sellos de financiación: 36 meses, sin codeudor y aprobación inmediata.
- `salesPromises` contiene los sellos comerciales: garantía, accesorios originales, calidad y servicio rápido.
- `accessories` contiene las categorías del bloque de accesorios.
- Los mensajes de WhatsApp de financiación y accesorios están en `business.whatsappMessages` (`financing` y `accessories`).
- Para usar una foto real:

```ts
import miFoto from '@/assets/images/mi-celular.png';

{
  // ...
  image: miFoto,
  isExample: false,
}
```

Mantén `available: false` si el equipo ya no está en stock o elimina el objeto.

### Testimonios — `src/data/testimonials.ts`

- `showTestimonialsSection` permite ocultar la sección.
- Contiene las **4 reseñas reales** proporcionadas por el negocio.
- Los nombres visibles son ilustrativos (dos hombres y dos mujeres) y se asignaron a solicitud del negocio. Reemplázalos por nombres reales autorizados cuando los tengas.
- `title` es el título editorial de la reseña.
- `recommended: true` muestra la etiqueta “Recomendado”.
- `anonymous: true` muestra un icono de usuario en lugar de iniciales.
- `rating` acepta un número de 1 a 5 o `null` para no mostrar estrellas.
- Se corrigieron errores ortográficos menores sin cambiar el sentido de las reseñas.
- Publica testimonios solo con autorización del cliente.

### FAQ — `src/data/faq.ts`

Preguntas y respuestas del acordeón. El contenido también se publica como datos estructurados `FAQPage`.

### “Por qué elegirnos” — `src/data/whyChooseUs.ts`

Fortalezas del negocio. No se inventaron certificaciones, premios ni años de experiencia.

### Galería — `src/data/gallery.ts`

Cada elemento importa una imagen de `src/assets/images` y define `alt`, título y una clase de recorte (`object-center`, `object-bottom`, etc.).

---

## 6. Imágenes

Las fotografías están en `src/assets/images/`. Astro las convierte a WebP, genera versiones responsive y las sirve con `srcset`/`sizes`.

Archivos actuales:

| Archivo | Uso |
|---|---|
| `taller-reparacion.png` | Hero y galería. |
| `mesa-reparacion.png` | Galería (equipos en revisión). |
| `local-taller.png` | Sección “Nosotros” y galería. |

Para reemplazarlas:

1. Copia la nueva imagen a `src/assets/images/` con un nombre sin espacios.
2. Actualiza el `import` en `Hero.astro`, `WhyChooseUs.astro` o `gallery.ts`.
3. Ajusta `widths`, `sizes`, `alt` y la posición (`object-cover`, `object-bottom`, etc.) si cambia la composición.

> Las fotografías actuales se mantienen. La sección “Nosotros” y la galería recortan la parte superior de la imagen para evitar que el aviso “Tecnología Móvil” genere confusión con la marca. Si más adelante reemplazas las fotos, ajusta el recorte.

### Favicon e imagen para compartir

- El logo vectorial está en `public/favicon.svg`.
- La imagen Open Graph (`public/og-tienda.jpg`) usa la foto del mostrador y el logo. Si la cambias, usa un nombre de archivo nuevo: WhatsApp y Facebook guardan en caché la imagen por su URL.
- Después de cambiar el logo o la foto principal:

```bash
node scripts/generate-assets.mjs
```

### Logo y marca

- El logo se renderiza en `src/components/ui/Logo.astro` con las dos barras diagonales.
- Variantes disponibles: `theme="dark"`, `theme="light"` y `theme="mono"`; `size="sm"`, `"md"` o `"lg"`.
- Los colores y el degradado están en `src/styles/global.css` (`@theme` y `--gradient-brand`).
- Si tienes el logo oficial en SVG, puedes reemplazar el símbolo y el wordmark dentro de `Logo.astro`.

---

## 7. SEO y datos estructurados

Implementado:

- HTML semántico y jerarquía de encabezados (`h1` único).
- Título y descripción en español.
- URL canónica.
- Open Graph y Twitter Card.
- Favicon, apple-touch-icon y manifest.
- `sitemap-index.xml` generado por `@astrojs/sitemap`.
- `robots.txt`.
- JSON-LD `LocalBusiness` y `FAQPage`.
- Textos alternativos en todas las imágenes.
- Lazy loading fuera de la primera pantalla.

### Antes de publicar, cambia el dominio en:

1. `astro.config.mjs` → `site`.
2. `src/data/business.ts` → `url`.
3. `public/robots.txt` → línea `Sitemap`.

### Datos estructurados responsables

El JSON-LD ya incluye teléfono, dirección, coordenadas, correo, área de servicio y `sameAs` con Instagram, Facebook y TikTok. Si vuelves a marcar los datos como `isPlaceholder: true`, se omiten automáticamente. No se publican reseñas ni calificaciones inventadas.

Para mejorar la visibilidad local, después de publicar puedes crear/verificar el perfil en **Google Business Profile** y enviar el sitemap en **Google Search Console**.

---

## 8. Despliegue en Cloudflare Pages

El proyecto es estático: **no necesita adaptador de Cloudflare**.

### Opción A — Panel de Cloudflare (recomendado)

1. Sube el proyecto a GitHub, GitLab o Bitbucket.
2. Entra a **Cloudflare Dashboard → Workers & Pages → Pages → Create application → Connect to Git**.
3. Selecciona el repositorio.
4. Configura:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** la carpeta del proyecto (`MRsmartphone` si el repositorio incluye otras carpetas).
5. En **Environment variables**, agrega:
   - `NODE_VERSION` = `22`
6. Deploy.
7. Agrega tu dominio en **Custom domains**.

### Opción B — CLI con Wrangler

```bash
npm run build
npx wrangler pages deploy dist --project-name mr-smartphone
```

Wrangler pedirá autenticación la primera vez.

### Después del despliegue

- Verifica que `https://tudominio.com/sitemap-index.xml` responda.
- Prueba el botón flotante y al menos un CTA de cada sección.
- Comprueba “Cómo llegar” y Waze cuando cargues la ubicación real.
- Revisa el sitio en un celular real usando el código QR de la tarjeta.

---

## 9. Checklist antes de publicar

- [x] Número de WhatsApp real y `isPlaceholder: false`.
- [x] Dirección, ciudad y coordenadas reales.
- [x] Horario configurado (confirmar domingos y festivos).
- [ ] Dominio actualizado en `astro.config.mjs`, `business.ts` y `robots.txt`.
- [ ] Inventario real cargado (o sección ocultada).
- [x] Testimonios reales cargados (4 reseñas).
- [ ] Fotografías reales del taller (recomendado).
- [x] Correo, Instagram, Facebook y TikTok configurados.
- [x] Contenido de ventas, accesorios y financiación cargado.
- [ ] Revisar precios y condiciones de garantía (no inventar).
- [ ] `npm run check` sin errores.
- [ ] `npm run build` sin errores.
- [ ] Probar todos los enlaces de WhatsApp y de mapas.
- [ ] Revisar el sitio en 320, 375, 390, 768, 1024 y 1440 px.
- [ ] Si activas el mapa embebido de Google, revisa si necesitas un aviso de cookies/privacidad según tu jurisdicción.

---

## 10. Accesibilidad y rendimiento

- Enlace “Saltar al contenido”.
- Navegación con foco visible, `aria-expanded`, cierre con `Escape` y foco gestionado en el menú móvil.
- El contenido de fondo se marca como `inert` mientras el menú está abierto.
- Acordeones nativos (`<details>/<summary>`) accesibles con teclado.
- Animaciones desactivadas con `prefers-reduced-motion`.
- Sin scroll horizontal entre 320 y 1920 px (verificado).
- Imágenes en WebP con `srcset` y dimensiones explícitas para evitar saltos de layout.
- Sin frameworks de JavaScript en el cliente: solo scripts pequeños para menú, scroll activo y animaciones de aparición.
- Tipografías autohospedadas (sin llamadas a Google Fonts).

Auditoría Lighthouse local (producción): **Accesibilidad 100, Buenas prácticas 100, SEO 100**. La puntuación de rendimiento depende de la red y del dispositivo; conviene medirla con el sitio desplegado.

---

## 11. Notas técnicas

- Se usa **Astro 6** porque el proyecto se ejecuta con Node 22.12+. Astro 7 exige Node 22.23.4 o superior.
- Tailwind CSS se procesa con **`@tailwindcss/postcss`** en lugar del plugin de Vite, para mantener compatibilidad con la versión de Vite que usa Astro 6.
- El campo `overrides.vite` de `package.json` fija Vite 7, tal como recomienda Astro. No lo elimines sin actualizar Astro.
- El sitio no usa fuentes ni imágenes externas: todo se sirve desde el propio dominio.
- Las animaciones se activan con JavaScript; si JavaScript está desactivado, el contenido se muestra igualmente.

## 12. Notas importantes

- **Asistencia iPhone:** se presenta como un servicio coordinado con técnicos especializados aliados, tal como se solicitó. No se afirma que el negocio repare iPhone directamente.
- **Datos comerciales confirmados:** la financiación (36 meses, sin codeudor y aprobación inmediata), los accesorios originales, la garantía, la calidad y el servicio rápido fueron confirmados por el negocio para publicarse. No se inventaron precios, modelos, disponibilidad ni reseñas.
- **Fotografías:** las tres imágenes actuales se mantienen sin cambios en esta iteración.
- **Marcas:** Android, iPhone y otras marcas mencionadas pertenecen a sus respectivos propietarios.
- **Privacidad:** el sitio no tiene formularios ni recopila datos. La conversación ocurre en WhatsApp. El mapa embebido de Google ya está activo; Google puede establecer cookies, así que revisa si necesitas un aviso de privacidad según tu jurisdicción.
- La carpeta externa `Imagenes no usar` no se utiliza en el sitio.
