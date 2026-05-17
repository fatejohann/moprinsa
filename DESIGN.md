# DESIGN.md — MOPRINSA

## Color System

### Strategy
**Committed** — el azul oscuro primario cubre 50–65% de las superficies (header, footer, page-heros, CTAs de fondo). El naranja ámbar funciona como acento de acción y atención. Fondos claros dan respiro entre secciones densas.

### Palette (OKLCH equivalents)

| Token | HEX | OKLCH aprox. | Uso |
|---|---|---|---|
| `--primary` | `#1a2e4a` | `oklch(0.25 0.07 240)` | Header, footer, page-heros, fondos oscuros |
| `--primary-light` | `#243d63` | `oklch(0.30 0.08 240)` | Hover states en primary, gradientes |
| `--accent` | `#f5a623` | `oklch(0.78 0.16 65)` | CTAs, iconos, labels, subrayados, stats |
| `--accent-dark` | `#d4891a` | `oklch(0.70 0.16 60)` | Hover en accent |
| `--bg-light` | `#f4f4f4` | `oklch(0.96 0.002 240)` | Secciones alternadas, fondos de inputs |
| `--white` | `#ffffff` | `oklch(1 0 0)` | Tarjetas, cuerpo de página |
| `--text-dark` | `#1e1e1e` | `oklch(0.15 0.002 240)` | Texto principal |
| `--text-gray` | `#5a5a5a` | `oklch(0.42 0.002 240)` | Texto secundario, descripciones |
| `--border` | `#e0e0e0` | `oklch(0.89 0.002 240)` | Bordes de tarjetas e inputs |
| WhatsApp | `#25d366` | `oklch(0.72 0.18 155)` | Botón flotante y CTAs de WhatsApp |

### Color rules
- Nunca usar negro puro (`#000`) ni blanco puro roto (`#fff`) en texto — usar `--text-dark` y `--white`
- El acento naranja **nunca** como fondo de texto largo — solo para elementos de UI pequeños
- Secciones alternas: blanco → `--bg-light` → blanco (no dos seguidas del mismo color)
- CTA de contacto principal: siempre `--accent` sobre `--primary` o verde WhatsApp

## Typography

### Typefaces
| Rol | Familia | Pesos | Fuente |
|---|---|---|---|
| Headings (H1–H4) | Montserrat | 700, 800 | Google Fonts |
| Labels / UI / Botones | Montserrat | 600, 700 | Google Fonts |
| Body / párrafos | Open Sans | 400, 500, 600 | Google Fonts |

### Scale
| Elemento | Tamaño | Peso |
|---|---|---|
| H1 hero | `clamp(2rem, 5vw, 3.2rem)` | 700 |
| H1 page | `clamp(1.8rem, 4vw, 2.8rem)` | 700 |
| H2 section title | `clamp(1.6rem, 3vw, 2.2rem)` | 700 |
| H3 card | `1.15rem` | 700 |
| H4 small | `1rem` | 700 |
| Body | `1rem` / `16px` | 400 |
| Body large | `1.05rem` | 400 |
| Small / label | `0.85–0.88rem` | 400–600 |
| Section label (uppercase) | `0.78rem` | 700, letter-spacing: 2px |

### Typography rules
- `line-height: 1.65` para body, `1.25` para headings
- Section labels: siempre uppercase + letter-spacing + color `--accent`
- Nunca Montserrat en pesos menores a 600 para UI — solo Open Sans para texto corrido

## Spacing & Layout

### Grid
- Max-width contenedor: `1180px`
- Padding lateral: `20px` (móvil), automático en desktop
- Padding de sección: `80px 0` desktop, `60px 0` en ≤768px

### Border radius
- Tarjetas: `12px`
- Botones: `8px`
- Badges / pills: `50px`
- Inputs: `8px`

### Shadows
- Tarjeta estándar: `0 4px 20px rgba(0,0,0,0.10)`
- Tarjeta hover: `0 12px 36px rgba(0,0,0,0.15)`
- Botón accent hover: `0 6px 20px rgba(245,166,35,0.4)`
- Botón WhatsApp: `0 4px 20px rgba(37,211,102,0.5)`

