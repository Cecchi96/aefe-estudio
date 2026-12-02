# AEFE · Aula de estudio · Versión 1.0

Sitio de estudio para **Análisis Económico-Financiero de Empresas** (asignatura 408, Licenciatura en Economía, FCEyS, UNMDP).

**App:** https://aefe-estudio.vercel.app  
**Hub:** https://fukuro-sable.vercel.app  
**Repositorio:** https://github.com/Cecchi96/aefe-estudio

Las **once clases** están desarrolladas con teoría, formulario, práctica, autoevaluación, repaso y fuentes. La Clase 08 · Rentabilidad quedó como modelo de profundidad y de formato.

---

## Cómo abrirlo

### Versión publicada

Entrar a https://aefe-estudio.vercel.app e iniciar sesión con una cuenta del proyecto Supabase de Fukuro. Es la misma cuenta que usan Teoría de la Firma y Econometría I.

### Versión local

Desde la carpeta de la materia:

```powershell
cd "C:\Users\sdcec\OneDrive\Documentos\Lic Economia\Analisis economico y financiero de empresas"
python -m http.server 8000
```

Abrir `http://localhost:8000/mockup-aefe/`.

`storage.js` va a pedir correo y contraseña. Para probar el progreso sincronizado hace falta una cuenta del proyecto Supabase de Fukuro. Los enlaces a PDFs y planillas funcionan solo en la versión local, porque esos archivos no se publican.

---

## Acceso y progreso

- **Autenticación:** Supabase Auth del proyecto `fukuro` (`guknbhqonmpjtcbjsbni`), el mismo que usan Teoría de la Firma, Econometría I y el hub.
- **Cliente:** `storage.js` reutiliza el login y el cliente de Supabase del proyecto Fukuro.
- **Progreso:** se guarda en la tabla `kv` con `app = 'aefe'` y `key = 'aefe-aula-v1'`.
- **Qué sincroniza:** secciones estudiadas, respuestas del quiz y mejor resultado, flashcards sabidas/a repasar y respuestas abiertas.
- **Privacidad:** RLS de `kv`: cada usuario lee y escribe solo sus propias filas.
- **Sin conexión:** si Supabase no responde, el sitio sigue funcionando con `localStorage` y muestra “Solo este dispositivo”.
- **Tema claro/oscuro:** queda en el dispositivo, no se sincroniza.
- **Clave pública:** la publishable key de Supabase está en `storage.js` y es pública por diseño. **Nunca** subir la `service_role key` ni tokens personales.

No se necesita SQL nuevo: la tabla `kv` ya existe en el proyecto Fukuro.

---

## Qué está implementado

- **Inicio** con hero editorial, ficha de la Clase 01, recorrido por las tres partes y herramientas.
- **Mapa de la materia** con las 11 clases, todas disponibles.
- **Once clases completas** con seis pestañas:
  - Teoría: 8 secciones por clase, con fórmulas, tablas, gráficos, casos y errores típicos.
  - Formulario: fórmulas, esquemas y definiciones, con fracciones verticales en las divisiones.
  - Práctica: TP o caso guiado, pasos con pista y resultado, ejercicios y consejos.
  - Autoevaluación: 6 preguntas multiple choice con feedback y 2 preguntas abiertas.
  - Repaso: resumen, errores típicos, 8 flashcards, plan de 7 días y sesión de 90 minutos.
  - Fuentes: material de clase, bibliografía y práctica.
- **Clase 08** con laboratorio interactivo de rentabilidad.
- **Búsqueda** con `Ctrl K` / `⌘ K`, agrupada por tipo y navegable con teclado.
- **Progreso por clase** y progreso general de clases completas, sincronizado con la cuenta.
- **Modo claro / oscuro** persistente.
- **Modo concentración** para leer sin distracciones.
- **Impresión** del repaso y del formulario.
- **Responsive** en desktop, tablet y mobile.
- **Enlaces locales** a los PDFs de clase, la guía de TP y las planillas Excel; en la versión publicada muestran un aviso porque esos archivos no se incluyen.

---

## Qué es simulado o queda para después

- **Anotaciones** y **trabajo grupal** muestran un aviso de “próxima etapa”.
- No hay backend propio, comentarios ni sincronización de anotaciones. El login y el progreso usan Supabase; el resto es estático.
- Los **libros de la bibliografía** no están en la carpeta. Se citan, pero no se enlazan.
- Los **PDFs de clase y las planillas** no se publican. Quedan en la carpeta del curso y se abren solo en local.
- Las fechas de las clases **09–11** figuran como “A confirmar” porque no están en los nombres de archivo.
- No es una publicación oficial de la Facultad ni de la Universidad.

---

## Estructura

