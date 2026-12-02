# Handoff · AEFE · Versión 1.0

## URLs

- **App:** https://aefe-estudio.vercel.app
- **Repo:** https://github.com/Cecchi96/aefe-estudio
- **Hub:** https://fukuro-sable.vercel.app
- **Supabase:** proyecto `fukuro` · `guknbhqonmpjtcbjsbni`

## Qué es

Sitio estático de estudio para **Análisis Económico-Financiero de Empresas** (FCEyS, UNMDP). Tiene las 11 clases completas, seis pestañas por clase, búsqueda, quiz, flashcards, laboratorio de rentabilidad y progreso por cuenta.

## Stack

- HTML, CSS y JavaScript sin framework ni build.
- Supabase Auth + Postgres (`kv`) + RLS.
- Vercel para el deploy estático.
- `storage.js` reutiliza el login y el cliente de Supabase de Fukuro.

## Autenticación y progreso

- `storage.js` pide correo y contraseña; es el mismo login que Teoría de la Firma, Econometría I y el hub.
- `data-app="aefe"` separa el espacio de nombres.
- Clave remota: `aefe-aula-v1`.
- Tabla: `public.kv` (`user_id`, `app`, `key`, `value`).
- RLS: cada usuario solo lee y escribe sus propias filas.
- El payload remoto guarda `progress`, `quiz`, `flashcards` y `open`; el tema y el estado de UI quedan locales.
- Sin conexión: fallback a `localStorage` y pill “Solo este dispositivo”.
- No hace falta SQL nuevo: la tabla `kv` ya existe.

## Archivos clave

```text
index.html              shell; carga storage.js, data.js, charts.js, content/*.js y app.js
storage.js              login y cliente Supabase compartido
assets/app.js           router, render, progreso, sync, búsqueda, quiz, flashcards, lab
assets/data.js          programa, metadata y Clase 08
assets/styles.css       sistema visual, responsive, dark mode, print
content/clase-01..11.js contenido de las clases 01-07 y 09-11
content-kit/            kit de edición; source_text no se publica
```

## Deploy

```powershell
cd "C:\Users\sdcec\OneDrive\Documentos\Lic Economia\Analisis economico y financiero de empresas\mockup-aefe"
vercel --prod
```

Hub:

```powershell
cd "C:\Users\sdcec\OneDrive\Documentos\Consultoria\Fukuro"
vercel --prod
```

GitHub:

```powershell
cd "C:\Users\sdcec\OneDrive\Documentos\Lic Economia\Analisis economico y financiero de empresas\mockup-aefe"
git push origin main
```

## Qué no se publica

- PDFs de clase.
- Guía de TP y planillas Excel.
- `content-kit/source_text/`.
- `README.md`, `HANDOFF.md` y `content-kit/` se excluyen del deploy con `.vercelignore`; el repo sí incluye README y el kit, pero no `source_text`.

En la versión publicada, los botones de archivos locales muestran un aviso. En local, abren los archivos de la carpeta del curso.

## Verificación hecha

- `node --check` en `app.js`, `data.js` y las 10 clases externas.
- `node content-kit/validate_content.js` → Todo OK.
- 21 links únicos a PDFs/Excel → 200 en local.
- Sin errores de consola en el recorrido de las 11 clases y sus pestañas.
- Lighthouse 100/100/100 en inicio, Clase 06 y Clase 11.
- Sin overflow horizontal a 390 y 1440 px.
- Prueba de sync con mock: carga remota, cuenta, sync pill, guardado y progreso.

## Pendientes

1. Probar el login real con una cuenta Fukuro en el deploy.
2. Sumar el caso Metalfor / trabajo grupal.
3. Implementar anotaciones y, si se quiere, sincronizarlas con Supabase.
4. Revisar fechas 09–11 con la cátedra.
5. Definir si se agregan comentarios/feedback como en Teoría de la Firma y Econometría.

## Cuidados

- **Nunca** subir `service_role key` ni tokens personales.
- La publishable key de `storage.js` es pública por diseño.
- Los libros de la bibliografía se citan sin link.
- Las cifras de la Clase 02 no se inventaron: la fuente está escaneada y el caso se trabaja cualitativamente.
- La Clase 03 usa un caso didáctico declarado como tal.
- Las prácticas de 05 y 06 usan supuestos simplificadores y redondeos, advertidos en la página.
