Actúa como un Senior Frontend Engineer, UI/UX Designer y Creative Developer especializado en sitios de hospitalidad boutique. Vas a construir la web oficial de **Hotel Kyma**, un hotel boutique cerca de la playa en Playa del Carmen, Quintana Roo, México.

No rediseñes la página ni introduzcas una estética diferente. Tu objetivo es reproducir la dirección visual, estructura, composición y jerarquía de la referencia, adaptándola únicamente al negocio y contenido proporcionados.

====================================================================
0. CONTEXTO Y FUENTES DE VERDAD
====================================================================
Hay TRES referencias de web (carpeta `referencias/`) y 18 fotos reales del hotel:
- **REF-A (`19.jpg`) — "Kronos"**: define el HEADER y el HERO de todo el sitio. Ignora el marco del navegador, el texto "UX/UI Design", "2026" y el fondo desenfocado: son parte del mockup de presentación, no de la web.
- **REF-B (`20.jpg`) — "Hotel Mercure"**: define el SISTEMA DE COMPONENTES Y SECCIONES interiores (bloque imagen + texto con lista de características, cuadrícula de amenidades dentro de un marco con esquinas recortadas, tarjetas enmarcadas con listas de check, títulos flanqueados por líneas) y la PÁGINA DE DETALLE DE HABITACIÓN. Su texto es lorem ipsum y su marca es de otra empresa: no copies nada de su contenido, solo su lenguaje visual.
- **REF-C (`21.jpg`) — "Kassa"**: define la PALETA DE ACENTO (terracota/óxido + madera + crema), el LOGOTIPO (monograma cuadrado + wordmark centrado con descriptor pequeño debajo), el estilo del HEADER FIJO (franja terracota sólida con enlaces diminutos repartidos a lo ancho) y una SECCIÓN DE MARCA (foto de detalle de materiales con el wordmark centrado). Ignora el portátil y la escalera: son el mockup. No copies su nombre ni su logo.
- **Fotos del hotel (`1.jpg`–`18.jpg`)**: definen el CONTENIDO VISUAL y matizan la paleta (arena, madera de parota, ratán, barro, verde de palma).

Negocio: Hotel Kyma, hotel boutique cerca de la playa. Servicio cercano y de calidad. Público: familias, parejas y viajeros de negocios. Concepto: playa + cultura mexicana + hotel moderno. Emoción central: DESCANSO.
Dirección: Manzana 468, Lote 014, Av. 15 Norte esquina Calle 92 Norte, Playa del Carmen, Quintana Roo, México.

Datos que NO tenemos → placeholders marcados con `TODO:` en un único archivo `content/site.ts`: teléfono, WhatsApp, email, redes, precios, m² de cada habitación, distancia a la playa, horarios y nombre del restaurante, número de habitaciones, servicios no visibles en las fotos (Wi-Fi, desayuno, room service, etc.), motor de reservas, reseñas. No los inventes como si fueran reales.

====================================================================
1. DIRECCIÓN ARTÍSTICA
====================================================================
Fusión de las dos referencias:
- REF-A aporta: arquitectura contemporánea cálida mostrada a gran tamaño, hero en tarjeta con esquinas redondeadas separada del borde de la ventana, titular gigante en sans-serif mayúsculas blanco sobre el cielo, navegación dentro de una "pestaña" blanca que se funde con la imagen mediante curvas cóncavas, botón píldora translúcido, mini-tarjeta flotante con foto y botón oscuro. Sensación: moderna, premium, serena, mucho aire.
- REF-B aporta: elegancia clásica de hotel, fondo gris cálido muy claro, titulares en serif de alto contraste, texto pequeño gris, acentos verde olivo oscuro (en Kyma se sustituyen por terracota, ver REF-C), líneas finas de 1px, marcos decorativos con esquinas recortadas en cuarto de círculo invertido, iconografía de línea, mucho orden y simetría. Sensación: confiable, ordenada, detallista.
- REF-C aporta: calidez terracota, tipografía de marca elegante y espaciada, fotografía de DETALLE de materiales (textil, madera) en vez de solo espacios, composición centrada y simétrica.
- Las fotos aportan: calidez mexicana (madera, ratán, barro, palmeras, luz ámbar).
Resultado esperado: minimalismo cálido, lujo silencioso, energía baja, densidad de información baja, jerarquía muy clara (foto grande → titular → texto pequeño → CTA). Nada de colores saturados, blobs, glassmorphism fuerte ni gradientes llamativos: no existen en las referencias.