## Components

### Header
- Fondo: `--primary` fijo (no transparente al inicio)
- Alto: `70px`
- Logo: `height: 46px`
- Nav links: Montserrat 600, `0.88rem`, color `rgba(255,255,255,0.88)`, hover `--accent`
- Dropdown: fondo blanco, border-radius `8px`, box-shadow estándar
- CTA header: botón WhatsApp verde pequeño

### Botones (`.btn`)
- Padding: `13px 28px`
- Font: Montserrat 600, `0.95rem`
- Transición: `all 0.3s ease`
- `btn-primary`: fondo `--accent`, color `--primary`, hover sube 2px + shadow naranja
- `btn-outline`: borde blanco sobre fondos oscuros
- `btn-outline-dark`: borde `--primary` sobre fondos claros
- `btn-whatsapp`: fondo `#25d366`, animación pulse en reposo

### Tarjetas de servicio (`.service-card`)
- Background blanco, radius `12px`, shadow estándar
- Imagen: `height: 220px`, object-fit cover, zoom en hover
- Ícono: `50×50px`, fondo `rgba(245,166,35,0.12)`, radius `10px`
- Hover: `translateY(-6px)` + shadow ampliado

### Hero principal (index)
- Mínimo `100vh`, imagen de fondo con `filter: brightness(0.35)`
- Overlay: `linear-gradient(135deg, rgba(26,46,74,0.85), rgba(26,46,74,0.4))`
- Badge superior: borde `rgba(245,166,35,0.4)`, fondo translúcido naranja
- Stats en la parte inferior con separador `border-top: 1px solid rgba(255,255,255,0.15)`

### Page Hero (páginas internas)
- Background `--primary`, padding `110px 0 60px`
- Decoración: dos círculos pseudo-elementos translúcidos
- Breadcrumb en color `rgba(255,255,255,0.55)`, current en `--accent`

### WhatsApp flotante
- Posición: `fixed bottom-right`, 28px de margen
- Tamaño: `58×58px`, border-radius `50%`
- Animación `pulse-wa` en reposo (box-shadow que respira)
- Tooltip a la izquierda visible en hover

### Footer
- Background: `#0e1c2e` (más oscuro que `--primary`)
- Grid: 4 columnas desktop, 2 tablet, 1 móvil
- Títulos de columna: Montserrat 700, `0.82rem`, uppercase, color `--accent`
- Links: `rgba(255,255,255,0.65)`, hover blanco

## Motion & Animation

- **Fade-in on scroll:** `opacity 0→1` + `translateY 28px→0`, duración `0.6s ease`
- **Stagger:** hijos de `[data-stagger]` con delay incremental de `0.1s`
- **Hover cards:** `translateY(-6px)`, `0.3s ease`
- **Hover images:** `scale(1.06)`, `0.5s ease`
- **Principio:** las animaciones deben apoyar la jerarquía visual, no distraer. Nada que dure más de `0.6s` en interacciones comunes.

## Responsive Breakpoints

| Breakpoint | Cambios principales |
|---|---|
| `≤1024px` | Footer 2 columnas, grids ajustados |
| `≤768px` | Nav oculta → hamburguesa, secciones 1 columna, padding reducido |
| `≤480px` | Botones full-width en hero, galería 2 columnas, footer 1 columna |

## Imagery Style

- **Industrial:** soldadura, estructuras metálicas, maquinaria, taller, trabajo real
- **Comercial:** acero inoxidable, cocinas, mobiliario metálico limpio
- **Tono:** fotos oscuras/contrastadas, luz dramática industrial — no stock corporativo
- **Placeholder:** Unsplash con queries: `industrial`, `metal fabrication`, `welding`, `steel furniture`, `stainless kitchen`
- **Aspect ratios:** tarjetas `4/3`, hero `16/9` implícito, galería `4/3`
