/* =========================================================
   AEFE · Mockup de estudio
   Datos de la materia, programa, clase 08 y fuentes.
   ========================================================= */

const B = (citation, detail, contributes, priority = "Ampliación") => ({
  type: "bibliography",
  typeLabel: "Bibliografía",
  citation,
  detail,
  priority,
  contributes,
  available: false
});

const M = (citation, detail, contributes, href) => ({
  type: "material",
  typeLabel: "Material de clase",
  citation,
  detail,
  priority: "Núcleo",
  contributes,
  href,
  available: true
});

const P = (citation, detail, contributes, href) => ({
  type: "practice",
  typeLabel: "Práctica",
  citation,
  detail,
  priority: "Núcleo",
  contributes,
  href,
  available: true
});

const C = (citation, detail, contributes) => ({
  type: "case",
  typeLabel: "Caso",
  citation,
  detail,
  priority: "Caso",
  contributes,
  available: false
});

const RENTABILIDAD_SOURCES = [
  M(
    "2026 - Cap. 6 - Rentabilidad.pdf",
    "Presentación de la clase 08 · Capítulo 6",
    "Estructura de la clase, fórmulas y caso RENDA.",
    "../Clases 2026/2026 - Cap. 6 - Rentabilidad.pdf"
  ),
  B(
    "Mondino, D. y Pendás, E.: Finanzas para empresas competitivas. Granica. Caps. 3 y 4.",
    "Clase 08 · Capítulo 6",
    "Conecta rentabilidad, punto de equilibrio y palancas; ejemplos y lenguaje de gestión.",
    "Núcleo"
  ),
  B(
    "Sbdar, M.: Diagnóstico financiero. Análisis y planificación. TEMAS. Págs. 111–146.",
    "Clase 08 · Capítulo 6",
    "Desarrollo analítico de RAT/RPN y factores determinantes.",
    "Núcleo"
  ),
  B(
    "López Dumrauf, G.: Finanzas corporativas: un enfoque latinoamericano. Grupo Guía. Cap. 16, puntos 1–3.",
    "Clase 08 · Capítulo 6",
    "Enfoque de finanzas corporativas y Du Pont.",
    "Ampliación"
  ),
  B(
    "Sallenave, Jean-Paul: Gerencia y planeación estratégica. Norma. Cap. 5: Utilidades.",
    "Clase 08 · Capítulo 6",
    "Utilidades y lógica estratégica.",
    "Ampliación"
  ),
  B(
    "Macario, A.: Inflación, finanzas, estrategias y políticas de empresas. Rev. Administración de Empresas, Tomo XIV, pág. 829.",
    "Clase 08 · Capítulo 6",
    "Decisiones financieras en contextos inflacionarios.",
    "Contexto"
  ),
  C(
    "Goxens, M. y Gay, J.: Análisis de estados contables. Prentice Hall. Cap. 10.",
    "Caso RENDA S.A.",
    "Caso completo de estados contables y rentabilidad."
  ),
  P(
    "TP N°9: Cálculo de la rentabilidad",
    "Práctica de la clase 08",
    "Ejercicios de RAT, RPN y palanca.",
    "../Practica/2026 - TP N°9 Rentabilidad.xlsx"
  )
];