====================================================================
2. STACK
====================================================================
- Next.js (App Router) + TypeScript + Tailwind CSS. Deploy en Vercel.
- `next/image` en todas las imágenes (`priority` solo en el hero), `next/font/google` para fuentes (Manrope, Playfair Display, Marcellus).
- Iconos: `lucide-react` con `strokeWidth={1.25}`.
- Animaciones: CSS + IntersectionObserver propio (`useReveal`). Sin Framer Motion, GSAP ni librerías de slider.
- Respetar `prefers-reduced-motion`. `<html lang="es-MX">`. Todo el texto en `content/site.ts` (preparado para inglés más adelante; no implementar i18n ahora).

====================================================================
3. ASSETS (copiar de `referencias/` a `public/images/`)
====================================================================
- 17.jpg → `fachada.jpg` (render: edificio blanco, base de piedra, arcos, jardineras, cielo azul). HERO de la home: su composición (cielo arriba, arquitectura abajo) es la que pide REF-A. ⚠️ Mide solo 640×640 px: dejar `TODO: reemplazar por versión ≥ 2400 px de ancho`. Mientras tanto usar `restaurante.jpg` como hero si la fachada se ve pixelada a 1440 px, y la fachada en la mini-tarjeta.
- 18.jpg → `restaurante.jpg` · 6.jpg → `restaurante-cancel.jpg` · 5.jpg → `restaurante-2.jpg`
- 9.jpg → `suite-master.jpg` · 10.jpg → `habitacion-balcon.jpg` · 11.jpg → `habitacion-plantas.jpg` · 12.jpg → `habitacion-jardin.jpg` · 3.jpg → `habitacion-familiar.jpg`
- 8.jpg → `bano.jpg` (vertical)
- 13.jpg → `rooftop-atardecer.jpg` · 16.jpg → `rooftop-palapa.jpg` · 15.jpg → `rooftop-alberca.jpg` (nocturnas y de baja calidad: tamaño mediano como máximo)
Alt text descriptivo en español en todas.

====================================================================
4. DESIGN TOKENS (`app/globals.css` + `tailwind.config.ts`)
====================================================================
Colores (aproximados):
  --bg:            #F5F4F0   /* fondo general (gris cálido de REF-B) */
  --surface:       #FFFFFF   /* pestaña del nav, tarjetas, marco de la mini-tarjeta */
  --arena:         #EFE6D8   /* superficies alternas, tomado de los muros del hotel */
  --line:          #D8D3C9   /* bordes de 1px, marcos decorativos, divisores */
  --ink:           #262624   /* titulares */
  --text:          #4A4842   /* texto principal */
  --muted:         #8C8A84   /* texto secundario pequeño (REF-B) */
  --terracota:     #8E3E20   /* acento principal (REF-C): botones, flechas, checks, subtítulos */
  --terracota-700: #6F2F17   /* hover; franja del header fijo, barra superior y footer (REF-C) */
  --crema:         #F1E6D6   /* texto/logo sobre terracota (REF-C) */
  --palma:         #3E5A3B   /* solo botón flotante de WhatsApp */
  --parota:        #8A5A33   /* acento cálido secundario: detalles de iconos, hover de enlaces */
  --pill-dark:     #1C1C1C   /* botón "Explorar" de la mini-tarjeta (REF-A) */
  --on-image:      #FFFFFF
