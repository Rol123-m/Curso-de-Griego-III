# MANIFEST — Recursos de Griego III (Filipenses)

**Griego III: Sintaxis y Exégesis del Nuevo Testamento** · Estudio sintáctico y exegético de la Epístola a los Filipenses  
Seminario Teológico Bautista de Cuba Oriental · Curso académico 2026–2027 · Prof. Rolando Y. Desdín García  

Paquete de recursos educativos **autocontenidos** para integrar en un LMS existente (Moodle, WordPress/LMS, Google Classroom). No incluye landing page, dashboard ni navegación global: cada HTML funciona aislado, al abrirlo o incrustarlo. Texto griego: Nestle-Aland 28.ª ed. (NA28) / UBS5.

## 1. Árbol de carpetas

```
Griego_III_Filipenses/
├── MANIFEST.md · MANIFEST.html
├── assets/
│   ├── css/  (base.css · lesson.css · activity.css)
│   ├── js/   (quiz-engine.js · progress.js · utils.js)
│   ├── img/  (reservado: SVG/iconos)
│   └── fonts/ (reservado: o Google Fonts por CDN)
├── lecciones/          semana-01 … semana-16 (16 HTML)
├── actividades/        13 juegos interactivos autocontenidos
├── presentaciones/     00-bienvenida + 16 semanas + 4 repasos (21 PPTX)
├── examenes/           Examenes_Griego_III_Filipenses.docx
├── resumenes/          Resumenes_Griego_III_Filipenses.pdf
└── datos/              vocabulario-griego.json · preguntas-quiz.json · mapa-semanas.json
```

## 2. Mapa semana → recursos

| Semana | Texto | Lección HTML | PPTX | Actividad | Examen |
|---|---|---|---|---|---|
| 1 | Filipenses 1:1–2 | `semana-01-metodo-sintactico-casos.html` | `01-semana-metodo-casos.pptx` | `linea-tiempo-filipos.html` | — |
| 2 | Filipenses 1:3–11 | `semana-02-genitivo-adjetival.html` | `02-semana-genitivo-adjetival.pptx` | `drag-drop-casos.html` | — |
| 3 | Filipenses 1:12–18 | `semana-03-dativo.html` | `03-semana-dativo.pptx` | `matching-categorias-sintacticas.html` | — |
| 4 | Filipenses 1:19–26 | `semana-04-acusativo-infinitivo-articular.html` | `04-semana-acusativo-infinitivos.pptx` | `fill-blanks-filipenses.html` | — |
| 5 | Filipenses 1:27–30 | `semana-05-articulo-adjetivos.html` | `05-semana-articulo-adjetivos.pptx` | `quiz-opcion-multiple.html` | Examen I |
| 6 | Filipenses 2:1–4 | `semana-06-condicionales-subjuntivo.html` | `06-semana-condicionales-subjuntivo.pptx` | `verdadero-falso-feedback.html` | — |
| 7 | Filipenses 2:5–8 | `semana-07-participios-himno.html` | `07-semana-participios-himno.pptx` | `identificador-participios.html` | — |
| 8 | Filipenses 2:9–11 | `semana-08-tiempo-aspecto-verbal.html` | `08-semana-tiempo-aspecto.pptx` | `comparador-interpretaciones.html` | — |
| 9 | Filipenses 2:12–18 | `semana-09-voz-imperativo.html` | `09-semana-voz-imperativo.pptx` | `mapa-mental-sintaxis.html` | Examen II |
| 10 | Filipenses 2:19–30 | `semana-10-preposiciones-pronombres.html` | `10-semana-preposiciones-pronombres.pptx` | `buscador-pasajes-biblicos.html` | — |
| 11 | Filipenses 3:1–11 | `semana-11-genitivo-avanzado-justificacion.html` | `11-semana-genitivo-avanzado.pptx` | `arbol-decision-genitivo.html` | — |
| 12 | Filipenses 3:12–21 | `semana-12-perfecto-pluscuamperfecto.html` | `12-semana-perfecto-pluscuamperfecto.pptx` | `flashcards-vocabulario.html` | — |
| 13 | Filipenses 4:1–9 | `semana-13-infinitivos-clausulas-contenido.html` | `13-semana-infinitivos-clausulas.pptx` | `estudio-caso-exegetico.html` | Examen III |
| 14 | Filipenses 4:10–23 | `semana-14-conjunciones-particulas-gsharp.html` | `14-semana-conjunciones-particulas.pptx` | `estudio-caso-exegetico.html` | — |
| 15 | Filipenses completa | `semana-15-sintesis-teologia-filipenses.html` | `15-semana-sintesis-discurso.pptx` | `quiz-opcion-multiple.html` | — |
| 16 | Filipenses completa | `semana-16-integracion-examen-final.html` | `16-semana-integracion.pptx` | `mapa-mental-sintaxis.html` | Examen final |