const THEORY = [
  {
    id: "utilidad",
    label: "01 / 08",
    kicker: "Concepto",
    title: "Utilidad no es rentabilidad",
    lead: "La utilidad dice cuánto. La rentabilidad dice cuánto por peso invertido. La diferencia parece pequeña, pero cambia por completo la forma de leer una empresa.",
    html: `
      <p>La utilidad es un valor absoluto: dice cuánto ganó la empresa en el período. La rentabilidad es un valor relativo: dice cuánto ganó en relación con el capital que puso en juego. Dos empresas pueden exhibir la misma utilidad y tener rentabilidades muy distintas. Si una necesita $10 de activo para ganar $1 y la otra necesita $100, la primera es más eficiente.</p>
      <p>Por eso la rentabilidad se usa para medir la productividad del capital y para comparar empresas de distinto tamaño, distinta estructura de financiamiento y distintos sectores. Es una herramienta de corto plazo: mira el resultado del período contra la inversión del período.</p>
      <div class="compare-grid">
        <article class="compare-card">
          <span class="compare-card__label">Empresa A</span>
          <strong class="compare-card__value">10%</strong>
          <span class="compare-card__detail">Activo $10 · Utilidad $1</span>
        </article>
        <article class="compare-card">
          <span class="compare-card__label">Empresa B</span>
          <strong class="compare-card__value">1%</strong>
          <span class="compare-card__detail">Activo $100 · Utilidad $1</span>
        </article>
      </div>
      <p>La empresa A gana lo mismo que la B, pero necesita diez veces menos capital para hacerlo. Esa diferencia es la que la rentabilidad pone en evidencia.</p>
    `,
    keyIdea: "La rentabilidad es una medida de productividad del capital, no un sinónimo de utilidad.",
    pitfall: "Comparar utilidades absolutas entre empresas de distinto tamaño y concluir que la que más gana es la más rentable.",
    source: "Mondino y Pendás, Caps. 3–4; Sbdar, pp. 111–146."
  },
  {
    id: "rat",
    label: "02 / 08",
    kicker: "Rentabilidad del activo",
    title: "RAT: cuánto rinde cada peso invertido",
    lead: "La Rentabilidad del Activo Total relaciona el resultado de la operación con la inversión total. Es la primera medida de eficiencia económica.",
    html: `
      <p>La RAT no le importa cómo se financió el activo, sino cuánto rinde ese activo. Por eso el numerador excluye los costos financieros. Si se usara el resultado después de intereses, se mezclaría la decisión de inversión con la decisión de financiamiento.</p>
      <p>El denominador es el activo total promedio. El resultado es un flujo que se genera durante el período; el activo es una foto en un momento. Comparar un flujo anual con una foto de cierre distorsiona la medida, sobre todo si el activo cambió mucho durante el año.</p>
      <div class="callout callout--note">
        <span class="callout__mark">i</span>
        <div>
          <strong>El ajuste impositivo.</strong>
          <p>La cátedra calcula la RAT después de impuestos para poder compararla con la RPN. En el caso RENDA se aplica 0,65 porque la tasa del impuesto a las sociedades es del 35%.</p>
        </div>
      </div>
      <p>Una RAT de 2,57% significa que cada $100 invertidos en activos generan $2,57 de resultado operativo después de impuestos. Esa es la vara con la que se mide la eficiencia de la inversión, antes de decidir cómo se financió.</p>
    `,
    formula: {
      expression: "RAT = [frac:RACFI × (1 − t)|Activo total promedio]",
      legend: [
        ["RACFI", "Resultado antes de costos financieros e impuestos"],
        ["t", "Tasa del impuesto a las ganancias"],
        ["Activo total promedio", "Promedio entre el activo inicial y el final"]
      ]
    },
    keyIdea: "La RAT responde una sola pregunta: ¿cuánto rinde cada peso invertido en activos?",
    pitfall: "Usar el resultado neto, después de intereses, en el numerador. Eso mezcla la decisión de inversión con la de financiamiento.",
    source: "Sbdar, pp. 111–146; López Dumrauf, Cap. 16."
  },
  {
    id: "margen-rotacion",
    label: "03 / 08",
    kicker: "Du Pont",
    title: "Margen × rotación: dos caminos hacia la misma RAT",
    lead: "La RAT se puede abrir en dos factores que explican modelos de negocio muy distintos: cuánto se gana por unidad vendida y cuántas veces se mueve el capital.",
    html: `
      <p>El margen sobre ventas es la relación entre el resultado operativo y las ventas. La rotación es la relación entre las ventas y el activo total promedio. Multiplicados, reconstruyen la RAT.</p>
      <div class="two-col">
        <div class="mini-card">
          <span class="mini-card__label">Margen</span>
          <h4>Ganar más por unidad</h4>
          <p>Se mejora con precio, diferenciación, segmentación, posicionamiento, reducción de costos, productividad e innovación.</p>
        </div>
        <div class="mini-card">
          <span class="mini-card__label">Rotación</span>
          <h4>Mover más el capital</h4>
          <p>Se mejora aumentando ventas, reduciendo activos circulantes y fijos, o combinando ambas cosas.</p>
        </div>
      </div>
      <p>Un supermercado gana poco por unidad, pero mueve el stock muchas veces al año. Una joyería gana mucho por unidad, pero rota pocas veces. Los dos pueden llegar a la misma RAT.</p>
      <table class="data-table">
        <thead>
          <tr><th>Modelo</th><th class="num">Margen</th><th class="num">Rotación</th><th class="num">RAT</th></tr>
        </thead>
        <tbody>
          <tr><td>Supermercado</td><td class="num">3%</td><td class="num">4,0x</td><td class="num">12%</td></tr>
          <tr><td>Joyería</td><td class="num">24%</td><td class="num">0,5x</td><td class="num">12%</td></tr>
        </tbody>
      </table>
      <p>La consecuencia práctica es que no hay una única receta para mejorar la rentabilidad. Hay que entender qué palanca mueve el modelo de negocio y cuál se puede accionar sin destruir la otra.</p>
    `,
    formula: {
      expression: "RAT = Margen × Rotación",
      legend: [
        ["Margen", "Resultado operativo sobre ventas"],
        ["Rotación", "Ventas sobre activo total promedio"]
      ]
    },
    keyIdea: "Dos empresas pueden tener la misma RAT con modelos de negocio opuestos: una gana mucho por unidad y rota poco; la otra gana poco por unidad y rota mucho.",
    pitfall: "Creer que mejorar el margen siempre mejora la RAT. Si la rotación cae más que proporcionalmente, la RAT puede bajar.",
    source: "Mondino y Pendás, Cap. 3; López Dumrauf, Cap. 16."
  },
  {
    id: "rat-tercer-grado",
    label: "04 / 08",
    kicker: "Apertura por activos",
    title: "RAT de tercer grado: de dónde viene la rentabilidad",
    lead: "No es lo mismo ganar con el negocio principal que con alquileres o inversiones financieras. La apertura por operaciones muestra el aporte de cada tipo de activo.",
    html: `
      <p>La RAT de tercer grado distingue los activos afectados a las operaciones principales de los afectados a operaciones secundarias. La fórmula pondera la rentabilidad de cada componente por el peso que ese componente tiene sobre el activo total.</p>
      <p>Así se evita el error de sumar rentabilidades de distinto tamaño. Una operación secundaria puede tener una rentabilidad alta, pero aportar poco a la RAT si ocupa una porción pequeña del activo.</p>
      <p>En RENDA, la operación principal aporta 1,72 puntos porcentuales, el alquiler de inmuebles 0,64 y la inversión financiera 0,21. La RAT total es 2,57%.</p>
      <table class="data-table">
        <thead>
          <tr><th>Componente</th><th class="num">Rentabilidad</th><th class="num">Peso</th><th class="num">Contribución</th></tr>
        </thead>
        <tbody>
          <tr><td>RAOP · operación principal</td><td class="num">2,12%</td><td class="num">81,10%</td><td class="num">1,72 pp</td></tr>
          <tr><td>RAOS 1 · inmobiliaria</td><td class="num">4,15%</td><td class="num">15,34%</td><td class="num">0,64 pp</td></tr>
          <tr><td>RAOS 2 · financiera</td><td class="num">5,98%</td><td class="num">3,56%</td><td class="num">0,21 pp</td></tr>
          <tr class="is-total"><td>RAT</td><td class="num">—</td><td class="num">100%</td><td class="num">2,57 pp</td></tr>
        </tbody>
      </table>
    `,
    formula: {
      expression: "RAT = RAOP × %AAOP + RAOS × %AAOS + REAT",
      legend: [
        ["RAOP", "Rentabilidad de los activos de operaciones principales"],
        ["RAOS", "Rentabilidad de los activos de operaciones secundarias"],
        ["%AAOP y %AAOS", "Peso de cada tipo de activo sobre el activo total"],
        ["REAT", "Rentabilidad extraordinaria del activo total"]
      ]
    },
    chart: "rat-composition",
    keyIdea: "La RAT se puede abrir para ver de dónde viene y decidir dónde asignar capital.",
    pitfall: "Sumar las rentabilidades de cada operación sin ponderar por el peso de los activos.",
    source: "Sbdar, pp. 111–146; Goxens y Gay, Cap. 10 (caso RENDA)."
  },
  {
    id: "rpn",
    label: "05 / 08",
    kicker: "Rentabilidad de los propietarios",
    title: "RPN: la rentabilidad que ven los dueños",
    lead: "La Rentabilidad del Patrimonio Neto relaciona el resultado neto, después de todos los costos, con el capital propio. Es la medida que mira el accionista.",
    html: `
      <p>La RPN se calcula con el resultado neto, después de los costos financieros y del impuesto a las ganancias, sobre el patrimonio neto promedio. Es una medida distinta de la RAT: la RAT mira el activo, la RPN mira el capital propio.</p>
      <p>La diferencia entre ambas es el efecto del financiamiento. Si la empresa no tuviera deuda, la RPN sería igual a la RAT. Cuando incorpora capital ajeno, la RPN se separa: puede subir o bajar según la diferencia entre la rentabilidad del activo y el costo de la deuda.</p>
      <div class="compare-grid">
        <article class="compare-card">
          <span class="compare-card__label">RAT · RENDA</span>
          <strong class="compare-card__value">2,57%</strong>
          <span class="compare-card__detail">Rentabilidad del activo</span>
        </article>
        <article class="compare-card">
          <span class="compare-card__label">RPN · RENDA</span>
          <strong class="compare-card__value">3,63%</strong>
          <span class="compare-card__detail">Rentabilidad de los propietarios</span>
        </article>
      </div>
      <p>En RENDA, la RPN supera a la RAT porque la empresa obtiene una rentabilidad sobre el activo mayor que el costo promedio de su deuda. Esa diferencia es la palanca financiera.</p>
    `,
    formula: {
      expression: "RPN = [frac:Resultado neto|Patrimonio neto promedio]",
      legend: [
        ["Resultado neto", "Después de costos financieros e impuesto a las ganancias"],
        ["Patrimonio neto promedio", "Promedio entre el PN inicial y el final"]
      ]
    },
    keyIdea: "La RPN es la rentabilidad que ven los dueños, después de todos los costos, incluidos los financieros y los impuestos.",
    pitfall: "Comparar RPN con RAT sin considerar el efecto del endeudamiento.",
    source: "Sbdar, pp. 111–146; Mondino y Pendás, Caps. 3–4."
  },
  {
    id: "palanca",
    label: "06 / 08",
    kicker: "Palanca financiera",
    title: "RPN de segundo grado: el efecto de la deuda",
    lead: "La fórmula de la palanca muestra que el endeudamiento no crea valor por sí solo: amplifica la diferencia entre lo que rinde el activo y lo que cuesta la deuda.",
    html: `
      <p>La RPN se puede explicar a partir de la RAT, el costo promedio del pasivo (CP) y el índice de endeudamiento (IE). Si la RAT supera al CP, cada peso de deuda suma a la RPN. Si la RAT es menor que el CP, cada peso de deuda resta, y el efecto negativo se amplifica cuanto mayor es el IE.</p>
      <p>En RENDA, la RAT (2,57%) supera al CP (1,26%). La diferencia de 1,31 puntos, multiplicada por un IE de 0,8095, agrega 1,06 puntos a la RPN: 2,57% + 1,06% = 3,63%.</p>
      <table class="data-table">
        <thead>
          <tr><th>Concepto</th><th class="num">Valor</th><th>Lectura</th></tr>
        </thead>
        <tbody>
          <tr><td>RAT</td><td class="num">2,57%</td><td>Rentabilidad del activo</td></tr>
          <tr><td>CP</td><td class="num">1,26%</td><td>Costo promedio del pasivo, después de impuestos</td></tr>
          <tr><td>Diferencia</td><td class="num">1,31 pp</td><td>Lo que el activo rinde por encima de la deuda</td></tr>
          <tr><td>IE</td><td class="num">0,8095</td><td>Pasivo promedio sobre patrimonio neto promedio</td></tr>
          <tr class="is-total"><td>RPN</td><td class="num">3,63%</td><td>2,57% + 1,31 × 0,8095</td></tr>
        </tbody>
      </table>
    `,
    formula: {
      expression: "RPN = RAT + (RAT − CP) × IE",
      legend: [
        ["CP", "Cargas financieras después de impuestos sobre pasivo promedio"],
        ["IE", "Pasivo promedio sobre patrimonio neto promedio"],
        ["RAT − CP", "Diferencia entre lo que rinde el activo y lo que cuesta la deuda"]
      ]
    },
    chart: "rat-rpn-bridge",
    keyIdea: "Endeudarse no es bueno ni malo en sí mismo: depende de si la rentabilidad del activo supera el costo de la deuda.",
    pitfall: "Mirar solo la RPN y no el riesgo que se asume para obtenerla.",
    source: "Sbdar, pp. 111–146; Mondino y Pendás, Cap. 4."
  },
  {
    id: "riesgo",
    label: "07 / 08",
    kicker: "Riesgo",
    title: "La palanca amplifica hacia arriba y hacia abajo",
    lead: "La deuda puede mejorar la RPN, pero también vuelve el resultado más sensible a las caídas de ventas y compromete el flujo de fondos.",
    html: `
      <p>A medida que se incrementa el uso de capital ajeno, el costo de la deuda tiende a subir por el mayor riesgo. La empresa también pierde grados de libertad: una parte creciente del flujo de fondos se destina al servicio de la deuda y aumenta el riesgo de no poder renovarla a su vencimiento.</p>
      <ul class="styled-list">
        <li><strong>Mayor costo:</strong> el acreedor exige una prima de riesgo más alta.</li>
        <li><strong>Menor control:</strong> la empresa pierde autonomía en las decisiones.</li>
        <li><strong>Más sensibilidad:</strong> una caída de ventas golpea con más fuerza el resultado de los propietarios.</li>
        <li><strong>Más presión de liquidez:</strong> los vencimientos compiten con la operación por el mismo flujo de fondos.</li>
        <li><strong>Inflación:</strong> complica la comparación entre tasas, resultados y valores nominales.</li>
      </ul>
      <p>Por eso la decisión de endeudamiento no se toma solo con la RPN del año. Hay que mirar la sensibilidad del resultado, la liquidez, los vencimientos y la capacidad de renovar la deuda.</p>
    `,
    chart: "leverage-sensitivity",
    keyIdea: "La palanca amplifica: hacia arriba y hacia abajo. La misma deuda que mejora la RPN en un año bueno puede destruirla en un año malo.",
    pitfall: "Maximizar la RPN en un año bueno sin mirar la sostenibilidad del endeudamiento.",
    source: "Sbdar, pp. 111–146; Macario, artículo citado."
  },
  {
    id: "renda",
    label: "08 / 08",
    kicker: "Caso",
    title: "RENDA S.A.: el caso completo",
    lead: "El caso que usa la cátedra para recorrer todo el capítulo: estados contables, RAT, apertura por operaciones, RPN y palanca.",
    html: `
      <p>Los datos surgen de Goxens y Gay (Cap. 10) y se reproducen en la presentación de la clase.</p>
      <p>El activo total es 23.332.000 y el patrimonio neto 12.894.000. El resultado antes de costos financieros e impuestos es 923.152; el resultado neto, 468.144.</p>
      <div class="case-calculations">
        <div class="calc-step">
          <span class="calc-step__num">1</span>
          <div><strong>RAT</strong><p>RAT = [frac:923.152 × 0,65|23.332.000] = <b>2,57%</b></p></div>
        </div>
        <div class="calc-step">
          <span class="calc-step__num">2</span>
          <div><strong>RAT de tercer grado</strong><p>RAOP 2,12% × 81,10% + RAOS 1 4,15% × 15,34% + RAOS 2 5,98% × 3,56% = <b>2,57%</b></p></div>
        </div>
        <div class="calc-step">
          <span class="calc-step__num">3</span>
          <div><strong>RPN</strong><p>RPN = [frac:468.144|12.894.000] = <b>3,63%</b></p></div>
        </div>
        <div class="calc-step">
          <span class="calc-step__num">4</span>
          <div><strong>Palanca</strong><p>CP = [frac:202.930 × 0,65|10.438.000] = 1,26%;<br>IE = [frac:10.438.000|12.894.000] = 0,8095;<br>RPN = 2,57% + (2,57% − 1,26%) × 0,8095 = <b>3,63%</b></p></div>
        </div>
      </div>
      <details class="case-statements">
        <summary>Ver los estados contables completos</summary>
        <div class="case-statements__grid">
          <div>
            <h4>Estado de situación patrimonial</h4>
            <table class="data-table data-table--compact">
              <thead><tr><th>Activo</th><th class="num">Euros</th><th>Pasivo</th><th class="num">Euros</th></tr></thead>
              <tbody>
                <tr><td>Inmovilizado material neto</td><td class="num">5.740.000</td><td>Fondos propios</td><td class="num">12.894.000</td></tr>
                <tr><td>Inmuebles cedidos en arrendamiento</td><td class="num">3.450.000</td><td>Exigible a largo plazo</td><td class="num">6.958.000</td></tr>
                <tr><td>Inmovilizado financiero</td><td class="num">830.000</td><td>Exigible a corto plazo</td><td class="num">3.480.000</td></tr>
                <tr><td>Inmovilizado inmaterial</td><td class="num">925.000</td><td></td><td class="num"></td></tr>
                <tr><td>Existencias</td><td class="num">4.622.000</td><td></td><td class="num"></td></tr>
                <tr><td>Realizable</td><td class="num">6.395.000</td><td></td><td class="num"></td></tr>
                <tr><td>Deudores por explotación de inmuebles</td><td class="num">130.000</td><td></td><td class="num"></td></tr>
                <tr><td>Tesorería</td><td class="num">1.240.000</td><td></td><td class="num"></td></tr>
                <tr class="is-total"><td>Total activo</td><td class="num">23.332.000</td><td>Total pasivo</td><td class="num">23.332.000</td></tr>
              </tbody>
            </table>
          </div>
          <div>
            <h4>Estado de resultados</h4>
            <table class="data-table data-table--compact">
              <thead><tr><th>Concepto</th><th class="num">Euros</th></tr></thead>
              <tbody>
                <tr><td>Ingresos por ventas</td><td class="num">25.890.000</td></tr>
                <tr><td>Coste de ventas</td><td class="num">−14.581.248</td></tr>
                <tr><td>Margen bruto</td><td class="num">11.308.752</td></tr>
                <tr><td>Gastos de explotación</td><td class="num">−10.690.400</td></tr>
                <tr><td>Resultado previo</td><td class="num">618.352</td></tr>
                <tr><td>Ingresos accesorios</td><td class="num">+228.400</td></tr>
                <tr><td>BAII</td><td class="num">846.752</td></tr>
                <tr><td>Ingresos financieros</td><td class="num">+76.400</td></tr>
                <tr><td>Gastos financieros</td><td class="num">−202.930</td></tr>
                <tr><td>BAI</td><td class="num">720.222</td></tr>
                <tr><td>Impuesto sobre sociedades</td><td class="num">−252.078</td></tr>
                <tr class="is-total"><td>Beneficio después de impuestos</td><td class="num">468.144</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <p class="case-statements__note">Fuente: Goxens y Gay, Cap. 10. Reproducido en la presentación de la cátedra.</p>
      </details>
      <p>La empresa gana más sobre el capital propio que sobre el activo porque su RAT supera el costo de la deuda. Pero la diferencia es chica y el endeudamiento es alto: la palanca funciona, aunque con poco margen de error.</p>
    `,
    keyIdea: "RENDA muestra las tres capas: la eficiencia del activo, el aporte de cada operación y el efecto del financiamiento sobre los propietarios.",
    pitfall: "Quedarse con el 3,63% de RPN sin preguntar de dónde viene ni qué riesgo lo sostiene.",
    source: "Goxens y Gay, Cap. 10; Sbdar, pp. 111–146."
  }
];

