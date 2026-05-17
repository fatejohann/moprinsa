# Contenido Real — Sitio Web MOPRINSA
> Archivo listo para integrar en el prototipo. Todo el texto es contenido real de la empresa.
> Los campos marcados con [PENDIENTE] deben ser confirmados con el cliente antes de publicar.

---

## VARIABLES GLOBALES (CSS / JS)

```css
/* Paleta de colores oficial */
--color-primary:    #6B7AB8;   /* Azul-violeta del logo */
--color-dark:       #2D3A6B;   /* Navy-purple para fondos oscuros */
--color-accent:     #F5A623;   /* Naranja industrial — acento y CTAs */
--color-text:       #1A1A2E;   /* Texto principal */
--color-bg-light:   #F4F4F4;   /* Fondo secciones claras */
--color-white:      #FFFFFF;

/* Tipografía */
--font-title: 'Montserrat', sans-serif;   /* Títulos: 700, 600 */
--font-body:  'Open Sans', sans-serif;    /* Cuerpo: 400, 600 */
```

---

## DATOS DE CONTACTO (globales en todas las páginas)

```
Empresa:     MOPRINSA S.A. de C.V.
Nombre com.: Montajes Profesionales Industriales
Teléfono:    7748 1970
WhatsApp:    +503 7748 1970
Link WA:     https://wa.me/50377481970
Correo:      ventas@moprinsa.com
Facebook:    https://www.facebook.com/moprinsa
Dirección:   Col. Acolhuatan, polígono 8, número 31,
             Ciudad Delgado, San Salvador, El Salvador
Fundación:   22 de julio de 1999
```

---

## NAVEGACIÓN (Header — todas las páginas)

```
Inicio
Quiénes Somos
Servicios
  └── Área Industrial
        ├── Fabricación
        ├── Montaje
        └── Mantenimientos
  └── Área Comercial
        ├── Mobiliario
        └── Accesorios
Proyectos
Contáctanos

CTA del header: "Solicitar presupuesto" → https://wa.me/50377481970
```

---

## PÁGINA: INICIO (index.html)

### Hero

```
Título principal:
"Más de 25 años fabricando soluciones en metal para la industria salvadoreña"

Subtítulo:
"Fabricación, montaje y mantenimiento de piezas y maquinaria industrial.
Mobiliario y accesorios en acero inoxidable a medida."

CTA principal:   "Solicitar presupuesto"  → https://wa.me/50377481970
CTA secundario:  "Ver nuestros servicios" → /servicios/industrial.html

Imagen de fondo: placeholder industrial (soldadura / estructuras metálicas)
```

---

### Sección: Nuestros Servicios (dos bloques)

```
BLOQUE 1 — ÁREA INDUSTRIAL
Ícono: engranaje / industria (Font Awesome: fa-industry)
Título: "Área Industrial"
Descripción:
"Fabricación de piezas y maquinaria, montaje de equipos y estructuras,
y mantenimiento preventivo y correctivo para la industria en general."
Enlace: "Ver servicios industriales →" → /servicios/industrial.html

BLOQUE 2 — ÁREA COMERCIAL
Ícono: herramienta / acero (Font Awesome: fa-tools)
Título: "Área Comercial"
Descripción:
"Mobiliario en acero inoxidable y hierro hecho completamente a medida,
y accesorios decorativos y funcionales en acero inoxidable pulido."
Enlace: "Ver servicios comerciales →" → /servicios/comercial.html
```

---

### Sección: Sectores que Atendemos

```
Título de sección: "Sectores que atendemos"

1. Industria Alimentaria y de Bebidas
   "Fabricamos tanques, tuberías con soldadura sanitaria y equipos
   de proceso que cumplen los estándares de la industria alimentaria."

2. Industria Farmacéutica y Química
   "Sistemas de tuberías para ácidos, intercambiadores de temperatura
   y equipos de proceso fabricados con los materiales adecuados."

3. Hostelería y Cocinas Industriales
   "Mobiliario en acero inoxidable a medida para restaurantes, hoteles
   y cocinas que exigen calidad y durabilidad."

4. Manufactura e Industria en General
   "Montaje de equipos, instalaciones industriales, mantenimiento
   preventivo y correctivo para cualquier tipo de planta."
```

