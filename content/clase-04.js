(() => {
  window.AEFE_CLASS_CONTENT = window.AEFE_CLASS_CONTENT || {};

  window.AEFE_CLASS_CONTENT["04"] = {
    id: "04",
    hero: {
      eyebrow: "CLASE 04 · CAPÍTULO 2",
      title: "Evaluación económico-financiera",
      question: "¿Cómo se lee la situación de una empresa a partir de sus estados contables, su estructura, su tendencia y sus índices?",
      lead: "El análisis empieza por presentar la empresa y su contexto, sigue por la estructura y la evolución del patrimonio, y se completa con liquidez, endeudamiento, resultados y flujo de fondos. Los índices son herramientas, no conclusiones.",
      meta: ["30/03/2026", "≈ 36 min de lectura", "8 fuentes"]
    },

    theory: {
      intro: "Los estados contables son la materia prima del diagnóstico, pero el análisis no se agota en calcular ratios. Hay que saber qué empresa se está mirando, en qué contexto compite, cómo se compone su patrimonio, cómo evolucionó y si sus resultados se convierten en caja. Este capítulo ordena ese recorrido y presenta los índices de liquidez y solvencia que se usan en la práctica.",
      sections: [
        {
          id: "estados",
          label: "01 / 08",
          kicker: "Materia prima",
          title: "Los estados contables: un sistema, no una suma de planillas",
          lead: "El análisis financiero empieza por entender qué información ofrece cada componente de los estados contables y cómo se conectan entre sí.",
          html: `
            <p>Los estados contables no son una sola planilla: son un conjunto articulado. La <strong>Memoria</strong> explica el contexto, la actividad y las políticas; el <strong>Informe de Auditoría</strong> opina sobre la razonabilidad de los estados; el <strong>Estado de Situación Patrimonial</strong> muestra la foto del activo, pasivo y patrimonio neto; el <strong>Estado de Resultados</strong> resume el desempeño del período; el <strong>Estado de Evolución del Patrimonio Neto</strong> explica los cambios en el capital propio; el <strong>Estado de Flujo de Efectivo</strong> muestra de dónde salió y a dónde fue la caja; las <strong>Notas</strong> y <strong>Anexos</strong> detallan criterios, composición y contingencias; el <strong>Informe del Síndico</strong> completa el control societario.</p>
            <table class="data-table">
              <thead>
                <tr><th>Componente</th><th>Qué aporta</th><th>Qué mirar</th></tr>
              </thead>
              <tbody>
                <tr><td>Memoria</td><td>Contexto, actividad, políticas y hechos relevantes.</td><td>Explicación de los cambios y de las decisiones del período.</td></tr>
                <tr><td>Informe de Auditoría</td><td>Opinión sobre la razonabilidad de los estados.</td><td>Alcance, salvedades y énfasis.</td></tr>
                <tr><td>Estado de Situación Patrimonial</td><td>Activo, pasivo y patrimonio neto al cierre.</td><td>Composición, liquidez y estructura de financiamiento.</td></tr>
                <tr><td>Estado de Resultados</td><td>Ingresos, costos y resultados del período.</td><td>Márgenes, resultado operativo y recurrencia.</td></tr>
                <tr><td>Estado de Evolución del Patrimonio Neto</td><td>Cambios en capital, reservas y resultados.</td><td>Aportes, distribuciones y resultados acumulados.</td></tr>
                <tr><td>Estado de Flujo de Efectivo</td><td>Movimientos de caja por operación, inversión y financiamiento.</td><td>Capacidad de generar caja y sostenibilidad.</td></tr>
                <tr><td>Notas y Anexos</td><td>Criterios de valuación, composición y contingencias.</td><td>Detalle que el balance no muestra.</td></tr>
                <tr><td>Informe del Síndico</td><td>Control societario y observaciones.</td><td>Alertas sobre gobierno y cumplimiento.</td></tr>
              </tbody>
            </table>
            <p>El análisis se apoya en el conjunto. El balance sin notas puede ocultar criterios de valuación, contingencias o cambios de criterio. El resultado sin flujo puede mostrar una ganancia que no se convirtió en caja. El flujo sin balance puede perder de vista la estructura que lo sostiene.</p>
            <p>El informe de auditoría no es una garantía de buen desempeño: es una opinión sobre la presentación de los estados. Una empresa puede tener estados razonablemente presentados y, al mismo tiempo, una situación financiera frágil. La auditoría reduce el riesgo de error, no el riesgo del negocio.</p>
            <p>También hay límites: costos históricos, estimaciones, hechos posteriores al cierre y moneda. Por eso el análisis financiero complementa la contabilidad con contexto, proyecciones y datos de mercado. Los estados son el punto de partida, no la conclusión.</p>
          `,
          keyIdea: "Los estados contables se leen en conjunto: el balance muestra la foto, el resultado el período y el flujo de efectivo el movimiento de la caja.",
          pitfall: "Analizar solo el Estado de Situación Patrimonial y sacar conclusiones sobre liquidez o rentabilidad sin mirar resultados, notas y flujo de efectivo.",
          source: "Fowler Newton, Cap. 4; presentación de la clase 04."
        },
        {
          id: "presentacion",
          label: "02 / 08",
          kicker: "Punto de partida",
          title: "Presentar la empresa antes de calcular",
          lead: "Antes de un índice, el analista necesita saber qué empresa está mirando: a qué se dedica, dónde opera, qué vende y en qué mercados compite.",
          html: `
            <p>La presentación mínima incluye la denominación, el domicilio y el lugar de radicación de la planta, la actividad que desarrolla, los productos que opera y los mercados en los que actúa. Parece información descriptiva, pero condiciona la lectura de todos los números.</p>
            <p>Una fábrica intensiva en capital tiene una estructura de activo distinta de la de un supermercado; una empresa que vende a crédito tiene más créditos por cobrar que una que vende de contado; una empresa exportadora está expuesta al tipo de cambio y a los precios internacionales. El mismo índice de endeudamiento puede ser razonable en un sector regulado y riesgoso en uno cíclico.</p>
            <p>También importa la forma jurídica, el grupo económico al que pertenece, el tamaño, la antigüedad y la etapa del ciclo de vida. Una empresa en expansión consume caja; una empresa madura puede distribuir más. Una empresa familiar puede priorizar independencia; una sociedad abierta puede priorizar el retorno al accionista.</p>
            <p>Si la empresa cambió de actividad, de escala o de moneda, la comparación histórica puede perder sentido. El analista debe verificar que los estados sean comparables antes de extraer conclusiones. Comparar un ejercicio en moneda nominal con otro en moneda homogénea es una receta para el error.</p>
          `,
          keyIdea: "El contexto de la empresa es parte del dato: sin saber qué hace y cómo compite, los índices no tienen interpretación única.",
          pitfall: "Comparar empresas de sectores distintos con la misma vara, o analizar una empresa sin saber si está en expansión, madurez o crisis.",
          source: "Presentación de la clase 04; Fowler Newton, Cap. 4."
        },
        {
          id: "contexto",
          label: "03 / 08",
          kicker: "Contexto",
          title: "Contexto general y sectorial: el marco que explica los números",
          lead: "La empresa no flota en el vacío: la macro, la política, la tecnología y la competencia del sector explican por qué ciertos índices se mueven.",
          html: `
            <p>El contexto general es el que enfrenta la empresa bajo análisis y el que se prevé para los próximos años. Se descompone en subcontextos: económico, político-institucional, socio-cultural, tecnológico y mundial. Cada uno afecta los ingresos, los costos, el acceso al crédito y el riesgo.</p>
            <ul>
              <li><strong>Económico:</strong> inflación, tasas, tipo de cambio, nivel de actividad y empleo.</li>
              <li><strong>Político-institucional:</strong> regulación, impuestos, estabilidad y reglas de juego.</li>
              <li><strong>Socio-cultural:</strong> hábitos de consumo, demografía, preferencias y sostenibilidad.</li>
              <li><strong>Tecnológico:</strong> innovación, obsolescencia, digitalización y automatización.</li>
              <li><strong>Mundial:</strong> comercio, commodities, tasas internacionales, conflictos y cadenas globales.</li>
            </ul>
            <p>El contexto sectorial es el propio del sector donde la empresa desarrolla su actividad principal. Se analiza con las cinco fuerzas competitivas: competidores, productos sustitutos, proveedores, clientes y competidores potenciales. Cada fuerza presiona los márgenes, el poder de negociación y el riesgo. El FODA complementa el diagnóstico con fortalezas, oportunidades, debilidades y amenazas.</p>
            <p>El contexto general afecta a todas las empresas, pero no por igual. Una devaluación golpea distinto a un exportador y a un importador; una recesión golpea distinto a un bien de consumo masivo y a un bien durable. El contexto sectorial ayuda a interpretar márgenes, rotación, poder de negociación y riesgo.</p>
            <p>El contexto no reemplaza el número: le da sentido. Sin contexto, un ratio es una relación aritmética; con contexto, se convierte en una hipótesis sobre la empresa. La misma liquidez puede ser suficiente en un negocio con cobros rápidos y peligrosa en uno con cobros lentos.</p>
          `,
          keyIdea: "El contexto no reemplaza el número: le da sentido. Sin contexto, un ratio es solo una relación aritmética.",
          pitfall: "Interpretar todos los índices con el mismo estándar, sin considerar el sector, el ciclo económico y la posición competitiva.",
          source: "Presentación de la clase 04; Porter, citado en la Clase 01."
        },
        {
          id: "estructura",
          label: "04 / 08",
          kicker: "Patrimonio",
          title: "Análisis patrimonial: composición, peso y significado",
          lead: "Analizar la estructura patrimonial es descomponer el activo, el pasivo y el patrimonio neto para ver de qué está hecha la empresa y cómo se financia.",
          html: `
            <p>El análisis patrimonial estudia la estructura, la tendencia y el comparativo del activo, pasivo y patrimonio neto. La estructura responde a una pregunta simple: ¿de qué está hecha la empresa y cómo se financia? Para responderla se aplican clasificaciones y se mira la participación de cada grupo en el total.</p>
            <p>El recorrido de la cátedra tiene cinco pasos: determinar la composición con distintas clasificaciones; calcular la participación de cada grupo en el total; abrir cada grupo por rubros; señalar los rubros más significativos; y relacionar la composición con la actividad, con empresas del ramo y con otros factores de comparación.</p>
            <table class="data-table">
              <thead>
                <tr><th>Clasificación</th><th>Pregunta que responde</th><th>Ejemplo de lectura</th></tr>
              </thead>
              <tbody>
                <tr><td>Corriente y no corriente</td><td>¿Qué se puede realizar o pagar en el corto plazo?</td><td>Un activo corriente puede ser líquido o puede ser stock difícil de vender.</td></tr>
                <tr><td>Operativo y financiero</td><td>¿Qué activos sostienen la operación y qué activos son colocaciones?</td><td>Una industrial suele tener más bienes de uso; una holding, más inversiones.</td></tr>
                <tr><td>Propio y ajeno</td><td>¿Quién financia la empresa?</td><td>Un pasivo alto no es malo por sí mismo; depende del costo y del plazo.</td></tr>
                <tr><td>Tangible e intangible</td><td>¿Qué respaldo físico tiene el activo?</td><td>Marca y llave de negocio pueden valer mucho y no aparecer en el balance.</td></tr>
              </tbody>
            </table>
            <p>Los pesos relativos importan más que los valores absolutos. Si el activo es 70% bienes de cambio y 10% bienes de uso, probablemente sea una empresa comercial; si es al revés, industrial. Si el pasivo es 80% corriente, la empresa depende de renovar deuda de corto plazo. Si el patrimonio neto es una porción pequeña del activo, la estructura tiene poco colchón.</p>
            <p>La comparación con el sector y con la propia historia evita conclusiones apresuradas. Un rubro puede ser alto en términos absolutos y normal en relación con el tamaño o con la actividad. La estructura no se juzga en abstracto: se juzga contra el modelo de negocio.</p>
          `,
          keyIdea: "La estructura patrimonial muestra qué tiene la empresa y cómo lo financia; el peso relativo importa más que el valor absoluto.",
          pitfall: "Mirar solo el total del activo o del pasivo sin abrir los rubros y sin comparar con el sector.",
          source: "Fowler Newton, Cap. 4; Sbdar, pp. 17–66."
        },
        {
          id: "tendencia",
          label: "05 / 08",
          kicker: "Tendencia",
          title: "Tendencia y comparación: el tiempo como variable",
          lead: "Un solo ejercicio es una foto. La tendencia muestra si la empresa mejora, se estanca o se deteriora, y permite separar el crecimiento real del efecto de los precios.",
          html: `
            <p>La tendencia agrega el tiempo. La cátedra propone calcular variaciones contra el ejercicio anterior, contra un ejercicio base y para el período completo, en los totales, en los grupos y en los rubros. Comparar solo dos años puede alcanzar para ver un cambio, pero no para saber si es un desvío o una tendencia.</p>
            <p>No todas las variaciones tienen el mismo significado. Un rubro pequeño puede crecer mucho sin cambiar la estructura; un rubro grande puede crecer poco y mover el total. Una caída de créditos por ventas puede ser una buena noticia —mejor cobranza— o una mala noticia —menores ventas—. Un aumento de bienes de cambio puede ser expansión o acumulación no deseada.</p>
            <p>En contextos inflacionarios, la comparación exige moneda homogénea. Si el activo crece 18% y la inflación del período fue 18%, en términos reales quedó constante; si creció 10%, perdió poder adquisitivo. Los ejercicios del TP4 incluyen índices de ajuste justamente para eso. Comparar valores nominales de distintos cierres es comparar monedas distintas.</p>
            <p>El análisis de tendencia se completa con causas y efectos. ¿El cambio vino por precio, por volumen, por mezcla, por tipo de cambio o por una decisión de financiamiento? ¿Qué efecto tuvo sobre la liquidez, el endeudamiento y la rentabilidad? La pregunta no es solo “cuánto cambió”, sino “por qué cambió y qué implica”. La tendencia también se compara con el sector: una caída de ventas puede ser un problema de la empresa o una contracción general del mercado. Sin referencia externa, el analista no puede distinguir una mala gestión de un mal año.</p>
          `,
          keyIdea: "La tendencia no se lee por el signo del cambio: se lee por su magnitud, su composición y su causa.",
          pitfall: "Comparar valores nominales de ejercicios distintos sin ajustar por inflación o sin verificar que estén expresados en moneda homogénea.",
          source: "Fowler Newton, Cap. 4; Sbdar, pp. 17–66."
        },
        {
          id: "liquidez",
          label: "06 / 08",
          kicker: "Corto plazo",
          title: "Liquidez: cuatro índices y una mirada dinámica",
          lead: "La liquidez no se agota en el activo corriente sobre el pasivo corriente. Reducida, ácida y tesorería afinan la pregunta: ¿qué parte del activo se puede convertir en efectivo para pagar?",
          html: `
            <p>La liquidez de corto plazo se mide con varios índices porque una sola razón no alcanza. La <strong>liquidez general</strong> relaciona el activo corriente con el pasivo corriente. Es el punto de partida, pero incluye bienes de cambio y créditos que pueden tardar en convertirse en efectivo.</p>
            <p>La <strong>liquidez reducida</strong> excluye los bienes de cambio y los anticipos a proveedores: activo corriente menos bienes de cambio menos anticipos a proveedores, sobre pasivo corriente. La <strong>liquidez ácida</strong> —en la definición de la cátedra— considera solo disponibilidades e inversiones transitorias sobre pasivo corriente. El <strong>ratio de tesorería</strong> usa el mismo numerador, pero lo compara con las deudas financieras corrientes, no con todo el pasivo corriente.</p>
            <div class="two-col">
              <div class="mini-card">
                <span class="mini-card__label">Mirada estática</span>
                <h4>Índices al cierre</h4>
                <p>Comparan saldos de activo y pasivo en un momento. Son útiles para una primera aproximación, pero dependen de la fecha y de la calidad de los rubros.</p>
              </div>
              <div class="mini-card">
                <span class="mini-card__label">Mirada dinámica</span>
                <h4>Plazos medios</h4>
                <p>Incorporan el tiempo de cobro, venta y pago. Permiten ver si el activo se realiza antes o después de que venzan las deudas.</p>
              </div>
            </div>
            <p>Los índices estáticos son una foto al cierre. Los plazos medios agregan el tiempo: el plazo medio de realización del activo corriente pondera los días de cada rubro por su saldo; el plazo medio de cancelación del pasivo corriente hace lo mismo con las deudas. La razón de plazos medios compara ambos. Si el activo tarda más que el pasivo, hay un descalce que exige financiamiento.</p>
            <p>Un índice alto no siempre es bueno: puede reflejar exceso de caja, créditos incobrables o stock de lenta rotación. Un índice bajo no siempre es malo: puede haber buen flujo de caja, acceso a crédito o una operación que cobra antes de pagar. La interpretación depende del sector, de la estacionalidad y de la calidad de los activos. También hay que cuidar las definiciones: en esta cátedra, la liquidez ácida se calcula solo con disponibilidades e inversiones transitorias; en otros textos, la prueba ácida excluye bienes de cambio pero mantiene los créditos por ventas. Comparar índices calculados con criterios distintos produce conclusiones falsas.</p>
          `,
          formula: {
            expression: "Liquidez general = [frac:Activo corriente|Pasivo corriente]",
            legend: [
              ["Activo corriente", "Disponibilidades, inversiones transitorias, créditos y bienes de cambio"],
              ["Pasivo corriente", "Deudas comerciales, financieras, sociales y fiscales de corto plazo"]
            ]
          },
          keyIdea: "La liquidez se evalúa con varios índices y con el tiempo: un ratio alto puede esconder activos poco líquidos; uno bajo puede convivir con un flujo de caja sólido.",
          pitfall: "Usar un umbral universal, como 1,5 o 2, sin considerar el sector, la estacionalidad y la calidad de los activos.",
          source: "Sbdar, pp. 17–66; Alonso, Cap. 7."
        },
        {
          id: "largo-plazo",
          label: "07 / 08",
          kicker: "Solvencia",
          title: "Endeudamiento y solvencia: cuánto riesgo soporta la estructura",
          lead: "Los índices de largo plazo miran la relación entre deuda, activo y patrimonio. No dicen si endeudarse es bueno o malo: dicen cuánto margen tiene la empresa para absorber pérdidas.",
          html: `
            <p>Los índices de largo plazo miran la relación entre deuda, activo y patrimonio. El <strong>endeudamiento</strong> se calcula como pasivo total sobre patrimonio neto: indica cuántos pesos de deuda hay por cada peso de capital propio. La <strong>solvencia teórica</strong> relaciona el activo total con el pasivo total; la <strong>solvencia ajustada</strong> usa un activo depurado según el criterio de ajuste que se adopte: por ejemplo, excluyendo activos de difícil realización o corrigiendo valuaciones a costo histórico. La <strong>autonomía</strong> es patrimonio neto sobre activo; la <strong>dependencia</strong> es pasivo sobre activo. En la estructura básica, autonomía y dependencia suman 100%.</p>
            <p>Un endeudamiento alto no es automáticamente malo. Si los flujos son estables y el costo de la deuda es menor que el rendimiento del activo, la deuda puede aumentar la rentabilidad de los propietarios. Pero también reduce la capacidad de aguante: ante una caída de ventas, los intereses y las amortizaciones siguen venciendo. La composición y el plazo importan tanto como el nivel. No es lo mismo deberle a proveedores a 30 días que tener obligaciones a cinco años; no es lo mismo deuda en pesos que en dólares; no es lo mismo deuda a tasa fija que a tasa variable. Una empresa puede tener un endeudamiento moderado y, al mismo tiempo, un riesgo alto por concentración de vencimientos o por descalce de moneda.</p>
            <p>La solvencia se lee con la calidad de los activos. Un activo contable alto puede estar compuesto por créditos difíciles de cobrar o por bienes de uso especializados sin mercado. Por eso la solvencia ajustada es una herramienta útil: obliga a preguntar cuánto valdrían realmente los activos en un escenario adverso.</p>
            <p>El endeudamiento también tiene una dimensión estratégica. La deuda impone compromisos y puede limitar la libertad de acción; el capital propio comparte el riesgo pero diluye el control y exige un retorno. La estructura óptima no es un número fijo: depende del sector, del ciclo, de la volatilidad de los flujos y del acceso al crédito.</p>
          `,
          formula: {
            expression: "Endeudamiento = [frac:Pasivo total|Patrimonio neto]",
            legend: [
              ["Pasivo total", "Deudas comerciales, financieras, sociales y fiscales"],
              ["Patrimonio neto", "Capital, reservas y resultados acumulados"]
            ]
          },
          keyIdea: "La solvencia no es solo cuánto debe la empresa, sino cuánto puede perder antes de que el patrimonio quede comprometido.",
          pitfall: "Leer el endeudamiento sin mirar la calidad de los activos, la moneda, los vencimientos y la volatilidad de los flujos.",
          source: "Sbdar, pp. 17–66; Fowler Newton, Cap. 4."
        },
        {
          id: "resultados-flujo",
          label: "08 / 08",
          kicker: "Cierre",
          title: "Resultados y flujo de fondos: la prueba de la caja",
          lead: "El Estado de Resultados explica cómo se formó la ganancia; el Estado de Flujo de Efectivo muestra si esa ganancia se convirtió en caja. El diagnóstico se cierra cuando ambos relatos coinciden.",
          html: `
            <p>El Estado de Resultados explica cómo se formó la ganancia. Se ordena en ventas, costo de ventas, margen bruto, gastos de administración y comercialización, resultado operativo, resultados financieros, impuesto a las ganancias y resultado neto. El análisis de estructura muestra el peso de cada línea sobre las ventas; el de tendencia, cómo evolucionaron esos pesos en el tiempo.</p>
            <p>Comparar el margen bruto con el sector, mirar la evolución de los gastos operativos y separar los resultados financieros ayuda a distinguir el desempeño del negocio de las decisiones de financiamiento. Un resultado neto positivo puede esconder un resultado operativo débil sostenido por ingresos financieros o por ventas de activos.</p>
            <p>El Estado de Flujo de Efectivo muestra si esa ganancia se convirtió en caja. Se divide en actividades operativas, de inversión y de financiamiento. Una empresa puede tener utilidad y flujo operativo negativo si aumentan los créditos por cobrar o el stock; también puede tener pérdida y flujo positivo si cobra créditos o liquida inventario. La utilidad se devenga; la caja se mueve.</p>
            <p>El análisis de resultados se completa con la calidad del resultado: recurrencia, partidas extraordinarias, criterios de valuación y efectos impositivos. Un resultado que se repite todos los años vale distinto de un resultado excepcional. Un ingreso por venta de un inmueble puede mejorar el resultado del período y no repetirse. El diagnóstico se cierra cuando las tres lecturas coinciden: el patrimonio muestra la estructura, el resultado muestra el desempeño y el flujo muestra la capacidad de generar caja. Si no coinciden, la pregunta es por qué. Esa pregunta vale más que cualquier índice aislado.</p>
          `,
          keyIdea: "La utilidad se devenga; la caja se mueve. Un buen diagnóstico necesita las dos lecturas y la reconciliación entre ambas.",
          pitfall: "Concluir que la empresa está sana porque tiene utilidad, sin verificar si el flujo operativo alcanza para pagar deuda, invertir y distribuir.",
          source: "Varela y otros; Higgins, Cap. 1; presentación de la clase 04."
        }
      ]
    },

    formulaGroups: [
      { id: "liquidez", label: "Liquidez de corto plazo" },
      { id: "plazos", label: "Plazos medios" },
      { id: "solvencia", label: "Endeudamiento y solvencia" },
      { id: "diagnostico", label: "Ruta de análisis" }
    ],

    formulas: [
      {
        id: "liquidez-general",
        group: "liquidez",
        name: "Liquidez general",
        expression: "Liquidez general = [frac:Activo corriente|Pasivo corriente]",
        variables: [
          "Activo corriente: disponibilidades, inversiones transitorias, créditos y bienes de cambio",
          "Pasivo corriente: deudas comerciales, financieras, sociales y fiscales de corto plazo"
        ],
        measures: "Cuántos pesos de activo corriente hay por cada peso de pasivo corriente.",
        reads: "Un valor mayor que uno indica que el activo corriente supera al pasivo corriente; no garantiza que esos activos sean líquidos.",
        pitfall: "Incluir bienes de cambio de lenta rotación o créditos incobrables como si fueran equivalentes a efectivo.",
        theoryId: "liquidez"
      },
      {
        id: "liquidez-reducida",
        group: "liquidez",
        name: "Liquidez reducida",
        expression: "Liquidez reducida = [frac:Activo corriente − Bienes de cambio − Anticipos a proveedores|Pasivo corriente]",
        variables: [
          "Activo corriente",
          "Bienes de cambio: inventario de materias primas, productos en proceso y terminados",
          "Anticipos a proveedores: pagos adelantados y créditos asimilables",
          "Pasivo corriente"
        ],
        measures: "La capacidad de pagar el pasivo corriente sin depender de la venta de inventario ni de los anticipos.",
        reads: "Es más exigente que la liquidez general. Un valor bajo puede indicar dependencia del stock para cumplir con los pagos.",
        pitfall: "Olvidar que los anticipos a proveedores también son activos de realización lenta o en especie.",
        theoryId: "liquidez"
      },
      {
        id: "liquidez-acida-tesoreria",
        group: "liquidez",
        name: "Liquidez ácida y ratio de tesorería",
        expression: "Ácida = [frac:Disponibilidades + Inversiones transitorias|Pasivo corriente]; Tesorería = [frac:Disponibilidades + Inversiones transitorias|Deudas financieras corrientes]",
        variables: [
          "Disponibilidades: caja, bancos y colocaciones de liquidación inmediata",
          "Inversiones transitorias: colocaciones de corto plazo",
          "Pasivo corriente: todos los compromisos de corto plazo",
          "Deudas financieras corrientes: préstamos y obligaciones financieras de corto plazo"
        ],
        measures: "La liquidez inmediata y la cobertura específica de la deuda financiera de corto plazo.",
        reads: "La ácida muestra cuánto del pasivo corriente se cubre con efectivo e inversiones; la tesorería, cuánto de la deuda financiera corriente se cubre con esos mismos activos.",
        pitfall: "Comparar la ácida con un umbral estándar sin mirar el sector; en esta cátedra excluye créditos por ventas, a diferencia de otras definiciones.",
        theoryId: "liquidez"
      },
      {
        id: "plazos-medios",
        group: "plazos",
        name: "Razón de plazos medios",
        expression: "Razón de plazos medios = [frac:Plazo medio de realización del activo corriente|Plazo medio de cancelación del pasivo corriente]",
        variables: [
          "Plazo medio de realización: promedio ponderado de los días de cada rubro del activo corriente, usando saldos como ponderadores",
          "Plazo medio de cancelación: promedio ponderado de los días de cada rubro del pasivo corriente, usando saldos como ponderadores"
        ],
        measures: "Compara el tiempo que tarda el activo corriente en hacerse efectivo con el tiempo que tarda el pasivo corriente en vencer.",
        reads: "Mayor que uno: el activo tarda más que el pasivo y hay descalce; menor que uno: el activo se realiza antes de pagar y hay holgura.",
        pitfall: "Promediar plazos sin ponderar por saldos o usar plazos contractuales que no reflejan el comportamiento real de cobro y pago.",
        theoryId: "liquidez"
      },
      {
        id: "endeudamiento",
        group: "solvencia",
        name: "Endeudamiento",
        expression: "Endeudamiento = [frac:Pasivo total|Patrimonio neto]",
        variables: [
          "Pasivo total: deudas comerciales, financieras, sociales y fiscales",
          "Patrimonio neto: capital, reservas y resultados acumulados"
        ],
        measures: "Cuántos pesos de deuda hay por cada peso de capital propio.",
        reads: "Un valor de 1,20 indica que la empresa debe $1,20 por cada $1 de patrimonio neto.",
        pitfall: "Leer el nivel de endeudamiento sin mirar la composición, la moneda y los vencimientos de la deuda.",
        theoryId: "largo-plazo"
      },
      {
        id: "solvencia",
        group: "solvencia",
        name: "Solvencia",
        expression: "Solvencia = [frac:Activo total|Pasivo total]",
        variables: [
          "Activo total: bienes y derechos de la empresa",
          "Pasivo total: obligaciones con terceros",
          "Activo ajustado: activo depurado según el criterio de ajuste, para la solvencia ajustada"
        ],
        measures: "El respaldo del activo frente a las deudas totales.",
        reads: "Un valor de 1,84 indica que el activo cubre 1,84 veces el pasivo. Cuanto más alto, mayor margen teórico para absorber pérdidas.",
        pitfall: "Usar valores de libros sin ajustar activos sobrevaluados, intangibles o créditos de dudoso cobro.",
        theoryId: "largo-plazo"
      },
      {
        id: "autonomia-dependencia",
        group: "solvencia",
        name: "Autonomía y dependencia",
        expression: "Autonomía = [frac:Patrimonio neto|Activo total]; Dependencia = [frac:Pasivo total|Activo total]",
        variables: [
          "Patrimonio neto: capital propio",
          "Pasivo total: capital ajeno",
          "Activo total: total del activo"
        ],
        measures: "Qué proporción del activo se financia con capital propio y qué proporción con deuda.",
        reads: "En la estructura básica, autonomía más dependencia suman 100%. Una autonomía de 46% indica que el 46% del activo se financia con patrimonio neto.",
        pitfall: "Analizarlas por separado sin ver que son complementarias y que su suma debe cerrar.",
        theoryId: "largo-plazo"
      }
    ],

    tools: [
      {
        id: "ruta-analisis",
        group: "diagnostico",
        name: "Ruta de análisis en cinco pasos",
        description: "Un orden para no perderse en los índices: presentar la empresa, leer el contexto, analizar estructura y tendencia, calcular índices y cerrar con resultados y flujo.",
        points: [
          "Presentar la empresa y el contexto: actividad, productos, mercados y sector.",
          "Analizar la estructura patrimonial: composición, peso de los rubros y comparación.",
          "Analizar la tendencia: variaciones contra el año anterior, contra una base y para el período, en moneda homogénea.",
          "Calcular índices de liquidez y solvencia, y plazos medios.",
          "Cerrar con resultados y flujo de efectivo: recurrencia, calidad del resultado y generación de caja."
        ],
        source: "Fowler Newton, Cap. 4; Sbdar, pp. 17–66; Higgins, Cap. 1."
      }
    ],

    practice: {
      tp: "TP N°4 y TP N°5",
      title: "Estructura, tendencia e índices",
      description: "Analizar la estructura y la evolución patrimonial de una empresa y calcular los índices de liquidez y solvencia. La práctica se apoya en los ejercicios de la guía y en las planillas de TP4 y TP5.",
      excel: "../Practica/2026 - TP N°5 Índices Financieros.xlsx",
      guide: "../Practica/2026 - Guía de Trabajos Prácticos.pdf",
      objectives: [
        "Analizar la composición y la tendencia del activo, pasivo y patrimonio neto.",
        "Calcular e interpretar índices de liquidez de corto plazo.",
        "Calcular e interpretar índices de endeudamiento, solvencia, autonomía y dependencia.",
        "Relacionar los índices con los resultados y el flujo de fondos de la empresa."
      ],
      guided: {
        title: "Ejercicio guiado · PRAIA DOS REIS S.A. (2016)",
        intro: "Usá los datos del TP N°5, ejercicio 5.1, para calcular los índices principales. Los valores están expresados en la moneda de la planilla. Resolvé antes de abrir la respuesta.",
        steps: [
          {
            title: "Ordená el balance",
            prompt: "Identificá activo corriente, pasivo corriente, bienes de cambio, disponibilidades, inversiones transitorias y deudas financieras corrientes.",
            hint: "Están en el Estado de Situación Patrimonial al 31/12/2016.",
            answer: "Activo corriente = 406.500; pasivo corriente = 349.170; bienes de cambio = 119.400; disponibilidades = 7.500; inversiones corrientes = 6.900; deudas financieras corrientes = 67.770; otros créditos = 6.000."
          },
          {
            title: "Calculá la liquidez general y la reducida",
            prompt: "Aplicá las fórmulas y redondeá a dos decimales.",
            hint: "Reducida: restá bienes de cambio y anticipos a proveedores del activo corriente. En este caso, otros créditos se asimilan a anticipos porque se cancelan en especie.",
            answer: "General = 406.500 dividido por 349.170 = 1,16. Reducida = (406.500 − 119.400 − 6.000) dividido por 349.170 = 281.100 dividido por 349.170 = 0,81."
          },
          {
            title: "Calculá la ácida y la tesorería",
            prompt: "Usá disponibilidades e inversiones transitorias. ¿Qué muestra cada una?",
            hint: "Ácida divide por el pasivo corriente; tesorería divide por las deudas financieras corrientes.",
            answer: "Ácida = (7.500 + 6.900) dividido por 349.170 = 14.400 dividido por 349.170 = 0,04. Tesorería = 14.400 dividido por 67.770 = 0,21. La empresa depende de activos menos líquidos para pagar; la caja cubre solo una parte pequeña de las deudas financieras."
          },
          {
            title: "Cerrá con largo plazo y conclusión",
            prompt: "Calculá endeudamiento, solvencia, autonomía y dependencia. ¿Cómo describirías la estructura?",
            hint: "Pasivo total = 426.870; patrimonio neto = 356.730; activo total = 783.600.",
            answer: "Endeudamiento = 426.870 dividido por 356.730 = 1,20; solvencia = 783.600 dividido por 426.870 = 1,84; autonomía = 356.730 dividido por 783.600 = 0,46; dependencia = 426.870 dividido por 783.600 = 0,54. La empresa se financia algo más con deuda que con capital propio, pero el activo cubre 1,84 veces el pasivo; la liquidez inmediata es baja y exige mirar los plazos medios."
          }
        ]
      },
      exercises: [
        { code: "4.1", title: "OFICENTER S.R.L.", focus: "Estructura y tendencia patrimonial con tres ejercicios y ajuste por inflación.", href: "../Practica/2026 - TP N°4 - Análisis de Estructura y Tendencia.xlsx" },
        { code: "4.2", title: "PRODALI S.A.", focus: "Adecuación de la información, estructura, tendencia y ciclo operativo.", href: "../Practica/2026 - TP N°4 - Análisis de Estructura y Tendencia.xlsx" },
        { code: "5.1", title: "PRAIA DOS REIS S.A.", focus: "Índices de liquidez y solvencia, plazos medios y diagnóstico.", href: "../Practica/2026 - TP N°5 Índices Financieros.xlsx" },
        { code: "5.3", title: "LUGLIO S.A.", focus: "Comparación trimestral de índices y análisis del descalce de plazos.", href: "../Practica/2026 - TP N°5 Índices Financieros.xlsx" }
      ],
      tips: [
        "Antes de calcular, verificá que los estados estén en moneda homogénea y que los rubros sean comparables.",
        "No interpretes un índice aislado: mirá el sector, la tendencia y la calidad de los activos.",
        "Cerrá siempre con el flujo de efectivo: un resultado positivo no garantiza capacidad de pago."
      ]
    },

    quiz: {
      questions: [
        {
          q: "¿Qué componente de los estados contables explica las políticas y el contexto de la empresa?",
          options: [
            "El Estado de Resultados.",
            "La Memoria.",
            "El Estado de Flujo de Efectivo.",
            "El Informe del Síndico."
          ],
          correct: 1,
          explanation: "La Memoria acompaña los estados contables y explica el contexto, la actividad, las políticas y los hechos relevantes del período. Es clave para interpretar los números."
        },
        {
          q: "La liquidez reducida excluye del activo corriente:",
          options: [
            "Las disponibilidades.",
            "Los bienes de cambio y los anticipos a proveedores.",
            "Los créditos por ventas.",
            "Las inversiones transitorias."
          ],
          correct: 1,
          explanation: "La liquidez reducida resta los bienes de cambio y los anticipos a proveedores porque son activos de realización más lenta o en especie. Así se mide la capacidad de pago sin depender del inventario."
        },
        {
          q: "Una empresa tiene liquidez general de 1,4 y liquidez ácida de 0,05. ¿Cuál es la lectura más razonable?",
          options: [
            "Tiene mucha caja disponible.",
            "Depende de bienes de cambio y otros activos para pagar sus compromisos.",
            "No tiene deudas.",
            "Su solvencia es nula."
          ],
          correct: 1,
          explanation: "La brecha entre 1,4 y 0,05 muestra que el activo corriente está compuesto principalmente por activos distintos del efectivo, como inventario y créditos. La empresa puede tener buen respaldo patrimonial y, al mismo tiempo, poca liquidez inmediata."
        },
        {
          q: "Si el plazo medio de realización del activo corriente es de 150 días y el de cancelación del pasivo corriente es de 60 días, la empresa:",
          options: [
            "Tiene un descalce: cobra más lento de lo que paga.",
            "Está sobrecapitalizada.",
            "No necesita capital de trabajo.",
            "Tiene liquidez inmediata suficiente."
          ],
          correct: 0,
          explanation: "El activo tarda 150 días en hacerse efectivo y el pasivo vence en 60. Esa diferencia de 90 días exige financiamiento o una reserva de liquidez. La razón de plazos medios sería mayor que uno."
        },
        {
          q: "¿Qué mide la autonomía financiera?",
          options: [
            "Patrimonio neto sobre activo total.",
            "Pasivo total sobre patrimonio neto.",
            "Activo total sobre pasivo total.",
            "Activo corriente sobre pasivo corriente."
          ],
          correct: 0,
          explanation: "La autonomía es la proporción del activo financiada con capital propio. Su complemento es la dependencia, pasivo sobre activo. En la estructura básica, ambas suman 100%."
        },
        {
          q: "¿Por qué una empresa puede tener utilidad y flujo de efectivo operativo negativo?",
          options: [
            "Porque la utilidad incluye amortizaciones.",
            "Porque el capital de trabajo creció y absorbió caja.",
            "Porque el impuesto a las ganancias se paga siempre al contado.",
            "Porque el flujo de efectivo no incluye las ventas."
          ],
          correct: 1,
          explanation: "Si aumentan los créditos por cobrar o el stock, la empresa consume caja aunque devengue utilidad. Las amortizaciones, en cambio, son un cargo no erogable: suman al flujo operativo, no lo reducen."
        }
      ],
      open: [
        "¿Qué diferencia hay entre solvencia teórica y solvencia ajustada? ¿Cuándo usarías cada una?",
        "¿Por qué el análisis de tendencia puede ser engañoso en contextos inflacionarios y cómo lo corregirías?"
      ]
    },

    review: {
      summary: [
        "Los estados contables son un sistema: balance, resultados, evolución del patrimonio, flujo de efectivo, notas, memoria e informes se leen juntos.",
        "El análisis patrimonial descompone activo, pasivo y patrimonio neto, mira el peso de cada rubro y compara con el sector y la historia.",
        "La tendencia exige moneda homogénea y una lectura de causas: no alcanza con ver cuánto cambió un rubro.",
        "La liquidez se mide con índices general, reducida, ácida y tesorería, y se completa con los plazos medios.",
        "El endeudamiento, la solvencia, la autonomía y la dependencia muestran el riesgo de la estructura; los resultados y el flujo cierran el diagnóstico."
      ],
      pitfalls: [
        "Analizar un solo estado contable y sacar conclusiones sobre toda la empresa.",
        "Comparar valores nominales de ejercicios distintos sin ajustar por inflación.",
        "Usar un umbral universal para la liquidez sin considerar el sector y la calidad de los activos.",
        "Concluir que la empresa está sana por tener utilidad, sin mirar el flujo de efectivo."
      ],
      flashcards: [
        { front: "Componentes de los estados contables", back: "Memoria, Informe de Auditoría, Estado de Situación Patrimonial, Estado de Resultados, Estado de Evolución del Patrimonio Neto, Estado de Flujo de Efectivo, Notas, Anexos e Informe del Síndico." },
        { front: "Liquidez general", back: "[frac:Activo corriente|Pasivo corriente]. Mide cuántos pesos de activo corriente hay por cada peso de pasivo corriente." },
        { front: "Liquidez reducida", back: "[frac:Activo corriente − Bienes de cambio − Anticipos a proveedores|Pasivo corriente]. Excluye los activos de realización más lenta o en especie." },
        { front: "Liquidez ácida", back: "[frac:Disponibilidades + Inversiones transitorias|Pasivo corriente]. En esta cátedra, mide la liquidez inmediata sin créditos ni inventario." },
        { front: "Endeudamiento", back: "[frac:Pasivo total|Patrimonio neto]. Indica cuántos pesos de deuda hay por cada peso de capital propio." },
        { front: "Solvencia", back: "[frac:Activo total|Pasivo total]. Mide el respaldo del activo frente a las deudas. La versión ajustada depura activos de difícil realización." },
        { front: "Autonomía y dependencia", back: "Autonomía = [frac:Patrimonio neto|Activo total]. Dependencia = [frac:Pasivo total|Activo total]. Son complementarias y suman 100% en la estructura básica." },
        { front: "Razón de plazos medios", back: "[frac:Plazo medio de realización del activo corriente|Plazo medio de cancelación del pasivo corriente]. Si es mayor que uno, hay descalce y necesidad de financiamiento." }
      ],
      plan: [
        { day: "Día 1", title: "Leer la teoría", detail: "Recorré las ocho secciones y anotá las dudas. Empezá por los componentes de los estados." },
        { day: "Día 2", title: "Reescribir el formulario", detail: "Copiá los índices de liquidez y solvencia y explicá qué mide cada uno." },
        { day: "Día 3", title: "TP4 · Estructura", detail: "Analizá la composición y la tendencia de OFICENTER o PRODALI." },
        { day: "Día 4", title: "TP5 · Liquidez", detail: "Calculá los índices de corto plazo de PRAIA DOS REIS y LUGLIO." },
        { day: "Día 5", title: "TP5 · Largo plazo", detail: "Calculá endeudamiento, solvencia, autonomía y dependencia, y compará." },
        { day: "Día 6", title: "Autoevaluación", detail: "Hacé el quiz y repasá las flashcards que fallaste." },
        { day: "Día 7", title: "Explicar de memoria", detail: "Contale el diagnóstico de una empresa a alguien en diez minutos." }
      ],
      session: [
        { time: "25′", title: "Teoría", detail: "Estados contables, contexto, estructura y tendencia." },
        { time: "25′", title: "Formulario", detail: "Liquidez, plazos medios, endeudamiento y solvencia." },
        { time: "25′", title: "Práctica", detail: "PRAIA DOS REIS y un ejercicio del TP4." },
        { time: "15′", title: "Cierre", detail: "Quiz, flashcards y pregunta de salida." }
      ],
      exit: "¿Qué le preguntarías a una empresa que tiene buena liquidez general pero muy baja liquidez ácida?"
    },

    glossary: [
      { term: "Análisis patrimonial", definition: "Estudio de la composición, el peso relativo y la evolución del activo, pasivo y patrimonio neto." },
      { term: "Liquidez general", definition: "Activo corriente sobre pasivo corriente. Mide la cobertura de los compromisos de corto plazo con el activo corriente." },
      { term: "Liquidez ácida", definition: "Disponibilidades más inversiones transitorias sobre pasivo corriente. En esta cátedra, mide la liquidez inmediata." },
      { term: "Endeudamiento", definition: "Pasivo total sobre patrimonio neto. Indica cuántos pesos de deuda hay por cada peso de capital propio." },
      { term: "Solvencia", definition: "Activo total sobre pasivo total. Mide el respaldo del activo frente a las deudas; la versión ajustada depura activos de difícil realización." },
      { term: "Plazo medio de realización", definition: "Tiempo promedio ponderado que tarda el activo corriente en convertirse en efectivo, considerando los días de cada rubro." }
    ],

    railQuote: {
      text: "El análisis financiero empieza por leer la empresa; los índices vienen después, para ordenar las preguntas.",
      source: "Síntesis de la clase 04"
    },

    sources: [
      {
        type: "material",
        typeLabel: "Material de clase",
        citation: "2026 - Cap. 2 - Evaluación económico-financiera de la empresa - Clase 30 03 2026.pdf",
        detail: "Clase 04 · Capítulo 2",
        priority: "Núcleo",
        contributes: "Componentes de los estados, contexto, análisis patrimonial, índices y bibliografía.",
        href: "../Clases 2026/2026 - Cap. 2 - Evaluación económico-financiera de la empresa - Clase 30 03 2026.pdf",
        available: true
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "López Dumrauf, G.: Finanzas corporativas. Grupo Guía. Cap. 3.",
        detail: "Clase 04 · Capítulo 2",
        priority: "Núcleo",
        contributes: "Análisis financiero y lectura de estados contables.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Alonso, A.: Administración de las finanzas de la empresa. Cap. 7.",
        detail: "Clase 04 · Capítulo 2",
        priority: "Ampliación",
        contributes: "Instrumentos de análisis y gestión financiera.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Fowler Newton, E.: Análisis de estados contables. Cap. 4.",
        detail: "Clase 04 · Capítulo 2",
        priority: "Núcleo",
        contributes: "Análisis de la estructura patrimonial.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Varela, S. y otros: Análisis del Estado de Resultados. Contabilidad y Administración.",
        detail: "Clase 04 · Capítulo 2",
        priority: "Núcleo",
        contributes: "Análisis de resultados y composición del Estado de Resultados.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Sbdar, M.: Diagnóstico financiero. TEMAS. Págs. 17–66.",
        detail: "Clase 04 · Capítulo 2",
        priority: "Núcleo",
        contributes: "Diagnóstico y planificación financiera.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Higgins, R.: Análisis para la dirección financiera. McGraw-Hill. Cap. 1.",
        detail: "Clase 04 · Capítulo 2",
        priority: "Ampliación",
        contributes: "Interpretación de los estados financieros.",
        available: false
      },
      {
        type: "practice",
        typeLabel: "Práctica",
        citation: "Guía de Trabajos Prácticos: TP N°4 y TP N°5",
        detail: "Práctica de la clase 04",
        priority: "Núcleo",
        contributes: "Enunciados de estructura, tendencia e índices; las planillas se abren desde la práctica.",
        href: "../Practica/2026 - Guía de Trabajos Prácticos.pdf",
        available: true
      }
    ]
  };
})();