const FORMULAS = [
  {
    id: "rat-1",
    group: "activo",
    name: "RAT · primer grado",
    expression: "RAT = [frac:RACFI × (1 − t)|Activo total promedio]",
    variables: ["RACFI: resultado antes de costos financieros e impuestos", "t: tasa del impuesto a las ganancias", "Activo total promedio"],
    measures: "La rentabilidad de la inversión total, antes de decidir cómo se financió.",
    reads: "Cada $100 de activo generan $X de resultado operativo después de impuestos.",
    pitfall: "Usar el resultado neto en lugar del resultado antes de costos financieros.",
    theoryId: "rat"
  },
  {
    id: "margen",
    group: "activo",
    name: "Margen sobre ventas",
    expression: "Margen = [frac:Resultado operativo|Ventas]",
    variables: ["Resultado operativo", "Ventas"],
    measures: "Cuánto queda de cada peso vendido después de los costos operativos.",
    reads: "Un margen de 10% significa que cada $100 de ventas dejan $10 de resultado operativo.",
    pitfall: "Confundir margen bruto con margen operativo.",
    theoryId: "margen-rotacion"
  },
  {
    id: "rotacion",
    group: "activo",
    name: "Rotación del activo",
    expression: "Rotación = [frac:Ventas|Activo total promedio]",
    variables: ["Ventas", "Activo total promedio"],
    measures: "Cuántas veces el activo genera ventas en el período.",
    reads: "Una rotación de 1,11x significa que el activo se convierte en ventas algo más de una vez por año.",
    pitfall: "Comparar rotaciones de empresas de distintos sectores sin ajustar por la naturaleza del negocio.",
    theoryId: "margen-rotacion"
  },
  {
    id: "rat-2",
    group: "activo",
    name: "RAT · segundo grado",
    expression: "RAT = Margen × Rotación",
    variables: ["Margen: resultado operativo sobre ventas", "Rotación: ventas sobre activo promedio"],
    measures: "La descomposición de la RAT en sus dos motores.",
    reads: "La RAT mejora si mejora el margen, la rotación o ambos.",
    pitfall: "Mejorar un factor a costa de destruir el otro.",
    theoryId: "margen-rotacion"
  },
  {
    id: "rat-3",
    group: "activo",
    name: "RAT · tercer grado",
    expression: "RAT = RAOP × %AAOP + RAOS × %AAOS + REAT",
    variables: ["RAOP y RAOS: rentabilidad de operaciones principales y secundarias", "%AAOP y %AAOS: peso de esos activos", "REAT: rentabilidad extraordinaria"],
    measures: "El aporte de cada tipo de operación a la rentabilidad del activo.",
    reads: "Permite ver si la rentabilidad viene del negocio principal o de operaciones accesorias.",
    pitfall: "Sumar rentabilidades sin ponderar por el peso de los activos.",
    theoryId: "rat-tercer-grado"
  },
  {
    id: "rpn-1",
    group: "patrimonio",
    name: "RPN · primer grado",
    expression: "RPN = [frac:Resultado neto|Patrimonio neto promedio]",
    variables: ["Resultado neto: después de costos financieros e impuestos", "Patrimonio neto promedio"],
    measures: "La rentabilidad de los propietarios.",
    reads: "Cada $100 de capital propio generan $X de resultado neto.",
    pitfall: "Comparar RPN entre empresas con distinto endeudamiento sin analizar el riesgo.",
    theoryId: "rpn"
  },
  {
    id: "cp",
    group: "patrimonio",
    name: "Costo promedio del pasivo",
    expression: "CP = [frac:Cargas financieras × (1 − t)|Pasivo total promedio]",
    variables: ["Cargas financieras", "t: tasa del impuesto", "Pasivo total promedio"],
    measures: "El costo promedio del financiamiento con capital ajeno, después de impuestos.",
    reads: "Es la tasa que la empresa paga por la deuda, comparable con la RAT.",
    pitfall: "Usar solo los intereses y olvidar comisiones, sellados y otros resultados financieros.",
    theoryId: "palanca"
  },
  {
    id: "ie",
    group: "patrimonio",
    name: "Índice de endeudamiento",
    expression: "IE = [frac:Pasivo total promedio|Patrimonio neto promedio]",
    variables: ["Pasivo total promedio", "Patrimonio neto promedio"],
    measures: "Cuántos pesos de deuda hay por cada peso de capital propio.",
    reads: "Un IE de 0,81 significa que la empresa debe $0,81 por cada $1 de patrimonio.",
    pitfall: "Leer el IE sin mirar la composición y los plazos de la deuda.",
    theoryId: "palanca"
  },
  {
    id: "rpn-2",
    group: "patrimonio",
    name: "RPN · segundo grado",
    expression: "RPN = RAT + (RAT − CP) × IE",
    variables: ["RAT", "CP: costo promedio del pasivo", "IE: índice de endeudamiento"],
    measures: "El efecto del endeudamiento sobre la rentabilidad de los propietarios.",
    reads: "Si RAT > CP, la deuda suma; si RAT < CP, la deuda resta.",
    pitfall: "Olvidar que el efecto se amplifica con el nivel de endeudamiento.",
    theoryId: "palanca"
  },
  {
    id: "palanca",
    group: "palanca",
    name: "Palanca financiera",
    expression: "Palanca = RPN − RAT",
    variables: ["RPN", "RAT"],
    measures: "La contribución del financiamiento con capital ajeno a la rentabilidad de los propietarios.",
    reads: "Una palanca positiva indica que la deuda está sumando; una negativa, que está restando.",
    pitfall: "Maximizar la palanca sin considerar el aumento del riesgo financiero.",
    theoryId: "palanca"
  }
];