## 3. Tabla completa de rutas (61 archivos y recursos)

| Ruta | Tipo | Descripción | Lección/semana asociada | Cómo integrar |
|---|---|---|---|---|
| `/lecciones/semana-01-metodo-sintactico-casos.html` | HTML | Lección de la semana 1: Método sintáctico y sistema de casos (1:1-2) | Semana 1 | iframe (sandbox + allow=fullscreen) o enlace directo |
| `/lecciones/semana-02-genitivo-adjetival.html` | HTML | Lección de la semana 2: Genitivo adjetival (1:3-11) | Semana 2 | iframe (sandbox + allow=fullscreen) o enlace directo |
| `/lecciones/semana-03-dativo.html` | HTML | Lección de la semana 3: El dativo (1:12-18) | Semana 3 | iframe (sandbox + allow=fullscreen) o enlace directo |
| `/lecciones/semana-04-acusativo-infinitivo-articular.html` | HTML | Lección de la semana 4: Acusativo e infinitivo articular (1:19-26) | Semana 4 | iframe (sandbox + allow=fullscreen) o enlace directo |
| `/lecciones/semana-05-articulo-adjetivos.html` | HTML | Lección de la semana 5: Artículo y adjetivos (1:27-30) | Semana 5 | iframe (sandbox + allow=fullscreen) o enlace directo |
| `/lecciones/semana-06-condicionales-subjuntivo.html` | HTML | Lección de la semana 6: Condicionales, subjuntivo y ἵνα (2:1-4) | Semana 6 | iframe (sandbox + allow=fullscreen) o enlace directo |
| `/lecciones/semana-07-participios-himno.html` | HTML | Lección de la semana 7: Participios y el himno (2:5-8) | Semana 7 | iframe (sandbox + allow=fullscreen) o enlace directo |
| `/lecciones/semana-08-tiempo-aspecto-verbal.html` | HTML | Lección de la semana 8: Tiempo y aspecto (2:9-11) | Semana 8 | iframe (sandbox + allow=fullscreen) o enlace directo |
| `/lecciones/semana-09-voz-imperativo.html` | HTML | Lección de la semana 9: Voz e imperativo (2:12-18) | Semana 9 | iframe (sandbox + allow=fullscreen) o enlace directo |
| `/lecciones/semana-10-preposiciones-pronombres.html` | HTML | Lección de la semana 10: Preposiciones y pronombres (2:19-30) | Semana 10 | iframe (sandbox + allow=fullscreen) o enlace directo |
| `/lecciones/semana-11-genitivo-avanzado-justificacion.html` | HTML | Lección de la semana 11: Genitivo avanzado y justificación (3:1-11) | Semana 11 | iframe (sandbox + allow=fullscreen) o enlace directo |
| `/lecciones/semana-12-perfecto-pluscuamperfecto.html` | HTML | Lección de la semana 12: Perfecto, pluscuamperfecto y relativas (3:12-21) | Semana 12 | iframe (sandbox + allow=fullscreen) o enlace directo |
| `/lecciones/semana-13-infinitivos-clausulas-contenido.html` | HTML | Lección de la semana 13: Infinitivos y cláusulas de contenido (4:1-9) | Semana 13 | iframe (sandbox + allow=fullscreen) o enlace directo |
| `/lecciones/semana-14-conjunciones-particulas-gsharp.html` | HTML | Lección de la semana 14: Conjunciones, partículas y Granville Sharp (4:10-23) | Semana 14 | iframe (sandbox + allow=fullscreen) o enlace directo |
| `/lecciones/semana-15-sintesis-teologia-filipenses.html` | HTML | Lección de la semana 15: Síntesis del discurso y teología (carta completa) | Semana 15 | iframe (sandbox + allow=fullscreen) o enlace directo |
| `/lecciones/semana-16-integracion-examen-final.html` | HTML | Lección de la semana 16: Integración y examen final (carta completa) | Semana 16 | iframe (sandbox + allow=fullscreen) o enlace directo |
| `/actividades/flashcards-vocabulario.html` | HTML (juego) | Juego de tarjetas con volteo 3D sobre vocabulario clave de Filipenses. | Semanas 1–16 (repaso continuo) | iframe autocontenido (sin assets externos) |
| `/actividades/quiz-opcion-multiple.html` | HTML (juego) | Banco de 32 preguntas del curso; se extraen 10 al azar con feedback inmediato. | Semanas 5, 15 (preparación de exámenes) | iframe autocontenido (sin assets externos) |
| `/actividades/drag-drop-casos.html` | HTML (juego) | Arrastre (ratón y táctil) de 12 frases griegas a las columnas de nominativo, genitivo, dativo y acusativo. | Semanas 1–4 | iframe autocontenido (sin assets externos) |
| `/actividades/matching-categorias-sintacticas.html` | HTML (juego) | Emparejar 8 categorías de Wallace con su definición y ejemplo. | Semanas 1–8 | iframe autocontenido (sin assets externos) |
| `/actividades/fill-blanks-filipenses.html` | HTML (juego) | Completar 10 espacios de la traducción del himno cristológico; validación tolerante con pistas. | Semanas 7–8 | iframe autocontenido (sin assets externos) |
| `/actividades/verdadero-falso-feedback.html` | HTML (juego) | 15 afirmaciones sobre sintaxis y exégesis de Filipenses con explicación inmediata. | Semanas 6, 9 | iframe autocontenido (sin assets externos) |
| `/actividades/arbol-decision-genitivo.html` | HTML (juego) | Árbol interactivo de preguntas para clasificar genitivos con ejemplos de la carta. | Semana 11 | iframe autocontenido (sin assets externos) |
| `/actividades/mapa-mental-sintaxis.html` | HTML (juego) | Mapa colapsable y buscable de casos, artículo, verbo, participios, infinitivos y cláusulas. | Semanas 9, 16 | iframe autocontenido (sin assets externos) |
| `/actividades/linea-tiempo-filipos.html` | HTML (juego) | Hitos interactivos: la ciudad, la colonia, la llegada de Pablo, la carta y su circulación. | Semana 1 | iframe autocontenido (sin assets externos) |
| `/actividades/comparador-interpretaciones.html` | HTML (juego) | Tableta comparativa de los debates clave (μορφή, ἁρπαγμός, κένωσις, πίστις Χριστοῦ...) con evaluación gramatical. | Semanas 8, 12 | iframe autocontenido (sin assets externos) |
| `/actividades/identificador-participios.html` | HTML (juego) | Clasificar 8 participios de Filipenses según su función (adverbial, adjetival, sustantivado). | Semana 7 | iframe autocontenido (sin assets externos) |
| `/actividades/estudio-caso-exegetico.html` | HTML (juego) | Redactar una respuesta exegética sobre 2:5-11 con rúbrica de autoevaluación y guardado local. | Semanas 8, 14 | iframe autocontenido (sin assets externos) |
| `/actividades/buscador-pasajes-biblicos.html` | HTML (juego) | Buscador de los pasajes clave de la carta con enlaces al texto griego (SBLGNT) e interlineal (BibleHub). | Semanas 1–16 | iframe autocontenido (sin assets externos) |
| `/presentaciones/00-bienvenida-syllabus.pptx` | PPTX | Bienvenida y syllabus completo del curso | — | Subida al LMS o enlace de descarga (no requiere embedding) |
| `/presentaciones/01-semana-metodo-casos.pptx` | PPTX | Presentación de la semana 1 (10-15 diapositivas con notas) | Semana 1 | Subida al LMS o enlace de descarga (no requiere embedding) |
| `/presentaciones/02-semana-genitivo-adjetival.pptx` | PPTX | Presentación de la semana 2 (10-15 diapositivas con notas) | Semana 2 | Subida al LMS o enlace de descarga (no requiere embedding) |
| `/presentaciones/03-semana-dativo.pptx` | PPTX | Presentación de la semana 3 (10-15 diapositivas con notas) | Semana 3 | Subida al LMS o enlace de descarga (no requiere embedding) |
| `/presentaciones/04-semana-acusativo-infinitivos.pptx` | PPTX | Presentación de la semana 4 (10-15 diapositivas con notas) | Semana 4 | Subida al LMS o enlace de descarga (no requiere embedding) |
| `/presentaciones/05-semana-articulo-adjetivos.pptx` | PPTX | Presentación de la semana 5 (10-15 diapositivas con notas) | Semana 5 | Subida al LMS o enlace de descarga (no requiere embedding) |
| `/presentaciones/06-semana-condicionales-subjuntivo.pptx` | PPTX | Presentación de la semana 6 (10-15 diapositivas con notas) | Semana 6 | Subida al LMS o enlace de descarga (no requiere embedding) |
| `/presentaciones/07-semana-participios-himno.pptx` | PPTX | Presentación de la semana 7 (10-15 diapositivas con notas) | Semana 7 | Subida al LMS o enlace de descarga (no requiere embedding) |
| `/presentaciones/08-semana-tiempo-aspecto.pptx` | PPTX | Presentación de la semana 8 (10-15 diapositivas con notas) | Semana 8 | Subida al LMS o enlace de descarga (no requiere embedding) |
| `/presentaciones/09-semana-voz-imperativo.pptx` | PPTX | Presentación de la semana 9 (10-15 diapositivas con notas) | Semana 9 | Subida al LMS o enlace de descarga (no requiere embedding) |
| `/presentaciones/10-semana-preposiciones-pronombres.pptx` | PPTX | Presentación de la semana 10 (10-15 diapositivas con notas) | Semana 10 | Subida al LMS o enlace de descarga (no requiere embedding) |
| `/presentaciones/11-semana-genitivo-avanzado.pptx` | PPTX | Presentación de la semana 11 (10-15 diapositivas con notas) | Semana 11 | Subida al LMS o enlace de descarga (no requiere embedding) |
| `/presentaciones/12-semana-perfecto-pluscuamperfecto.pptx` | PPTX | Presentación de la semana 12 (10-15 diapositivas con notas) | Semana 12 | Subida al LMS o enlace de descarga (no requiere embedding) |
| `/presentaciones/13-semana-infinitivos-clausulas.pptx` | PPTX | Presentación de la semana 13 (10-15 diapositivas con notas) | Semana 13 | Subida al LMS o enlace de descarga (no requiere embedding) |
| `/presentaciones/14-semana-conjunciones-particulas.pptx` | PPTX | Presentación de la semana 14 (10-15 diapositivas con notas) | Semana 14 | Subida al LMS o enlace de descarga (no requiere embedding) |
| `/presentaciones/15-semana-sintesis-discurso.pptx` | PPTX | Presentación de la semana 15 (10-15 diapositivas con notas) | Semana 15 | Subida al LMS o enlace de descarga (no requiere embedding) |
| `/presentaciones/16-semana-integracion.pptx` | PPTX | Presentación de la semana 16 (10-15 diapositivas con notas) | Semana 16 | Subida al LMS o enlace de descarga (no requiere embedding) |
| `/presentaciones/repaso-examen-1.pptx` | PPTX | Repaso del Examen I (semanas 1-5) | Semana 5 | Subida al LMS o enlace de descarga (no requiere embedding) |
| `/presentaciones/repaso-examen-2.pptx` | PPTX | Repaso del Examen II (semanas 6-9) | Semana 9 | Subida al LMS o enlace de descarga (no requiere embedding) |
| `/presentaciones/repaso-examen-3.pptx` | PPTX | Repaso del Examen III (semanas 10-13) | Semana 13 | Subida al LMS o enlace de descarga (no requiere embedding) |
| `/presentaciones/repaso-final.pptx` | PPTX | Repaso del examen final (todo el curso) | Semana 16 | Subida al LMS o enlace de descarga (no requiere embedding) |
| `/examenes/Examenes_Griego_III_Filipenses.docx` | DOCX | Exámenes I, II, III y final con claves y rúbricas | Semanas 5, 9, 13, 16 | Descarga para el docente (imprimir o subir al LMS) |
| `/resumenes/Resumenes_Griego_III_Filipenses.pdf` | PDF | Resúmenes de las 16 semanas + cronograma | Semanas 1-16 | Descarga para el estudiante o subida al LMS |
| `/datos/vocabulario-griego.json` | JSON | 96 términos griegos con transliteración | Semanas 1-16 | Archivo de referencia para integraciones (no se muestra al estudiante) |
| `/datos/preguntas-quiz.json` | JSON | Banco de 32 preguntas con claves | Semanas 1-16 | Archivo de referencia para integraciones (no se muestra al estudiante) |
| `/datos/mapa-semanas.json` | JSON | Mapa semana → lección → PPTX → actividad → examen | Semanas 1-16 | Archivo de referencia para integraciones (no se muestra al estudiante) |
| `/assets/css/base.css` | CSS | Variables, tipografía y tooltips compartidos | — | Carpeta de soporte de las lecciones (no se enlaza directamente) |
| `/assets/css/lesson.css` | CSS | Estilos de las lecciones | — | Carpeta de soporte de las lecciones (no se enlaza directamente) |
| `/assets/css/activity.css` | CSS | Tokens de referencia de las actividades | — | Carpeta de soporte de las lecciones (no se enlaza directamente) |
| `/assets/js/quiz-engine.js` | JS | Motor de quizzes (feedback inmediato) | — | Carpeta de soporte de las lecciones (no se enlaza directamente) |
| `/assets/js/progress.js` | JS | Progreso en localStorage + evento lesson:completed | — | Carpeta de soporte de las lecciones (no se enlaza directamente) |
| `/assets/js/utils.js` | JS | Helpers (shuffle, normalizar, guardar actividad) | — | Carpeta de soporte de las lecciones (no se enlaza directamente) |