Overlay del hero: linear-gradient(180deg, rgba(0,0,0,.18) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 55%, rgba(0,0,0,.45) 100%) — el titular debe leerse sobre el cielo sin oscurecer la arquitectura.
Radios: --r-hero: 28px · --r-thumb: 20px · --r-pill: 9999px · --r-btn: 2px (botones rectos de REF-B) · --r-card: 0 (tarjetas de REF-B son rectas con esquinas recortadas).
Sombras: casi inexistentes. Solo la mini-tarjeta del hero: 0 18px 40px -16px rgba(0,0,0,.35).
Contenedor: `max-w-[1180px] mx-auto px-5 md:px-8`. Secciones: `py-20 md:py-28`.

====================================================================
5. TIPOGRAFÍA
====================================================================
- **Hero H1 (REF-A)**: sans geométrica, mayúsculas. Usar **Manrope 500** (alternativa: "Plus Jakarta Sans"). Tamaño clamp(56px, 9.5vw, 150px), line-height .92, letter-spacing -0.035em, color blanco.
- **Titulares de sección (REF-B)**: serif de alto contraste **Playfair Display 400**. H1 de página interior: clamp(40px, 5vw, 64px), line-height 1.05, centrado, blanco sobre foto. H2: clamp(30px, 3.2vw, 40px), line-height 1.2, color ink. H3 de tarjeta: 24px.
- **Subtítulo bajo H2 (REF-B "Services of the…")**: Manrope 500, 11px, color terracota, centrado, 8px debajo del H2.
- **Body**: Manrope 400, 14px, line-height 1.85, color muted (REF-B usa texto pequeño y gris). Párrafos de intro: 16px color text.
- **Navegación**: Manrope 600, 11–12px, mayúsculas, letter-spacing .06em, color ink (dentro de la pestaña blanca).
- **Botones**: Manrope 600, 11–12px, mayúsculas, letter-spacing .08em.
- **Texto inferior del hero (REF-A)**: Manrope 400, 15–16px, line-height 1.35, blanco, 3 líneas, max 34ch.
- **Labels de listas / amenidades**: Manrope 400, 12px, color text, precedidos por un triángulo ▸ de 6px color ink.
- **Logo / wordmark (REF-C)**: wordmark "KYMA" en **Marcellus 400** (alternativa: "Italiana"), letter-spacing .08em; descriptor debajo en Manrope 400, 10–11px, mayúsculas, letter-spacing .3em, en dos líneas centradas: "HOTEL BOUTIQUE" / "PLAYA DEL CARMEN". Monograma: cuadrado de 28px dividido en 4 celdas con formas geométricas simples (inspiradas en grecas mayas/arcos, NO copiar el de REF-C), color crema o ink. `Logo.tsx` con variantes `horizontal` (monograma + KYMA, para headers) y `stacked` (wordmark centrado + descriptor, para la sección de marca y footer). Dejar listo para reemplazar por SVG final.

