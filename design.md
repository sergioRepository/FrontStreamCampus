# 🎞️ DESIGN.md — «StreamCampus»

> Una plataforma de video que se siente como una sala de cine a medianoche: oscura, cálida, con letreros de neón que se encienden cuando interactúas.

Este documento es la fuente de verdad visual del frontend (React + Vite + Tailwind). Si una decisión de diseño no está aquí, se decide con el **principio rector**:

> **"La oscuridad es el lienzo, el neón es la voz."** Todo es calmado y sobrio hasta que el usuario hace algo; entonces el color responde.

---

## 1. Concepto y personalidad

| Rasgo | Se traduce en |
|---|---|
| 🌙 Cine nocturno | Fondos profundos, sin negro puro, viñetas suaves |
| 💡 Neón vivo | Brillos (glow) solo en acciones e indicadores activos |
| 🎟️ Boletería retro | Tarjetas con "perforaciones" tipo ticket, detalles de marquesina |
| 🎛️ Control tangible | Botones con profundidad, respuesta física al clic |
| 🇨🇴 Calidez latina | Copys cercanos, tuteo, humor ligero |

**Tono de voz:** cercano, directo, con un guiño. Nunca corporativo.
- ✅ "Aún no hay comentarios. Rompe el hielo 🧊"
- ❌ "No se encontraron resultados."

---

## 2. Color

### 2.1 Paleta base (modo oscuro por defecto)

| Token | Hex | Uso |
|---|---|---|
| `--bg-void` | `#0B0A12` | Fondo de la app |
| `--bg-cinema` | `#13111E` | Superficies (sidebar, header) |
| `--bg-card` | `#1B1829` | Tarjetas de video |
| `--bg-raised` | `#262238` | Hover, modales, menús |
| `--line` | `#34304A` | Bordes y divisores |
| `--text-hi` | `#F5F3FF` | Títulos y texto principal |
| `--text-mid` | `#B7B2D0` | Texto secundario |
| `--text-low` | `#7C7799` | Metadatos (vistas, fecha) |

### 2.2 Colores neón (acentos)

| Token | Hex | Significado |
|---|---|---|
| `--neon-magenta` | `#FF2E93` | **Primario**: acción principal, play, like |
| `--neon-cyan` | `#22E4FF` | Información, enlaces, suscrito |
| `--neon-lime` | `#B6FF3B` | Éxito, "en vivo", nuevo |
| `--neon-amber` | `#FFB020` | Advertencia, destacados |
| `--neon-red` | `#FF4D4D` | Error, dislike, eliminar |
| `--neon-violet` | `#8B5CF6` | Playlists, categorías |

### 2.3 Gradiente firma

```css
--grad-signature: linear-gradient(135deg, #FF2E93 0%, #8B5CF6 55%, #22E4FF 100%);
```
Se usa **solo** en: logo, barra de progreso del reproductor, borde del botón "Subir video" y estados vacíos. Si aparece en todas partes, pierde magia.

### 2.4 Resplandor (glow)

```css
--glow-magenta: 0 0 0 1px #FF2E9355, 0 0 24px #FF2E9355;
--glow-cyan:    0 0 0 1px #22E4FF55, 0 0 24px #22E4FF44;
```

### 2.5 Color por categoría
Cada categoría (`/api/categorias`) recibe un color determinista a partir de su `id`, rotando por `[magenta, cyan, lime, amber, violet]`. Así el usuario aprende a reconocerlas sin leer.

### 2.6 Modo claro: "Matiné"
Opcional. Fondo `#FFF8F0`, superficies `#FFFFFF`, texto `#1A1530`; los neones bajan 10 % de saturación y el glow se cambia por sombra suave.

**Contraste:** texto sobre fondos ≥ 4.5:1 (WCAG AA). Los neones sobre `--bg-void` pasan; sobre fondos claros usar su versión oscurecida.

---

## 3. Tipografía

