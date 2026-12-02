(() => {
  window.AEFE_CLASS_CONTENT = window.AEFE_CLASS_CONTENT || {};

  window.AEFE_CLASS_CONTENT["03"] = {
    id: "03",
    hero: {
      eyebrow: "CLASE 03 · CAPÍTULO 2",
      title: "La función financiera",
      question: "¿Qué decisiones toma el administrador financiero y cómo se traducen en valor para los propietarios?",
      lead: "Gestionar las finanzas no es solo buscar fondos: es decidir dónde invertirlos, cómo financiarlos y qué hacer con las utilidades. La inversión se evalúa con VAN, TIR y recupero; el financiamiento y la distribución se juegan en el costo, el riesgo y la flexibilidad.",
      meta: ["25/03/2026", "≈ 34 min de lectura", "8 fuentes"]
    },

    theory: {
      intro: "La función financiera aparece cuando una empresa necesita fondos y, al mismo tiempo, tiene que decidir en qué usarlos. Esa doble tarea —obtener y asignar— atraviesa toda la organización y se concreta en tres decisiones básicas: inversión, financiamiento y distribución o retención de utilidades. El resto del capítulo ofrece criterios para decidir y un mapa del contexto en el que esas decisiones se toman.",
      sections: [
        {
          id: "naturaleza",
          label: "01 / 08",
          kicker: "Naturaleza",
          title: "La función financiera: obtener y asignar fondos",
          lead: "La gestión financiera empieza con una pregunta muy concreta: de dónde sale el dinero y en qué se usa. Todo lo demás —cobranzas, pagos, financiamiento— se ordena alrededor de esa doble tarea.",
          html: `
            <p>La función financiera se ocupa de conseguir fondos y de asignarlos. Esa doble tarea incluye cobrar, pagar, administrar el efectivo, buscar financiamiento y decidir qué hacer con los excedentes. No es una tarea administrativa de segundo orden: de esas decisiones depende que la empresa pueda operar, crecer y sobrevivir.</p>
            <p>La presentación recorre la evolución de la disciplina. A principios del siglo XX, la preocupación central era obtener fondos al menor costo posible. En los años treinta, la crisis y las quiebras pusieron en primer plano el diagnóstico de las dificultades financieras. A partir de los años cincuenta se amplió el alcance hacia el uso adecuado de los fondos y las teorías normativas. Hoy la gestión financiera se entiende como la obtención y asignación de recursos en contextos de incertidumbre.</p>
            <ul>
              <li><strong>Cobranzas y pagos:</strong> administrar el ciclo de caja, los plazos y las necesidades de liquidez.</li>
              <li><strong>Financiamiento:</strong> elegir fuentes, plazos, monedas y estructuras de deuda o capital.</li>
              <li><strong>Asignación:</strong> decidir en qué activos invertir y cómo evaluar el retorno y el riesgo.</li>
              <li><strong>Distribución:</strong> definir qué parte de las utilidades se reparte y qué parte se retiene.</li>
            </ul>
            <p>La palabra “escasez” es clave. Los recursos financieros son limitados y tienen usos alternativos; por eso toda decisión implica renunciar a otra. La función financiera no consiste en conseguir todo el dinero posible, sino en asignarlo a los usos que más valor crean y financiarlos de la manera más adecuada.</p>
          `,
          keyIdea: "La función financiera no termina en conseguir fondos: empieza ahí y continúa con la asignación y el control.",
          pitfall: "Reducir la gestión financiera a la tesorería o a la búsqueda de préstamos, y no hacerse cargo de la asignación de capital.",
          source: "Pascale, Caps. 1–2; Sapetnitzky y otros, Caps. 1–2."
        },
        {
          id: "tres-decisiones",
          label: "02 / 08",
          kicker: "Decisiones",
          title: "Tres decisiones, una sola lógica de valor",
          lead: "Inversión, financiamiento y distribución de utilidades son tres caras del mismo problema: qué hacer con los fondos y cómo repartir el valor que generan.",
          html: `
            <p>La literatura de finanzas corporativas suele ordenar la función financiera en tres decisiones básicas. La primera es <strong>en qué invertir</strong>: qué activos reales adquirir, qué productos y mercados desarrollar, qué tamaño y qué tasa de crecimiento sostener. La segunda es <strong>cómo financiar</strong> esa inversión: qué mezcla de deuda y capital propio, a qué plazo, en qué moneda y con qué costo. La tercera es <strong>qué hacer con las utilidades</strong>: distribuirlas como dividendos o retenerlas para capitalizar la empresa.</p>
            <table class="data-table">
              <thead>
                <tr><th>Decisión</th><th>Pregunta central</th><th>Qué define</th></tr>
              </thead>
              <tbody>
                <tr><td>Inversión</td><td>¿En qué activos reales conviene poner los fondos?</td><td>Tamaño, composición, riesgo y rentabilidad del negocio.</td></tr>
                <tr><td>Financiamiento</td><td>¿Con qué fuentes se cubre la inversión?</td><td>Costo, plazo, moneda, control y flexibilidad.</td></tr>
                <tr><td>Distribución y retención</td><td>¿Qué parte de la utilidad se reparte y qué parte queda en la empresa?</td><td>Fondos para crecer, expectativas de los dueños y señal al mercado.</td></tr>
              </tbody>
            </table>
            <p>Las tres se condicionan. Una inversión grande exige financiamiento; el financiamiento impone servicios de deuda que compiten con la distribución; retener utilidades es una forma de autofinanciamiento. Por eso no se decide una sin mirar las otras.</p>
            <p>La inversión es la decisión primaria en términos de creación de valor: si el proyecto no crea valor, el mejor financiamiento no lo salva. Pero una buena inversión puede fracasar si se financia con plazos o monedas incompatibles. La coherencia entre el plazo de la inversión y el plazo del financiamiento es tan importante como el costo.</p>
          `,
          keyIdea: "Las tres decisiones no se toman en serie: se condicionan entre sí y deben evaluarse como un conjunto.",
          pitfall: "Elegir el financiamiento más barato sin mirar el riesgo, el plazo ni la moneda del flujo que va a financiar.",
          source: "López Dumrauf, Caps. 1 y 5; Pascale, Cap. 1."
        },
        {
          id: "valor",
          label: "03 / 08",
          kicker: "Valor",
          title: "Valor económico y valor financiero: dos planos distintos",
          lead: "El valor económico nace cuando alguien está dispuesto a pagar por un bien o servicio. El valor financiero es la traducción de ese valor en el precio de un título en el mercado.",
          html: `
            <p>El valor económico no es una cifra contable: aparece cuando un bien o servicio satisface una necesidad y alguien está dispuesto a pagar por él. Se crea extrayendo productos de la naturaleza, transformándolos, almacenándolos, transportándolos o agregando trabajo intelectual o artístico. Una empresa crea valor económico cuando su oferta es apreciada por el consumidor y el precio que obtiene supera los recursos que consume.</p>
            <p>El valor financiero es otra capa. En el caso de una acción, surge de su cotización en el mercado. Debería reflejar el valor económico que subyace, pero no siempre lo hace: puede estar a la par, por debajo o por encima del valor de libros. La contabilidad mira costos y registros; el mercado mira expectativas, riesgo y flujos futuros.</p>
            <div class="compare-grid">
              <article class="compare-card">
                <span class="compare-card__label">Valor económico</span>
                <strong class="compare-card__value">Se crea en la operación</strong>
                <span class="compare-card__detail">Nace de la utilidad que el producto o servicio tiene para el cliente.</span>
              </article>
              <article class="compare-card">
                <span class="compare-card__label">Valor financiero</span>
                <strong class="compare-card__value">Se reconoce en el mercado</strong>
                <span class="compare-card__detail">Es el precio de un título y puede separarse del valor contable.</span>
              </article>
            </div>
            <p>La presentación compara casos como Coca-Cola y Petrobras: en ambos el valor de mercado supera al valor de libros, aunque la brecha es distinta. Esos ejemplos muestran que el valor de mercado incorpora activos intangibles, marca, expectativas de crecimiento y riesgo, cosas que el balance no captura por completo. También muestran lo contrario: un valor de mercado alto no es una garantía permanente; puede corregirse si las expectativas cambian.</p>
            <p>El objetivo de largo plazo del administrador financiero es crear valor para los propietarios, es decir, aumentar el valor actual del capital propio. A eso se suman objetivos de supervivencia, independencia en las decisiones y autosuficiencia. La utilidad del ejercicio es un medio, no el fin último. La función del administrador es hacer por los propietarios algo que ellos no podrían hacer por sí mismos: gestionar el capital y el riesgo de la empresa.</p>
          `,
          keyIdea: "El valor económico se crea en la operación; el valor financiero lo reconoce el mercado, y no siempre coincide con el valor contable.",
          pitfall: "Confundir valor de mercado con valor de libros, o creer que una utilidad contable alta garantiza creación de valor.",
          source: "Presentación de la clase 03; López Dumrauf, Cap. 1; Brealey y Myers, Caps. 7–8."
        },
        {
          id: "van",
          label: "04 / 08",
          kicker: "VAN",
          title: "VAN: el valor que sobra después de cubrir el costo del capital",
          lead: "El Valor Actual Neto compara el valor presente de los flujos que genera un proyecto con la inversión inicial. Si el resultado es positivo, el proyecto crea valor.",
          html: `
            <p>El VAN es la herramienta central para decidir si un proyecto crea valor. Se calcula descontando todos los flujos de fondos futuros a una tasa que refleje el costo de oportunidad del capital y restando la inversión inicial. El resultado está expresado en pesos de hoy: es el valor que sobra después de recuperar la inversión y pagar el costo del capital.</p>
            <p>La regla es simple: si el VAN es positivo, el proyecto crea valor; si es cero, rinde exactamente lo que se le exige; si es negativo, destruye valor. Un VAN de $80 significa que, después de cubrir la inversión y el costo del capital, quedan $80 de valor para los propietarios. No es una ganancia contable: es un excedente económico.</p>
            <p>La tasa de descuento no es un dato neutral. Debe reflejar el riesgo del proyecto y el costo de oportunidad de los fondos. Si se usa una tasa demasiado baja, cualquier proyecto parece bueno; si se usa una tasa demasiado alta, se descartan proyectos valiosos. También hay que cuidar la coherencia entre flujos y tasa: flujos nominales con tasa nominal, o flujos reales con tasa real.</p>
            <p>Ejemplo simple: un proyecto requiere $1.000 y promete $1.100 dentro de un año. Con una tasa del 15%, el VAN es 1.100 dividido por 1,15, menos 1.000, es decir, −43,48. La ganancia nominal es $100, pero no alcanza a cubrir el costo de oportunidad; el proyecto destruye valor. Si la tasa fuera 8%, el VAN sería positivo. El VAN es aditivo: los VAN de proyectos independientes se pueden sumar. Pero no es una medida relativa: un VAN alto puede venir de un proyecto enorme, no necesariamente del más eficiente por peso invertido. Por eso se complementa con indicadores de rentabilidad y con el análisis de riesgo.</p>
          `,
          formula: {
            expression: "VAN = −I0 + Σ [frac:FCt|(1 + r)^t]",
            legend: [
              ["I0", "Inversión inicial en el momento cero"],
              ["FCt", "Flujo de fondos del período t"],
              ["r", "Tasa de descuento o costo de capital"],
              ["t", "Período, desde 1 hasta n"]
            ]
          },
          keyIdea: "Un VAN positivo significa que el proyecto devuelve la inversión, cubre el costo del capital y todavía deja valor.",
          pitfall: "Descontar todos los flujos a la misma tasa sin ajustar por riesgo, o comparar el VAN con la utilidad contable del primer año.",
          source: "López Dumrauf, Cap. 5; Brealey y Myers, Caps. 7–8."
        },
        {
          id: "tir-payback",
          label: "05 / 08",
          kicker: "Alternativas",
          title: "TIR y período de recupero: útiles, pero con letra chica",
          lead: "La TIR resume el rendimiento en un porcentaje; el payback dice en cuánto tiempo se recupera la inversión. Ninguno reemplaza al VAN cuando hay que decidir.",
          html: `
            <p>La TIR es la tasa que hace que el VAN sea cero. Se interpreta como el rendimiento porcentual del proyecto. Para un proyecto convencional —una salida de fondos seguida de entradas— la regla es aceptar si la TIR supera la tasa de descuento. Tiene la ventaja de ser intuitiva y fácil de comunicar, pero esconde supuestos fuertes.</p>
            <p>El primero es la reinversión: la TIR supone que los flujos intermedios se reinvierten a la misma TIR, lo que no siempre es posible. El segundo es la escala: un proyecto pequeño puede tener una TIR altísima y un VAN modesto; otro más grande puede tener una TIR menor y crear mucho más valor. Cuando hay que elegir entre proyectos excluyentes, el VAN manda. El tercero es la posibilidad de raíces múltiples en proyectos no convencionales, con flujos que cambian de signo más de una vez.</p>
            <p>El período de recupero, o payback, mide cuánto tiempo tarda la empresa en recuperar la inversión con los flujos acumulados. Es útil para mirar liquidez y exposición, pero no mide rentabilidad: ignora lo que ocurre después del corte y, en su versión simple, no descuenta el valor del tiempo. Un payback corto puede esconder un proyecto que destruye valor; un payback largo puede corresponder a un proyecto muy rentable.</p>
            <table class="data-table">
              <thead>
                <tr><th>Criterio</th><th>Qué mide</th><th>Regla</th><th>Punto débil</th></tr>
              </thead>
              <tbody>
                <tr><td>VAN</td><td>Valor creado en pesos de hoy</td><td>Aceptar si VAN &gt; 0</td><td>Exige una tasa y proyecciones confiables.</td></tr>
                <tr><td>TIR</td><td>Rendimiento porcentual</td><td>Aceptar si TIR &gt; r, en proyectos convencionales</td><td>Supone reinversión a la TIR y favorece proyectos pequeños.</td></tr>
                <tr><td>Payback</td><td>Tiempo de recupero</td><td>Comparar con un plazo máximo</td><td>Ignora los flujos posteriores y el valor tiempo.</td></tr>
              </tbody>
            </table>
            <p>En la práctica se complementan: el VAN decide; la TIR ayuda a comunicar el rendimiento; el payback informa cuánto tiempo queda expuesta la empresa. Si los tres no coinciden, hay que explicar por qué antes de elegir. La coincidencia no es obligatoria; la coherencia del argumento, sí.</p>
          `,
          formula: {
            expression: "0 = −I0 + Σ [frac:FCt|(1 + TIR)^t]",
            legend: [
              ["I0", "Inversión inicial"],
              ["FCt", "Flujo de fondos del período t"],
              ["TIR", "Tasa que hace que el VAN sea cero"]
            ]
          },
          keyIdea: "La TIR es una tasa, no un monto de valor; el payback es un plazo, no una medida de rentabilidad.",
          pitfall: "Elegir por TIR el proyecto con mayor porcentaje aunque el VAN sea menor, o usar el payback como si midiera creación de valor.",
          source: "Brealey y Myers, Caps. 7–8; López Dumrauf, Cap. 5."
        },
        {
          id: "corto-plazo",
          label: "06 / 08",
          kicker: "Corto plazo",
          title: "Rentabilidad, liquidez y riesgo: el triángulo que no se puede ignorar",
          lead: "En el día a día, la empresa no solo busca ganar: necesita poder pagar, sostener la operación y no exponerse a un riesgo que no puede manejar.",
          html: `
            <p>En el corto plazo, la empresa persigue tres objetivos que no siempre van en la misma dirección: rentabilidad, liquidez y riesgo. La rentabilidad busca maximizar el rendimiento de las inversiones; la liquidez busca poder afrontar los compromisos en tiempo y forma; el riesgo busca mantener un nivel de exposición que la empresa pueda soportar.</p>
            <p>Las disyuntivas son concretas. Mantener más efectivo aumenta la liquidez pero reduce la rentabilidad, porque el efectivo rinde poco. Endeudarse puede mejorar la rentabilidad de los propietarios si el rendimiento del activo supera el costo de la deuda, pero aumenta el riesgo financiero y la presión de pagos. Crecer rápido puede mejorar la rentabilidad y la posición competitiva, pero consume capital de trabajo y puede dejar a la empresa sin aire.</p>
            <div class="two-col">
              <div class="mini-card">
                <span class="mini-card__label">Rentabilidad</span>
                <h4>Ganar por peso invertido</h4>
                <p>Se mide con resultados sobre activos, ventas o patrimonio. No alcanza con ganar: hay que ganar en relación con el capital usado.</p>
              </div>
              <div class="mini-card">
                <span class="mini-card__label">Liquidez y riesgo</span>
                <h4>Poder pagar sin quedar expuesto</h4>
                <p>La liquidez es la capacidad de convertir activos en efectivo a tiempo; el riesgo es la probabilidad de no poder hacerlo sin un costo excesivo.</p>
              </div>
            </div>
            <p>No hay un óptimo universal. Una empresa con flujos estables puede soportar más deuda que una empresa estacional; una empresa con acceso a crédito puede mantener menos caja que otra que depende de sus reservas. El objetivo no es maximizar un ratio, sino sostener un equilibrio coherente con la estrategia y el contexto.</p>
            <p>La liquidez tampoco es solo tener caja. Es la capacidad de convertir activos en efectivo sin pérdida significativa y en el plazo necesario. Una empresa puede tener poca caja y buena liquidez si cobra rápido y tiene líneas de crédito disponibles; otra puede tener mucha caja y mala liquidez si esa caja está comprometida o restringida.</p>
          `,
          keyIdea: "Rentabilidad, liquidez y riesgo se compensan: toda decisión que mejora uno tiende a tensar los otros.",
          pitfall: "Maximizar la rentabilidad del período recortando liquidez, o acumular caja sin evaluar su costo de oportunidad.",
          source: "Pascale, Cap. 1; Sapetnitzky y otros, Caps. 4–5."
        },
        {
          id: "areas-estrategia",
          label: "07 / 08",
          kicker: "Organización",
          title: "La función financiera dialoga con toda la empresa",
          lead: "Las decisiones financieras no se toman en un cuarto cerrado: dependen de ventas, compras, producción, personal, impuestos y de la estrategia general.",
          html: `
            <p>La función financiera es transversal. Comercialización define los plazos de financiación a clientes, los descuentos y la política de cobranzas; producción define compras de insumos, gastos, stock y necesidades de inversión; recursos humanos incide en la masa salarial y en la productividad; contabilidad e impuestos proveen la información y condicionan las decisiones por sus efectos fiscales.</p>
            <p>Si las áreas no se coordinan, aparecen descalces. Un área comercial que vende a 90 días y una función financiera que financia a 30 días generan una necesidad de capital de trabajo que nadie planificó. Una compra de insumos por volumen puede mejorar el costo unitario y, al mismo tiempo, inmovilizar caja y aumentar el riesgo de obsolescencia.</p>
            <p>La función financiera también forma parte del planeamiento estratégico. Debe alinear la magnitud de la inversión, la estructura de financiamiento y la optimización del rendimiento para los propietarios con los objetivos de la organización. No se limita a ejecutar: participa en la definición de qué es posible y a qué costo. Esa alineación se apoya en información: el presupuesto, el flujo de fondos proyectado y los indicadores de gestión permiten convertir la estrategia en decisiones concretas. Sin esa traducción, el plan queda en una declaración de intenciones.</p>
            <p>El vínculo con el entorno completa el mapa. La empresa se relaciona con los mercados de dinero y de capitales, con los bancos, con los proveedores y con los inversores. La función financiera administra esas relaciones y traduce las condiciones del mercado en restricciones y oportunidades para el plan.</p>
          `,
          keyIdea: "La función financiera es transversal: traduce las decisiones de todas las áreas en flujos, riesgos y necesidades de fondos.",
          pitfall: "Planificar la inversión sin coordinar con ventas, compras y producción; el presupuesto de capital queda desconectado de la operación.",
          source: "Sapetnitzky y otros, Caps. 1–2; Pascale, Cap. 1."
        },
        {
          id: "contexto",
          label: "08 / 08",
          kicker: "Contexto",
          title: "Inflación, volatilidad y mercados: decidir con el terreno movedizo",
          lead: "El contexto macroeconómico no es un telón de fondo: cambia el valor del dinero, el costo del financiamiento y la lectura de cualquier número.",
          html: `
            <p>El contexto macroeconómico se suele resumir con cuatro características: volatilidad, incertidumbre, complejidad y ambigüedad. La volatilidad implica cambios rápidos y amplios en precios, tasas y tipo de cambio. La incertidumbre aparece cuando no se conocen las probabilidades de los resultados. La complejidad surge de muchas variables que interactúan. La ambigüedad aparece cuando el mismo dato admite interpretaciones distintas según el marco que se use.</p>
            <p>La inflación es un caso concreto de ese contexto. Erosiona el poder adquisitivo de la moneda y altera el valor tiempo del dinero. Sus problemas principales son la incertidumbre sobre su magnitud, el impacto en los ingresos y en los activos, la desconfianza que retrae inversiones y el efecto sobre las decisiones de financiamiento y distribución de utilidades. Un número nominal puede crecer y, al mismo tiempo, representar una caída real.</p>
            <p>Los mercados financieros son el puente entre el ahorro y la inversión. El mercado de dinero concentra instrumentos de corto plazo y liquidez; el mercado de capitales canaliza fondos de largo plazo mediante acciones y obligaciones. Para la empresa, la profundidad de esos mercados condiciona el plazo, el costo y la moneda del financiamiento. En economías con crédito al sector privado reducido, el autofinanciamiento y el crédito bancario de corto plazo suelen tener más peso.</p>
            <p>La consecuencia práctica es que hay que explicitar los supuestos. No es lo mismo proyectar en moneda nominal que en moneda homogénea; no es lo mismo endeudarse en pesos que en dólares; no es lo mismo suponer que el crédito estará disponible en un año malo que suponer que se corta. La calidad de una decisión financiera depende tanto del cálculo como de los supuestos sobre inflación, tipo de cambio y acceso al financiamiento. Frente a la volatilidad, la empresa puede usar herramientas de gestión: presupuestos flexibles, escenarios, coberturas, cláusulas de ajuste, diversificación de fuentes y reservas de liquidez. Ninguna elimina el riesgo, pero todas mejoran la capacidad de respuesta. La decisión financiera madura no es la que acierta el escenario, sino la que resiste varios escenarios posibles.</p>
          `,
          keyIdea: "En contextos volátiles, la calidad de una decisión depende tanto del cálculo como de los supuestos sobre inflación, tipo de cambio y acceso al financiamiento.",
          pitfall: "Mezclar tasas nominales con flujos reales, o comparar valores de distintos momentos sin ajustar por inflación.",
          source: "Pascale, Cap. 2; Brealey y Myers, Caps. 7–8; presentación de la clase 03."
        }
      ]
    },

    formulaGroups: [
      { id: "inversion", label: "Evaluación de inversiones" },
      { id: "decisiones", label: "Marco de decisiones" }
    ],

    formulas: [
      {
        id: "van",
        group: "inversion",
        name: "Valor Actual Neto",
        expression: "VAN = −I0 + Σ [frac:FCt|(1 + r)^t]",
        variables: [
          "I0: inversión inicial en el momento cero",
          "FCt: flujo de fondos del período t",
          "r: tasa de descuento o costo de capital",
          "t: período, desde 1 hasta n"
        ],
        measures: "El valor creado por un proyecto, expresado en pesos de hoy, después de cubrir el costo del capital.",
        reads: "VAN mayor que cero: crea valor; VAN igual a cero: rinde exactamente lo exigido; VAN menor que cero: destruye valor.",
        pitfall: "Usar una tasa que no refleje el riesgo del proyecto o mezclar flujos nominales con tasas reales.",
        theoryId: "van"
      },
      {
        id: "tir",
        group: "inversion",
        name: "Tasa Interna de Retorno",
        expression: "0 = −I0 + Σ [frac:FCt|(1 + TIR)^t]",
        variables: [
          "I0: inversión inicial",
          "FCt: flujo de fondos del período t",
          "TIR: tasa que hace que el VAN sea cero"
        ],
        measures: "La tasa de rendimiento que iguala el valor presente de los flujos con la inversión inicial.",
        reads: "Si la TIR supera la tasa de descuento, el proyecto rinde más que el costo de capital; si no, rinde menos.",
        pitfall: "Aplicar la regla TIR mayor que r a proyectos no convencionales o comparar proyectos de distinta escala sin mirar el VAN.",
        theoryId: "tir-payback"
      },
      {
        id: "payback",
        group: "inversion",
        name: "Período de recupero",
        expression: "Payback = año previo + [frac:Inversión pendiente|Flujo de caja del año siguiente]",
        variables: [
          "Año previo: último año con flujo acumulado negativo",
          "Inversión pendiente: monto que falta recuperar al inicio de ese año",
          "Flujo de caja del año siguiente: flujo del año en que se completa el recupero"
        ],
        measures: "El tiempo necesario para que los flujos acumulados igualen la inversión inicial.",
        reads: "Un payback menor indica recupero más rápido, pero no dice qué pasa después del corte ni cuánto valor se crea.",
        pitfall: "Usar el payback como único criterio y descartar proyectos con VAN positivo pero recupero más lento.",
        theoryId: "tir-payback"
      },
      {
        id: "precio-libros",
        group: "decisiones",
        name: "Relación precio a valor libros",
        expression: "Relación = [frac:Valor de mercado del capital propio|Valor de libros del patrimonio neto]",
        variables: [
          "Valor de mercado del capital propio: capitalización bursátil",
          "Valor de libros del patrimonio neto: patrimonio contable"
        ],
        measures: "Cuántas veces paga el mercado por cada peso de capital contable.",
        reads: "Mayor que uno: el mercado valora expectativas o activos no registrados; menor que uno: el mercado descuenta riesgos o valora menos que el libro.",
        pitfall: "Interpretar un múltiplo alto como prueba automática de creación de valor; puede reflejar expectativas sobrevaluadas o intangibles no contabilizados.",
        theoryId: "valor"
      }
    ],

    tools: [
      {
        id: "mapa-tres-decisiones",
        group: "decisiones",
        name: "Mapa de las tres decisiones financieras",
        description: "Un esquema para ordenar cualquier decisión de finanzas corporativas en tres preguntas: qué invertir, cómo financiar y qué hacer con las utilidades.",
        points: [
          "Inversión: activos reales, tamaño, riesgo y rentabilidad esperada.",
          "Financiamiento: mezcla de deuda y capital propio, costo, plazo y moneda.",
          "Distribución y retención: dividendos, recompras o capitalización para sostener el crecimiento."
        ],
        source: "López Dumrauf, Caps. 1 y 5; Pascale, Cap. 1."
      },
      {
        id: "vica",
        group: "decisiones",
        name: "Contexto VICA",
        description: "Cuatro lentes para leer el entorno cuando los datos no alcanzan: volatilidad, incertidumbre, complejidad y ambigüedad.",
        points: [
          "Volatilidad: los precios y las tasas cambian rápido y con amplitud.",
          "Incertidumbre: no se conocen las probabilidades de los resultados.",
          "Complejidad: muchas variables interactúan y no se pueden aislar.",
          "Ambigüedad: el mismo dato admite lecturas distintas según el marco."
        ],
        source: "Pascale, Cap. 2; presentación de la clase 03."
      },
      {
        id: "mapa-mercados",
        group: "decisiones",
        name: "Mapa de mercados financieros",
        description: "Distingue el mercado de dinero del mercado de capitales y las vías por las que una empresa obtiene fondos.",
        points: [
          "Mercado de dinero: instrumentos de corto plazo, liquidez y financiamiento transitorio.",
          "Mercado de capitales: acciones y obligaciones de largo plazo; comparte riesgo y financia inversión.",
          "Intermediarios: bancos, agentes y fondos conectan ahorro con inversión y fijan precios.",
          "Para la empresa: la profundidad del mercado condiciona plazo, costo y moneda del financiamiento."
        ],
        source: "Pascale, Cap. 2; Brealey y Myers, Caps. 7–8."
      },
      {
        id: "semaforo-proyectos",
        group: "decisiones",
        name: "Semáforo de evaluación de proyectos",
        description: "Una rutina para no quedarse con un solo indicador: mirar valor, rendimiento, plazo y riesgo antes de decidir.",
        points: [
          "VAN: ¿el proyecto crea valor en términos absolutos?",
          "TIR: ¿el rendimiento supera el costo de capital?",
          "Payback: ¿cuánto tiempo queda expuesta la empresa?",
          "Riesgo y liquidez: ¿se puede financiar el desfase y soportar un escenario adverso?"
        ],
        source: "Brealey y Myers, Caps. 7–8; López Dumrauf, Cap. 5."
      }
    ],

    practice: {
      tp: "Caso aplicado",
      title: "Decidir con tres preguntas: invertir, financiar y distribuir",
      description: "Un caso didáctico para ordenar una decisión de inversión con VAN, TIR y payback, y para discutir cómo se financia y qué se hace con el excedente. Los TP N°4 y N°5 aportan la lectura de estados contables que necesita cualquier decisión.",
      excel: null,
      guide: "../Practica/2026 - Guía de Trabajos Prácticos.pdf",
      objectives: [
        "Distinguir las decisiones de inversión, financiamiento y distribución en un caso concreto.",
        "Calcular VAN, TIR y payback y explicar qué agrega y qué omite cada criterio.",
        "Evaluar el impacto de la decisión sobre liquidez, riesgo y valor para los propietarios.",
        "Usar los estados contables del TP4 y los índices del TP5 como insumo para fundamentar la decisión."
      ],
      guided: {
        title: "Caso didáctico · Reemplazo de una máquina",
        intro: "Una empresa evalúa reemplazar una máquina. Los datos son supuestos didácticos, con cifras redondas, para practicar el método; no corresponden a una empresa real. Resolvé cada paso antes de abrir la respuesta.",
        steps: [
          {
            title: "Ordená la decisión",
            prompt: "¿Qué parte es inversión, qué parte financiamiento y qué parte distribución? Escribí una frase para cada una.",
            hint: "La inversión es el desembolso en la máquina; el financiamiento es cómo se cubre; la distribución aparece si el proyecto deja excedentes.",
            answer: "Inversión: adquirir la máquina por $1.000. Financiamiento: $400 de capital propio y $600 de deuda a tres años. Distribución: si el flujo alcanza, retener parte para reponer equipos y distribuir el resto."
          },
          {
            title: "Calculá el VAN",
            prompt: "Flujos esperados: $450 por año durante tres años. Tasa de descuento: 12%. Inversión inicial: $1.000. Calculá el VAN.",
            hint: "Descontá cada flujo: 450 dividido por 1,12, más 450 dividido por 1,12 al cuadrado, más 450 dividido por 1,12 al cubo, menos 1.000.",
            answer: "VAN = 401,79 + 358,74 + 320,30 − 1.000 = 80,83. Como es positivo, el proyecto crea valor con esos supuestos."
          },
          {
            title: "Calculá la TIR y el payback",
            prompt: "Con los mismos flujos, estimá la TIR y el payback simple. ¿Qué cambia si la tasa exigida sube a 15%?",
            hint: "La TIR es la tasa que hace VAN igual a cero; el payback acumula flujos nominales.",
            answer: "TIR aproximada: 16,6%. Payback: 2 años más (1.000 − 900) dividido por 450, es decir, 2,22 años, unos dos años y tres meses. Con r = 15%, el VAN baja a aproximadamente 27,45: el proyecto sigue creando valor, pero con poco margen."
          },
          {
            title: "Mirá el riesgo y la liquidez",
            prompt: "El flujo del año 1 es el único seguro; los años 2 y 3 dependen de ventas. La deuda tiene una cuota anual de $250. ¿Qué riesgos aparecen y qué harías?",
            hint: "Compará el flujo libre con el servicio de deuda y armá un escenario pesimista.",
            answer: "El flujo de $450 cubre la cuota de $250 y deja $200, pero si las ventas caen el margen se comprime. Conviene probar un escenario con flujos de $300, revisar el plazo de la deuda y mantener una reserva de liquidez. El VAN positivo no garantiza que la empresa pueda pagar la cuota en un año malo."
          }
        ]
      },
      exercises: [
        { code: "Caso", title: "Reemplazo de una máquina", focus: "VAN, TIR, payback y decisión de financiamiento.", href: null },
        { code: "TP4", title: "Análisis de estructura y tendencia", focus: "Leer la situación patrimonial de la empresa antes de invertir.", href: "../Practica/2026 - TP N°4 - Análisis de Estructura y Tendencia.xlsx" },
        { code: "TP5", title: "Índices financieros", focus: "Medir liquidez y endeudamiento para saber si la empresa puede financiar el proyecto.", href: "../Practica/2026 - TP N°5 Índices Financieros.xlsx" },
        { code: "TP5.1", title: "PRAIA DOS REIS S.A.", focus: "Aplicar los índices a un caso de la guía y discutir el riesgo financiero.", href: "../Practica/2026 - TP N°5 Índices Financieros.xlsx" }
      ],
      tips: [
        "Separá la decisión de inversión de la de financiamiento: el VAN se calcula antes de los intereses, salvo que estés evaluando un proyecto de financiamiento.",
        "No compares un VAN en pesos con una TIR en porcentaje sin explicar qué mide cada uno.",
        "Armá siempre un escenario pesimista y mirá si el flujo cubre el servicio de deuda."
      ]
    },

    quiz: {
      questions: [
        {
          q: "¿Qué distingue a la función financiera de la mera tesorería?",
          options: [
            "Que solo se ocupa de pagar sueldos.",
            "Que además de administrar cobros y pagos decide la asignación de fondos y el financiamiento.",
            "Que se limita a llevar la contabilidad.",
            "Que solo existe en las empresas grandes."
          ],
          correct: 1,
          explanation: "La tesorería es una parte de la función financiera. La función completa incluye obtener fondos, asignarlos a activos, definir la estructura de financiamiento y decidir la distribución o retención de utilidades."
        },
        {
          q: "Una empresa emite obligaciones a cinco años para financiar una planta nueva. ¿Qué decisión básica está tomando?",
          options: [
            "Una decisión de inversión.",
            "Una decisión de financiamiento.",
            "Una decisión de distribución.",
            "Una decisión comercial."
          ],
          correct: 1,
          explanation: "La planta es la inversión; la emisión de obligaciones es la forma de financiarla. Son dos decisiones distintas, aunque estén vinculadas: el plazo y el costo de la deuda deben ser coherentes con el plazo y el riesgo del proyecto."
        },
        {
          q: "Un proyecto tiene VAN igual a cero con una tasa de descuento del 10%. ¿Qué significa?",
          options: [
            "Que el proyecto destruye valor.",
            "Que el proyecto rinde exactamente el 10% exigido y no agrega valor por encima de eso.",
            "Que la TIR es menor que cero.",
            "Que no se puede calcular la TIR."
          ],
          correct: 1,
          explanation: "Un VAN de cero indica que el proyecto devuelve la inversión y cubre el costo de oportunidad del capital, pero no deja excedente. La TIR, en ese caso, es igual a la tasa de descuento."
        },
        {
          q: "¿Por qué la TIR puede inducir a error al comparar proyectos de distinto tamaño?",
          options: [
            "Porque siempre es menor que el VAN.",
            "Porque prioriza el porcentaje de rendimiento y puede favorecer un proyecto pequeño con menor VAN.",
            "Porque no tiene en cuenta la inversión inicial.",
            "Porque solo se puede usar con proyectos de un año."
          ],
          correct: 1,
          explanation: "La TIR es una medida relativa. Un proyecto pequeño puede tener una TIR muy alta y crear poco valor en términos absolutos; otro más grande puede tener una TIR menor y un VAN mucho mayor. Para proyectos excluyentes, el VAN es el criterio principal."
        },
        {
          q: "¿Qué objetivo de corto plazo entra en tensión cuando se financia con deuda a muy corto plazo una inversión de largo plazo?",
          options: [
            "La participación de mercado.",
            "La liquidez.",
            "La carga impositiva.",
            "El margen bruto."
          ],
          correct: 1,
          explanation: "El descalce de plazos presiona la liquidez: la inversión tarda en generar fondos, pero la deuda vence antes. La empresa puede ser rentable y, al mismo tiempo, no tener con qué pagar los vencimientos."
        },
        {
          q: "En un contexto inflacionario, ¿cuál es la forma correcta de evaluar un proyecto?",
          options: [
            "Descontar flujos nominales con una tasa nominal o flujos reales con una tasa real, sin mezclarlos.",
            "Descontar flujos nominales con una tasa real para simplificar.",
            "Ignorar la inflación porque afecta a todas las empresas por igual.",
            "Usar el valor de libros de los activos como flujo de fondos."
          ],
          correct: 0,
          explanation: "La coherencia entre flujos y tasa es imprescindible. Si los flujos están en pesos nominales, la tasa debe ser nominal; si están en pesos de hoy, la tasa debe ser real. Mezclarlos produce un VAN que no significa nada."
        }
      ],
      open: [
        "¿Puede un proyecto tener VAN positivo y un payback largo? ¿Qué implica para la liquidez de la empresa?",
        "¿Cómo cambia la decisión de distribuir utilidades cuando la empresa tiene un proyecto con VAN positivo pero necesita fondos?"
      ]
    },

    review: {
      summary: [
        "La función financiera obtiene y asigna fondos; no se reduce a la tesorería ni a la búsqueda de préstamos.",
        "Las tres decisiones básicas son inversión, financiamiento y distribución o retención de utilidades. Se condicionan entre sí.",
        "El valor económico se crea en la operación; el valor financiero se reconoce en el mercado y puede separarse del valor contable.",
        "El VAN mide el valor creado en pesos de hoy. La TIR es una tasa y el payback un plazo: ninguno reemplaza al VAN para decidir.",
        "Rentabilidad, liquidez y riesgo se compensan. El contexto —inflación, volatilidad, mercados— condiciona todas las decisiones."
      ],
      pitfalls: [
        "Confundir utilidad contable con creación de valor.",
        "Elegir por TIR el proyecto con mayor porcentaje aunque el VAN sea menor.",
        "Usar el payback como medida de rentabilidad e ignorar los flujos posteriores al corte.",
        "Mezclar flujos nominales con tasas reales o comparar valores de distintos momentos sin ajustar por inflación."
      ],
      flashcards: [
        { front: "Función financiera", back: "Obtención y asignación de fondos. Incluye cobranzas, pagos, financiamiento, evaluación de inversiones y distribución de utilidades." },
        { front: "Tres decisiones básicas", back: "Inversión: en qué activos reales invertir. Financiamiento: con qué fuentes cubrirlo. Distribución y retención: qué parte de la utilidad se reparte y qué parte queda en la empresa." },
        { front: "VAN", back: "VAN = −I0 + Σ [frac:FCt|(1 + r)^t]. Mide el valor creado en pesos de hoy. Si es positivo, el proyecto crea valor." },
        { front: "TIR", back: "Tasa que hace que el VAN sea cero. Para proyectos convencionales, se acepta si supera la tasa de descuento. No es una medida de valor absoluto." },
        { front: "Payback", back: "Tiempo necesario para recuperar la inversión con los flujos acumulados. Informa liquidez y exposición, pero no mide rentabilidad ni valor creado." },
        { front: "Valor económico", back: "Valor que nace cuando un bien o servicio satisface una necesidad y alguien está dispuesto a pagar por él. Se crea extrayendo, transformando, almacenando, transportando o agregando trabajo." },
        { front: "Valor financiero", back: "Precio de un título en el mercado. Debería reflejar el valor económico subyacente, pero puede estar por encima, a la par o por debajo del valor de libros." },
        { front: "Contexto VICA", back: "Volatilidad, incertidumbre, complejidad y ambigüedad. Cuatro lentes para leer un entorno que cambia y no se deja capturar por un solo escenario." }
      ],
      plan: [
        { day: "Día 1", title: "Leer la teoría", detail: "Recorré las ocho secciones y anotá las dudas. Empezá por naturaleza y tres decisiones." },
        { day: "Día 2", title: "Reescribir el formulario", detail: "Copiá VAN, TIR y payback de memoria y explicá qué mide cada uno." },
        { day: "Día 3", title: "Resolver el caso didáctico", detail: "Hacé los cuatro pasos sin mirar las respuestas y compará después." },
        { day: "Día 4", title: "TP4 como apoyo", detail: "Leé la estructura y la tendencia de una empresa para dimensionar su situación antes de invertir." },
        { day: "Día 5", title: "TP5 como apoyo", detail: "Calculá liquidez y endeudamiento y preguntate si la empresa puede financiar el proyecto." },
        { day: "Día 6", title: "Autoevaluación", detail: "Hacé el quiz y repasá las flashcards que fallaste." },
        { day: "Día 7", title: "Explicar de memoria", detail: "Contale la clase a alguien en diez minutos, con un ejemplo de decisión." }
      ],
      session: [
        { time: "25′", title: "Teoría", detail: "Función financiera, tres decisiones y creación de valor." },
        { time: "25′", title: "Formulario", detail: "VAN, TIR, payback y las herramientas de contexto." },
        { time: "25′", title: "Práctica", detail: "Caso didáctico y primer ejercicio del TP4 o TP5." },
        { time: "15′", title: "Cierre", detail: "Quiz, flashcards y pregunta de salida." }
      ],
      exit: "¿Qué proyecto elegirías si uno tiene mayor TIR y otro mayor VAN? Justificá con el criterio de creación de valor."
    },

    glossary: [
      { term: "Función financiera", definition: "Conjunto de decisiones y tareas vinculadas con la obtención y asignación de fondos: cobranzas, pagos, financiamiento, inversión y distribución de utilidades." },
      { term: "Costo de capital", definition: "Rendimiento mínimo que se exige a una inversión para compensar el costo de oportunidad y el riesgo de los fondos utilizados." },
      { term: "VAN", definition: "Valor Actual Neto. Suma de los flujos futuros descontados a una tasa, menos la inversión inicial. Mide el valor creado en pesos de hoy." },
      { term: "TIR", definition: "Tasa Interna de Retorno. Tasa que hace que el VAN sea cero. Se interpreta como rendimiento porcentual del proyecto." },
      { term: "Payback", definition: "Período de recupero. Tiempo que tarda la empresa en recuperar la inversión con los flujos acumulados." },
      { term: "Valor financiero", definition: "Precio de mercado de un título representativo de capital. Puede diferir del valor de libros y del valor económico subyacente." }
    ],

    railQuote: {
      text: "Crear valor para los propietarios: hacer algo por ellos que no puedan hacer por sí mismos.",
      source: "Presentación de la clase 03 · Capítulo 2"
    },

    sources: [
      {
        type: "material",
        typeLabel: "Material de clase",
        citation: "2026 - Cap. 2 - La función financiera en la empresa - Clase 25 03 2026.pdf",
        detail: "Clase 03 · Capítulo 2",
        priority: "Núcleo",
        contributes: "Estructura de la clase, tres decisiones, contexto macroeconómico y bibliografía.",
        href: "../Clases 2026/2026 - Cap. 2 - La función financiera en la empresa - Clase 25 03 2026.pdf",
        available: true
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "López Dumrauf, G.: Finanzas corporativas. Grupo Guía. Caps. 1, 5 y 7.",
        detail: "Clase 03 · Capítulo 2",
        priority: "Núcleo",
        contributes: "Función financiera, decisiones básicas y evaluación de inversiones.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Brealey, R. y Myers, S.: Fundamentos de financiación empresarial. McGraw-Hill. Caps. 7 y 8.",
        detail: "Clase 03 · Capítulo 2",
        priority: "Núcleo",
        contributes: "Riesgo, rendimiento, costo de capital y criterios de evaluación.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Sapetnitzky, C. y otros: Administración financiera de las organizaciones. Macchi. Caps. 1, 2, 4 y 5.",
        detail: "Clase 03 · Capítulo 2",
        priority: "Ampliación",
        contributes: "Organización de la función financiera y relación con las áreas.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Pascale, R.: Decisiones financieras. 6ª ed. Macchi. Caps. 1 y 2.",
        detail: "Clase 03 · Capítulo 2",
        priority: "Núcleo",
        contributes: "Contexto, mercados financieros y lógica de las decisiones.",
        available: false
      },
      {
        type: "practice",
        typeLabel: "Práctica",
        citation: "TP N°4: Análisis de estructura y tendencia",
        detail: "Práctica de apoyo · Clase 03",
        priority: "Núcleo",
        contributes: "Lectura patrimonial para dimensionar la situación antes de decidir.",
        href: "../Practica/2026 - TP N°4 - Análisis de Estructura y Tendencia.xlsx",
        available: true
      },
      {
        type: "practice",
        typeLabel: "Práctica",
        citation: "TP N°5: Índices financieros",
        detail: "Práctica de apoyo · Clase 03",
        priority: "Núcleo",
        contributes: "Liquidez y endeudamiento para evaluar la capacidad de financiar la inversión.",
        href: "../Practica/2026 - TP N°5 Índices Financieros.xlsx",
        available: true
      },
      {
        type: "practice",
        typeLabel: "Práctica",
        citation: "2026 - Guía de Trabajos Prácticos.pdf",
        detail: "TP N°4 y TP N°5",
        priority: "Núcleo",
        contributes: "Enunciados y datos de los ejercicios de apoyo.",
        href: "../Practica/2026 - Guía de Trabajos Prácticos.pdf",
        available: true
      }
    ]
  };
})();
