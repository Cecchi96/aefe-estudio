(() => {
  window.AEFE_CLASS_CONTENT = window.AEFE_CLASS_CONTENT || {};

  window.AEFE_CLASS_CONTENT["10"] = {
    hero: {
      eyebrow: "CLASE 10 · CAPÍTULO 8",
      title: "Apalancamiento",
      question: "¿Cómo potencian las palancas operativa y financiera el resultado, y a qué costo en riesgo?",
      lead: "Una palanca no crea fuerza: la multiplica. En la empresa, la estructura de costos, la deuda, la experiencia y el marketing amplifican el efecto de una decisión sobre el resultado. La clave está en saber qué se amplifica y qué riesgo se asume.",
      meta: ["A confirmar", "≈ 35 min de lectura", "7 fuentes"]
    },

    theory: {
      intro: "El apalancamiento es una de esas ideas que suenan simples hasta que se llevan a la práctica. ¿Palanca de qué? ¿Sobre qué resultado? ¿Con qué costo? Este capítulo ordena las cuatro palancas que usa la empresa —operativa, financiera, de producción y de marketing— y muestra cómo se miden, cuándo convienen y dónde está el riesgo que no se ve en el resultado del año.",
      sections: [
        {
          id: "concepto",
          label: "01 / 08",
          kicker: "Concepto",
          title: "La palanca como idea fuerza",
          lead: "Una decisión pequeña, aplicada en el punto correcto, puede mover un resultado mucho más grande. Esa es la promesa del apalancamiento, y también su trampa.",
          html: `
            <p>La imagen clásica es la de una barra apoyada en un punto: una fuerza pequeña, aplicada en el lugar adecuado, mueve un peso que a mano sería imposible. La empresa tiene su propio punto de apoyo: los costos fijos, la deuda, la experiencia acumulada, la marca y la red de distribución.</p>
            <p>El apalancamiento es, entonces, una herramienta de potenciación de resultados a través de distintas estructuras. No cambia la dirección del resultado: si la operación gana, amplifica la ganancia; si pierde, amplifica la pérdida. Por eso está íntimamente ligado al riesgo y no se puede evaluar solo por el lado del beneficio.</p>
            <p>La cátedra lo presenta como un esquema integral para leer la estrategia: cuatro formas de multiplicar los recursos disponibles, todas orientadas a mejorar la tasa a la que la empresa crea valor. Dos son estructurales, porque dependen de cómo está armada la empresa hoy; dos son dinámicos, porque dependen de su capacidad de crecer.</p>
            <p>La primera pregunta no es “¿cuánto me endeudo?” ni “¿cuántos costos fijos puedo soportar?”, sino “¿qué diferencia quiero amplificar y tengo una base real para hacerlo?”. Si la diferencia es negativa, la palanca también funciona: amplifica la pérdida.</p>
          `,
          keyIdea: "La palanca amplifica una diferencia que ya existe; no la crea de la nada.",
          pitfall: "Pensar que endeudarse o tener costos fijos siempre mejora la rentabilidad. Si la diferencia de base es negativa, la palanca también amplifica la pérdida.",
          source: "Sallenave, Cap. 8; material de clase 10."
        },
        {
          id: "mapa",
          label: "02 / 08",
          kicker: "Mapa",
          title: "Cuatro palancas, dos familias",
          lead: "Las palancas estructurales se leen en el estado de resultados y en el patrimonio. Las dinámicas se construyen con el crecimiento y no aparecen como una línea del balance.",
          html: `
            <p>Las estructurales nacen de la forma en que la empresa armó su patrimonio y su estado de resultados. La operativa usa activos fijos y costos fijos para aumentar la rentabilidad de los propietarios; la financiera usa el endeudamiento con el mismo objetivo. La primera aumenta el riesgo operativo; la segunda, el riesgo financiero.</p>
            <p>Las dinámicas, en cambio, se apoyan en la capacidad de la empresa para crecer. La de producción aprovecha la acumulación de producción y la curva de experiencia para bajar el costo unitario. La de marketing actúa sobre el margen y sobre la rotación del activo, a través del precio, la segmentación, la diferenciación y los sistemas de distribución.</p>
            <p>La distinción también ayuda a leer la ventaja competitiva: hay ventajas que dependen de la estructura o del entorno y otras que la empresa debe construir, como patentes, marcas o una red de distribución.</p>
            <table class="data-table">
              <thead>
                <tr><th>Palanca</th><th>Base</th><th>Efecto buscado</th><th>Riesgo o límite</th></tr>
              </thead>
              <tbody>
                <tr><td>Operativa</td><td>Costos fijos y activos fijos</td><td>Aumentar el resultado operativo al subir ventas</td><td>Riesgo operativo y rigidez</td></tr>
                <tr><td>Financiera</td><td>Deuda y cargas financieras</td><td>Aumentar la rentabilidad de los propietarios</td><td>Riesgo financiero y presión de liquidez</td></tr>
                <tr><td>Producción</td><td>Acumulación y experiencia</td><td>Bajar el costo unitario</td><td>Límites de escala y diversificación</td></tr>
                <tr><td>Marketing</td><td>Precio, segmentación y distribución</td><td>Mejorar margen y rotación</td><td>Depende de la demanda y la diferenciación</td></tr>
              </tbody>
            </table>
            <p>La distinción importa porque las palancas estructurales se pueden cambiar en el corto plazo, aunque con costo; las dinámicas requieren tiempo, aprendizaje e inversión. También importa porque no todas las empresas tienen el mismo margen para usar cada una: una metalúrgica y una empresa de servicios livianos no juegan con las mismas reglas.</p>
          `,
          keyIdea: "Las estructurales cambian la estructura actual; las dinámicas cambian la capacidad de crecer.",
          pitfall: "Reducir el apalancamiento a la deuda. La deuda es una de las cuatro palancas, no la única.",
          source: "Material de clase 10; Sallenave, Cap. 8."
        },
        {
          id: "operativa",
          label: "03 / 08",
          kicker: "Palanca operativa",
          title: "La estructura de costos como punto de apoyo",
          lead: "La palanca operativa nace de una pregunta simple: ¿qué pasa con el resultado si las ventas suben mientras los costos fijos se quedan quietos?",
          html: `
            <p>Toda empresa tiene, al menos dentro de cierto rango, costos variables que acompañan a las ventas y costos fijos que no. Cuanto más intensiva en capital sea la empresa, mayor será el peso de los activos fijos y, con ellos, de los costos fijos. Ese es el combustible de la palanca operativa.</p>
            <p>El mecanismo es la absorción de costos fijos por unidad. Si la empresa vende más, el mismo costo fijo se reparte entre más unidades y el costo fijo unitario baja. Cada peso adicional de ventas, después de cubrir el costo variable, cae casi entero al resultado operativo.</p>
            <p>El efecto es más fuerte cuanto más cerca se opera del punto de equilibrio, porque allí los costos fijos están siendo absorbidos por pocas unidades. A medida que la empresa se aleja del equilibrio, el grado de apalancamiento operativo baja y la palanca se suaviza.</p>
            <p>También tiene un costo: la empresa se vuelve menos flexible. Si las ventas caen, los costos fijos no bajan con la misma velocidad. Por eso las industrias pesadas, integradas y de alto valor agregado suelen tener palancas operativas fuertes y también estructuras más rígidas: necesitan volúmenes altos para que el costo fijo unitario no se vuelva una carga.</p>
          `,
          formula: {
            expression: "q = [frac:CFT|pv − cvu]",
            legend: [
              ["q", "Cantidad de unidades en el punto de equilibrio"],
              ["CFT", "Costos fijos totales del período"],
              ["pv", "Precio de venta unitario"],
              ["cvu", "Costo variable unitario"]
            ]
          },
          keyIdea: "Con costos fijos, cada peso adicional de ventas tiene un efecto desproporcionado sobre el resultado operativo.",
          pitfall: "Olvidar que los costos fijos son fijos solo dentro de un rango de actividad. Si la empresa crece mucho, necesita más capacidad y aparecen nuevos costos fijos.",
          source: "Material de clase 10; Gitman, Cap. 11."
        },
        {
          id: "gao",
          label: "04 / 08",
          kicker: "Medición",
          title: "GAO: la sensibilidad del resultado operativo",
          lead: "El GAO mide cuánto cambia el resultado operativo por cada cambio porcentual en las ventas. Es una medida de sensibilidad, no una medida de tamaño.",
          html: `
            <p>El grado de apalancamiento operativo se calcula como la contribución marginal sobre el resultado operativo. La contribución marginal es la diferencia entre ventas y costos variables; el resultado operativo es lo que queda después de restar los costos fijos. También se puede escribir con cantidades, precio y costo variable unitario.</p>
            <p>Un GAO de 2 significa que un aumento de 10% en las ventas produce un aumento de 20% en el resultado operativo. Una caída de 10% produce una caída de 20%. La misma palanca funciona en los dos sentidos, y esa simetría es la que obliga a mirar el riesgo, no solo el beneficio.</p>
            <p>El GAO no es constante. Depende del nivel de actividad desde el cual se calcula. Cerca del punto de equilibrio el denominador es pequeño y el GAO se dispara; lejos del equilibrio tiende a acercarse a 1. Por eso siempre hay que decir desde qué nivel de ventas se está midiendo.</p>
            <p>Ejemplo: ventas de 600.000, costos variables del 60% y costos fijos de 120.000. La contribución marginal es 240.000 y el resultado operativo 120.000, así que el GAO es 2. Si las ventas suben 50%, el resultado operativo sube 100%, a 240.000. Sobre una inversión de 500.000, la rentabilidad sobre la inversión pasa de 24% a 48%: el mismo activo, el mismo costo fijo, el doble de resultado.</p>
          `,
          formula: {
            expression: "GAO = [frac:Contribución marginal|Resultado operativo] = [frac:(pv − cvu) × q|(pv − cvu) × q − CFT]",
            legend: [
              ["Contribución marginal", "Ventas menos costos variables"],
              ["Resultado operativo", "Contribución marginal menos costos fijos"],
              ["pv − cvu", "Margen de contribución unitario"],
              ["CFT", "Costos fijos totales"]
            ]
          },
          keyIdea: "El GAO es local: mide la palanca en un nivel de actividad, no en abstracto.",
          pitfall: "Comparar GAO de empresas que operan en niveles distintos o calcularlo con el resultado neto en lugar del resultado operativo.",
          source: "Gitman, Cap. 11, págs. 437–450; Van Horne y Wachowicz, Cap. 16."
        },
        {
          id: "financiera",
          label: "05 / 08",
          kicker: "Palanca financiera",
          title: "El efecto de la deuda sobre la rentabilidad",
          lead: "La palanca financiera usa dinero ajeno para mejorar la rentabilidad de los propios. La condición es una sola: que el activo rinda más de lo que cuesta la deuda.",
          html: `
            <p>La empresa consigue financiamiento a un costo y lo coloca en activos que producen un rendimiento mayor; la diferencia le queda a los propietarios aunque el capital no sea propio. A ese efecto se lo llama crecimiento extrínseco: se suma al crecimiento intrínseco de la operación.</p>
            <p>La fórmula de la RPN de segundo grado lo muestra con claridad: RPN = RAT + (RAT − CP) × IE. Si la RAT supera al costo promedio del pasivo, el paréntesis es positivo y cada peso de deuda suma; si la RAT es menor, resta. El índice de endeudamiento amplifica el efecto en un sentido o en el otro. En las cargas financieras entran todos los efectos de financiarse con terceros: intereses, comisiones, gastos, diferencias de cambio y otros. Para comparar con la RAT hay que expresarlas después de impuestos, de modo que ambas medidas queden en la misma base.</p>
            <div class="compare-grid">
              <article class="compare-card">
                <span class="compare-card__label">RAT por encima del CP</span>
                <strong class="compare-card__value">La deuda suma</strong>
                <span class="compare-card__detail">Cada peso financiado con terceros agrega a la RPN; el IE amplifica la mejora.</span>
              </article>
              <article class="compare-card">
                <span class="compare-card__label">RAT por debajo del CP</span>
                <strong class="compare-card__value">La deuda resta</strong>
                <span class="compare-card__detail">Cada peso financiado con terceros reduce la RPN; el IE amplifica la caída.</span>
              </article>
            </div>
            <p>El riesgo financiero aparece porque las cargas son fijas y exigibles. Si la operación no alcanza, la rentabilidad de los propietarios cae y la empresa puede tener problemas para pagar. Además, a mayor deuda, el acreedor suele exigir una prima de riesgo mayor y la empresa pierde grados de libertad: una parte creciente del flujo se destina al servicio de la deuda.</p>
            <p>Ejemplo: resultado operativo de 100.000, deuda de 300.000 al 15% anual y patrimonio neto de 150.000. Los intereses son 45.000; el resultado antes de impuestos, 55.000; el neto, 35.750 con una tasa de 35%; la RPN, 23,83%. Si el resultado operativo sube a 150.000, el neto sube a 68.250 y la RPN a 45,50%: mucho más que el 50% de aumento del resultado operativo.</p>
          `,
          formula: {
            expression: "RPN = RAT + (RAT − CP) × IE",
            legend: [
              ["RPN", "Rentabilidad del patrimonio neto"],
              ["RAT", "Rentabilidad del activo total, después de impuestos"],
              ["CP", "Costo promedio del pasivo, después de impuestos"],
              ["IE", "Pasivo promedio sobre patrimonio neto promedio"]
            ]
          },
          keyIdea: "La deuda no crea rentabilidad por sí sola: amplifica la diferencia entre la RAT y el costo del pasivo.",
          pitfall: "Mirar solo la tasa del préstamo y no la diferencia con la RAT, ni el efecto del riesgo sobre la tasa y sobre la liquidez.",
          source: "Mondino y Pendás, Caps. 2 y 4; material de clase 10."
        },
        {
          id: "gaf",
          label: "06 / 08",
          kicker: "Medición",
          title: "GAF: la sensibilidad del resultado antes de impuestos",
          lead: "El GAF mide la sensibilidad del resultado antes de impuestos frente a cambios en el resultado operativo. Es el termómetro del riesgo financiero.",
          html: `
            <p>La definición estándar es el resultado operativo sobre el resultado antes de impuestos: GAF = EBIT sobre EBT, donde EBT es el resultado después de restar las cargas financieras. También se puede escribir como EBIT sobre EBIT menos cargas financieras.</p>
            <p>Si no hay deuda, el GAF es 1: el resultado antes de impuestos se mueve igual que el operativo. A medida que aparecen cargas financieras, el denominador se achica y el GAF sube. Cuando las cargas se acercan al EBIT, el GAF se dispara; si lo superan, el resultado antes de impuestos es negativo y el cociente pierde sentido económico.</p>
            <p>La relación con el apalancamiento es directa, pero conviene no confundir dos cosas. La fórmula de RPN explica el nivel de rentabilidad que surge de endeudarse; el GAF explica la sensibilidad del resultado a cambios en la operación. Son dos caras del mismo fenómeno: la deuda agranda el resultado de los propietarios, pero también lo vuelve más frágil.</p>
            <p>Ejemplo: EBIT de 100.000 y cargas financieras de 45.000. El GAF es 100.000 sobre 55.000, es decir 1,82. Un aumento de 10% en el EBIT produce un aumento de 18,2% en el resultado antes de impuestos. Si las cargas fueran 80.000, el GAF sería 5: un aumento de 10% en el EBIT daría 50% en el resultado antes de impuestos, pero una caída de 10% daría una caída de 50%. La misma deuda que amplifica la mejora amplifica el deterioro.</p>
          `,
          formula: {
            expression: "GAF = [frac:Resultado operativo|Resultado antes de impuestos] = [frac:(pv − cvu) × q − CFT|(pv − cvu) × q − CFT − cargas financieras]",
            legend: [
              ["Resultado operativo", "EBIT, antes de cargas financieras e impuestos"],
              ["Resultado antes de impuestos", "EBT, después de restar las cargas financieras"],
              ["Cargas financieras", "Intereses, comisiones y otros resultados de la deuda"]
            ]
          },
          keyIdea: "El GAF convierte un cambio en el resultado operativo en un cambio amplificado en el resultado de los propietarios.",
          pitfall: "Interpretar el GAF cuando el resultado antes de impuestos es negativo o cercano a cero; allí el cociente no describe una sensibilidad estable.",
          source: "Gitman, Cap. 11; Van Horne y Wachowicz, Cap. 16."
        },
        {
          id: "gat",
          label: "07 / 08",
          kicker: "Riesgo total",
          title: "GAT: las dos palancas en una sola medida",
          lead: "El GAT combina las dos palancas estructurales. Mide cuánto cambia el resultado final por cada cambio porcentual en las ventas.",
          html: `
            <p>El grado de apalancamiento total es el producto del GAO y el GAF. También se puede calcular como contribución marginal sobre resultado antes de impuestos. Es la sensibilidad total del resultado neto a las ventas, suponiendo que la tasa impositiva se mantiene.</p>
            <p>Un GAT de 3 significa que un aumento de 10% en las ventas produce un aumento de 30% en el resultado final; una caída de 10% produce una caída de 30%. Cuanto más alto, más depende la empresa del volumen y más vulnerable es a una recesión.</p>
            <p>Dos empresas pueden tener el mismo GAT con combinaciones distintas: una con GAO alto y GAF bajo, otra con GAO bajo y GAF alto. La primera es más rígida en su operación; la segunda, más expuesta a la deuda. El GAT no distingue el origen del riesgo, y por eso no alcanza como diagnóstico.</p>
            <table class="data-table">
              <thead>
                <tr><th>Ventaja</th><th>Límite</th></tr>
              </thead>
              <tbody>
                <tr><td>Amplifica el resultado cuando la operación supera el punto de equilibrio.</td><td>Amplifica la pérdida cuando las ventas caen.</td></tr>
                <tr><td>Permite financiar crecimiento sin aportar todo el capital propio.</td><td>Agrega cargas fijas y presión de liquidez.</td></tr>
                <tr><td>Obliga a comparar la rentabilidad del activo con el costo del pasivo.</td><td>Puede elevar la tasa de la deuda y reducir grados de libertad.</td></tr>
                <tr><td>La experiencia y el marketing mejoran la posición competitiva.</td><td>La curva de experiencia y la diferenciación tienen límites de mercado.</td></tr>
              </tbody>
            </table>
            <p>El riesgo total no es solo la volatilidad del resultado. También incluye la liquidez, los vencimientos, las cláusulas de la deuda y la capacidad de renegociar. Una empresa puede tener un GAT moderado y un problema de caja grave si los vencimientos están mal calzados.</p>
          `,
          formula: {
            expression: "GAT = GAO × GAF = [frac:Contribución marginal|Resultado antes de impuestos]",
            legend: [
              ["GAO", "Grado de apalancamiento operativo"],
              ["GAF", "Grado de apalancamiento financiero"],
              ["Contribución marginal", "Ventas menos costos variables"],
              ["Resultado antes de impuestos", "Después de restar cargas financieras"]
            ]
          },
          keyIdea: "El riesgo total combina la estructura de costos y la estructura de financiamiento; no alcanza con mirar una sola.",
          pitfall: "Sumar GAO y GAF en lugar de multiplicarlos; o analizar el GAT sin mirar la liquidez y los vencimientos.",
          source: "Van Horne y Wachowicz, Cap. 16; Gitman, Cap. 11."
        },
        {
          id: "dinamicas",
          label: "08 / 08",
          kicker: "Palancas dinámicas",
          title: "Producir y vender mejor: las palancas que se construyen",
          lead: "Las palancas dinámicas no se leen en un balance: se construyen con el tiempo. La de producción baja costos; la de marketing mejora el margen y la rotación.",
          html: `
            <p>La palanca de producción aprovecha el aprendizaje que deja producir en serie: a mayor acumulación, menor costo unitario. Es el efecto de la curva de experiencia, donde se suman aprendizaje, escala y eficiencia. El efecto se concentra en el valor agregado: transformación, distribución y otras actividades propias. Cuando ese componente pesa mucho en el costo total, la mejora se traslada al costo unitario completo; cuando pesa poco, la curva de experiencia tiene menos margen para actuar.</p>
            <p>Funciona mejor en industrias de fuerte crecimiento y en sectores pesados, como la metalúrgica, la minera o la electrónica, donde el costo fijo por unidad pesa mucho. La pendiente de la curva es mayor en la industria pesada y menor en las industrias livianas y en los servicios. Sus límites son la ausencia de economías de escala, la diversificación de productos, el volumen de inversión en activos fijos, la calidad de la mano de obra y la eficacia operativa.</p>
            <p>La palanca de marketing actúa sobre dos motores: el margen sobre ventas y la rotación del activo. Se puede mejorar el precio, la segmentación, la diferenciación o los sistemas de distribución; también se puede mejorar la rotación con tercerización, franquicias o concesiones. Sus límites son el tipo de demanda que abastece, el tipo de producto, el grado de diferenciación, la segmentación del mercado, las ventajas en costo y la maniobrabilidad de los costos fijos y variables.</p>
            <p>En sectores intensivos en capital, la palanca operativa y la de producción suelen ser las más importantes; en consumo masivo, la de marketing; en servicios, la rotación y la diferenciación. No hay una palanca universal: hay una combinación posible para cada modelo de negocio, y esa combinación cambia con el ciclo de la empresa.</p>
          `,
          keyIdea: "Las palancas dinámicas se construyen; no aparecen como una línea del estado de resultados.",
          pitfall: "Suponer que la curva de experiencia funciona para siempre y para todos los productos, o bajar precios para ganar volumen destruyendo el margen.",
          source: "Sallenave, Cap. 8; material de clase 10."
        }
      ]
    },

    formulaGroups: [
      { id: "operativo", label: "Palanca operativa" },
      { id: "financiero", label: "Palanca financiera" },
      { id: "total", label: "Palanca total" },
      { id: "diagnostico", label: "Diagnóstico" }
    ],

    formulas: [
      {
        id: "gao-formula",
        group: "operativo",
        name: "Grado de apalancamiento operativo",
        expression: "GAO = [frac:(pv − cvu) × q|(pv − cvu) × q − CFT]",
        variables: [
          "pv: precio de venta unitario",
          "cvu: costo variable unitario",
          "q: cantidad vendida",
          "CFT: costos fijos totales"
        ],
        measures: "La sensibilidad del resultado operativo a un cambio porcentual en las ventas.",
        reads: "Un GAO de 2 indica que un cambio de 1% en las ventas produce un cambio de 2% en el resultado operativo.",
        pitfall: "Usar el resultado neto en lugar del resultado operativo en el denominador, o medir el GAO en un nivel de actividad distinto del que se analiza.",
        theoryId: "gao"
      },
      {
        id: "pe",
        group: "operativo",
        name: "Punto de equilibrio en unidades",
        expression: "q = [frac:CFT|pv − cvu]",
        variables: [
          "CFT: costos fijos totales",
          "pv: precio de venta unitario",
          "cvu: costo variable unitario"
        ],
        measures: "La cantidad mínima de unidades que cubre todos los costos fijos.",
        reads: "Por debajo de esa cantidad la empresa pierde; por encima, empieza a ganar.",
        pitfall: "Incluir costos no erogables en el punto de equilibrio financiero o mezclar el económico con el financiero.",
        theoryId: "operativa"
      },
      {
        id: "rpn-palanca",
        group: "financiero",
        name: "RPN y efecto de la deuda",
        expression: "RPN = RAT + (RAT − CP) × IE",
        variables: [
          "RAT: rentabilidad del activo después de impuestos",
          "CP: costo promedio del pasivo después de impuestos",
          "IE: pasivo promedio sobre patrimonio neto promedio"
        ],
        measures: "El efecto del endeudamiento sobre la rentabilidad de los propietarios.",
        reads: "Si la RAT supera al CP, la deuda suma; si no, resta. El IE amplifica el efecto.",
        pitfall: "Comparar una RAT antes de impuestos con un CP después de impuestos.",
        theoryId: "financiera"
      },
      {
        id: "cp",
        group: "financiero",
        name: "Costo promedio del pasivo",
        expression: "CP = [frac:Cargas financieras × (1 − t)|Pasivo promedio]",
        variables: [
          "Cargas financieras: intereses, comisiones y otros resultados de la deuda",
          "t: tasa del impuesto a las ganancias",
          "Pasivo promedio: promedio del pasivo del período"
        ],
        measures: "El costo del financiamiento ajeno, expresado después de impuestos.",
        reads: "Es la tasa que se compara con la RAT para decidir si la deuda suma o resta.",
        pitfall: "Olvidar comisiones, sellados y diferencias de cambio; usar solo los intereses.",
        theoryId: "financiera"
      },
      {
        id: "gaf-formula",
        group: "financiero",
        name: "Grado de apalancamiento financiero",
        expression: "GAF = [frac:Resultado operativo|Resultado antes de impuestos]",
        variables: [
          "Resultado operativo: EBIT, antes de cargas financieras e impuestos",
          "Resultado antes de impuestos: EBT, después de restar las cargas financieras"
        ],
        measures: "La sensibilidad del resultado antes de impuestos a un cambio en el resultado operativo.",
        reads: "Un GAF de 1,5 indica que un cambio de 10% en el EBIT produce un cambio de 15% en el resultado antes de impuestos.",
        pitfall: "Interpretar el GAF cuando el resultado antes de impuestos es negativo o cercano a cero.",
        theoryId: "gaf"
      },
      {
        id: "gat-formula",
        group: "total",
        name: "Grado de apalancamiento total",
        expression: "GAT = GAO × GAF = [frac:Contribución marginal|Resultado antes de impuestos]",
        variables: [
          "GAO: grado de apalancamiento operativo",
          "GAF: grado de apalancamiento financiero",
          "Contribución marginal: ventas menos costos variables"
        ],
        measures: "La sensibilidad del resultado final a un cambio porcentual en las ventas.",
        reads: "Un GAT de 3 indica que un cambio de 10% en las ventas produce un cambio de 30% en el resultado final.",
        pitfall: "Sumar GAO y GAF en lugar de multiplicarlos.",
        theoryId: "gat"
      }
    ],

    tools: [
      {
        id: "mapa-palancas",
        group: "diagnostico",
        name: "Mapa de las cuatro palancas",
        description: "Un esquema para ordenar la discusión antes de calcular: qué palanca se está usando, sobre qué variable actúa y qué riesgo agrega.",
        points: [
          "Operativa: costos fijos y activos fijos; efecto sobre el resultado operativo; riesgo operativo.",
          "Financiera: deuda y cargas financieras; efecto sobre la rentabilidad de los propietarios; riesgo financiero.",
          "Producción: acumulación, escala y experiencia; efecto sobre el costo unitario; límites de escala y diversificación.",
          "Marketing: precio, segmentación y distribución; efecto sobre margen y rotación; límites de demanda y diferenciación.",
          "Antes de calcular, preguntá qué palanca se mueve y qué variable queda comprometida."
        ],
        source: "Material de clase 10; Sallenave, Cap. 8."
      },
      {
        id: "protocolo-diagnostico",
        group: "diagnostico",
        name: "Protocolo de diagnóstico del apalancamiento",
        description: "Cinco pasos para analizar el apalancamiento de una empresa sin perderse en el cálculo.",
        points: [
          "Separá costos fijos y variables, y distinguí los erogables de los no erogables.",
          "Calculá el punto de equilibrio y el margen de seguridad.",
          "Medí el GAO en el nivel de ventas actual, no en un nivel arbitrario.",
          "Identificá las cargas financieras y calculá el GAF; verificá que el resultado antes de impuestos sea positivo.",
          "Combiná GAO y GAF en el GAT y armá escenarios de suba y baja de ventas; mirá también liquidez y vencimientos."
        ],
        source: "Elaboración propia sobre Gitman, Cap. 11, y Van Horne y Wachowicz, Cap. 16."
      }
    ],

    practice: {
      tp: "TP N°12",
      title: "Palancas estructurales y dinámicas",
      description: "Calcular el punto de equilibrio, el GAO, el GAF y el GAT en dos empresas industriales, y analizar cómo se combinan las palancas operativa, financiera, de producción y de marketing.",
      excel: "../Practica/2026 - TP N° 11 y 12 Punto de equilibrio.xlsx",
      guide: "../Practica/2026 - Guía de Trabajos Prácticos.pdf",
      objectives: [
        "Calcular el punto de equilibrio económico y financiero.",
        "Medir el GAO y el GAF en distintos niveles de actividad.",
        "Evaluar el efecto de un cambio de ventas sobre el resultado y la rentabilidad.",
        "Distinguir palancas estructurales de dinámicas en casos sectoriales."
      ],
      guided: {
        title: "Ejercicio guiado · Familia García (12.1)",
        intro: "La empresa fabrica un vehículo industrial, tiene 5.000.000 en máquinas y locales y 3.000.000 de activo corriente. La mitad del activo se financia con deuda. Los datos alcanzan para recorrer punto de equilibrio, GAO, GAF y GAT. Resolvé cada paso antes de mirar la respuesta.",
        steps: [
          {
            title: "Separá los costos fijos",
            prompt: "La amortización de máquinas y locales es lineal a 10 años sobre 5.000.000. A eso se suman 1.500.000 de costos fijos de producción y distribución. ¿Cuál es el CFT anual?",
            hint: "Amortización anual = 5.000.000 dividido por 10. Luego sumá los otros costos fijos.",
            answer: "Amortización = 500.000; CFT = 500.000 + 1.500.000 = 2.000.000 anuales."
          },
          {
            title: "Calculá el punto de equilibrio",
            prompt: "El precio es 20.000 y el costo variable unitario 10.000. ¿Cuántas unidades hay que vender para cubrir los costos fijos?",
            hint: "q = CFT sobre (pv − cvu).",
            answer: "q = 2.000.000 sobre 10.000 = 200 unidades por año."
          },
          {
            title: "Medí el GAO con 500 unidades",
            prompt: "Calculá la contribución marginal y el resultado operativo. Luego obtené el GAO.",
            hint: "Contribución marginal = 500 × (20.000 − 10.000). Resultado operativo = contribución marginal − CFT.",
            answer: "Contribución marginal = 5.000.000; resultado operativo = 3.000.000; GAO = 5.000.000 sobre 3.000.000 = 1,67."
          },
          {
            title: "Proyectá el efecto y calculá el GAF",
            prompt: "Si las ventas suben 50%, ¿cuánto cambia el resultado operativo? Con una deuda de 4.000.000 al 12%, ¿cuál es el GAF y el GAT?",
            hint: "El cambio del resultado operativo es GAO × cambio de ventas. Los intereses son 4.000.000 × 0,12.",
            answer: "Resultado operativo: +1,67 × 50% = +83,3%, de 3.000.000 a 5.500.000. Intereses = 480.000; GAF = 3.000.000 sobre 2.520.000 = 1,19. GAT = 1,67 × 1,19 = 1,98. Si las ventas suben 50%, el resultado antes de impuestos sube 99,2%."
          }
        ]
      },
      exercises: [
        {
          code: "12.1",
          title: "Familia García",
          focus: "Punto de equilibrio, GAO, efecto de un aumento de ventas y GAF en una empresa industrial nueva.",
          href: "../Practica/2026 - TP N° 11 y 12 Punto de equilibrio.xlsx"
        },
        {
          code: "12.2",
          title: "LADA S.A.",
          focus: "Punto de equilibrio económico y financiero, GAO y GAF con endeudamiento y amortizaciones.",
          href: "../Practica/2026 - TP N° 11 y 12 Punto de equilibrio.xlsx"
        },
        {
          code: "Adicional 1",
          title: "Ariel Atento",
          focus: "Costos, punto de equilibrio y sensibilidad en una empresa de estampitas; integra capital de trabajo.",
          href: "../Practica/2026 - TP N° 11 y 12 Punto de equilibrio.xlsx"
        },
        {
          code: "Adicional 2",
          title: "Capacidad ociosa",
          focus: "Incremento de producción y ventas, nueva estructura de inversión y efecto sobre el GAO.",
          href: "../Practica/2026 - TP N° 11 y 12 Punto de equilibrio.xlsx"
        }
      ],
      tips: [
        "Separá siempre costos fijos de variables y, dentro de los fijos, los erogables de los no erogables.",
        "Calculá el GAO en el nivel de ventas que vas a analizar: cambia con la actividad.",
        "Antes de endeudarte, compará la RAT con el costo del pasivo después de impuestos y mirá la liquidez.",
        "No confundas el efecto sobre el resultado operativo con el efecto sobre el resultado neto: el GAF es el puente."
      ]
    },

    quiz: {
      questions: [
        {
          q: "¿Qué busca aprovechar la palanca operativa?",
          options: [
            "La diferencia entre el precio de venta y el costo variable.",
            "El efecto de un aumento de ventas sobre el costo fijo unitario y el resultado operativo.",
            "El efecto de la deuda sobre el resultado neto.",
            "La rotación del activo."
          ],
          correct: 1,
          explanation: "La palanca operativa se basa en la absorción de costos fijos: al vender más, el mismo costo fijo se reparte entre más unidades y el resultado operativo crece más que proporcionalmente."
        },
        {
          q: "Una empresa tiene una contribución marginal de 400.000 y un resultado operativo de 100.000. ¿Cuál es su GAO?",
          options: ["0,25", "1,33", "3", "4"],
          correct: 3,
          explanation: "GAO = contribución marginal sobre resultado operativo = 400.000 sobre 100.000 = 4. Un cambio de 1% en las ventas produce un cambio de 4% en el resultado operativo."
        },
        {
          q: "Si el GAO es 2,5 y las ventas caen 10%, ¿qué ocurre con el resultado operativo?",
          options: ["Cae 2,5%.", "Cae 25%.", "Sube 25%.", "No cambia."],
          correct: 1,
          explanation: "El GAO amplifica el cambio de ventas: 2,5 × 10% = 25%. La caída del resultado operativo es porcentualmente mayor que la caída de las ventas."
        },
        {
          q: "Con un resultado operativo de 200.000 y cargas financieras de 40.000, ¿cuál es el GAF y cómo se lee?",
          options: [
            "1,25; un aumento de 10% del resultado operativo genera 12,5% en el resultado antes de impuestos.",
            "5,00; un aumento de 10% del resultado operativo genera 50% en el resultado antes de impuestos.",
            "0,80; el resultado antes de impuestos cae cuando sube el operativo.",
            "1,00; no hay apalancamiento financiero."
          ],
          correct: 0,
          explanation: "GAF = 200.000 sobre (200.000 − 40.000) = 200.000 sobre 160.000 = 1,25. El resultado antes de impuestos se mueve 1,25 veces lo que se mueve el resultado operativo."
        },
        {
          q: "Una empresa tiene RAT de 12%, costo promedio del pasivo de 15% e índice de endeudamiento de 1. ¿Qué efecto tiene la deuda sobre la RPN?",
          options: [
            "La aumenta, porque la deuda siempre suma.",
            "La reduce en 3 puntos porcentuales, y el efecto se amplifica con más deuda.",
            "No la afecta.",
            "La reduce solo si no hay impuestos."
          ],
          correct: 1,
          explanation: "RPN = 12% + (12% − 15%) × 1 = 9%. Como la RAT es menor que el CP, cada peso de deuda resta; cuanto mayor sea el IE, mayor será la caída."
        },
        {
          q: "¿Cuál de estos pares corresponde a palancas dinámicas?",
          options: [
            "Operativa y financiera.",
            "Producción y marketing.",
            "Punto de equilibrio y GAO.",
            "RAT y RPN."
          ],
          correct: 1,
          explanation: "Las palancas dinámicas dependen de la capacidad de crecimiento: producción, por la curva de experiencia y la escala; marketing, por precio, segmentación y distribución."
        }
      ],
      open: [
        "¿Por qué una empresa puede tener un GAO alto y, al mismo tiempo, un GAF bajo? ¿Qué implica para el riesgo total?",
        "¿En qué condiciones el endeudamiento mejora la RPN? ¿Qué señales mostrarían que el riesgo financiero se está volviendo excesivo?"
      ]
    },

    review: {
      summary: [
        "El apalancamiento amplifica resultados a partir de una estructura: costos fijos, deuda, experiencia o marketing.",
        "La palanca operativa usa costos fijos; su intensidad se mide con el GAO, que depende del nivel de actividad.",
        "La palanca financiera usa deuda; suma cuando la RAT supera el costo del pasivo y resta cuando ocurre lo contrario.",
        "El GAF mide la sensibilidad del resultado antes de impuestos al resultado operativo; el GAT combina GAO y GAF.",
        "Las palancas dinámicas, producción y marketing, se construyen con el crecimiento y tienen límites propios."
      ],
      pitfalls: [
        "Calcular el GAO con el resultado neto o con un nivel de ventas distinto del analizado.",
        "Concluir que más deuda siempre mejora la RPN sin comparar RAT y CP.",
        "Sumar GAO y GAF en lugar de multiplicarlos.",
        "Ignorar la liquidez, los vencimientos y el riesgo operativo detrás de un GAT atractivo."
      ],
      flashcards: [
        {
          front: "Apalancamiento",
          back: "Herramienta que amplifica el resultado a partir de una estructura: costos fijos, deuda, experiencia o marketing. No crea la diferencia: la potencia."
        },
        {
          front: "Palanca operativa",
          back: "Uso de costos fijos y activos fijos para aumentar el resultado operativo cuando suben las ventas. Aumenta el riesgo operativo."
        },
        {
          front: "GAO",
          back: "[frac:Contribución marginal|Resultado operativo]. Mide la sensibilidad del resultado operativo a las ventas."
        },
        {
          front: "Palanca financiera",
          back: "Uso de deuda para mejorar la rentabilidad de los propietarios. Suma si la RAT supera el costo del pasivo; resta si no."
        },
        {
          front: "GAF",
          back: "[frac:Resultado operativo|Resultado antes de impuestos]. Mide la sensibilidad del resultado antes de impuestos al resultado operativo."
        },
        {
          front: "GAT",
          back: "GAO × GAF. Mide la sensibilidad del resultado final a las ventas y combina riesgo operativo y financiero."
        },
        {
          front: "Palanca de producción",
          back: "Baja el costo unitario por acumulación de producción y curva de experiencia. Funciona sobre el valor agregado."
        },
        {
          front: "Palanca de marketing",
          back: "Actúa sobre el margen y la rotación: precio, segmentación, diferenciación y sistemas de distribución."
        }
      ],
      plan: [
        { day: "Día 1", title: "Leer la teoría", detail: "Recorré las ocho secciones y anotá las dudas." },
        { day: "Día 2", title: "Reescribir el formulario", detail: "Copiá las seis fórmulas y explicá cada variable en voz alta." },
        { day: "Día 3", title: "TP12.1 · Familia García", detail: "Resolvé punto de equilibrio, GAO, GAF y GAT sin mirar la guía." },
        { day: "Día 4", title: "TP12.2 · LADA", detail: "Trabajá el punto de equilibrio financiero y el efecto de las amortizaciones." },
        { day: "Día 5", title: "Palancas dinámicas", detail: "Buscá un caso sectorial y explicá cómo funcionan producción y marketing." },
        { day: "Día 6", title: "Autoevaluación", detail: "Hacé el quiz y repasá las flashcards que fallaste." },
        { day: "Día 7", title: "Explicar de memoria", detail: "Contá la diferencia entre GAO, GAF y GAT en diez minutos." }
      ],
      session: [
        { time: "25′", title: "Teoría", detail: "Palancas estructurales y dinámicas; GAO, GAF y GAT." },
        { time: "25′", title: "Formulario", detail: "Leé cada fórmula y probá el laboratorio con los datos de 12.1." },
        { time: "25′", title: "Práctica", detail: "Resolvé 12.1 y el primer paso de 12.2." },
        { time: "15′", title: "Cierre", detail: "Quiz, flashcards y pregunta de salida." }
      ],
      exit: "¿Por qué una empresa con mucha deuda puede tener un GAF alto y, a la vez, un GAT moderado?"
    },

    glossary: [
      {
        term: "Apalancamiento",
        definition: "Amplificación del resultado a partir de una estructura de costos, financiamiento, experiencia o marketing."
      },
      {
        term: "GAO",
        definition: "Grado de apalancamiento operativo: sensibilidad del resultado operativo a los cambios en las ventas."
      },
      {
        term: "GAF",
        definition: "Grado de apalancamiento financiero: sensibilidad del resultado antes de impuestos a los cambios en el resultado operativo."
      },
      {
        term: "GAT",
        definition: "Grado de apalancamiento total: combinación del GAO y el GAF; sensibilidad del resultado final a las ventas."
      },
      {
        term: "Riesgo operativo",
        definition: "Variabilidad del resultado operativo por la estructura de costos fijos y la inflexibilidad de los activos."
      },
      {
        term: "Riesgo financiero",
        definition: "Variabilidad del resultado de los propietarios y presión de liquidez por las cargas fijas de la deuda."
      }
    ],

    railQuote: {
      text: "La palanca no crea recursos de la nada: amplifica una diferencia que la empresa ya construyó. Por eso la primera pregunta no es cuánto endeudarse, sino cuánto rinde el activo.",
      source: "Síntesis de la clase 10"
    },

    sources: [
      {
        type: "material",
        typeLabel: "Material de clase",
        citation: "2026 - Clase 10 - Cap. 8 - Apalancamiento.pptx",
        detail: "Presentación de la clase 10 · Capítulo 8",
        priority: "Núcleo",
        contributes: "Estructura conceptual, ejemplos y fórmulas de GAO, GAF y GAT.",
        href: "../Clases 2026/2026 - Clase 10 - Cap. 8 - Apalancamiento.pptx",
        available: true
      },
      {
        type: "practice",
        typeLabel: "Práctica",
        citation: "TP N°12: Palancas estructurales y dinámicas",
        detail: "Práctica de la clase 10",
        priority: "Núcleo",
        contributes: "Ejercicios de punto de equilibrio, GAO, GAF y palancas dinámicas.",
        href: "../Practica/2026 - TP N° 11 y 12 Punto de equilibrio.xlsx",
        available: true
      },
      {
        type: "practice",
        typeLabel: "Práctica",
        citation: "2026 - Guía de Trabajos Prácticos.pdf",
        detail: "Guía general de prácticos",
        priority: "Núcleo",
        contributes: "Enunciados y datos de los ejercicios de palancas.",
        href: "../Practica/2026 - Guía de Trabajos Prácticos.pdf",
        available: true
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Sallenave, Jean-Paul: Gerencia y planeación estratégica. Norma. Cap. 8: Arquitectura de la estrategia.",
        detail: "Clase 10 · Capítulo 8",
        priority: "Núcleo",
        contributes: "Teoría de las palancas y multiplicadores de recursos.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Van Horne, J. y Wachowicz, J.: Fundamentos de Administración Financiera. Prentice Hall. Parte 6: Cap. 16.",
        detail: "Clase 10 · Capítulo 8",
        priority: "Núcleo",
        contributes: "Apalancamiento operativo, financiero y total; riesgo.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Gitman, L.: Principios de Administración Financiera. 11ª ed. Pearson. Parte 4: Cap. 11, págs. 437–450.",
        detail: "Clase 10 · Capítulo 8",
        priority: "Núcleo",
        contributes: "GAO, GAF y GAT; ejemplos y relaciones entre las medidas.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Mondino, D. y Pendás, E.: Finanzas para empresas competitivas. Granica. Caps. 2 y 4.",
        detail: "Clase 10 · Capítulo 8",
        priority: "Ampliación",
        contributes: "Palanca financiera, RPN y conexión con el punto de equilibrio.",
        available: false
      }
    ]
  };
})();
