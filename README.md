# Fundación Casa Legal — sitio web

Sitio estático (SvelteKit 3 + Svelte 5) de la Fundación Casa Legal, con animaciones de scroll, una escena 3D en el hero y páginas propias para cada área de asesoría.

Paleta: negro, blanco marfil, dorado y verde esmeralda. Tipografías: Cormorant Garamond (títulos), Manrope (texto) y JetBrains Mono (etiquetas).

---

## 1. Cómo ejecutarlo

Requisitos: Node 20 o superior.

```bash
npm install
```

```bash
npm run dev
```

Abre la dirección que muestra la terminal **agregando `/fundacion/`** al final (ej. `http://localhost:5173/fundacion/`).

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga automática |
| `npm run check` | Revisa tipos y errores (svelte-check) |
| `npm run build` | Genera el sitio estático en la carpeta `build/` |
| `npm run preview` | Sirve la versión compilada para revisarla |
| `node scripts/og.mjs` | Regenera `static/og.png` (imagen para redes) desde `static/og.svg` |

### Publicar

El sitio está configurado para vivir en **https://www.casalegalbolivia.com/fundacion/**.

1. `npm run build`
2. Sube **el contenido** de la carpeta `build/` a la carpeta `/fundacion/` de tu hosting.

¿Prefieres un subdominio (ej. `fundacion.casalegalbolivia.com`)? Compila sin carpeta base y cambia `domain` en `src/lib/site.ts`:

```bash
BASE_PATH="" npm run build
```

> Nota: los buscadores solo leen `robots.txt` en la raíz del dominio. Si publicas en `/fundacion/`, agrega la línea `Sitemap: https://www.casalegalbolivia.com/fundacion/sitemap.xml` al `robots.txt` principal del dominio.

---

## 2. Páginas (URLs)

| URL | Contenido |
|---|---|
| `/fundacion/` | Inicio: pantalla de carga, hero 3D, manifiesto, consultas con maqueta de chat, carril horizontal de áreas, mosaico de compromisos, método C·A·S·A, cifras, comparador antes/después, orientador, preguntas frecuentes y contacto |
| `/fundacion/areas/` | Todas las áreas, con filtros animados y buscador |
| `/fundacion/areas/[área]/` | 8 páginas generadas automáticamente: familia, violencia, trabajo, vivienda, herencias, contratos, tramites, penal |
| `/fundacion/orientador/` | Asistente de 4 preguntas: área, nivel de urgencia, lista de documentos y mensaje listo para WhatsApp |
| `/fundacion/derechos/` | "Derechos en claro": tarjetas que giran y un glosario legal con buscador |
| `/fundacion/nosotros/` | Misión, visión, valores, historia del nombre, equipo y transparencia |
| `/fundacion/sumate/` | Voluntariado, alianzas y donaciones |
| `/fundacion/contacto/` | Canales de contacto, formulario y mapa (se carga solo al pedirlo) |
| `sitemap.xml`, `robots.txt` | SEO |

### Funciones nuevas
- **Orientador legal en 1 minuto**: clasifica el caso y arma el mensaje de WhatsApp.
- **Panel de accesibilidad** (icono junto al botón dorado): tamaño de texto, alto contraste, lectura espaciada, reducir movimiento y **"Escuchar esta página"** (lectura en voz alta).
- **Comparador antes/después**: se arrastra con el dedo o el mouse.
- **Formularios que abren WhatsApp** con el mensaje ya escrito. El sitio no guarda datos.
- **Barra de progreso de lectura**, transiciones de cortina entre páginas, cursor personalizado y botones magnéticos.

---

## 3. Qué editar

| Quiero cambiar… | Archivo |
|---|---|
| Teléfono, WhatsApp, email, dirección, redes, eslogan, manifiesto, preguntas frecuentes, cifras, misión, visión y valores | `src/lib/site.ts` |
| Áreas de asesoría (agregar, quitar o editar; cada una crea su página) | `src/lib/areas.ts` |
| Glosario y "derechos en el bolsillo" | `src/lib/derechos.ts` |
| Colores y tipografías | `src/app.css` (bloque `@theme`) |
| Logo | `src/lib/components/Logo.svelte` y `static/favicon.svg` |
| Imagen para redes sociales | `static/og.svg`, luego `node scripts/og.mjs` |
| Carpeta de publicación (`/fundacion`) | `vite.config.ts` (`BASE_PATH`) |

Las importaciones internas usan `#lib/...` (SvelteKit 3 reemplazó `$lib` por esta forma).

---

## 4. Datos pendientes (REEMPLAZAR)

El sitio original solo traía el lema, el botón de WhatsApp y los datos de contacto. **No se inventaron** testimonios, clientes, cifras ni nombres. Busca `REEMPLAZAR` en el código para encontrar cada punto pendiente:

```bash
grep -rn "REEMPLAZAR\|Propuesta" src
```

**Datos de la fundación**
- [ ] Razón social completa, número y fecha de personería jurídica, NIT (`site.ts` → `legalName`; `nosotros`)
- [ ] Horario de atención (`site.ts` → `contact.hours`)
- [ ] Confirmar que la oficina está en **La Paz** (`site.ts` → `contact.city`)
- [ ] Confirmar el WhatsApp de la fundación: se usó **+591 79607574** (el del botón "Asesoría Gratis"). El sitio de la inmobiliaria también usa +591 78277770
- [ ] Confirmar el email `contacto@casalegal.com` y crear redes propias de la fundación si existen (hoy apuntan a las de la inmobiliaria)
- [ ] Logo oficial de la fundación: se diseñó uno nuevo en SVG (casa + balanza). Si prefieres el actual, reemplázalo en `Logo.svelte`

**Contenido para revisar**
- [ ] Misión y visión: redactadas como **propuesta** (`site.ts`)
- [ ] Historia del nombre y línea de tiempo: agregar años reales (`site.ts` → `nameStory`; `nosotros`)
- [ ] Lista de las 8 áreas: es una **propuesta**, porque el sitio original no detallaba las áreas. Confirma cuáles atiende la fundación (`areas.ts`)
- [ ] Normas citadas en cada área y glosario: que el equipo legal confirme que están vigentes
- [ ] Preguntas frecuentes: la política de gratuidad, los criterios de atención y la representación en juicio están marcados con REEMPLAZAR
- [ ] Cifra "<24 h de respuesta": marcada como **META**. Quitarla si no aplica
- [ ] Equipo: 4 tarjetas con roles y sin nombres (`nosotros`)
- [ ] Informe anual o de transparencia (enlace)

**Súmate**
- [ ] Datos de donación: banco, cuenta, titular, QR
- [ ] Si el voluntariado entrega certificado de horas

**Ejemplos marcados como tales**
- Las conversaciones de chat del inicio y el caso antes/después están rotulados como **EJEMPLO / ESCENARIO ILUSTRATIVO**.

---

## 5. Stack técnico

- SvelteKit 3 + Svelte 5 (runes) + TypeScript, Vite 8, Tailwind CSS v4, `@sveltejs/adapter-static` (todo prerenderizado, `trailingSlash: 'always'`)
- GSAP 3 con ScrollTrigger, SplitText, DrawSVG, ScrambleText y Flip. Lenis para el scroll suave, sincronizado con el ticker de GSAP
- Three.js en el hero: se carga cuando el navegador está libre, se pausa fuera de pantalla y libera la memoria al salir
- Efectos declarativos con `use:fx` (`src/lib/fx.ts`): `data-reveal`, `data-split`, `data-scramble`, `data-parallax`, `data-mask`, `data-count`, `data-draw`, `data-words`, `data-magnetic`, `data-tilt`
- `gsap.matchMedia` separa escritorio y móvil. Con `prefers-reduced-motion` (o el panel de accesibilidad) no se ejecuta ninguna animación y todo queda visible
- En móvil: sin pines pesados, 3D atenuado y cero scroll horizontal (se verificó en las 8 plantillas a 375 px)
- SEO: título y descripción por página, canonical, Open Graph y Twitter, JSON-LD (`NGO` + `LegalService`, `FAQPage`, `Service` por área, `DefinedTermSet` en el glosario), sitemap y robots

## Logo oficial y curso en portada

- **Logo:** el emblema oficial (casa, columna y manos) reemplazó al logo dibujado. Está sin fondo en `static/brand/` y los originales en `brand/`. También son nuevos el favicon y el icono para iPhone.
- **Apartado del curso:** la portada anuncia el curso en vivo "Derecho Propietario en Bolivia" (lunes 21 de diciembre, 20:00):
  - Aviso "Nuevo" en el hero.
  - Sección con parallax, contador y botón a la landing del curso.
  - Los datos están en `course` dentro de `src/lib/site.ts`. Pon `show: false` para ocultarlo cuando pase el evento.
  - El curso vive en `dominio.com/fundacion/derecho-propietario/`. En desarrollo el botón apunta a `http://localhost:5191/fundacion/derecho-propietario/`.

### Publicar Fundación + curso juntos

```bash
npm run build:todo
```

- Construye la Fundación y la landing del curso (carpeta `curso-derecho-propietario/` dentro de este proyecto).
- Copia el curso dentro de `build/derecho-propietario/`.
- Sube el `build/` completo a `/fundacion/`.
- `npm run build` solo construye la Fundación, sin el curso.
