# Landing · Derecho Propietario en Bolivia

Página de promoción de la sesión en vivo de **Fundación Casa Legal** con **Hugo Santos Quelca**.
Fecha del evento: **lunes 21 de diciembre de 2026, 20:00 (hora de Bolivia)**.

Hecha con SvelteKit + Svelte 5 + Tailwind CSS 4 + GSAP + Lenis. Es un sitio estático: se puede subir a cualquier hosting.

## Cómo verla en tu computadora

```bash
npm install      # solo la primera vez
npm run dev
```

Abre la dirección que aparece en la terminal (por ejemplo `http://localhost:5173/fundacion/derecho-propietario/`).

## Cómo publicarla

```bash
npm run build
```

La landing vive **dentro del sitio de la Fundación**: `https://www.casalegalbolivia.com/fundacion/derecho-propietario/`.

La forma recomendada de publicarla es desde el proyecto de la Fundación:

```bash
cd ../fundacioncasalegal
npm run build:todo
```

Ese comando genera un solo `build/` con la Fundación y el curso dentro de `build/derecho-propietario/`. Sube ese `build/` completo a `/fundacion/`.

Si solo cambiaste el curso, `npm run build` aquí genera su `build/` con la ruta `/fundacion/derecho-propietario`. Súbelo a esa carpeta del hosting.

Para publicarla en otra carpeta o en un subdominio, cambia `BASE_PATH` al construir:

```bash
BASE_PATH="/curso" npm run build    # → casalegalbolivia.com/curso/ (fuera de la Fundación)
BASE_PATH="" npm run build          # → raíz de un subdominio
```

## Secciones

1. **Cinta superior y hero**
   - Etiqueta "En vivo para toda Bolivia", titular, contador regresivo y botones de reserva y certificación.
   - Ilustración de un Folio Real que se escanea y marca alertas (datos ficticios).
   - Si la persona está en otra zona horaria, se le muestra su hora local.
2. **Lo que está en juego:** 6 tarjetas de riesgo. Al tocarlas se voltean y muestran cómo protege la sesión.
2b. **Del terreno al título:** escena fija que se arma por capas al bajar: terreno, plano, muros, techo con el logo y el título "INSCRITO". Cada capa tiene su propio parallax, y funciona igual en celular.
3. **Temario** (la sección entra creciendo, con esquinas redondeadas): los 5 ejes, cada uno con "Qué aprenderás" y "Qué problema resuelve", más un índice fijo en escritorio.
4. **Neuro-conexión**
   - Comparador deslizable entre "A ciegas" y "Con filtro legal". En celular se cambia con dos botones.
   - Tabla "Lo que te ocultan / Lo que vas a dominar".
4b. **Tipografía cruzada:** tres líneas gigantes que se mueven en sentidos opuestos.
5. **Autodiagnóstico:** 6 preguntas con un medidor de protección. No guarda ni envía nada.
6. **Instructor y Fundación:** trayectoria real de Hugo (tomada de su página) y el propósito de la Fundación.
7. **Evento y reserva**
   - Pase personalizado que muestra el nombre mientras se escribe.
   - El formulario abre WhatsApp con el mensaje listo para enviar.
   - Botones para agregar el evento a Google Calendar o descargar un `.ics` con recordatorios.
8. **Preguntas frecuentes.**
9. **Examen y Certificado de Valor:** flujo de 4 pasos (Datos → Examen → Pago → Certificado).
   - El progreso se guarda solo en el navegador de la persona.
   - El certificado se imprime o se guarda como PDF en A4 horizontal.
10. **Cierre:** última llamada a la acción con contador.

Otros elementos de toda la página:
- Barra fija inferior con contador y botón de reserva. Se oculta en la zona de reserva y en la de certificación.
- Panel de accesibilidad: tamaño de texto, alto contraste, lectura espaciada, menos movimiento y lectura en voz alta.

**Antes, durante y después del evento:** el contador cambia solo a "EN VIVO AHORA" durante la sesión. Al terminar, muestra "rinde tu examen" y el botón principal lleva a la certificación.

## Logo

El logo oficial de la Fundación (sin fondo) está en `static/brand/`:
- `logo-mark-*.webp`: solo el emblema.
- `logo-fundacion-640.webp`: con el texto.

Los originales están en `brand/`. Si cambia el logo:

```bash
node scripts/logo-cut.mjs ruta/al/logo.jpg brand
node scripts/logo-sizes.mjs brand .
```

## Dónde se edita todo

Todo el contenido está en **`src/lib/site.ts`**: fechas, textos, temario, riesgos, preguntas del examen, monto del certificado y datos de pago.

## Pagos y certificado: cómo funciona hoy

Ningún pago real pasa por esta página, porque no tiene servidor. En `site.ts`, el campo `certification.paymentMode` admite dos modos:

| Modo | Qué hace |
|---|---|
| `'demo'` (actual) | Simula el pago confirmado. El certificado sale con la marca "VISTA PREVIA · SIN VALIDEZ". Sirve para presentar la landing. |
| `'whatsapp'` | La persona paga por QR o transferencia y envía el comprobante por WhatsApp, con su nombre, nota y código ya escritos. La Fundación verifica el pago y emite el certificado oficial. La vista previa dice "PENDIENTE DE VERIFICACIÓN". |

Para cobrar con tarjeta y emitir certificados válidos automáticamente hace falta un backend:
- una pasarela de pago real;
- una base de datos que registre los códigos, para que se puedan verificar.

Hasta entonces, el código de verificación se calcula a partir del nombre y el contacto. Es útil como referencia, pero no se puede verificar en línea.

## Pendiente antes de publicar (REEMPLAZAR)

- [ ] Plataforma de transmisión (Zoom, Facebook Live, YouTube…) y enlace (`event.platform`, `event.liveUrl`).
- [ ] Si habrá grabación (`event.recording` y la pregunta frecuente correspondiente).
- [ ] Duración real de la sesión (`event.durationMin`). Ahora es de 120 minutos.
- [ ] Retrato de Hugo Santos Quelca (`instructor.portrait`).
- [ ] QR de cobro (`certification.qrImage`) y datos bancarios (`certification.bank`).
- [ ] Firma digitalizada de Hugo en PNG transparente (`certification.signatureImage`).
- [ ] Monto definitivo del certificado. Ahora es de Bs. 120 (`certification.amount`).
- [ ] Cambiar `paymentMode` a `'whatsapp'` cuando haya QR y cuenta reales.
- [ ] **Revisión de Hugo:** banco de 8 preguntas del examen, textos de venta y temario. Son propuestas redactadas a partir del brief.
- [ ] Confirmar que el WhatsApp de reservas es el de la Fundación (+591 79607574).

## Lo que no se inventó

- No hay testimonios, cifras de asistentes ni cupos limitados inventados.
- La autoridad se apoya solo en datos públicos de Hugo: doctorado UMSA 2018, maestría UASB 2015, autor del Tratado y fundador de Casa Legal Inmobiliaria.
- La ilustración del Folio Real y el pase de acceso están marcados como ilustrativos.

## Dentro del proyecto de la Fundación

El curso vive dentro del repositorio de la Fundación y usa sus mismas dependencias (no tiene `package.json` propio). Todos los comandos se ejecutan desde la carpeta `fundacioncasalegal`:

```bash
npm run dev:curso      # curso en http://localhost:5191/fundacion/derecho-propietario/
npm run build:vercel   # Fundación + curso juntos en dist/
npm run marketing      # regenera las imágenes del kit de marketing
```