====================================================================
6. COMPONENTES BASE (`components/ui/`)
====================================================================
- `NotchedFrame` (REF-B): contenedor con borde 1px `--line` cuyas 4 esquinas están recortadas con un cuarto de círculo cóncavo de 18–22px de radio (el borde sigue la curva hacia adentro). Implementar con SVG absoluto que dibuja el contorno (`vector-effect: non-scaling-stroke`) o con 4 pseudo-elementos que tapan la esquina y dibujan el arco. Prop `title`: el título se coloca centrado sobre el borde superior, con fondo `--bg` y padding horizontal 24px para "cortar" la línea (como "Room Facilities" en REF-B).
- `FramedImage` (REF-B): imagen rectangular con un marco de 1px blanco interior inset 14px con las mismas esquinas cóncavas, y controles de slider: 2 botones cuadrados de 28px color terracota con chevron blanco, centrados verticalmente en los bordes izquierdo y derecho (solapando el borde 50%). Slider propio con scroll-snap o transición de opacidad; flechas accesibles (`aria-label`), soporte teclado y swipe.
- `LinedHeading` (REF-B "Related Room"): título serif centrado flanqueado por dos líneas de 1px `--line` de ~140px a cada lado.
- `FeatureList` (REF-B): lista en 2 columnas, cada fila con ▸ + label, separada por divisores de 1px `--line` a lo ancho del bloque; filas de 32px de alto.
- `CheckList` (REF-B): items con un círculo terracota de 12px con check blanco + texto 11–12px, en 2 columnas, gap vertical 10px.
- `AmenityItem` (REF-B): icono de línea 40px centrado (lucide, stroke 1.25, color ink con un detalle en parota u terracota) + label debajo con ▸, y un divisor de 1px debajo de cada item (no a lo ancho completo: ~70% del ancho de la celda).
- `Button`: variantes `terracota` (fondo terracota, texto blanco, altura 34–40px, padding 0 22px, radio 2px), `outline-light` (borde 1px blanco, texto blanco, transparente — "BOOK ROOM" de REF-B), `pill-glass` (REF-A: píldora, borde 1px rgba(255,255,255,.45), fondo rgba(255,255,255,.12) + backdrop-blur 8px, texto blanco 13px sin mayúsculas), `pill-dark` (REF-A: píldora negra, texto blanco 12px, altura 34px), `icon-square` (cuadrado terracota 28px con flecha → blanca, junto al teléfono en REF-B).
  Estados (no visibles en las referencias, implementar coherentes): hover terracota → terracota-700; outline-light/pill-glass → fondo blanco y texto ink; pill-dark → fondo #000 y flecha que aparece; active translateY(1px); focus-visible outline 2px terracota (o blanco sobre imagen) offset 3px; disabled opacidad .45. Transición 200ms.
- `Container`, `Eyebrow` (no hay eyebrows en las referencias: no usarlos en exceso).

====================================================================
7. HEADER + HERO (REF-A) — `components/layout/HeroShell.tsx`
====================================================================
Estructura exacta:
- La página tiene fondo `--surface` (blanco) alrededor del hero. El hero es una tarjeta con `margin: 10px` (desktop 12px), `border-radius: 28px`, `overflow: hidden`, altura `calc(100svh - 24px)` (mín. 620px).
- Imagen de fondo full-cover, `object-position: center 60%`, + overlay del token.
- **Pestaña de navegación**: centrada horizontalmente en el borde superior, color `--surface`, ancho ~42% del hero (mín. 460px), alto 64px. Sus esquinas inferiores son redondeadas (radio 28px) y en los extremos superiores la forma se funde con el borde superior blanco mediante curvas cóncavas (radio 28px) — es decir, el blanco del marco "baja" hacia la imagen formando una lengüeta. Implementar con un SVG path o con pseudo-elementos `::before/::after` de 28×28 con `radial-gradient(circle at 0 100%, transparent 27.5px, var(--surface) 28px)`.
  Dentro: 4–5 enlaces en fila, gap 32px, centrados verticalmente: NOSOTROS · HABITACIONES · RESTAURANTE · ROOFTOP · CONTACTO. Hover: color terracota + subrayado de 1px.
- **Logo**: arriba-izquierda sobre la imagen, a 48px del borde izquierdo y alineado verticalmente con la pestaña, blanco, ~26px de alto.
- **CTA**: arriba-derecha, alineado con la pestaña, botón `pill-glass` "Reservar estancia" (alto 38px, padding 0 22px).
- **H1**: "DESCANSO / FRENTE AL CARIBE" en 2 líneas, mayúsculas, alineado a la izquierda, empezando al ~14% del ancho del hero y con su parte superior al ~22% de la altura. Ocupa ~65% del ancho. Ocupa la zona de cielo.
  Efecto de profundidad de REF-A (el edificio tapa parte de la última palabra de la primera línea): OPCIONAL. Implementarlo solo si existe `public/images/fachada-recorte.png` (fachada sin cielo con transparencia, `TODO`), colocándola en una capa por encima del H1. Si no existe, el H1 va completamente visible por encima de la imagen.
