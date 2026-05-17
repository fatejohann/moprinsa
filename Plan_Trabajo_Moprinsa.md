# Plan de Trabajo — Nuevo Sitio Web MOPRINSA
**Versión:** 5.0  
**Fecha:** Mayo 2026  
**Elaborado para:** MOPRINSA S.A. de C.V.  
**Administrador del proyecto:** Douglas Johan López Landaverde (desarrollador independiente)

---

## INSTRUCCIONES GENERALES

Construir el nuevo sitio web de MOPRINSA en **HTML5, CSS3 y JavaScript vanilla** — sin WordPress, sin CMS, sin frameworks pesados. Diseño 100% a medida que respeta la identidad visual actual de la marca (logo azul-violeta + negro). Archivos estáticos publicados en Netlify conectado a GitHub.

**Reglas clave:**
- HTML5 + CSS3 + JavaScript vanilla únicamente
- Diseño 100% a medida — no usar plantillas
- Un archivo HTML por página, CSS en archivos separados, JS en archivos separados
- Imágenes de **Unsplash** (industriales: soldadura, estructuras metálicas, maquinaria) como placeholders temporales
- Imágenes del sitio se servirán desde **Cloudinary** — no almacenar imágenes en el repositorio
- Todos los **datos de contacto reales** integrados desde el inicio
- Diseño **mobile-first**, totalmente responsivo
- **Botón flotante de WhatsApp** en todas las páginas
- Estilo: moderno, profesional, robusto — que transmita los 25+ años de trayectoria industrial de la empresa

---

## 1. Datos de la Empresa

| Campo | Detalle |
|---|---|
| Nombre legal | MOPRINSA S.A. de C.V. |
| Nombre comercial | Moprinsa / Montajes Profesionales Industriales |
| Fundación | 22 de julio de 1999 |
| Ubicación | Col. Acolhuatan, polígono 8, número 31, Ciudad Delgado, San Salvador, El Salvador |
| Rubro | Metalmecánica industrial y comercial |
| Teléfono | 7748 1970 |
| WhatsApp | +503 7748 1970 → `https://wa.me/50377481970` |
| Correo | ventas@moprinsa.com |
| Facebook | https://www.facebook.com/moprinsa |
| Sitio actual | https://moprinsa.com |

---

## 2. Servicios que Ofrece

### Área Industrial

**Fabricación**
- Fabricación de piezas y maquinaria industrial a medida
- Hierro y acero inoxidable; tuberías con soldadura sanitaria
- Tanques con chaquetas y agitadores
- Tolvas, serpentines, bases para motores, tapaderas
- Sistemas de tubería para vapor, agua, aire, ácidos y combustibles
- Bandas transportadoras, chimeneas, intercambiadores de temperatura
- Pulido en acero inoxidable

**Montaje**
- Traslado e instalación de equipos industriales nuevos
- Instalaciones de gas propano y eléctricas
- Conexión de máquinas a instalaciones existentes
- Puesta en marcha y pruebas con técnicos especializados

**Mantenimientos**
- Mantenimiento preventivo y correctivo de piezas y maquinaria industrial

### Área Comercial

**Mobiliario**
- Fabricación de mobiliario en acero inoxidable y hierro a medida
- Orientado a sectores exigentes que requieren soluciones personalizadas

**Accesorios**
- Barandales y pasamanos
- Puertas y portones
- Fachadas y recubrimientos
- Rótulos y accesorios decorativos en acero inoxidable pulido

### Sectores que Atiende (inferidos del portafolio)
- Industria alimentaria y de bebidas (tanques, agitadores, soldadura sanitaria)
- Industria farmacéutica y química (tuberías para ácidos, intercambiadores)
- Hostelería y cocinas industriales (mobiliario en acero inoxidable a medida)
- Manufactura e industria en general
- Comercio y arquitectura (mobiliario decorativo, accesorios)

---

## 3. Stack Tecnológico Definitivo

| Herramienta | Función | Costo |
|---|---|---|
| **HTML / CSS / JS vanilla** | Desarrollo del sitio | — |
| **GitHub** | Repositorio del código y control de versiones | Gratis |
| **Netlify** | Hosting y publicación automática desde GitHub | Gratis |
| **Cloudinary** | Almacenamiento y entrega de imágenes vía CDN | Gratis |
| **Namecheap** | Gestión del dominio moprinsa.com (transferencia desde Register.com) | $9–13/año |