| Rol | Fuente | Peso | Notas |
|---|---|---|---|
| Display / logo | **Space Grotesk** | 700 | Títulos grandes, aire retro-futurista |
| Interfaz y texto | **Inter** | 400 / 500 / 600 | Lectura cómoda |
| Datos (vistas, duración) | **JetBrains Mono** | 500 | Números tipo marcador |

### Escala (rem)
| Token | Tamaño / interlineado | Uso |
|---|---|---|
| `display` | 3rem / 1.05 | Hero del home |
| `h1` | 2rem / 1.15 | Título de video |
| `h2` | 1.5rem / 1.2 | Secciones |
| `h3` | 1.125rem / 1.3 | Título en tarjeta |
| `body` | 1rem / 1.6 | Texto base |
| `small` | 0.875rem / 1.5 | Metadatos |
| `micro` | 0.75rem / 1.4 | Chips, duración |

---

## 4. Espaciado, forma y profundidad

- **Base de 4 px.** Escala: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64.
- **Radios:** `sm 8px` (chips) · `md 14px` (botones, inputs) · `lg 20px` (tarjetas) · `full` (avatares, pills).
- **Bordes:** 1 px `--line`; al hover pasa a color de acento con glow.
- **Sombras:** en oscuro no hay sombras negras, hay *luz*: elevación = fondo más claro + borde sutil.
- **Grano de película:** overlay SVG de ruido al 3 % de opacidad sobre el fondo (`pointer-events: none`).
- **Viñeta:** `radial-gradient` oscuro en las esquinas de la pantalla del reproductor.

---

## 5. Movimiento

| Token | Valor | Uso |
|---|---|---|
| `--ease-snap` | `cubic-bezier(.2,.9,.3,1.2)` | Rebote suave (like, suscribirse) |
| `--ease-glide` | `cubic-bezier(.4,0,.2,1)` | Transiciones normales |
| `--dur-fast` | 120 ms | Hover, foco |
| `--dur-base` | 220 ms | Menús, tarjetas |
| `--dur-slow` | 480 ms | Entrada de página |

**Reglas:** animar solo `transform` y `opacity`. Respetar `prefers-reduced-motion` (sustituir por fundidos simples).

### Micro-interacciones firma ✨
1. **Encendido de neón:** al hacer hover en una tarjeta, el borde parpadea una vez (como tubo de neón) y luego queda fijo.
2. **Like con chispas:** el pulgar rebota con `ease-snap` y suelta 6 partículas magenta.
3. **Suscribirse:** el botón se llena de izquierda a derecha con cian y la campana se "enciende".
4. **Contador de vistas:** los dígitos giran tipo marcador mecánico al cargar.
5. **Borrar comentario:** se disuelve en píxeles hacia la derecha.
6. **Cambio de página:** cortina de cine que se abre (clip-path horizontal, 300 ms).

---

## 6. Iconografía e ilustración

- Librería: **Lucide** (trazo 1.75 px, esquinas redondeadas).
- Iconos activos se rellenan con color de acento y glow.
- **Mascota:** *Rolito*, un pequeño rollo de película con ojos. Aparece en estados vacíos, errores y cargas. Es un personaje propio, trazo simple, colores de la paleta.

---

## 7. Componentes

### 7.1 Botones
| Variante | Estilo | Cuándo |
|---|---|---|
| **Primary** | Fondo magenta, texto blanco, glow al hover, se hunde 2 px al presionar | Acción principal |
| **Secondary** | Fondo `--bg-raised`, borde `--line` | Acciones alternas |
| **Ghost** | Sin fondo, texto `--text-mid` | Acciones terciarias |
| **Danger** | Borde rojo, relleno al hover | Eliminar |
| **Signature** | Borde con `--grad-signature` animado | Solo "Subir video" |

Tamaños: `sm 32px · md 40px · lg 48px`. Foco visible: anillo cian 2 px con offset 2 px.