- **Texto inferior izquierdo**: a 64px de la izquierda y 56px del borde inferior, 3 líneas: "Hotel boutique en Playa del Carmen que une / la calma del mar, la calidez mexicana / y un servicio cercano."
- **Mini-tarjeta flotante** (abajo-derecha, a 48px del borde derecho y 40px del inferior): ~200×210px desktop, borde 5px blanco, radio 20px, sombra del token; dentro una foto (`suite-master.jpg` o `fachada.jpg`, object-cover) y, centrado abajo dentro de la foto a 10px del borde, botón `pill-dark` "Ver habitaciones". Hover: la foto hace zoom 1.05.
- Al hacer scroll más allá del hero aparece un header fijo compacto estilo REF-C: alto 60px, fondo sólido `--terracota-700`, monograma crema a la izquierda, enlaces en Manrope 500 10–11px mayúsculas letter-spacing .25em color crema REPARTIDOS a lo ancho (`justify-between` en el espacio central), y a la derecha botón píldora con borde 1px crema "Reservar". Transición de entrada translateY(-100%) → 0.
- Mobile (<768px): margen 8px, radio 20px; la pestaña se reduce a un botón de menú centrado (pestaña de 120×52 con icono `Menu`), logo a la izquierda, CTA a la derecha como icono de calendario dentro de un círculo glass. H1 clamp mínimo 48px en 3 líneas, empezando al 8% izquierdo. Texto inferior encima de la mini-tarjeta, mini-tarjeta 140×150 alineada a la derecha. Menú a pantalla completa fondo `--bg`, enlaces en Playfair 34px, cierre con `X`, `Esc`, foco atrapado.
- Tablet: pestaña al 60% del ancho, gap de enlaces 20px.

====================================================================
8. HOME — SECCIONES (fondo `--bg`, sistema REF-B)
====================================================================
8.1 `Intro` — bloque imagen + texto (REF-B "Double Deluxe with Ocean View")
- Grid 2 columnas 50/50, gap 72px, alineado al centro vertical. Izquierda `FramedImage` 4:3 con slider (`habitacion-balcon.jpg`, `bano.jpg`, `habitacion-jardin.jpg`). Derecha:
  - H2 en 2 líneas: "Un refugio moderno / con alma mexicana".
  - Párrafo 14px muted (~35 palabras): trato cercano, madera de parota, barro y ratán, luz cálida, a pasos del mar.
  - `FeatureList` 2×2: "A {TODO} min de la playa" · "Familias, parejas y negocios" · "Restaurante de cocina mexicana" · "Rooftop con alberca".
  - Fila final: teléfono `TODO` + `icon-square`, separador vertical de 1px, botón `terracota` "Reservar".

8.2 `Rooms` — `LinedHeading` "Nuestras habitaciones" + subtítulo terracota pequeño "Espacios pensados para descansar".
- Grid de 3 columnas (2 tablet, carrusel con scroll-snap en mobile) con 5 tarjetas (la 4ª y 5ª en una segunda fila centrada). Tarjeta (inferida, porque REF-B corta en "Related Room"; mantener su lenguaje): foto 4:3 sin radio, debajo título Playfair 22px, línea muted con "Hasta X huéspedes · Cama King", precio `Desde ${TODO} MXN` y enlace "Ver habitación ▸" en terracota. Hover: zoom 1.04 de la foto y el enlace se subraya.
- Contenido (nombres sugeridos, editables): Suite Kyma (`suite-master.jpg`: sala, barra, tina exenta) · Habitación Balcón (`habitacion-balcon.jpg`) · Habitación Jardín (`habitacion-jardin.jpg`) · Habitación Familiar (`habitacion-familiar.jpg`) · Habitación Selva (`habitacion-plantas.jpg`, escritorio, ideal negocios).

8.3 `HotelAmenities` — `NotchedFrame` con título "Comodidades" sobre el borde y subtítulo terracota "En todas nuestras habitaciones".
- Grid 4 columnas × 2–3 filas (2 columnas mobile), padding interno 56px 48px, gap vertical 40px, `AmenityItem`. Solo lo visible en las fotos: Aire acondicionado (`AirVent`), Ventilador de techo (`Fan`), Smart TV (`Tv`), Regadera de lluvia (`ShowerHead`), Tina exenta en suite (`Bath`), Doble lavabo (`Droplets`), Clóset abierto (`Shirt`), Balcón en habitaciones seleccionadas (`Sun`). Items extra (Wi-Fi, caja fuerte, room service…) solo como `TODO` desactivados en `content/site.ts`.