---

### Sección: ¿Por qué elegirnos?

```
Título: "¿Por qué elegir a Moprinsa?"

PUNTO 1
Ícono: fa-award
Título: "25+ años de experiencia"
Texto: "Desde 1999 fabricando y montando soluciones industriales
en El Salvador. Una trayectoria que respalda cada proyecto."

PUNTO 2
Ícono: fa-drafting-compass
Título: "Soluciones a medida"
Texto: "Cada proyecto es único. Nos adaptamos a las necesidades
específicas de cada cliente, sin soluciones genéricas."

PUNTO 3
Ícono: fa-medal
Título: "Calidad garantizada"
Texto: "Trabajamos con los materiales adecuados para cada aplicación
y garantizamos calidad en cada trabajo que entregamos."

PUNTO 4
Ícono: fa-cogs
Título: "Servicio integral"
Texto: "Fabricamos, montamos y mantenemos. Un solo proveedor
que cubre todo el ciclo de vida de sus equipos industriales."
```

---

### Sección: Proyectos Destacados

```
Título: "Nuestros proyectos"
Subtítulo: "Una muestra de nuestro trabajo en industria y comercio"

Grid de 6 imágenes placeholder (Unsplash — industrial)
Botón: "Ver todos los proyectos →" → /proyectos.html

[PENDIENTE: fotos reales del cliente]
```

---

### Sección: Contacto Rápido

```
Título: "¿Listo para cotizar su proyecto?"
Subtítulo: "Contáctenos ahora y le respondemos a la brevedad."

Teléfono:  7748 1970
WhatsApp:  +503 7748 1970  →  https://wa.me/50377481970
Correo:    ventas@moprinsa.com
```

---

## PÁGINA: QUIÉNES SOMOS (quienes-somos.html)

```
Título: "Quiénes Somos"

HISTORIA
"MOPRINSA — Montajes Profesionales Industriales — nació el 22 de julio de 1999
en Ciudad Delgado, San Salvador, con el propósito de ofrecer soluciones
integrales en metal-mecánica para la industria salvadoreña.

Durante más de 25 años hemos fabricado piezas y maquinaria, montado equipos
y estructuras, y brindado mantenimiento a empresas de los sectores alimentario,
farmacéutico, manufacturero y comercial de El Salvador.

Nos especializamos en acero inoxidable para aplicaciones que exigen los más
altos estándares de calidad: desde tuberías con soldadura sanitaria hasta
mobiliario y accesorios de acabado impecable."

MISIÓN
[PENDIENTE — confirmar con cliente]
Placeholder: "Ofrecer soluciones integrales de fabricación, montaje y
mantenimiento en metal-mecánica, adaptadas a las necesidades específicas
de cada cliente, con calidad garantizada y compromiso en cada proyecto."

VISIÓN
[PENDIENTE — confirmar con cliente]
Placeholder: "Ser el referente de la industria metal-mecánica en El Salvador,
reconocidos por nuestra experiencia, calidad y capacidad de personalización."

VALORES
1. Calidad       — En cada pieza, cada soldadura, cada entrega
2. Compromiso    — Con el proyecto y con la satisfacción del cliente
3. Experiencia   — 25+ años de conocimiento técnico acumulado
4. Personalización — Sin soluciones genéricas; cada proyecto es único
```

---

## PÁGINA: SERVICIOS — ÁREA INDUSTRIAL (servicios/industrial.html)

```
Título: "Área Industrial"
Descripción:
"Ofrecemos un servicio integral para la industria: fabricamos las piezas
y equipos que necesita, los montamos en su planta y los mantenemos en
óptimas condiciones. Un solo proveedor para todo el ciclo industrial."

Sub-servicios:
→ Fabricación     /servicios/fabricacion.html
→ Montaje         /servicios/montaje.html
→ Mantenimientos  /servicios/mantenimientos.html
```

---

