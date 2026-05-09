# Physio Peke — Landing Page

Landing page para **Physio Peke**, centro especializado en fisioterapia pediátrica, estimulación temprana y desarrollo motor ubicado en El Tambo, Huancayo, Perú.

---

## Stack tecnológico

| Herramienta | Versión | Rol |
|---|---|---|
| React | 19.2 | UI framework |
| Vite (Rolldown) | 7.2 | Build tool |
| Tailwind CSS | 4.1 | Estilos |
| Framer Motion | 12.34 | Animaciones |
| React Helmet Async | 2.0 | SEO / meta tags |
| Lucide React | 0.563 | Iconografía |

---

## Instalación y desarrollo

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo con HMR
npm run dev

# Build de producción
npm run build

# Preview del build
npm run preview

# Linting
npm run lint
```

---

## Estructura del proyecto

```
physiopeke/
├── public/
│   ├── logo.png
│   ├── robots.txt          ← allow all + apunta al sitemap
│   └── sitemap.xml         ← actualizar <lastmod> en cada deploy
├── src/
│   ├── constants.js        ← ⭐ número WhatsApp, dirección, SITE_URL — editar aquí
│   ├── App.jsx             ← root: SEO global (OG, Schema.org, canonical)
│   ├── index.css           ← tokens de color (@theme) + scroll globals
│   ├── main.jsx            ← entry point + HelmetProvider
│   ├── assets/             ← imágenes locales (logo, fotos equipo)
│   └── components/
│       ├── Logo.jsx
│       ├── FadeIn.jsx
│       ├── Navbar.jsx
│       ├── Hero.jsx
│       ├── Benefits.jsx
│       ├── Services.jsx
│       ├── BlogPromo.jsx
│       ├── Process.jsx
│       ├── Testimonials.jsx
│       ├── Team.jsx
│       ├── Contact.jsx
│       ├── Footer.jsx
│       ├── OfferPopup.jsx
│       └── icons/
│           └── TikTokIcon.jsx
```

---

## Configuración

Todos los valores de contacto y URL están centralizados en **`src/constants.js`**. Es el único archivo a tocar para cambiar el número de teléfono, mensajes de WhatsApp o dominio del sitio.

```js
// src/constants.js
export const WHATSAPP_NUMBER = '51956923729';    // ← cambiar si cambia el número
export const SITE_URL = 'https://physiopeke.pe'; // ← confirmar dominio de producción

export const WHATSAPP_LINKS = {
  general:     // Navbar CTA
  appointment: // Botón flotante y Hero
  offer:       // Popup del taller
  hero:        // Link directo sin mensaje
};

export const CLINIC_ADDRESS = 'Jr. Blenda N°165, Urb. Millotingo - El Tambo';
export const CLINIC_PHONE = '+51 956 923 729';
```

---

## SEO

El componente raíz `App.jsx` gestiona todo el SEO vía `react-helmet-async`:

- **Title + meta description** sincronizados con `index.html`
- **Open Graph** (`og:title`, `og:description`, `og:type`, `og:locale`) para compartir en redes sociales
- **Twitter Card** (`summary_large_image`)
- **Canonical** usando `SITE_URL` de `constants.js`
- **Schema.org** `MedicalClinic` con dirección, coordenadas GPS, horarios y redes sociales

> Pendiente: agregar `og:image` y `twitter:image` con una URL absoluta de una foto representativa del centro para que los previews en redes sociales incluyan imagen.

---

## Animaciones

El componente `FadeIn` envuelve la mayoría del contenido de la página:

- Respeta `prefers-reduced-motion`: si el usuario tiene activada la reducción de movimiento en su sistema operativo, los elementos se renderizan directamente sin animación.
- Los videos de TikTok se cargan **de forma lazy** mediante `IntersectionObserver`: el script y los embeds no se inicializan hasta que el usuario llega a esa sección.
- El botón flotante de WhatsApp usa `motion.a` de Framer Motion con una entrada `spring` al cargar la página.

---

## Convención crítica de Tailwind

**No usar clases dinámicas con template literals.** Tailwind 4 purga en build las clases que no puede detectar estáticamente.

```jsx
// ❌ INCORRECTO — la clase se purga en producción
<div className={`bg-${color}-500`} />

// ✅ CORRECTO — objeto de lookup con clases completas
const styles = {
  blue:   { bg: 'bg-blue-500' },
  orange: { bg: 'bg-orange-500' },
};
<div className={styles[color].bg} />
```

Esta convención ya está implementada en: `Benefits`, `Services`, `Process`, `Testimonials`, `Team`, `Contact`.

---

## Contenido pendiente

| Componente | Qué falta |
|---|---|
| `Team.jsx` | Reemplazar nombres ficticios y foto placeholder con datos reales del equipo |
| `BlogPromo.jsx` | Cambiar el `<div>` disabled por un `<a href="URL_DEL_BLOG">` cuando el blog esté activo |
| `Hero.jsx` | Migrar la imagen hero desde dominio externo a `src/assets/` y actualizar `<link rel="preload">` en `index.html` |
| `App.jsx` | Añadir `og:image` y `twitter:image` con URL absoluta de foto del centro |
| `public/sitemap.xml` | Actualizar `<lastmod>` después de cada deploy con contenido nuevo |

---

## Despliegue

El build genera archivos estáticos en `dist/`. Compatible con Netlify, Vercel, Cloudflare Pages o GitHub Pages.

```bash
npm run build
# Subir el contenido de dist/ al hosting
```

Los chunks de producción están configurados para separar `framer-motion` y `vendor` (React) en archivos independientes, mejorando el caché del navegador entre actualizaciones de contenido.

---

## Redes sociales

| Red | URL |
|---|---|
| Instagram | [@physiopekehyo](https://www.instagram.com/physiopekehyo/) |
| Facebook | [Physio Peke](https://www.facebook.com/profile.php?id=100093244096840) |
| TikTok | [@physiopeke_hyo](https://www.tiktok.com/@physiopeke_hyo) |