8.4 `Restaurant` — bloque imagen + texto INVERTIDO (texto izquierda, `FramedImage` derecha con slider `restaurante.jpg`, `restaurante-cancel.jpg`, `restaurante-2.jpg`).
- H2 "Sabores de México / bajo la pérgola" · párrafo · `FeatureList`: "Cocina mexicana de autor" · "Ingredientes locales" · "Horario {TODO}" · "Abierto a visitantes {TODO}" · botón `terracota` "Reservar mesa".

8.5 `Rooftop` — mismo bloque, orientación normal (imagen izquierda).
- Slider: `rooftop-atardecer.jpg`, `rooftop-palapa.jpg`, `rooftop-alberca.jpg`. Por su baja calidad, el `FramedImage` aquí es más pequeño (5/12 columnas) y lleva un overlay rgba(20,24,40,.15).
- H2 "Atardeceres / desde el rooftop" · párrafo (alberca en azotea, palapa de carrizo con lámparas artesanales, vista a la ciudad) · `FeatureList`: "Alberca en azotea" · "Palapa con lámparas artesanales" · "Vista al atardecer" · "Ideal para relajarse en pareja".

8.6 `Highlights` — dos `NotchedFrame` lado a lado (1 columna en mobile), gap 48px, cada uno con título Playfair 24px centrado y `CheckList` en 2 columnas:
- "Para quién es Kyma": Familias · Parejas · Viajes de negocios · Escapadas de fin de semana · Estancias largas {TODO} · Grupos pequeños {TODO}.
- "Servicios del hotel": Restaurante · Rooftop con alberca · Atención personalizada · Recomendaciones locales · Traslados {TODO} · Estacionamiento {TODO}.

8.7 `Location` — `LinedHeading` "Ubicación"; debajo grid 2 columnas: izquierda `<address>` con la dirección completa, `FeatureList` de referencias cercanas (`TODO`), botones `terracota` "Cómo llegar" (Google Maps con la dirección) y `outline` oscuro "WhatsApp". Derecha: iframe de Google Maps `loading="lazy"` dentro de un `NotchedFrame` sin título, filtro `grayscale(.4)`.

8.7b `BrandInterlude` (REF-C) — entre Location y FinalCta
- Franja a ancho completo, alto 70vh desktop / 55vh mobile, sin radio. Foto de DETALLE de materiales con tono cálido: recorte cerrado de la cabecera de parota y el textil de la cama (`habitacion-balcon.jpg`, `object-position` sobre la cabecera) o de las sillas de ratán (`restaurante.jpg`). Overlay `--terracota-700` al 45% con `mix-blend-mode: multiply` para lograr el tono óxido monocromo de REF-C.
- Centro exacto: `Logo` variante `stacked` en crema: "KYMA" clamp(56px, 8vw, 110px) + "HOTEL BOUTIQUE" + "PLAYA DEL CARMEN". Nada más: sin botones ni párrafos.
- `TODO`: sustituir por una foto de detalle dedicada (textil mexicano a rayas, madera, barro) en alta resolución.

8.8 `FinalCta` — franja con foto (`habitacion-plantas.jpg`) dentro de la misma tarjeta redondeada del hero (margen 12px, radio 28px, alto 60vh), overlay oscuro, título Playfair blanco centrado "Tu descanso empieza aquí", subtítulo pequeño blanco y botón `outline-light` "Reservar estancia" (el mismo tratamiento que el hero de REF-B).

8.9 `Footer` (no visible en las referencias; inferido coherente con la barra superior de REF-B y la franja terracota de REF-C): fondo `--terracota-700`, texto crema 75%, 4 columnas: `Logo` stacked en crema · navegación · contacto (dirección, `TODO` teléfono/email/WhatsApp) · redes (`TODO`). Franja inferior con línea 1px blanco/15%: © año Hotel Kyma · Aviso de privacidad. Mobile 1 columna.

