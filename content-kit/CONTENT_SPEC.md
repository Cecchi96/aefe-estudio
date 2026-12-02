# Kit de contenido · AEFE

Este kit permite que varios agentes escriban clases completas en paralelo sin tocarse entre sí.

## Archivos que tiene que leer cada agente

1. `mockup-aefe/content-kit/CONTENT_SPEC.md` (este archivo).
2. `mockup-aefe/content-kit/CLASS_MAP.md` (clase, fuente, bibliografía y TP).
3. `mockup-aefe/content-kit/source_text/clase-XX.txt` (texto extraído de la presentación).
4. `mockup-aefe/content-kit/source_text/tp-guia.txt` (guía de TP; buscar el TP correspondiente).
5. `mockup-aefe/assets/data.js` (modelo de la Clase 08: `THEORY`, `FORMULAS`, `QUIZ`, `REVIEW`, `PRACTICE`).
6. Si hace falta, los PDFs originales en `Clases 2026/` y `Practica/`.

## Archivo que tiene que escribir cada agente

Un solo archivo por clase:

`mockup-aefe/content/clase-01.js`
`mockup-aefe/content/clase-02.js`
…

No modificar `index.html`, `assets/app.js`, `assets/data.js`, `assets/styles.css` ni archivos de otras clases.

## Formato obligatorio del archivo

```js
(() => {
  window.AEFE_CLASS_CONTENT = window.AEFE_CLASS_CONTENT || {};

  window.AEFE_CLASS_CONTENT["01"] = {
    hero: {
      eyebrow: "CLASE 01 · CAPÍTULO 1",
      title: "La empresa y su contexto",
      question: "…",
      lead: "…",
      meta: ["16/03/2026", "≈ 30 min de lectura", "5 fuentes"]
    },

    theory: {
      intro: "…",
      sections: [
        {
          id: "empresa",
          label: "01 / 07",
          kicker: "Concepto",
          title: "…",
          lead: "…",
          html: "<p>…</p><ul><li>…</li></ul>",
          formula: {
            expression: "…",
            legend: [["…", "…"], ["…", "…"]]
          },
          keyIdea: "…",
          pitfall: "…",
          source: "Porter, Caps. 1–2."
        }
      ]
    },

    formulaGroups: [
      { id: "contexto", label: "Herramientas de contexto" }
    ],

    formulas: [
      {
        id: "cinco-fuerzas",
        group: "contexto",
        name: "Cinco fuerzas de Porter",
        expression: "…",
        variables: ["…"],
        measures: "…",
        reads: "…",
        pitfall: "…",
        theoryId: "empresa"
      }
    ],

    tools: [
      {
        id: "cinco-fuerzas",
        group: "contexto",
        name: "Cinco fuerzas de Porter",
        description: "…",
        points: ["…", "…", "…"],
        source: "Porter, Caps. 1–2."
      }
    ],

    practice: {
      tp: "Caso aplicado",
      title: "…",
      description: "…",
      excel: null,
      guide: "../Practica/2026 - Guía de Trabajos Prácticos.pdf",
      objectives: ["…", "…", "…"],
      guided: {
        title: "…",
        intro: "…",
        steps: [
          { title: "…", prompt: "…", hint: "…", answer: "…" }
        ]
      },
      exercises: [
        { code: "1", title: "…", focus: "…", href: null }
      ],
      tips: ["…", "…", "…"]
    },

    quiz: {
      questions: [
        {
          q: "…",
          options: ["…", "…", "…", "…"],
          correct: 1,
          explanation: "…"
        }
      ],
      open: ["…", "…"]
    },

    review: {
      summary: ["…", "…", "…", "…", "…"],
      pitfalls: ["…", "…", "…", "…"],
      flashcards: [
        { front: "…", back: "…" }
      ],
      plan: [
        { day: "Día 1", title: "…", detail: "…" }
      ],
      session: [
        { time: "25′", title: "…", detail: "…" }
      ],
      exit: "…"
    },

    glossary: [
      { term: "…", definition: "…" }
    ],

    railQuote: {
      text: "…",
      source: "…"
    },

    sources: [
      {
        type: "material",
        typeLabel: "Material de clase",
        citation: "2026 - Cap. 1 - La empresa y su contexto - Clase 16 03 2026.pdf",
        detail: "Clase 01 · Capítulo 1",
        priority: "Núcleo",
        contributes: "…",
        href: "../Clases 2026/2026 - Cap. 1 - La empresa y su contexto - Clase 16 03 2026.pdf",
        available: true
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Porter, M.: Ventaja competitiva. Ed. Rei. Caps. 1 y 2.",
        detail: "Clase 01 · Capítulo 1",
        priority: "Núcleo",
        contributes: "…",
        available: false
      }
    ]
  };
})();
```

## Reglas de contenido

### Tono y extensión

- Español rioplatense neutro. Definiciones claras; “vos” solo en textos de acompañamiento.
- Cada clase debe sentirse como la Clase 08: explicación propia, ejemplos, conexiones y errores típicos.
- No copiar párrafos literales de las diapositivas ni de los libros. Reformular y ampliar.
- No inventar fechas, páginas, citas, autores, datos numéricos ni links.
- Si un dato no está en la fuente, no lo incluyas o marcalo “A confirmar”.
- Los libros de la bibliografía no están en la carpeta: se citan, no se enlazan.
- Los PDFs de clase y las planillas sí existen: enlazar con rutas relativas.