### 7.2 VideoCard 🎟️ (corazón del diseño)
- Miniatura 16:9 con radio `lg`.
- Esquina inferior derecha: duración en pill `JetBrains Mono` (`campo duracion`).
- Borde izquierdo con **perforaciones de ticket** (círculos recortados con `mask`).
- Debajo: avatar del canal, título (máx. 2 líneas), nombre del canal, vistas · fecha.
- **Hover:** se eleva 4 px, borde neón del color de su categoría, y reproduce una vista previa muda de 3 s si existe.
- **Skeleton:** bloques `--bg-card` con brillo diagonal tipo proyector.

### 7.3 Reproductor
- Marco tipo pantalla de cine con viñeta.
- Barra de progreso con `--grad-signature`, "cabezal" que brilla.
- Controles aparecen con fundido y se ocultan a los 2.5 s sin movimiento.
- Atajos: `Espacio` play/pausa · `F` pantalla completa · `M` silencio · `←/→` ±5 s.

### 7.4 Reacciones
Par like/dislike en pill compartida. Al elegir uno, el otro se atenúa. Contador en mono. Mapea a `PUT/DELETE /videos/{id}/reaccion` con actualización optimista.

### 7.5 Comentarios
- Avatar, nombre, tiempo relativo ("hace 3 h").
- Campo de texto que crece; botón "Comentar" aparece al enfocar.
- Borrado con confirmación inline (no modal).
- Estado vacío: Rolito con un micrófono, "Aún no hay comentarios. Rompe el hielo 🧊".

### 7.6 Botón Suscribirse
Estados: `Suscribirme` (magenta) → `Suscrito ✓` (cian, contorno) → hover muestra `Cancelar suscripción`. Mapea a `POST/DELETE /canales/{id}/suscripciones`.

### 7.7 Chips de categoría
Pills horizontales con scroll y degradado en bordes. Activo: relleno con color de la categoría + glow. Primer chip siempre "Todo".

### 7.8 Formularios
- Labels flotantes, inputs `md` con borde `--line`.
- Validación en vivo: borde lima al validar, rojo con mensaje al fallar.
- Subir video: *dropzone* con animación de rollo girando; barra de progreso gradiente.

### 7.9 Toasts
Esquina inferior izquierda, deslizan desde abajo. Color del borde según tipo. Duración 4 s, pausan al hover.

### 7.10 Playlists
Tarjeta apilada (efecto de 3 cartas desfasadas) con violeta y contador "12 videos".

---

## 8. Layouts

### Desktop (≥ 1024 px)
```
┌──────────────────────────────────────────────────────┐
│ ☰  StreamCampus      [ 🔍 Buscar películas de tu mente ]  ⬆ Subir  👤 │  ← Header 64px
├────────┬─────────────────────────────────────────────┤
│ Inicio │  [Todo] [Música] [Juegos] [Cocina] ...      │
│ Canales│  ┌────┐ ┌────┐ ┌────┐ ┌────┐                │
│ Playl. │  │card│ │card│ │card│ │card│   grilla 4 col │
│ Subs   │  └────┘ └────┘ └────┘ └────┘                │
└────────┴─────────────────────────────────────────────┘
```

### Detalle de video
Reproductor (8 col) + título, canal, reacciones, descripción, comentarios · Columna derecha (4 col): "Siguiente función" con videos relacionados.

### Tablet (640–1023 px)
Sidebar colapsa a iconos; grilla de 2–3 columnas.

### Móvil (< 640 px)
Navegación inferior con 4 pestañas (Inicio · Explorar · Subir · Perfil); grilla de 1 columna; el reproductor se fija arriba al hacer scroll (mini-player).

**Breakpoints:** `sm 640 · md 768 · lg 1024 · xl 1280 · 2xl 1536`.

---

## 9. Estados y textos con personalidad