8.10 Botón flotante de WhatsApp (círculo terracota 52px, icono `MessageCircle` blanco), visible después del hero.

====================================================================
9. PÁGINA DE DETALLE DE HABITACIÓN — `app/habitaciones/[slug]/page.tsx` (REF-B completa)
====================================================================
Generar estática para las 5 habitaciones (`generateStaticParams`) desde `content/site.ts`.
1. Barra superior delgada color `--terracota-700` (alto 6–8px) como en REF-B.
2. Hero: misma tarjeta redondeada de la home (margen, radio, header con pestaña), alto 78vh, foto de la habitación, overlay más oscuro (rgba(0,0,0,.35) uniforme). Contenido centrado abajo-centro (al ~68% de altura): H1 Playfair blanco con el nombre ("Suite Kyma"), subtítulo Manrope 13px blanco ("Amplitud, luz cálida y tina exenta"), botón `outline-light` "RESERVAR" (alto 34px, padding 0 28px).
3. Bloque imagen + texto (igual que 8.1): `FramedImage` con slider de fotos de esa habitación (+ `bano.jpg`); a la derecha H2 en 2 líneas (ej. "Suite Kyma con / sala y tina exenta"), párrafo, `FeatureList` 2×2 ("{TODO} m²" · "Hasta 4 huéspedes" · "Cama King" · "Tina exenta"), fila teléfono + `icon-square` + separador + botón `terracota` "Reservar".
4. `NotchedFrame` "Comodidades de la habitación" + subtítulo terracota "Servicios de la Suite Kyma" + cuadrícula 4×N de `AmenityItem` (solo las de esa habitación).
5. Dos `NotchedFrame`: "Lo mejor de la suite" y "Servicios del hotel", con `CheckList` 2 columnas.
6. `LinedHeading` "Otras habitaciones" + 3 tarjetas de habitación (las demás).
7. `FinalCta` y footer.
Metadata dinámica por habitación (title, description, OG con su foto).

====================================================================
10. ESPACIADO Y GRID
====================================================================
- Grid de 12 columnas, gap 24px. Bloques imagen+texto: 6/6 con gap 72px (imagen ~470px de ancho en 1180).
- Separación entre secciones 96–120px desktop, 72px mobile. Dentro del bloque de texto: H2 → párrafo 20px, párrafo → FeatureList 28px, FeatureList → fila CTA 24px.
- Marcos `NotchedFrame`: separación con el contenido 48–56px; el título corta la línea superior.
- Simetría casi total en las secciones REF-B; la única asimetría es la del hero REF-A (H1 a la izquierda, mini-tarjeta abajo-derecha).

====================================================================
11. RESPONSIVE
====================================================================
Desktop ≥1024: lo descrito. Tablet 768–1023: bloques imagen+texto apilados (imagen arriba, ancho completo, texto debajo), amenidades 3 columnas, highlights apilados, tarjetas 2 columnas. Mobile <768: padding 20px, H2 28–30px, amenidades 2 columnas, FeatureList 1 columna, CheckList 1 columna, tarjetas en carrusel con snap, botones de ancho completo cuando van solos, `NotchedFrame` con radio de esquina 14px y padding 28px 20px. Targets táctiles ≥44px. No eliminar secciones ni cambiar el orden.

====================================================================
12. MICROINTERACCIONES (recomendadas; las referencias son estáticas)
====================================================================
- Reveal al scroll: fade + translateY(20px), 600ms, stagger 70ms en cuadrículas.
- Hero: H1 entra línea por línea (translateY 100% → 0 con máscara), mini-tarjeta entra con fade + scale .96 → 1 con 300ms de retraso.
- Header compacto que aparece al pasar el hero.
- Sliders de `FramedImage` con crossfade 500ms.
- Hover zoom en fotos de tarjetas y en la mini-tarjeta.
- Sin parallax ni animaciones llamativas.