### Estructura mínima por clase

- **Teoría:** 6–8 secciones. Cada una con `lead`, 2–4 párrafos, una `keyIdea`, un `pitfall` y `source`.
- **Formulario:** 4–8 elementos entre `formulas` y `tools`. Si la clase es conceptual, usar `tools` (esquemas, frameworks, definiciones). Si es cuantitativa, usar `formulas`; se pueden combinar.
- **Práctica:** 1 TP o caso guiado; 3–4 objetivos; 3–4 pasos con pista y resultado; 3–4 ejercicios; 3 consejos.
- **Autoevaluación:** 6 preguntas multiple choice con 4 opciones, `correct` (índice 0-based) y explicación; 2 preguntas abiertas.
- **Repaso:** 5 bullets de resumen, 4 errores típicos, 8 flashcards, plan de 7 días, sesión de 90 minutos (4 bloques), pregunta de salida.
- **Glosario:** 4–6 términos para el rail.
- **Fuentes:** 4–8 fuentes. Incluir siempre el material de clase con `href` y al menos 3 referencias bibliográficas sin `href`; si hay TP, incluir la práctica con `href`.

### Fórmulas y divisiones

- Para una división, usar el marcado `[frac:numerador|denominador]`.
- El renderer lo convierte en una fracción vertical (numerador arriba, denominador abajo).
- No usar `/` para fórmulas. Para explicaciones en texto, usar “sobre” o “dividido por”.
- Ejemplos:
  - `RAT = [frac:RACFI × (1 − t)|Activo total promedio]`
  - `Margen = [frac:Resultado operativo|Ventas]`
  - `q = [frac:CFT|(pv − cvu)]`
- En `variables`, `measures`, `reads`, `legend` y textos, evitar barras inclinadas; usar “sobre” o “y”.

### HTML permitido en `theory.sections[].html`

- `<p>`, `<strong>`, `<em>`, `<ul>`, `<ol>`, `<li>`, `<blockquote>`.
- Tablas: `<table class="data-table">` con `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>`; números con `class="num"`.
- Comparaciones: `<div class="compare-grid"><article class="compare-card">…</article>…</div>`.
- Mini tarjetas: `<div class="two-col"><div class="mini-card">…</div>…</div>`.
- No incluir `<script>`, `<style>`, imágenes externas ni iframes.
- No incluir un bloque de fórmula gigante en HTML: usar el campo `formula` de la sección.

### Fuentes y links

- Material de clase: `type: "material"`, `available: true`, `href` relativo a `../Clases 2026/...`.
- Bibliografía: `type: "bibliography"`, `available: false`, sin `href`.
- Práctica: `type: "practice"`, `available: true`, `href` a `../Practica/...` si existe.
- Caso: `type: "case"`, `available: false`.
- Prioridad: `"Núcleo"`, `"Ampliación"`, `"Contexto"` o `"Caso"`.

### TP por clase

- Clase 01: caso aplicado de contexto (no hay TP específico).
- Clase 02: TP N°3 (presentación de estados contables).
- Clase 03: caso aplicado de decisiones financieras (TP4/TP5 como apoyo).
- Clase 04: TP N°4 y TP N°5 (estructura, tendencia e índices).
- Clase 05: TP N°4/TP N°5 como apoyo, o caso de estructura de inversión/financiamiento.
- Clase 06: TP N°6 y TP N°7 (ciclo operativo y magnitud del capital de trabajo).
- Clase 07: TP N°8 y TP N°10 (capital de trabajo, financiamiento y sensibilidad).
- Clase 08: TP N°9 (ya desarrollada; no tocar).
- Clase 09: TP N°11 (punto de equilibrio).
- Clase 10: TP N°12 (palancas estructurales y dinámicas).
- Clase 11: TP N°13 (presupuestación integral).

Si el TP no tiene planilla, usar `excel: null` y enlazar la guía completa.

## Checklist de aceptación

- [ ] El archivo es JS válido y se carga con `<script>`.
- [ ] Usa el ID correcto (`"01"`, `"02"`, …).
- [ ] Tiene 6–8 secciones de teoría.
- [ ] Tiene 4–8 fórmulas/herramientas.
- [ ] Tiene 6 preguntas de quiz y 2 abiertas.
- [ ] Tiene 8 flashcards.
- [ ] Tiene plan de 7 días y sesión de 90 minutos.
- [ ] Tiene glosario y railQuote.
- [ ] Las divisiones usan `[frac:…|…]`.
- [ ] No hay links inventados.
- [ ] No hay párrafos copiados literalmente.
- [ ] No se modificó ningún otro archivo.

## Entrega

Al terminar, responder en el chat:

1. Rutas de los archivos escritos.
2. Cantidad de secciones, fórmulas/herramientas, preguntas y flashcards por clase.
3. Dudas o datos que no se pudieron verificar.
4. No hace falta pegar el contenido completo en el chat.