| Estado | Visual | Copy |
|---|---|---|
| Cargando | Rolito girando + skeletons | "Rebobinando…" |
| Sin videos | Rolito con sillas vacías | "La sala está vacía. ¡Sube la primera función!" |
| Error de red / CORS | Rolito desconectado, botón "Reintentar" | "Se cortó la señal. Revisa tu conexión y vuelve a intentarlo." |
| 404 | Cartelera con "AGOTADO" | "Esta función ya no está en cartelera." |
| Éxito al subir | Confeti neón 1 s | "¡Estreno confirmado! 🎬" |
| Sin suscripciones | Campana apagada | "Nadie por aquí aún. Explora canales." |

---

## 10. Accesibilidad

- Contraste AA mínimo; foco siempre visible (anillo cian).
- Todos los controles accesibles por teclado; orden de tabulación lógico.
- `aria-live="polite"` en toasts y contadores de reacciones.
- Los glows son decorativos: la información nunca depende solo del color (icono + texto).
- `prefers-reduced-motion`: sin parpadeos, chispas ni cortina; solo fundidos.
- Objetivos táctiles ≥ 44 × 44 px.
- Texto alternativo en miniaturas y avatares.

---

## 11. Tokens listos para Tailwind

```ts
// tailwind.config.ts
import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        void: '#0B0A12',
        cinema: '#13111E',
        card: '#1B1829',
        raised: '#262238',
        line: '#34304A',
        ink: { hi: '#F5F3FF', mid: '#B7B2D0', low: '#7C7799' },
        neon: {
          magenta: '#FF2E93',
          cyan: '#22E4FF',
          lime: '#B6FF3B',
          amber: '#FFB020',
          red: '#FF4D4D',
          violet: '#8B5CF6',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: { sm: '8px', md: '14px', lg: '20px' },
      boxShadow: {
        'glow-magenta': '0 0 0 1px #FF2E9355, 0 0 24px #FF2E9355',
        'glow-cyan': '0 0 0 1px #22E4FF55, 0 0 24px #22E4FF44',
      },
      backgroundImage: {
        signature: 'linear-gradient(135deg, #FF2E93 0%, #8B5CF6 55%, #22E4FF 100%)',
      },
      transitionTimingFunction: {
        snap: 'cubic-bezier(.2,.9,.3,1.2)',
        glide: 'cubic-bezier(.4,0,.2,1)',
      },
      keyframes: {
        flicker: {
          '0%,19%,21%,23%,100%': { opacity: '1' },
          '20%,22%': { opacity: '.4' },
        },
        shimmer: { '100%': { transform: 'translateX(100%)' } },
      },
      animation: {
        flicker: 'flicker 600ms linear 1',
        shimmer: 'shimmer 1.6s infinite',
      },
    },
  },
} satisfies Config
```

---

## 12. Mapa API → UI

| Recurso (`/api/...`) | Pantalla / componente |
|---|---|
| `videos` | Home, VideoCard, Detalle, formulario subir/editar |
| `videos/{id}/vistas` | Contador de vistas (POST al cargar) |
| `videos/{id}/reaccion(es)` | Par like/dislike |
| `videos/{id}/comentarios`, `comentarios/{id}` | Sección de comentarios |
| `categorias` | Chips de categoría, CRUD en panel admin |
| `canales`, `canales/{id}/suscripciones` | Página de canal, botón suscribirse |
| `usuarios`, `usuarios/{id}/canal`, `usuarios/{id}/suscripciones` | Perfil y "Mis suscripciones" |
| `playlists` | Tarjeta apilada y vista de lista |

---

## 13. Reglas de oro (checklist rápido)

1. Fondo oscuro, nunca negro puro.
2. Un solo elemento con glow fuerte por pantalla.
3. El gradiente firma es un privilegio, no un fondo.
4. Todo cambio de estado tiene respuesta visual en menos de 120 ms.
5. Cada estado vacío o de error lleva a Rolito y una acción clara.
6. Si dudas entre bonito y legible, gana legible.

---

*Versión 1.0 · Hecho para ser editado: cambia los tokens de la sección 2 y toda la plataforma cambia de personalidad.*