## 4. Integración en la plataforma

### 4.1 Incrustar lecciones y actividades (iframe)

```html
<iframe
  src="/recursos/griego3/lecciones/semana-01-metodo-sintactico-casos.html"
  width="100%" height="1200" style="border:0"
  sandbox="allow-scripts allow-same-origin allow-downloads"
  allow="fullscreen"
  title="Griego III — Semana 1"></iframe>
```

- Las **actividades** son 100 % autocontenidas (CSS y JS embebidos): funcionan abiertas directamente o en iframe, incluso sin conexión.
- Las **lecciones** enlazan `../assets/` (CSS/JS compartidos) y Google Fonts por CDN (opcional: si no hay red, caen a fuentes del sistema sin romper nada).
- Altura recomendada del iframe: 1000–1400 px, o dinámica con `ResizeObserver`.

### 4.2 Progreso y evento `lesson:completed`

```js
// Dentro del iframe la lección hace:
localStorage.setItem('g3:semana-1:completed', 'true');
window.dispatchEvent(new CustomEvent('lesson:completed', {
  detail: { id: 'semana-1', semana: 1, paquete: 'Griego III · Filipenses' }
}));
// Si el iframe es del mismo origen, la plataforma puede leer
// window.frames[0].G3Progreso.resumen(16) para pintar el avance.
```