const QUIZ = {
  questions: [
    {
      q: "¿Cuál es la diferencia central entre utilidad y rentabilidad?",
      options: [
        "La utilidad es relativa y la rentabilidad es absoluta.",
        "La rentabilidad relaciona el resultado con la inversión; la utilidad es absoluta.",
        "Son dos nombres para lo mismo.",
        "La rentabilidad solo se calcula sobre las ventas."
      ],
      correct: 1,
      explanation: "La utilidad dice cuánto se ganó; la rentabilidad dice cuánto se ganó en relación con el capital invertido. Por eso dos empresas con la misma utilidad pueden tener rentabilidades muy distintas."
    },
    {
      q: "Una empresa aumenta su margen sobre ventas, pero su rotación del activo cae en la misma proporción. ¿Qué ocurre con la RAT?",
      options: [
        "Aumenta.",
        "Disminuye.",
        "Permanece aproximadamente igual.",
        "No se puede saber sin conocer el activo."
      ],
      correct: 2,
      explanation: "La RAT es el producto de margen por rotación. Si uno sube y el otro baja en la misma proporción, el producto se mantiene aproximadamente constante."
    },
    {
      q: "Si la RAT es 8% y el costo promedio del pasivo es 12%, ¿qué efecto tiene aumentar el endeudamiento sobre la RPN?",
      options: [
        "La aumenta, porque la deuda siempre suma.",
        "La reduce, y el efecto se amplifica con el IE.",
        "No la afecta.",
        "La reduce solo si no hay impuestos."
      ],
      correct: 1,
      explanation: "Cuando la RAT es menor que el CP, la diferencia (RAT − CP) es negativa. Al multiplicarla por el IE, el efecto negativo se amplifica: cuanto más deuda, más cae la RPN."
    },
    {
      q: "¿Qué mide la palanca financiera?",
      options: [
        "La diferencia entre ventas y costos variables.",
        "El efecto del financiamiento con capital ajeno sobre la rentabilidad de los propietarios.",
        "La rotación del activo.",
        "El margen bruto."
      ],
      correct: 1,
      explanation: "La palanca financiera mide cuánto agrega o resta el endeudamiento a la rentabilidad de los propietarios. Se calcula como RPN − RAT o como el efecto de (RAT − CP) × IE."
    },
    {
      q: "Para mejorar la RAT, ¿cuál de estas acciones actúa directamente sobre la rotación?",
      options: [
        "Aumentar el precio sin perder volumen.",
        "Reducir el stock promedio sin caer las ventas.",
        "Aumentar el endeudamiento.",
        "Cambiar la política de dividendos."
      ],
      correct: 1,
      explanation: "La rotación es ventas sobre activo. Si se reduce el stock promedio sin perder ventas, baja el denominador y la rotación aumenta. Aumentar el precio actúa sobre el margen; el endeudamiento y los dividendos no son parte de la RAT."
    },
    {
      q: "¿Por qué la RAT se calcula sobre el activo promedio y no sobre el activo de cierre?",
      options: [
        "Porque el activo de cierre es más volátil.",
        "Porque el resultado es un flujo del período y debe compararse con la inversión promedio.",
        "Porque lo exige la AFIP.",
        "Porque así se elimina el efecto impositivo."
      ],
      correct: 1,
      explanation: "El resultado se genera a lo largo del período; el activo de cierre es una foto de un solo momento. Usar el promedio evita distorsiones cuando el activo cambió durante el año."
    }
  ],
  open: [
    "¿Una empresa puede tener utilidad y baja rentabilidad? Explicá con un ejemplo.",
    "¿En qué condiciones conviene aumentar el endeudamiento? ¿Qué riesgos aparecen?"
  ]
};