## PÁGINA: FABRICACIÓN (servicios/fabricacion.html)

```
Título: "Fabricación"
Subtítulo: "Piezas y maquinaria industrial a medida en hierro y acero inoxidable"

DESCRIPCIÓN PRINCIPAL:
"Fabricamos piezas, equipos y maquinaria industrial completamente a medida,
trabajando con hierro y acero inoxidable según los requerimientos de cada
aplicación. Nuestro equipo técnico cuenta con más de 25 años de experiencia
en metal-mecánica y soldadura industrial."

LO QUE FABRICAMOS:
• Tuberías en acero inoxidable con soldadura sanitaria
• Tanques con chaquetas y agitadores
• Tolvas, serpentines y bases para motores
• Tapaderas y componentes de proceso
• Sistemas de tubería para vapor, agua, aire, ácidos y combustibles
• Bandas transportadoras
• Chimeneas industriales
• Intercambiadores de temperatura
• Pulido y acabado en acero inoxidable

CTA: "Cotice su proyecto" → https://wa.me/50377481970
Imagen placeholder: soldadura / tubería acero inoxidable
```

---

## PÁGINA: MONTAJE (servicios/montaje.html)

```
Título: "Montaje Industrial"
Subtítulo: "Instalación y puesta en marcha de equipos industriales"

DESCRIPCIÓN PRINCIPAL:
"Nos encargamos del traslado, instalación y puesta en marcha de sus equipos
industriales. Contamos con técnicos especializados que garantizan una conexión
correcta y segura a sus instalaciones existentes."

LO QUE HACEMOS:
• Traslado de equipos industriales
• Instalación de equipos nuevos
• Instalaciones de gas propano
• Instalaciones eléctricas industriales
• Conexión de máquinas a instalaciones existentes
• Puesta en marcha y pruebas con técnicos especializados

CTA: "Cotice su proyecto" → https://wa.me/50377481970
Imagen placeholder: montaje industrial / instalación de equipo
```

---

## PÁGINA: MANTENIMIENTOS (servicios/mantenimientos.html)

```
Título: "Mantenimientos"
Subtítulo: "Preventivo y correctivo para piezas y maquinaria industrial"

DESCRIPCIÓN PRINCIPAL:
"Mantenemos sus equipos e instalaciones en óptimas condiciones para evitar
paros no planificados y extender la vida útil de su maquinaria. Ofrecemos
tanto mantenimiento preventivo programado como atención correctiva de urgencia."

LO QUE HACEMOS:
• Mantenimiento preventivo programado de maquinaria industrial
• Mantenimiento correctivo y reparación de equipos
• Revisión y reparación de piezas metálicas
• Diagnóstico de fallas en equipos industriales

CTA: "Solicite mantenimiento" → https://wa.me/50377481970
Imagen placeholder: mantenimiento de maquinaria industrial
```

---

## PÁGINA: SERVICIOS — ÁREA COMERCIAL (servicios/comercial.html)

```
Título: "Área Comercial"
Descripción:
"Fabricamos mobiliario y accesorios en acero inoxidable con un nivel de
acabado y personalización que los productos estándar del mercado no pueden
ofrecer. Cada pieza es diseñada y fabricada a medida."

Sub-servicios:
→ Mobiliario  /servicios/mobiliario.html
→ Accesorios  /servicios/accesorios.html
```

---

## PÁGINA: MOBILIARIO (servicios/mobiliario.html)

```
Título: "Mobiliario en Acero Inoxidable"
Subtítulo: "Fabricado completamente a medida, con calidad industrial"

DESCRIPCIÓN PRINCIPAL:
"Diseñamos y fabricamos mobiliario en acero inoxidable y hierro pensado para
quienes no se conforman con productos estándar. Cada mueble se fabrica según
las medidas, especificaciones y requerimientos exactos del cliente — cocinas
industriales, mesones, estantes, estructuras de servicio y más."

APLICACIONES:
• Cocinas industriales y de restaurante
• Mesones y superficies de trabajo
• Estantes y almacenamiento industrial
• Mobiliario para hoteles y hostelería
• Equipos para industria alimentaria
• Cualquier mobiliario metálico a medida

CTA: "Solicite su cotización" → https://wa.me/50377481970
Imagen placeholder: mobiliario acero inoxidable / cocina industrial
```