Si la plataforma servirá los HTML **desde otro origen** que el iframe (p. ej. CDN), use un puente `postMessage`:

```js
// En la página del curso (mismo origen que el iframe):
window.addEventListener('message', function (e) {
  if (e.data && e.data.tipo === 'lesson:completed') {
    // e.data = { tipo, id, semana, paquete }
    // Registrar en la plataforma (p. ej. completar la sección de Moodle)
  }
});
```

### 4.3 PPTX y DOCX

- Suba los 21 PPTX a la biblioteca del LMS y enlácelos desde cada semana (el atributo `data-recurso="/presentaciones/<archivo>.pptx"` oculto en cada lección indica el archivo asociado).
- El DOCX de exámenes es para el docente: imprimir, ajustar o subir como tarea con fecha. Incluye claves y rúbricas («Para el docente» al final de cada examen).
- El PDF de resúmenes puede distribuirse a los estudiantes como guía de estudio.

### 4.4 Requisitos

Navegador moderno (Chrome, Edge, Firefox, Safari actualizados). Sin backend: todo es estático. `localStorage` es opcional (el paquete degrada con elegancia si está bloqueado, p. ej. en iframes de terceros). Sin dependencias obligatorias; fuentes por CDN opcionales.

## 5. Notas técnicas

- HTML5 semántico, CSS3 (variables, flex/grid) y JS vanilla ES6+ (compatible ES5 en el motor de quiz).
- Accesibilidad WCAG AA: foco visible, `aria-label`, `aria-live` en feedback, contraste AA.
- Responsive: breakpoints 480 / 768 / 1024 px.
- Claves de progreso: `g3:semana-N:completed` (lecciones) y `g3:actividad:<nombre>` (actividades).
- Favicon SVG inline en cada HTML; metadatos con autor del curso y año académico.

## 6. Créditos y licencia

Material educativo elaborado para el Seminario Teológico Bautista de Cuba Oriental. Uso educativo interno; se permite adaptación por parte del docente del curso citando la fuente. Contenido doctrinal y gramatical fiel al programa del curso y a las obras citadas en la bibliografía.