**Flujo de trabajo:**
```
Desarrollo local → GitHub (push) → Netlify (auto-deploy) → moprinsa.com
Imágenes → Cloudinary CDN → referenciadas por URL en el HTML
```

---

## 4. Estructura de Archivos del Proyecto

```
moprinsa/
│
├── index.html
├── quienes-somos.html
├── proyectos.html
├── contacto.html
│
├── servicios/
│   ├── industrial.html
│   ├── fabricacion.html
│   ├── montaje.html
│   ├── mantenimientos.html
│   ├── comercial.html
│   ├── mobiliario.html
│   └── accesorios.html
│
├── css/
│   ├── styles.css          (estilos globales y variables)
│   ├── components.css      (header, footer, botón WhatsApp)
│   └── responsive.css      (media queries mobile-first)
│
├── js/
│   ├── main.js             (menú hamburguesa, scroll, animaciones)
│   └── galeria.js          (lightbox para página de proyectos)
│
└── img/
    └── (solo imágenes muy pequeñas como favicon e íconos SVG)
```

---

## 5. Identidad Visual

> **Nota:** El diseño respeta la identidad visual actual de MOPRINSA, basada en el logo oficial (azul-violeta + negro).

| Elemento | Especificación |
|---|---|
| Color primario (logo) | Azul-violeta: `#6B7AB8` |
| Color oscuro / fondos | Navy-purple: `#2D3A6B` |
| Color de acento | Naranja industrial: `#f5a623` |
| Fondo claro | `#f4f4f4` |
| Fondo blanco | `#ffffff` |
| Texto principal | Negro / dark: `#1a1a2e` |
| Tipografía títulos | Google Fonts: `Montserrat` (700, 600) |
| Tipografía cuerpo | Google Fonts: `Open Sans` (400, 600) |
| Íconos | Font Awesome 6 via CDN |
| Tono visual | Robusto, moderno, confiable — industria con 25+ años de trayectoria |
| Diseño | 100% a medida — respetando identidad actual de la marca |

---

## 6. Contenido por Página

### `index.html` — Inicio
- **Hero:** frase principal + subtítulo + CTA "Solicitar presupuesto" → WhatsApp + imagen de fondo industrial
- **Servicios:** dos bloques (Industrial / Comercial) con ícono, descripción corta y enlace
- **Sectores que atendemos:** alimentaria, farmacéutica, hostelería, manufactura, arquitectura
- **Por qué elegirnos:** 4 puntos (25+ años, personalización, calidad, servicio integral)
- **Proyectos destacados:** grid de 6 fotos + botón "Ver todos"
- **Contacto rápido:** teléfono, WhatsApp, correo

### `quienes-somos.html`
- Historia desde 1999 (fundación 22 de julio)
- Misión *(a confirmar con cliente)*
- Visión *(a confirmar con cliente)*
- Valores: Calidad · Compromiso · Experiencia · Personalización
- Imagen de instalaciones o equipo *(placeholder Unsplash)*

### `servicios/industrial.html` + subpáginas
- Overview del área industrial
- **Fabricación:** descripción técnica completa (tanques, tuberías, tolvas, bandas, chimeneas, intercambiadores, pulido inox)
- **Montaje:** traslado, instalación, gas propano, eléctricas, puesta en marcha
- **Mantenimientos:** preventivo y correctivo
- Cada subpágina con imagen placeholder (Cloudinary) y CTA a WhatsApp

### `servicios/comercial.html` + subpáginas
- Overview del área comercial
- **Mobiliario:** acero inoxidable a medida, sectores exigentes
- **Accesorios:** barandales, pasamanos, puertas, portones, fachadas, rótulos
- Cada subpágina con imagen placeholder y CTA a WhatsApp

### `proyectos.html`
- Grid responsivo de mínimo 12 imágenes (Cloudinary/Unsplash)
- Filtros: Todos | Industrial | Comercial
- Lightbox al hacer clic (JS vanilla)
- *(Se reemplaza 100% con fotos reales del cliente)*

### `contacto.html`
- Formulario: nombre, correo, teléfono, servicio de interés, mensaje → `ventas@moprinsa.com`
- Datos visibles: teléfono, WhatsApp, correo, Facebook, ubicación
- Mapa Google Maps embebido (Col. Acolhuatan, polígono 8, número 31, Ciudad Delgado)

---

## 7. Elementos Globales

**Header:**
- Logo + menú de navegación + botón CTA WhatsApp
- Menú hamburguesa en móvil (JS vanilla)