```
mockup-aefe/
├── index.html
├── storage.js          # login y cliente Supabase compartido
├── favicon.svg
├── README.md
├── HANDOFF.md
├── content/
│   ├── clase-01.js … clase-07.js
│   ├── clase-09.js … clase-11.js
│   └── (la Clase 08 vive en assets/data.js)
├── assets/
│   ├── data.js       # programa, metadata, Clase 08
│   ├── charts.js     # gráficos SVG sin librerías
│   ├── app.js        # router, render, estado, búsqueda, quiz, sync
│   └── styles.css    # sistema visual, responsive, modo oscuro, impresión
└── content-kit/      # kit de edición, no se publica
    ├── CONTENT_SPEC.md
    ├── CLASS_MAP.md
    ├── validate_content.js
    └── source_text/  # textos extraídos, solo local
```

No hay build ni dependencias npm. Vercel sirve los archivos estáticos.

---

## Cómo editar una clase

Cada clase del 01 al 07 y del 09 al 11 es un archivo independiente en `content/`. La Clase 08 está en `assets/data.js` (`demoClass`).

1. Leer el esquema en `content-kit/CONTENT_SPEC.md`.
2. Editar el archivo de la clase.
3. Validar la estructura:

```powershell
node mockup-aefe/content-kit/validate_content.js
```

4. Probar la ruta `#/clase/XX/teoria` en local.

Para agregar una clase nueva:

1. Agregar la metadata en `assets/data.js` (`classes`).
2. Crear `content/clase-XX.js` con el formato IIFE de `CONTENT_SPEC.md`.
3. Agregar el `<script>` en `index.html` antes de `assets/app.js`.
4. Actualizar los vínculos de la clase en el mapa y en la guía de TP.
5. Validar y probar.

---

## Fórmulas y fracciones

Las divisiones se escriben con el marcado:

```text
[frac:numerador|denominador]
```

El renderer lo convierte en una fracción vertical, con numerador arriba y denominador abajo. No se usan barras inclinadas para fórmulas; en el texto se dice “sobre”.

---

## De dónde sale el contenido

- **Clases 01–07, 09–11**: presentaciones de `Clases 2026/`, extraídas en `content-kit/source_text/`.
- **Clase 08**: `Clases 2026/2026 - Cap. 6 - Rentabilidad.pdf`, con el caso RENDA de Goxens y Gay (Cap. 10).
- **Práctica**: `Practica/2026 - Guía de Trabajos Prácticos.pdf` y las planillas de `Practica/`.
- **Bibliografía**: la citada al final de cada presentación; está listada en `content-kit/CLASS_MAP.md` y en la pestaña Fuentes de cada clase.
- **Programa y estructura**: presentación del PTD y nombres de archivo de las clases.

Los textos de teoría son una explicación original basada en las diapositivas y en la bibliografía citada. No son una transcripción.

---

## Decisiones de diseño

- **Navegación por clase, no por capítulo**: el estudiante busca “la clase 08”, no “el capítulo 6”. El capítulo queda como metadata.
- **Seis pestañas por clase**: Teoría, Formulario, Práctica, Autoevaluación, Repaso y Fuentes. “Formulario” incluye fórmulas, esquemas y definiciones.
- **Identidad “papel de análisis contable”**: marfil, verde-petróleo, ámbar y ladrillo; serif editorial para títulos, sans para UI y números tabulares.
- **Sidebar oscura** para sostener el recorrido y diferenciarse del contenido.
- **Fracciones verticales** en todas las fórmulas con división.
- **Enlaces honestos**: si un libro no está en la carpeta, se muestra la referencia y “No disponible en la carpeta”; si un PDF no se publica, el botón avisa.

---

## Limitaciones conocidas

- Las tablas financieras anchas tienen scroll horizontal en mobile.
- Las anotaciones no están implementadas; el botón muestra un aviso.
- El progreso se sincroniza, pero las anotaciones y el pizarrón no.
- La búsqueda indexa secciones, fórmulas, herramientas, fuentes y títulos de clases; no el texto completo de todos los párrafos.
- Las fechas de las clases 09–11 están a confirmar.
- Los libros de la bibliografía no están incluidos como archivos; se citan para ampliar.

---

## Deploy

El proyecto es estático: Vercel lo sirve sin build.

```powershell
cd mockup-aefe
vercel --prod
```

Repo:

```powershell
git push origin main
```

El hub se deploya desde `C:\Users\sdcec\OneDrive\Documentos\Consultoria\Fukuro`:

```powershell
cd "C:\Users\sdcec\OneDrive\Documentos\Consultoria\Fukuro"
vercel --prod
```

---

## Material bibliográfico

Los PDFs de clase, la guía de TP y las planillas **no se publican**: quedan en la carpeta del curso. En local, los botones abren los archivos; en Vercel, muestran un aviso. Los libros de la bibliografía se citan sin link.

`content-kit/source_text/` también queda fuera del repositorio y del deploy.

---

## Validación

```powershell
node mockup-aefe/content-kit/validate_content.js
```

El script verifica que las 10 clases externas tengan hero, 6–8 secciones, 4–8 fórmulas/herramientas, 6 preguntas, 2 abiertas, 8 flashcards, plan de 7 días, sesión de 90 minutos, glosario y fuentes bien formadas.

---

## Nota

Este es un material de estudio personal basado en las presentaciones y la bibliografía de la cátedra. No es una publicación oficial de la Facultad ni de la Universidad Nacional de Mar del Plata.