const REVIEW = {
  summary: [
    "La rentabilidad es una medida relativa: relaciona el resultado con la inversión. No es lo mismo que la utilidad.",
    "La RAT mide la eficiencia del activo: resultado antes de costos financieros, después de impuestos, sobre activo promedio.",
    "La RAT se abre en margen × rotación. Dos modelos de negocio pueden llegar al mismo resultado por caminos opuestos.",
    "La RPN incorpora el efecto del financiamiento: RPN = RAT + (RAT − CP) × IE.",
    "Si la RAT supera al CP, la deuda suma; si no, resta. La palanca amplifica el efecto, para bien y para mal."
  ],
  pitfalls: [
    "Usar el resultado neto en la RAT: mezcla inversión con financiamiento.",
    "Comparar RAT y RPN sin mirar el endeudamiento.",
    "Sumar rentabilidades de operaciones sin ponderar por el peso de los activos.",
    "Maximizar la RPN sin mirar el riesgo que se asume."
  ],
  flashcards: [
    { front: "RAT", back: "[frac:Resultado antes de costos financieros e impuestos × (1 − t)|Activo total promedio]. Mide la rentabilidad de la inversión total." },
    { front: "Margen", back: "[frac:Resultado operativo|Ventas]. Mide cuánto queda de cada peso vendido." },
    { front: "Rotación", back: "[frac:Ventas|Activo total promedio]. Mide cuántas veces el activo genera ventas." },
    { front: "RPN", back: "[frac:Resultado neto|Patrimonio neto promedio]. Es la rentabilidad de los propietarios." },
    { front: "CP", back: "[frac:Cargas financieras × (1 − t)|Pasivo total promedio]. Es el costo de la deuda." },
    { front: "IE", back: "[frac:Pasivo total promedio|Patrimonio neto promedio]. Mide el endeudamiento relativo." },
    { front: "Palanca financiera", back: "RPN − RAT. Es el efecto del endeudamiento sobre la rentabilidad de los propietarios." },
    { front: "RAT de tercer grado", back: "RAOP × %AAOP + RAOS × %AAOS (+ REAT). Muestra el aporte de cada tipo de operación." }
  ],
  plan: [
    { day: "Día 1", title: "Leer la teoría", detail: "Recorré las ocho secciones y anotá las dudas." },
    { day: "Día 2", title: "Reescribir el formulario", detail: "Copiá las diez fórmulas de memoria y explicalas en voz alta." },
    { day: "Día 3", title: "Resolver RENDA", detail: "Hacé el caso completo sin mirar los resultados." },
    { day: "Día 4", title: "TP9.1 · Biarritz", detail: "Practicá la comparación de políticas de crédito." },
    { day: "Día 5", title: "TP9.2 · Cerámica San Jorge", detail: "Trabajá la apertura por factores y la palanca." },
    { day: "Día 6", title: "Autoevaluación", detail: "Hacé el quiz y repasá las flashcards que fallaste." },
    { day: "Día 7", title: "Explicar de memoria", detail: "Contale la clase a alguien en diez minutos." }
  ],
  session: [
    { time: "25′", title: "Teoría", detail: "RAT, margen, rotación y RPN." },
    { time: "25′", title: "Formulario", detail: "Leé cada fórmula y probá el laboratorio." },
    { time: "25′", title: "Práctica", detail: "RENDA y el primer ejercicio del TP9." },
    { time: "15′", title: "Cierre", detail: "Quiz, flashcards y pregunta de salida." }
  ],
  exit: "¿Una empresa puede tener utilidad y baja rentabilidad? ¿Cómo se explica?"
};

const PRACTICE = {
  tp: "TP N°9",
  title: "Cálculo de la rentabilidad",
  description: "Calcular y analizar la rentabilidad de la inversión total y de los propietarios, abrir la RAT por factores y evaluar el efecto de la palanca financiera.",
  excel: "../Practica/2026 - TP N°9 Rentabilidad.xlsx",
  guide: "../Practica/2026 - Guía de Trabajos Prácticos.pdf",
  objectives: [
    "Calcular la RAT y la RPN en sus distintas fórmulas.",
    "Analizar los factores determinantes del rendimiento de la inversión total.",
    "Evaluar el efecto de la palanca financiera sobre la rentabilidad de los propietarios."
  ],
  guided: {
    title: "Ejercicio guiado · Caso RENDA",
    intro: "Usá los datos del caso RENDA para recorrer las cuatro capas de la rentabilidad. Intentá resolver cada paso antes de abrir la pista o el resultado.",
    steps: [
      {
        title: "Ordená los datos",
        prompt: "Separá el resultado operativo del resultado neto. Identificá activo, pasivo y patrimonio neto.",
        hint: "El activo es 23.332.000; el patrimonio neto, 12.894.000. El pasivo surge de la diferencia.",
        answer: "Activo 23.332.000; PN 12.894.000; pasivo 10.438.000. Resultado antes de costos financieros e impuestos: 923.152. Resultado neto: 468.144."
      },
      {
        title: "Calculá la RAT",
        prompt: "Usá el resultado antes de costos financieros e impuestos, ajustalo por impuesto y dividí por el activo.",
        hint: "923.152 × 0,65 = 600.048,80.",
        answer: "RAT = [frac:600.048,80|23.332.000] = 2,57%."
      },
      {
        title: "Abrí la RAT",
        prompt: "Calculá el margen y la rotación. ¿Qué modelo de negocio aparece?",
        hint: "Margen = [frac:resultado operativo|ventas]; rotación = [frac:ventas|activo promedio].",
        answer: "Margen antes de impuestos = [frac:923.152|25.890.000] = 3,57%; rotación = [frac:25.890.000|23.332.000] = 1,11x; RAT después de impuestos = 2,57%. Es un negocio de margen bajo y rotación cercana a 1."
      },
      {
        title: "Calculá la RPN y la palanca",
        prompt: "Usá el resultado neto y el patrimonio neto. Luego abrí la RPN con CP e IE.",
        hint: "[frac:468.144|12.894.000] = 3,63%.",
        answer: "RPN = 3,63%;<br>CP = [frac:202.930 × 0,65|10.438.000] = 1,26%;<br>IE = [frac:10.438.000|12.894.000] = 0,8095;<br>palanca = 3,63% − 2,57% = +1,06 pp."
      }
    ]
  },
  exercises: [
    { code: "9.1", title: "Biarritz S.A.", focus: "Políticas de crédito alternativas: contado con descuento vs. plazo de 45 días.", href: "../Practica/2026 - TP N°9 Rentabilidad.xlsx" },
    { code: "9.2", title: "Cerámica San Jorge S.R.L.", focus: "Capacidad instalada, estructura de costos y rentabilidad antes y después de impuestos.", href: "../Practica/2026 - TP N°9 Rentabilidad.xlsx" },
    { code: "9.3", title: "Chocolate S.A.", focus: "RPN por factores determinantes y estrategias en un contexto recesivo.", href: "../Practica/2026 - TP N°9 Rentabilidad.xlsx" },
    { code: "9.4", title: "Costa del Sol S.R.L.", focus: "Nueva política de crédito, incobrables y sensibilidad de la rentabilidad.", href: "../Practica/2026 - TP N°9 Rentabilidad.xlsx" }
  ],
  tips: [
    "Separá siempre costos fijos y variables antes de calcular cualquier rentabilidad.",
    "Usá promedios para el activo y el patrimonio; el resultado es un flujo del período.",
    "Revisá el tratamiento del impuesto: la RAT y el CP se comparan después de impuestos."
  ]
};