====================================================================
13. ARQUITECTURA
====================================================================
app/ layout.tsx · page.tsx · habitaciones/[slug]/page.tsx · globals.css · sitemap.ts · robots.ts
components/
  layout/   HeroShell.tsx · NavTab.tsx · StickyHeader.tsx · MobileMenu.tsx · Footer.tsx · WhatsAppFab.tsx
  sections/ Intro.tsx · Rooms.tsx · HotelAmenities.tsx · Restaurant.tsx · Rooftop.tsx · Highlights.tsx · Location.tsx · BrandInterlude.tsx · FinalCta.tsx · RoomDetail.tsx
  ui/       Button.tsx · NotchedFrame.tsx · FramedImage.tsx · LinedHeading.tsx · FeatureList.tsx · CheckList.tsx · AmenityItem.tsx · RoomCard.tsx · SplitBlock.tsx (imagen+texto, prop `reverse`) · Logo.tsx · Container.tsx
content/ site.ts
lib/ useReveal.ts · whatsapp.ts
public/images/

====================================================================
14. REGLAS DE IMPLEMENTACIÓN
====================================================================
- Código limpio, TypeScript estricto, componentes reutilizables (`SplitBlock` se usa en Intro, Restaurant, Rooftop y RoomDetail; no duplicar).
- HTML semántico: un `h1` por página, `nav`, `main`, `section` con `aria-labelledby`, `address`, `footer`.
- Accesibilidad: contraste AA (texto muted #8C8A84 solo ≥14px; si no pasa AA, oscurecer a #76736C), foco visible, teclado en sliders y menú, `aria-current` en navegación, alt en imágenes.
- Colores, radios y espaciados solo vía tokens.
- SEO: metadata, Open Graph, JSON-LD `Hotel` con la dirección.
- Rendimiento: Lighthouse móvil ≥ 90, `sizes` correctos, lazy loading, sin dependencias innecesarias. Server components por defecto; `"use client"` solo en sliders, menú, header fijo y FAB.

====================================================================
15. FIDELIDAD A LA REFERENCIA
====================================================================
- Respetar la composición del hero de REF-A: tarjeta redondeada con margen, pestaña blanca con curvas cóncavas, logo izquierda, píldora glass derecha, H1 gigante en mayúsculas sobre el cielo, texto de 3 líneas abajo-izquierda, mini-tarjeta con borde blanco y píldora negra abajo-derecha.
- Respetar el sistema de REF-B: fondo gris cálido, serif de alto contraste, texto pequeño gris, acentos (terracota en lugar del olivo original), líneas de 1px, esquinas cóncavas en marcos e imágenes, títulos que cortan la línea del marco, triángulos ▸ y checks olivo, iconos de línea.
- Respetar proporciones, jerarquía, spacing, alineaciones y tamaños relativos descritos.
- Respetar colores (neutros + terracota + toques de madera) y tipografías aproximadas.
- Respetar bordes, radios (redondeado solo en el hero/mini-tarjeta/píldoras; el resto recto o con esquinas cóncavas) y la ausencia casi total de sombras.
- Respetar la posición de las imágenes, la densidad visual baja y el ritmo entre secciones.
- Respetar REF-C: acento terracota, franja del header fijo con enlaces repartidos, wordmark centrado y espaciado, sección de marca monocroma.
- No convertirlo en una plantilla genérica de hotel.

No rediseñes la página ni introduzcas una estética diferente. Tu objetivo es reproducir la dirección visual, estructura, composición y jerarquía de la referencia, adaptándola únicamente al negocio y contenido proporcionados.

====================================================================
16. ENTREGA
====================================================================
1. Crear el proyecto, copiar y renombrar las imágenes, implementar home y páginas de habitación.
2. `npm run build` y `npm run lint` sin errores.
3. Capturas con Playwright a 1440, 768 y 390 px; compararlas con `referencias/19.jpg` (hero), `referencias/20.jpg` (secciones) y `referencias/21.jpg` (paleta, logo, header fijo, sección de marca) y corregir diferencias.
4. Listar al final todos los `TODO:` de `content/site.ts`.