---

## PÁGINA: ACCESORIOS (servicios/accesorios.html)

```
Título: "Accesorios en Acero Inoxidable"
Subtítulo: "Funcionalidad y acabado impecable para arquitectura y comercio"

DESCRIPCIÓN PRINCIPAL:
"Fabricamos accesorios en acero inoxidable pulido que combinan funcionalidad
con un acabado estético de alto nivel. Ideales para proyectos de arquitectura,
comercio y espacios que requieren materiales duraderos y de excelente presencia."

LO QUE FABRICAMOS:
• Barandales y pasamanos
• Puertas y portones en acero inoxidable
• Fachadas y recubrimientos metálicos
• Rótulos en acero inoxidable
• Accesorios decorativos en acero inoxidable pulido

CTA: "Solicite su cotización" → https://wa.me/50377481970
Imagen placeholder: barandal / fachada en acero inoxidable
```

---

## PÁGINA: PROYECTOS (proyectos.html)

```
Título: "Nuestros Proyectos"
Subtítulo: "Más de 25 años de trabajo en industria y comercio en El Salvador"

Filtros: Todos | Industrial | Comercial

Grid: mínimo 12 imágenes con lightbox
[PENDIENTE: fotos reales del cliente — esta es la prioridad máxima]

Texto bajo el grid:
"¿Le interesa un proyecto similar? Contáctenos y le brindamos una cotización."
CTA: "Solicitar cotización" → https://wa.me/50377481970
```

---

## PÁGINA: CONTÁCTANOS (contacto.html)

```
Título: "Contáctenos"
Subtítulo: "Estamos listos para cotizar su proyecto"

FORMULARIO:
- Nombre completo        (text, required)
- Correo electrónico     (email, required)
- Teléfono               (tel)
- Servicio de interés    (select):
    · Fabricación industrial
    · Montaje industrial
    · Mantenimiento
    · Mobiliario en acero inoxidable
    · Accesorios en acero inoxidable
    · Otro
- Mensaje / descripción del proyecto  (textarea, required)
- Botón: "Enviar mensaje"  → mailto:ventas@moprinsa.com

DATOS DE CONTACTO VISIBLES:
📞 Teléfono:   7748 1970
💬 WhatsApp:   +503 7748 1970  →  https://wa.me/50377481970
✉️  Correo:     ventas@moprinsa.com
📘 Facebook:   facebook.com/moprinsa
📍 Dirección:  Col. Acolhuatan, polígono 8, número 31,
               Ciudad Delgado, San Salvador, El Salvador

MAPA: Google Maps embebido
Buscar: "Col. Acolhuatan, polígono 8 #31, Ciudad Delgado, San Salvador"
```

---

## FOOTER (todas las páginas)

```
COLUMNA 1 — Marca
Logo de Moprinsa
"MOPRINSA S.A. de C.V. — Más de 25 años fabricando
soluciones en metal para la industria salvadoreña."

COLUMNA 2 — Links rápidos
Inicio
Quiénes Somos
Área Industrial
Área Comercial
Proyectos
Contáctanos

COLUMNA 3 — Contacto
📞 7748 1970
💬 https://wa.me/50377481970
✉️  ventas@moprinsa.com
📍 Col. Acolhuatan, polígono 8 #31,
   Ciudad Delgado, San Salvador

COLUMNA 4 — Redes
Facebook: https://www.facebook.com/moprinsa

LÍNEA DE COPYRIGHT:
"© 2026 MOPRINSA S.A. de C.V. — Ciudad Delgado, San Salvador, El Salvador"
```

---

## BOTÓN FLOTANTE WHATSAPP (todas las páginas)

```html
<!-- Botón flotante WhatsApp — esquina inferior derecha -->
<a href="https://wa.me/50377481970"
   target="_blank"
   rel="noopener"
   class="whatsapp-float"
   aria-label="Contactar por WhatsApp">
  <i class="fab fa-whatsapp"></i>
</a>
```