const PRACTICE_GUIDE = [
  { code: "TP3", title: "Presentación de estados contables", chapter: "2", focus: "Leer e interpretar los componentes de un juego de estados contables.", file: "../Clases 2026/2026 - Cap. 2 - Estados Contables - Clase 18 03 2026.pdf", fileLabel: "Abrir caso", guide: "../Practica/2026 - Guía de Trabajos Prácticos.pdf" },
  { code: "TP4", title: "Análisis de estructura y tendencia", chapter: "2", focus: "Analizar la composición y evolución del activo, pasivo y patrimonio neto.", file: "../Practica/2026 - TP N°4 - Análisis de Estructura y Tendencia.xlsx", fileLabel: "Abrir planilla", guide: "../Practica/2026 - Guía de Trabajos Prácticos.pdf" },
  { code: "TP5", title: "Índices financieros", chapter: "2", focus: "Calcular y leer índices de liquidez, solvencia y endeudamiento.", file: "../Practica/2026 - TP N°5 Índices Financieros.xlsx", fileLabel: "Abrir planilla", guide: "../Practica/2026 - Guía de Trabajos Prácticos.pdf" },
  { code: "TP6", title: "Determinación del ciclo operativo", chapter: "3–4", focus: "Calcular rotaciones, duraciones y la extensión total del ciclo operativo.", file: "../Practica/2026 - TP N°6 Determinación del Ciclo Operativo.xlsx", fileLabel: "Abrir planilla", guide: "../Practica/2026 - Guía de Trabajos Prácticos.pdf" },
  { code: "TP7", title: "Magnitud del capital de trabajo", chapter: "4", focus: "Determinar el capital de trabajo requerido, la necesidad de financiamiento y la generación de fondos.", file: "../Practica/2026 - TP N°7 Magnitud del capital de trabajo requerido.xlsx", fileLabel: "Abrir planilla", guide: "../Practica/2026 - Guía de Trabajos Prácticos.pdf" },
  { code: "TP8", title: "Capital de trabajo y sensibilidad", chapter: "4–5", focus: "Analizar cómo cambian el capital de trabajo y el financiamiento ante distintos escenarios.", file: "../Practica/2026 - TP N°8 - Capital de trabajo, necesidad de financiamiento y análisis de sensibilidad.xlsx", fileLabel: "Abrir planilla", guide: "../Practica/2026 - Guía de Trabajos Prácticos.pdf" },
  { code: "TP9", title: "Cálculo de la rentabilidad", chapter: "6", focus: "RAT, RPN, apertura por factores y efecto de la palanca financiera.", file: "../Practica/2026 - TP N°9 Rentabilidad.xlsx", fileLabel: "Abrir planilla", guide: "../Practica/2026 - Guía de Trabajos Prácticos.pdf", highlight: true },
  { code: "TP10", title: "Gestión del capital de trabajo y financiamiento de corto plazo", chapter: "5", focus: "Administrar disponibilidades, créditos, stock y pasivos de corto plazo.", file: "../Practica/2026 - TP N°10 Gestión del Capital de Trabajo.xlsx", fileLabel: "Abrir planilla", guide: "../Practica/2026 - Guía de Trabajos Prácticos.pdf" },
  { code: "TP11", title: "Punto de equilibrio", chapter: "7", focus: "Calcular el punto de equilibrio económico y financiero, y el margen de seguridad.", file: "../Practica/2026 - TP N° 11 y 12 Punto de equilibrio.xlsx", fileLabel: "Abrir planilla", guide: "../Practica/2026 - Guía de Trabajos Prácticos.pdf" },
  { code: "TP12", title: "Palancas estructurales y dinámicas", chapter: "8", focus: "Analizar el apalancamiento operativo, financiero y total.", file: "../Practica/2026 - TP N° 11 y 12 Punto de equilibrio.xlsx", fileLabel: "Abrir planilla", guide: "../Practica/2026 - Guía de Trabajos Prácticos.pdf" },
  { code: "TP13", title: "Presupuestación integral", chapter: "9", focus: "Construir el presupuesto económico, financiero y de tesorería.", file: "../Practica/2026 - TP N°13 Presupuestación.xlsx", fileLabel: "Abrir planilla", guide: "../Practica/2026 - Guía de Trabajos Prácticos.pdf" }
];