**Footer:**
- Logo + descripción breve + links rápidos + datos de contacto + Facebook
- `© 2026 MOPRINSA S.A. de C.V. — Ciudad Delgado, San Salvador, El Salvador`

**Botón WhatsApp flotante:**
- Fijo en esquina inferior derecha en todas las páginas
- `https://wa.me/50377481970`

---

## 8. Información Pendiente del Cliente

| Elemento | Estado |
|---|---|
| Fotografías de proyectos e instalaciones | Pendiente — prioridad máxima |
| Logo en alta resolución (PNG o SVG) | Pendiente |
| Dirección exacta confirmada por el cliente | Por confirmar |
| Misión, Visión y Valores | Pendiente |
| Descripción detallada de cada servicio | Pendiente |
| Sectores y clientes representativos | Pendiente |
| Testimonios de clientes | Pendiente |
| Horario de atención | Pendiente |
| Certificaciones técnicas (soldadura, normas alimentarias) | Por consultar |

---

## 9. Gestión del Dominio

- **Dominio actual:** moprinsa.com registrado en Register.com
- **Sitio actual desarrollado por:** NUVEMIT (WordPress 6.9.4 en HostGator)
- **Acción pendiente:** transferir a Namecheap o Cloudflare Registrar ($9–13/año)
- **Quién gestiona:** Douglas (administrador total del dominio, hosting e imágenes)
- **Vencimiento actual:** 10 de diciembre de 2026 — renovar antes de esa fecha
- **Costo que se cobra al cliente:** $20–25/año (incluye gestión)

**Para obtener el dominio:** el cliente debe pedirle a Bryan Lestrange de Nuvem IT (WhatsApp: +503 7986 2261) acceso a la cuenta de Register.com donde está registrado moprinsa.com, acceso al cPanel de HostGator, y confirmar si la licencia de WordPress es de Moprinsa o de Nuvem IT.

---

## 10. Cotización del Proyecto

| Concepto | Precio |
|---|---|
| Desarrollo completo del sitio (diseño 100% a medida, HTML/CSS/JS) | Incluido |
| Configuración de GitHub, Netlify y Cloudinary | Incluido |
| SEO básico on-page, Open Graph y Google Analytics | Incluido |
| Redacción de contenido base | Incluido |
| Ajustes post-revisión del cliente y publicación | Incluido |
| **Total proyecto (pago único)** | **$550.00** |

**Forma de pago:** $275.00 al iniciar · $275.00 al entregar el sitio terminado y aprobado

**Servicios recurrentes opcionales:**

| Servicio | Precio |
|---|---|
| Gestión anual del dominio | $20–25/año |
| Plan de Mantenimiento Mensual | $40.00/mes |
| Páginas o secciones adicionales | Por cotizar |

---

## 11. Flujo de Trabajo Completo

```
FASE 1 — DISEÑO (3–5 días)
  └── Dirección visual respetando identidad actual
        - Paleta basada en azul-violeta del logo
        - Tipografía y sistema de íconos
        - Layout de cada sección

FASE 2 — DESARROLLO (10–14 días)
  └── Construir sitio en HTML/CSS/JS
        - Las 11 páginas del sitemap
        - Descripciones técnicas de servicios por sector
        - Placeholders con Unsplash/Cloudinary
        - Datos de contacto reales integrados

FASE 3 — APROBACIÓN DEL CLIENTE (3–5 días)
  └── Presentar prototipo a Moprinsa
        - Ajustes de diseño y contenido (hasta 2 rondas)
        - Reemplazar placeholders por fotos reales

FASE 4 — GESTIÓN DEL DOMINIO
  └── Cliente solicita accesos a Bryan (Nuvem IT)
        - Transferir dominio a Namecheap/Cloudflare
        - Douglas asume administración total

FASE 5 — PUBLICACIÓN (2–3 días)
  └── Conectar GitHub → Netlify → moprinsa.com
        - Configurar dominio personalizado
        - Verificar SSL activo
        - Pruebas en móvil, tablet y desktop
        - Entrega final al cliente
```

**Tiempo total estimado: 3 a 4 semanas** desde la confirmación y el pago del anticipo.

---

*Plan elaborado en mayo de 2026 — v5.0 — Douglas Johan López Landaverde*  
*Diseño 100% a medida · Stack: HTML/CSS/JS + GitHub + Netlify + Cloudinary*