---

## META TAGS SEO (por página)

### index.html
```html
<title>MOPRINSA | Fabricación y Montaje Industrial en El Salvador</title>
<meta name="description" content="Más de 25 años fabricando piezas, maquinaria y estructuras metálicas en El Salvador. Montaje industrial, mantenimiento y mobiliario en acero inoxidable a medida.">
```

### quienes-somos.html
```html
<title>Quiénes Somos | MOPRINSA — Metal-mecánica desde 1999</title>
<meta name="description" content="MOPRINSA nació en 1999 en Ciudad Delgado, El Salvador. Más de 25 años de experiencia en fabricación, montaje y mantenimiento industrial.">
```

### servicios/fabricacion.html
```html
<title>Fabricación Industrial | MOPRINSA El Salvador</title>
<meta name="description" content="Fabricamos piezas, tanques, tuberías y maquinaria industrial en hierro y acero inoxidable a medida en El Salvador. Soldadura sanitaria y sistemas de proceso.">
```

### servicios/montaje.html
```html
<title>Montaje Industrial | MOPRINSA El Salvador</title>
<meta name="description" content="Instalación y montaje de equipos industriales en El Salvador. Instalaciones eléctricas, gas propano y puesta en marcha con técnicos especializados.">
```

### servicios/mantenimientos.html
```html
<title>Mantenimiento Industrial | MOPRINSA El Salvador</title>
<meta name="description" content="Mantenimiento preventivo y correctivo de piezas y maquinaria industrial en El Salvador. Evite paros no planificados con el respaldo de MOPRINSA.">
```

### servicios/mobiliario.html
```html
<title>Mobiliario en Acero Inoxidable | MOPRINSA El Salvador</title>
<meta name="description" content="Fabricamos mobiliario en acero inoxidable completamente a medida en El Salvador. Cocinas industriales, mesones y equipos para hostelería e industria alimentaria.">
```

### servicios/accesorios.html
```html
<title>Accesorios en Acero Inoxidable | MOPRINSA El Salvador</title>
<meta name="description" content="Barandales, pasamanos, puertas, fachadas y rótulos en acero inoxidable pulido. Fabricados a medida en El Salvador por MOPRINSA.">
```

### proyectos.html
```html
<title>Proyectos | MOPRINSA — Fabricación y Montaje Industrial</title>
<meta name="description" content="Galería de proyectos de MOPRINSA: fabricación, montaje industrial, mobiliario y accesorios en acero inoxidable realizados en El Salvador.">
```

### contacto.html
```html
<title>Contáctenos | MOPRINSA El Salvador — Tel. 7748 1970</title>
<meta name="description" content="Contáctenos para cotizar su proyecto industrial o comercial. MOPRINSA, Ciudad Delgado, San Salvador. Tel: 7748 1970 · ventas@moprinsa.com">
```

---

## OPEN GRAPH (todas las páginas — adaptar título/descripción por página)

```html
<meta property="og:type"        content="website">
<meta property="og:site_name"   content="MOPRINSA">
<meta property="og:locale"      content="es_SV">
<meta property="og:url"         content="https://moprinsa.com/">
<meta property="og:title"       content="MOPRINSA | Fabricación y Montaje Industrial en El Salvador">
<meta property="og:description" content="Más de 25 años fabricando piezas, maquinaria y estructuras metálicas en El Salvador. Montaje industrial, mantenimiento y mobiliario en acero inoxidable a medida.">
<meta property="og:image"       content="https://moprinsa.com/img/og-image.jpg">

<!-- Twitter Card -->
<meta name="twitter:card"        content="summary_large_image">
<meta name="twitter:title"       content="MOPRINSA | Fabricación y Montaje Industrial en El Salvador">
<meta name="twitter:description" content="Más de 25 años de experiencia en metal-mecánica industrial en El Salvador.">
```

---

*Contenido preparado por Douglas Johan López Landaverde — Mayo 2026*  
*Listo para integrar en el prototipo HTML/CSS/JS de MOPRINSA*