const CLASSES = [
  {
    id: "01", number: "01", chapter: "1", chapterLabel: "Capítulo 1",
    title: "La empresa y su contexto",
    date: "16/03/2026", partId: "parte-1", status: "soon",
    question: "¿Qué hace que una empresa sea una organización lucrativa y cómo construye una ventaja competitiva?",
    tags: ["Empresa", "Contexto", "Porter"],
    duration: 30, sourcesCount: 6,
    sources: [
      B("Porter, M.: Ventaja competitiva. Ed. Rei. Caps. 1 y 2.", "Clase 01 · Capítulo 1", "Marco de ventaja competitiva y cadena de valor.", "Núcleo"),
      B("Jarillo, J. C.: Dirección estratégica. McGraw-Hill. Caps. 1, 2 y 3.", "Clase 01 · Capítulo 1", "Estrategia y entorno.", "Núcleo"),
      B("Hermida, J., Serra, R. y Kastika, E.: Administración y estrategia. Macchi. Cap. 11.", "Clase 01 · Capítulo 1", "Herramientas de análisis estratégico."),
      B("Drucker, P.: El Management. Caps. 4 y 10.", "Clase 01 · Capítulo 1", "Gestión y objetivos."),
      B("Bas, E.: Prospectiva. Técnicas de investigación. Cap. 3.", "Clase 01 · Capítulo 1", "Técnicas cualitativas de contexto.", "Contexto")
    ]
  },
  {
    id: "02", number: "02", chapter: "2", chapterLabel: "Capítulo 2",
    title: "Estados contables",
    date: "18/03/2026", partId: "parte-2", status: "soon",
    question: "¿Qué información contable necesita un analista para empezar a leer una empresa?",
    tags: ["Balance", "Resultados", "Flujo de efectivo"],
    duration: 30, sourcesCount: 5,
    sources: [
      M("2026 - Cap. 2 - Estados Contables - Clase 18 03 2026.pdf", "Caso Agroempresa Colón S.A.", "Recorrido por los componentes de los estados contables.", "../Clases 2026/2026 - Cap. 2 - Estados Contables - Clase 18 03 2026.pdf"),
      P("TP N°3: Presentación de estados contables", "Práctica de la clase 02", "Identificación de los componentes y su función.", "../Clases 2026/2026 - Cap. 2 - Estados Contables - Clase 18 03 2026.pdf"),
      B("Fowler Newton, E.: Análisis de estados contables. Cap. 4.", "Apoyo del Capítulo 2", "Análisis de la estructura patrimonial.", "Ampliación")
    ]
  },
  {
    id: "03", number: "03", chapter: "2", chapterLabel: "Capítulo 2",
    title: "La función financiera",
    date: "25/03/2026", partId: "parte-2", status: "soon",
    question: "¿Cuáles son las decisiones básicas del administrador financiero y cómo se relacionan con la estrategia?",
    tags: ["Inversión", "Financiamiento", "Dividendos"],
    duration: 30, sourcesCount: 8,
    sources: [
      B("López Dumrauf, G.: Finanzas corporativas. Grupo Guía. Caps. 1, 5 y 7.", "Clase 03 · Capítulo 2", "Función financiera y decisiones básicas.", "Núcleo"),
      B("Brealey, R. y Myers, S.: Fundamentos de financiación empresarial. McGraw-Hill. Caps. 7 y 8.", "Clase 03 · Capítulo 2", "Riesgo, rendimiento y valor."),
      B("Sapetnitzky, C. y otros: Administración financiera de las organizaciones. Macchi. Caps. 1, 2, 4 y 5.", "Clase 03 · Capítulo 2", "Organización de la función financiera."),
      B("Pascale, R.: Decisiones financieras. 6ª ed. Macchi. Caps. 1 y 2.", "Clase 03 · Capítulo 2", "Contexto y decisiones.")
    ]
  },
  {
    id: "04", number: "04", chapter: "2", chapterLabel: "Capítulo 2",
    title: "Evaluación económico-financiera",
    date: "30/03/2026", partId: "parte-2", status: "soon",
    question: "¿Cómo se analiza la estructura, la tendencia y los resultados de una empresa?",
    tags: ["Estructura", "Tendencia", "Índices"],
    duration: 35, sourcesCount: 8,
    sources: [
      B("López Dumrauf, G.: Finanzas corporativas. Cap. 3.", "Clase 04 · Capítulo 2", "Análisis financiero.", "Núcleo"),
      B("Alonso, A.: Administración de las finanzas de la empresa. Cap. 7.", "Clase 04 · Capítulo 2", "Instrumentos de análisis y gestión financiera."),
      B("Fowler Newton, E.: Análisis de estados contables. Cap. 4.", "Clase 04 · Capítulo 2", "Análisis de la estructura patrimonial.", "Núcleo"),
      B("Varela, S. y otros: Análisis del Estado de Resultados. Contabilidad y Administración.", "Clase 04 · Capítulo 2", "Análisis de resultados."),
      B("Sbdar, M.: Diagnóstico financiero. TEMAS. Págs. 17–66.", "Clase 04 · Capítulo 2", "Diagnóstico y planificación."),
      B("Higgins, R.: Análisis para la dirección financiera. McGraw-Hill. Cap. 1.", "Clase 04 · Capítulo 2", "Interpretación de estados financieros.")
    ]
  },
  {
    id: "05", number: "05", chapter: "3", chapterLabel: "Capítulo 3",
    title: "Estructura de la inversión y del financiamiento",
    date: "06/04/2026", partId: "parte-3", status: "soon",
    question: "¿Cómo se relacionan el plazo de la inversión y el plazo del financiamiento?",
    tags: ["Inversión", "Financiamiento", "Ciclo operativo"],
    duration: 35, sourcesCount: 8,
    sources: [
      B("Macario, A.: Magnitud y estructura de las inversiones de la empresa.", "Clase 05 · Capítulo 3", "Inversión y estructura.", "Núcleo"),
      B("Goxens, M. y Gay, J.: Análisis de estados contables. Prentice Hall. Caps. 6 y 9.", "Clase 05 · Capítulo 3", "Diagnóstico económico-financiero.", "Núcleo"),
      B("Kennedy y McMullen: Estados financieros. Uthea. Cap. 17.", "Clase 05 · Capítulo 3", "Análisis de estados financieros."),
      B("Sbdar, M.: Diagnóstico financiero. TEMAS. Págs. 67–109.", "Clase 05 · Capítulo 3", "Diagnóstico y planificación."),
      B("Candioti, E.: Administración financiera a base de recetas caseras. U.A.P. Entre Ríos. Cap. 6.", "Clase 05 · Capítulo 3", "Enfoque aplicado.")
    ]
  },
  {
    id: "06", number: "06", chapter: "4", chapterLabel: "Capítulo 4",
    title: "Capital de trabajo",
    date: "13/04/2026", partId: "parte-3", status: "soon",
    question: "¿Cuánto capital necesita la operación para funcionar y cómo se financia?",
    tags: ["Capital de trabajo", "Ciclo operativo", "Inflación"],
    duration: 35, sourcesCount: 7,
    sources: [
      B("Sbdar, M.: Diagnóstico financiero. Temas, 2006. Págs. 69 y sigs.", "Clase 06 · Capítulo 4", "Capital de trabajo y diagnóstico.", "Núcleo"),
      B("Messuti, D.: Ensayo sobre administración y análisis financiero. Contabilidad Moderna, 1977. Cap. V.", "Clase 06 · Capítulo 4", "Enfoque clásico.", "Núcleo"),
      B("Mondino, D. y Pendás, E.: Finanzas para empresas competitivas. Granica, 2007. Cap. 4.", "Clase 06 · Capítulo 4", "Gestión del capital de trabajo."),
      B("Macario, A.: El financiamiento del capital de trabajo en condiciones de alta inflación e incertidumbre. Rev. Administración de Empresas, Tomo XVI.", "Clase 06 · Capítulo 4", "Contexto inflacionario.", "Contexto")
    ]
  },
  {
    id: "07", number: "07", chapter: "5", chapterLabel: "Capítulo 5",
    title: "Políticas de administración de capital de trabajo",
    date: "27/04/2026", partId: "parte-3", status: "soon",
    question: "¿Cómo se administran las disponibilidades, los créditos, el stock y los pasivos de corto plazo?",
    tags: ["Disponibilidades", "Crédito", "Stock"],
    duration: 40, sourcesCount: 8,
    sources: [
      B("Cuatrecasas Arbós, L. y otros: Gestión del circulante. Profit Editorial.", "Clase 07 · Capítulo 5", "Gestión operativa del circulante.", "Núcleo"),
      B("Van Horne, J. y Wachowicz, J.: Fundamentos de Administración Financiera. Prentice Hall. Parte 4: Caps. 8–11.", "Clase 07 · Capítulo 5", "Administración del circulante.", "Núcleo"),
      B("Mondino, D. y Pendás, E.: Finanzas para empresas competitivas. Granica. Cap. 1.", "Clase 07 · Capítulo 5", "Marco de gestión."),
      B("Gitman, L.: Principios de Administración Financiera. 11ª ed. Pearson. Parte 5: Caps. 13 y 14.", "Clase 07 · Capítulo 5", "Crédito y stock."),
      B("Kennedy y McMullen: Estados financieros. Uthea. Cap. 15.", "Clase 07 · Capítulo 5", "Análisis del capital de trabajo mediante razones."),
      B("Van Horne, J. y Wachowicz, J.: Fundamentos de Administración Financiera. Prentice Hall. Parte 3: Cap. 6.", "Clase 07 · Capítulo 5", "Análisis financiero de corto plazo.")
    ]
  },
  {
    id: "08", number: "08", chapter: "6", chapterLabel: "Capítulo 6",
    title: "Rentabilidad",
    date: "A confirmar", partId: "parte-3", status: "available",
    question: "¿De dónde viene la rentabilidad de una empresa y cómo se reparte entre el activo y los propietarios?",
    tags: ["RAT", "RPN", "Du Pont", "Palanca"],
    duration: 35, sourcesCount: 8,
    sources: RENTABILIDAD_SOURCES
  },
  {
    id: "09", number: "09", chapter: "7", chapterLabel: "Capítulo 7",
    title: "Punto de equilibrio",
    date: "A confirmar", partId: "parte-3", status: "preview",
    question: "¿Cuál es el nivel mínimo de ventas que cubre los costos y a partir de qué punto la empresa gana?",
    tags: ["Costos fijos", "Contribución marginal", "Margen de seguridad"],
    duration: 30, sourcesCount: 7,
    preview: {
      lead: "El punto de equilibrio es el nivel de ventas en el que los ingresos igualan a los costos totales. Separa la operación en costos fijos y variables, y permite responder una pregunta simple: ¿cuánto hay que vender para no perder?",
      points: [
        "Punto de equilibrio económico: cubre todos los costos, incluidos los no erogables.",
        "Punto de equilibrio financiero: cubre solo los costos erogables; es el punto de cierre.",
        "Margen de seguridad: porcentaje de ventas que se puede perder antes de entrar en pérdida."
      ],
      formula: "q = [frac:CFT|(pv − cvu)]",
      formulaNote: "CFT: costos fijos totales; pv: precio de venta; cvu: costo variable unitario.",
      chart: "break-even"
    },
    sources: [
      B("Mondino, D. y Pendás, E.: Finanzas para empresas competitivas. Granica. Cap. 2.", "Clase 09 · Capítulo 7", "Punto de equilibrio y análisis marginal.", "Núcleo"),
      B("López Dumrauf, G.: Finanzas corporativas. Grupo Guía. Cap. 16.", "Clase 09 · Capítulo 7", "Punto de equilibrio.", "Núcleo"),
      B("Goxens, M. y Gay, J.: Análisis de estados contables. Prentice Hall. Cap. 10.", "Clase 09 · Capítulo 7", "Análisis económico-financiero."),
      B("Sallenave, Jean-Paul: Gerencia y planeación estratégica. Norma. Cap. 5, anexo.", "Clase 09 · Capítulo 7", "Análisis marginal."),
      B("Sbdar, M.: Diagnóstico financiero. TEMAS. Págs. 111–123.", "Clase 09 · Capítulo 7", "Diagnóstico y planificación.")
    ]
  },
  {
    id: "10", number: "10", chapter: "8", chapterLabel: "Capítulo 8",
    title: "Apalancamiento",
    date: "A confirmar", partId: "parte-3", status: "soon",
    question: "¿Cómo potencian las palancas operativa y financiera el resultado, y a qué costo en riesgo?",
    tags: ["Palanca operativa", "Palanca financiera", "Riesgo"],
    duration: 35, sourcesCount: 7,
    sources: [
      B("Sallenave, Jean-Paul: Gerencia y planeación estratégica. Norma. Cap. 8.", "Clase 10 · Capítulo 8", "Arquitectura de la estrategia.", "Núcleo"),
      B("Van Horne, J. y Wachowicz, J.: Fundamentos de Administración Financiera. Prentice Hall. Parte 6: Cap. 16.", "Clase 10 · Capítulo 8", "Apalancamiento y riesgo."),
      B("Gitman, L.: Principios de Administración Financiera. 11ª ed. Pearson. Parte 4: Cap. 11, págs. 437–450.", "Clase 10 · Capítulo 8", "Apalancamiento operativo y financiero."),
      B("Mondino, D. y Pendás, E.: Finanzas para empresas competitivas. Granica. Caps. 2 y 4.", "Clase 10 · Capítulo 8", "Palancas y gestión.")
    ]
  },
  {
    id: "11", number: "11", chapter: "9", chapterLabel: "Capítulo 9",
    title: "Presupuestación",
    date: "A confirmar", partId: "parte-3", status: "soon",
    question: "¿Cómo se traduce el plan en un presupuesto integral y cómo se controla?",
    tags: ["Presupuesto", "Tesorería", "Control"],
    duration: 35, sourcesCount: 8,
    sources: [
      B("Gitman, L.: Principios de Administración Financiera. 11ª ed. Pearson. Parte 1: Cap. 3.", "Clase 11 · Capítulo 9", "Presupuesto financiero.", "Núcleo"),
      B("Mondino, D. y Pendás, E.: Finanzas para empresas competitivas. Granica. Cap. 5.", "Clase 11 · Capítulo 9", "Presupuestación y control."),
      B("Sbdar, M.: Diagnóstico financiero. TEMAS. Págs. 95–109.", "Clase 11 · Capítulo 9", "Diagnóstico y planificación."),
      B("Lavolpe, A.; Capasso, G. y Smolje, A.: La gestión presupuestaria. Macchi, 2000.", "Clase 11 · Capítulo 9", "Gestión presupuestaria."),
      B("Mocciaro, O.: Presupuesto integrado. Macchi, 1997.", "Clase 11 · Capítulo 9", "Presupuesto integrado.")
    ]
  }
];

window.AEFE_DATA = {
  meta: {
    course: "Análisis Económico-Financiero de Empresas",
    short: "AEFE",
    code: "408",
    university: "Universidad Nacional de Mar del Plata",
    faculty: "Facultad de Ciencias Económicas y Sociales",
    year: 2026,
    version: "Mockup 0.1 · Clase 08 de muestra"
  },
  home: {
    eyebrow: "LICENCIATURA EN ECONOMÍA · ASIGNATURA 408",
    title: "Análisis Económico-Financiero de Empresas",
    lead: "Un aula para leer la empresa: cómo se financia, cómo gana y cómo se sostiene en el tiempo.",
    sublead: "Teoría, formulario, práctica y repaso, ordenados clase por clase.",
    meta: ["3 partes", "9 capítulos", "11 clases", "11 trabajos prácticos"],
    featureLabel: "Clase de muestra",
    tabs: [
      { icon: "book", title: "Teoría", text: "La explicación completa, con fórmulas, ejemplos y errores típicos." },
      { icon: "formula", title: "Formulario", text: "Todas las fórmulas de la clase, con variables e interpretación." },
      { icon: "pencil", title: "Práctica", text: "El TP, un ejercicio guiado y los pasos para llevarlo a la planilla." },
      { icon: "help", title: "Autoevaluación", text: "Preguntas con feedback para saber qué entendiste y qué no." },
      { icon: "rotate", title: "Repaso", text: "Resumen, flashcards y un plan de siete días." },
      { icon: "bookmark", title: "Fuentes", text: "La bibliografía de la cátedra y el material de clase." }
    ],
    tools: [
      { icon: "list", title: "Guía de TP", text: "Once trabajos prácticos, con planillas y guía.", href: "#/practica" },
      { icon: "bookmark", title: "Biblioteca de fuentes", text: "Todo el material que sostiene las clases.", href: "#/fuentes" },
      { icon: "users", title: "Trabajo grupal", text: "Tres informes de avance y un caso integrador.", href: "#/inicio" },
      { icon: "target", title: "Preparar parciales", text: "Un recorrido por los temas clave.", href: "#/mapa" }
    ]
  },
  parts: [
    {
      id: "parte-1",
      roman: "I",
      title: "La empresa y su medioambiente",
      subtitle: "El punto de partida: qué es una empresa, en qué contexto actúa y de dónde viene su ventaja.",
      classIds: ["01"]
    },
    {
      id: "parte-2",
      roman: "II",
      title: "Análisis de estados económico-financieros",
      subtitle: "Los estados contables como materia prima del diagnóstico.",
      classIds: ["02", "03", "04"]
    },
    {
      id: "parte-3",
      roman: "III",
      title: "La empresa en su dinámica",
      subtitle: "Inversión, financiamiento, capital de trabajo, rentabilidad y planificación.",
      classIds: ["05", "06", "07", "08", "09", "10", "11"]
    }
  ],
  classes: CLASSES,
  demoClass: {
    id: "08",
    hero: {
      eyebrow: "CLASE 08 · CAPÍTULO 6",
      title: "Rentabilidad",
      question: "¿De dónde viene la rentabilidad de una empresa y cómo se reparte entre el activo y los propietarios?",
      lead: "La utilidad dice cuánto. La rentabilidad dice cuánto por peso invertido. En esta clase se descompone en margen, rotación, estructura de activos y financiamiento.",
      meta: ["A confirmar", "≈ 35 min de lectura", "8 fuentes"]
    },
    theory: {
      intro: "La rentabilidad es una de esas palabras que todos usan, pero que esconde varias preguntas. ¿Rentabilidad de qué? ¿Del activo, del capital propio, de las ventas? ¿Antes o después de impuestos? ¿Con o sin deuda? Este capítulo ordena esas preguntas y construye una respuesta para cada una.",
      sections: THEORY
    },
    formulaGroups: [
      { id: "activo", label: "Rentabilidad del activo" },
      { id: "patrimonio", label: "Rentabilidad del patrimonio" },
      { id: "palanca", label: "Palanca financiera" }
    ],
    formulas: FORMULAS,
    practice: PRACTICE,
    quiz: QUIZ,
    review: REVIEW,
    glossary: [
      { term: "RAT", definition: "Rentabilidad del Activo Total: resultado antes de costos financieros, después de impuestos, sobre activo promedio." },
      { term: "RPN", definition: "Rentabilidad del Patrimonio Neto: resultado neto sobre patrimonio neto promedio." },
      { term: "CP", definition: "Costo promedio del pasivo: cargas financieras después de impuestos sobre pasivo promedio." },
      { term: "IE", definition: "Índice de endeudamiento: pasivo promedio sobre patrimonio neto promedio." },
      { term: "Palanca", definition: "Diferencia entre RPN y RAT. Mide el efecto del financiamiento con capital ajeno." }
    ],
    railQuote: {
      text: "La utilidad dice cuánto. La rentabilidad dice cuánto por peso invertido.",
      source: "Mondino y Pendás, Cap. 3"
    },
    sources: RENTABILIDAD_SOURCES
  },
  practiceGuide: PRACTICE_GUIDE
};
