(() => {
  window.AEFE_CLASS_CONTENT = window.AEFE_CLASS_CONTENT || {};

  window.AEFE_CLASS_CONTENT["11"] = {
    hero: {
      eyebrow: "CLASE 11 · CAPÍTULO 9",
      title: "Presupuestación",
      question: "¿Cómo se traduce el plan en un presupuesto integral y cómo se controla su ejecución?",
      lead: "El presupuesto es el plan puesto en números, fechas y responsabilidades. En esta clase se recorren sus tipos, la lógica del presupuesto integral, los presupuestos operativos, la tesorería, el control y el problema de la moneda en contextos inflacionarios.",
      meta: ["A confirmar", "≈ 35 min de lectura", "8 fuentes"]
    },

    theory: {
      intro: "Un plan sin presupuesto suele quedarse en una declaración de intenciones. Un presupuesto sin plan es una suma de números sin dirección. La presupuestación es el puente entre los dos: traduce objetivos en recursos, tiempos y metas verificables.",
      sections: [
        {
          id: "plan",
          label: "01 / 08",
          kicker: "Concepto",
          title: "Del plan al presupuesto",
          lead: "El presupuesto es un programa para hacer efectivo el plan. No es una predicción del futuro: es un compromiso de asignación de recursos.",
          html: `
            <p>El plan define hacia dónde va la empresa y con qué estrategia. El presupuesto baja ese plan a un período, lo cuantifica, asigna recursos y establece quién es responsable de cada meta. Por eso es un instrumento de gestión, no un ejercicio contable.</p>
            <p>Sus ventajas son concretas: hace visibles los objetivos, traduce las metas a números, muestra qué recursos recibe cada área, adelanta los resultados que se esperan y deja una base para comparar. También sirve para negociar, coordinar y comunicar hacia adentro: obliga a que las áreas conversen y acuerden prioridades.</p>
            <p>Además, deja a la vista los criterios con los que se van a juzgar los resultados, tanto los logros como los desvíos. Si el presupuesto dice qué se esperaba, cuánto y para cuándo, después se puede comparar con lo que pasó sin discutir sobre interpretaciones.</p>
            <p>La diferencia con un pronóstico es clave. El pronóstico describe lo que probablemente ocurra; el presupuesto decide qué va a hacer la empresa con sus recursos para que ocurra lo que quiere. El primero es una estimación; el segundo, un compromiso.</p>
          `,
          keyIdea: "El presupuesto es el plan convertido en números, fechas y responsabilidades.",
          pitfall: "Confundir presupuesto con pronóstico. Un pronóstico puede ser pasivo; un presupuesto implica decisiones y responsables.",
          source: "Material de clase 11; Gitman, Cap. 3."
        },
        {
          id: "tipos",
          label: "02 / 08",
          kicker: "Tipología",
          title: "No todos los presupuestos sirven para lo mismo",
          lead: "El tipo de presupuesto depende de quién controla, de la flexibilidad, del alcance y de la continuidad. Elegir mal el formato es una forma silenciosa de fracasar.",
          html: `
            <p>Según el organismo que controla, el presupuesto puede ser público o privado. En el público, el Congreso aprueba el techo de gastos y habilita el endeudamiento y las operaciones financieras; el Ejecutivo lo prepara, lo lleva a la práctica y al cierre presenta la ejecución para su aprobación. En el privado, es un instrumento de planificación de la empresa para alcanzar sus objetivos.</p>
            <p>Según la flexibilidad, puede ser rígido o flexible. El rígido no se adapta: trabaja con un solo nivel de actividad, no prevé contingencias y supone un entorno predecible. El flexible se organiza para introducir cambios cuando se mueven las variables críticas: considera distintos niveles de actividad y separa costos fijos de variables.</p>
            <p>Según el alcance, puede ser parcial o integral. El parcial analiza una parte de la operatoria: ventas, producción, inversiones, compras, gastos, pagos o cobranzas. El integral analiza la totalidad de las operaciones, alinea las áreas y produce estados proyectados.</p>
            <p>Según la amplitud, puede ser continuado o por períodos delimitados. El continuado agrega nuevas proyecciones a medida que avanza el tiempo; el anual o los períodos menores responden a necesidades puntuales de la organización.</p>
            <table class="data-table">
              <thead>
                <tr><th>Criterio</th><th>Tipos</th><th>Idea central</th><th>Cuándo conviene</th></tr>
              </thead>
              <tbody>
                <tr><td>Organismo que controla</td><td>Público y privado</td><td>Instrumento legal y político frente a planificación empresarial</td><td>Según el ámbito de gestión</td></tr>
                <tr><td>Flexibilidad</td><td>Rígido y flexible</td><td>Un nivel de actividad frente a varios escenarios</td><td>Entorno estable frente a entorno cambiante</td></tr>
                <tr><td>Alcance</td><td>Parcial e integral</td><td>Una parte frente a todo el sistema</td><td>Control puntual frente a gestión global</td></tr>
                <tr><td>Amplitud</td><td>Continuado y por períodos</td><td>Se actualiza frente a se cierra</td><td>Cambio permanente frente a ciclo anual</td></tr>
              </tbody>
            </table>
          `,
          keyIdea: "El tipo de presupuesto se elige según el entorno, el grado de control que se busca y la capacidad de revisarlo.",
          pitfall: "Usar un presupuesto rígido en un contexto volátil, o uno flexible sin una medida clara del nivel de actividad.",
          source: "Material de clase 11."
        },
        {
          id: "incremental",
          label: "03 / 08",
          kicker: "Método",
          title: "Presupuesto incremental: comodidad y inercia",
          lead: "El incremental parte de lo que se gastó el año anterior y le suma o resta márgenes. Es simple, pero tiende a perpetuar la estructura existente.",
          html: `
            <p>El método toma como base los gastos ejecutados o programados del período anterior y les adiciona nuevas sumas para los mayores gastos. Cada área se queda con una porción de los recursos y la defiende como propia. Es sencillo y tiene en cuenta lo realizado, pero puede asignar recursos de manera ineficiente.</p>
            <p>En la variante con cursos alternativos, se parte del presupuesto anterior y se lo ajusta evaluando cursos de acción que consuman recursos o abran nuevas fuentes de ingreso. El nivel de gasto depende de los recursos que se logren generar. Suele usarse en empresas pequeñas o en crecimiento, con ingresos cambiantes.</p>
            <p>Las críticas se concentran en varios puntos: los indicadores suelen ser demasiado agregados, hay actividades cuya producción no se puede medir, la organización se resiste a cambiar, no hay una medida clara de productividad y el sistema puede volverse rígido porque no fija prioridades, no compara alternativas y no cuenta con un control de gestión adecuado.</p>
            <p>El problema de fondo no es que el presupuesto crezca. El problema es que crezca por inercia, sin preguntar si cada peso asignado sigue siendo el mejor uso posible. Un presupuesto incremental bien hecho debería explicitar qué se mantiene, qué se agrega y qué se elimina.</p>
          `,
          keyIdea: "El incremental conserva la base y negocia los márgenes; por eso puede perpetuar gastos que ya no agregan valor.",
          pitfall: "Llamar incremental a cualquier presupuesto que crece. Lo distintivo es la base histórica y la falta de revisión de prioridades.",
          source: "Material de clase 11; Lavolpe, Capasso y Smolje."
        },
        {
          id: "integral",
          label: "04 / 08",
          kicker: "Sistema",
          title: "Presupuesto integral: mirar todo el sistema",
          lead: "El presupuesto integral no se conforma con proyectar resultados: busca que el estado patrimonial, el resultado y la caja cierren con la misma lógica.",
          html: `
            <p>El presupuesto integral recorre toda la operatoria y hace que las áreas trabajen con los mismos supuestos, de modo que los cuadros finales no se contradigan entre sí. Su resultado no es un solo cuadro: incluye el presupuesto económico, el presupuesto financiero, el estado de situación patrimonial proyectado y el estado de flujo de efectivo proyectado.</p>
            <p>Puede cubrir un trimestre, un semestre, un año o varios años. Cuanto más largo el horizonte, más importantes son los supuestos sobre inflación, tipo de cambio, demanda y capacidad. Cuanto más corto, más detalle y más control.</p>
            <p>Una variable crítica es la que tiene un impacto fuerte sobre el resultado del negocio que se presupuesta. Puede estar en las ventas, en el techo de producción, en la dotación de personal, en el proceso o en el capital con el que se cuenta. Identificarla permite concentrar el análisis y armar escenarios alrededor de ella; no es necesariamente la variable que más se movió el año anterior.</p>
            <p>Medir resultados obliga a elegir una unidad de medida, definir indicadores de control y fijar coeficientes de rendimiento. En costos, se separan los directos —mano de obra directa y materiales aplicados— de los indirectos, que agrupan materiales, mano de obra y gastos de fabricación.</p>
          `,
          keyIdea: "El presupuesto integral cierra el circuito completo: ventas, producción, compras, costos, resultado, caja y patrimonio.",
          pitfall: "Armar el estado de resultados proyectado sin verificar que el patrimonio y la caja cierren con las mismas hipótesis.",
          source: "Material de clase 11; Mocciaro."
        },
        {
          id: "operativos",
          label: "05 / 08",
          kicker: "Cadena operativa",
          title: "De ventas a gastos: los presupuestos operativos",
          lead: "Los presupuestos operativos son la cadena que va de las ventas a los gastos. Si el primer eslabón está mal, todo lo que sigue arrastra el error.",
          html: `
            <p>El presupuesto de ventas es el punto de partida. Combina la cantidad estimada de ventas con el precio de venta, la política de cobranza, la política de créditos, las tendencias económicas y del sector, las tendencias de la empresa, el marketing, el ingreso disponible y los precios relativos. De ahí salen los ingresos proyectados y parte del presupuesto financiero.</p>
            <p>El presupuesto de producción no es una copia del de ventas: se ajusta por la política de stock. Producción = ventas + stock final deseado − stock inicial. Si la empresa quiere mantener existencias para los próximos dos meses, la producción del período tiene que cubrir las ventas y además dejar ese colchón.</p>
            <p>El presupuesto de compras sigue la misma lógica, pero sobre las materias primas e insumos: compras = consumo + stock final de materias primas − stock inicial. Después vienen el presupuesto de mano de obra directa e indirecta, los gastos generales de fabricación, los gastos de administración y los de comercialización. Ejemplo didáctico: si las ventas son 1.000 unidades, el stock final deseado 200 y el inicial 150, la producción es 1.050. Si cada unidad consume 2 kg de materia prima y se quieren 300 kg de stock final con 250 kg iniciales, las compras son 2.100 + 300 − 250 = 2.150 kg.</p>
            <p>Cada presupuesto operativo alimenta al económico y al financiero. Las ventas generan ingresos y cobranzas; la producción y las compras generan costos y pagos; la mano de obra y los gastos generan costos y salidas de caja. El presupuesto integral es la suma coherente de todos esos flujos.</p>
          `,
          formula: {
            expression: "Producción = Ventas + Stock final − Stock inicial",
            legend: [
              ["Ventas", "Unidades que se espera vender en el período"],
              ["Stock final", "Unidades que se quieren tener al cierre"],
              ["Stock inicial", "Unidades disponibles al inicio"]
            ]
          },
          keyIdea: "Ventas manda, pero producción y compras no son una copia: el stock y la capacidad introducen el desfase.",
          pitfall: "Presupuestar producción igual a ventas y olvidar el stock inicial, el stock final o la capacidad instalada.",
          source: "Material de clase 11; Gitman, Cap. 3."
        },
        {
          id: "inversiones",
          label: "06 / 08",
          kicker: "Capital",
          title: "Inversiones y financiamiento: el equilibrio del plan",
          lead: "El presupuesto de inversiones define cuánto capital necesita el plan; el de financiamiento define de dónde sale y a qué costo.",
          html: `
            <p>El presupuesto de inversiones parte de la producción proyectada y de la capacidad requerida. Entran los equipos que se compran o se reemplazan, el software y otras tecnologías blandas, las patentes y los proyectos de investigación y desarrollo. También incorpora las necesidades de capital de trabajo: inventarios, créditos y otras necesidades operativas.</p>
            <p>Con eso se calcula el capital requerido para inversiones. Del lado de las fuentes aparecen las utilidades proyectadas después de impuestos, la política de dividendos, las utilidades retenidas, las depreciaciones y cargos que no son erogables, los aportes de capital propio y los nuevos préstamos.</p>
            <p>El presupuesto de financiamiento debe cubrir las inversiones, los aumentos de capital de trabajo, la cancelación de deuda y los intereses proyectados. Si los fondos internos no alcanzan, aparece la necesidad de financiamiento externo. Si sobran, la empresa puede cancelar deuda, distribuir dividendos o mantener liquidez.</p>
            <p>El error clásico es financiar inversiones de largo plazo con deuda de corto plazo. El activo rinde a lo largo de varios años, pero el pasivo vence en pocos meses; cualquier demora en la generación de caja se convierte en un problema de liquidez. La regla del equilibrio financiero mínimo también se aplica al presupuesto.</p>
          `,
          keyIdea: "La inversión fija el monto; el financiamiento fija el costo, el plazo y el riesgo.",
          pitfall: "Olvidar el capital de trabajo y el servicio de la deuda al calcular las necesidades de financiamiento.",
          source: "Material de clase 11; Mondino y Pendás, Cap. 5."
        },
        {
          id: "tesoreria",
          label: "07 / 08",
          kicker: "Caja y control",
          title: "Tesorería y control presupuestario",
          lead: "El presupuesto económico dice si el negocio gana. El de tesorería dice si hay plata para pagar, y cuándo.",
          html: `
            <p>El presupuesto de tesorería trabaja con horizontes cortos y con un detalle fino: sigue los ingresos y los egresos casi día a día. Es una de las tareas centrales del tesorero. Su lógica es de caja: cuenta lo que se cobra y lo que se paga, no lo que se devenga.</p>
            <div class="compare-grid">
              <article class="compare-card">
                <span class="compare-card__label">Presupuesto económico</span>
                <strong class="compare-card__value">Devengado</strong>
                <span class="compare-card__detail">Registra el ingreso y el costo cuando se generan, aunque la cobranza o el pago ocurran después.</span>
              </article>
              <article class="compare-card">
                <span class="compare-card__label">Presupuesto de tesorería</span>
                <strong class="compare-card__value">Percibido y pagado</strong>
                <span class="compare-card__detail">Registra el movimiento de fondos: cuándo entra y cuándo sale el dinero.</span>
              </article>
            </div>
            <p>La estructura típica ordena las entradas: lo que se cobra de contado, las cobranzas de cuenta corriente, otros ingresos, la venta de bienes de uso, los préstamos y los aportes de capital. Del otro lado quedan las salidas: materias primas e insumos, sueldos y cargas, servicios, gastos de producción, administración y comercialización, impuestos, intereses, pago de deudas, inversiones y dividendos.</p>
            <p>El resultado del período es el superávit o déficit; el acumulado muestra la posición a lo largo del tiempo. El saldo inicial más los ingresos menos los egresos da el saldo final antes de financiamiento. Si ese saldo es menor que el mínimo de caja, hay que financiar; si es mayor, se puede colocar el excedente.</p>
            <p>El control presupuestario compara lo proyectado con lo ejecutado. Analiza el cumplimiento de las metas en términos cuantitativos y los desvíos de ingresos y egresos; después facilita la adopción de medidas correctivas. Los indicadores pueden mirar el cumplimiento de metas, el crecimiento y la diversificación de ingresos, la reducción de costos, la productividad, la utilización de activos y las estrategias de inversión y financiamiento.</p>
          `,
          formula: {
            expression: "Saldo final = Saldo inicial + Cobranzas − Pagos + Financiamiento neto",
            legend: [
              ["Saldo inicial", "Caja disponible al inicio del período"],
              ["Cobranzas", "Ingresos efectivos por ventas y otras fuentes"],
              ["Pagos", "Egresos efectivos del período"],
              ["Financiamiento neto", "Préstamos menos cancelaciones y aportes"]
            ]
          },
          keyIdea: "El presupuesto económico y el de tesorería no son lo mismo: uno mira el devengado, el otro mira el movimiento de fondos.",
          pitfall: "Decidir pagos con el resultado contable y no con la caja disponible; ignorar el saldo mínimo y el momento de las cobranzas.",
          source: "Material de clase 11; Sbdar, págs. 95–109."
        },
        {
          id: "moneda",
          label: "08 / 08",
          kicker: "Inflación",
          title: "La moneda también es una decisión",
          lead: "En contextos inflacionarios, un presupuesto puede ser correcto en pesos y estar equivocado en poder adquisitivo. La moneda y el momento son parte del modelo.",
          html: `
            <p>La cátedra distingue cuatro opciones. La moneda base o del momento inicial valora todo con el poder adquisitivo del inicio del período; para eso se deflactan los datos reales con un índice de inflación general y se hacen previsiones sobre tipo de cambio, tasas de interés y precios de productos e insumos.</p>
            <p>La moneda corriente pronostica el precio o costo del momento de ejecución. Implica estimar la evolución de los precios, los salarios, las tasas y el tipo de cambio. Se puede usar un índice general o índices específicos por partida.</p>
            <p>La moneda ajustada toma como referencia la canasta de costos de la propia empresa. Para llegar a ella, se parte del presupuesto corriente y se lo lleva a moneda base con un índice de inflación estimado al inicio; al ejecutar, se aplica un factor de corrección (1 + φ), donde φ es la inflación acumulada desde el inicio del período hasta el momento de ejecución. Lavolpe parte de moneda corriente y ajusta por inflación para llevar los valores a un mismo momento —inicio, final del ejercicio o final de cada subperíodo y luego al cierre del ejercicio— con un índice general o uno particular según la canasta de la empresa. Mocciaro proyecta en moneda corriente o nominal incorporando variaciones del nivel general de precios y de los precios particulares de los bienes o servicios.</p>
            <p>La moneda extranjera define los precios futuros en otra divisa. Hay dos caminos: tomar el tipo de cambio del día en que se prepara el presupuesto y suponer que la paridad se mantiene, o proyectar en moneda local y convertir al tipo de cambio que se espera para el momento de ejecución, corrigiendo la divisa por inflación. Ninguna es neutral: cada una tiene supuestos sobre paridad, inflación relativa y precios relativos. La consecuencia práctica es que el presupuesto debe declarar en qué moneda está expresado y a qué momento corresponde. Mezclar monedas o momentos produce resultados ficticios, sobre todo cuando la inflación no es uniforme entre precios, salarios y tipo de cambio.</p>
          `,
          keyIdea: "No alcanza con aplicar un índice general: la inflación relevante para la empresa depende de su propia canasta de costos.",
          pitfall: "Comparar partidas en moneda corriente con otras en moneda base, o usar un índice general cuando los precios relativos se mueven de manera muy distinta.",
          source: "Material de clase 11; Lavolpe, Capasso y Smolje; Mocciaro."
        }
      ]
    },

    formulaGroups: [
      { id: "operativo", label: "Presupuestos operativos" },
      { id: "economico", label: "Presupuesto económico" },
      { id: "financiero", label: "Presupuesto financiero" },
      { id: "control", label: "Control" },
      { id: "esquemas", label: "Esquemas de armado" }
    ],

    formulas: [
      {
        id: "produccion",
        group: "operativo",
        name: "Producción presupuestada",
        expression: "Producción = Ventas + Stock final − Stock inicial",
        variables: [
          "Ventas: unidades que se espera vender",
          "Stock final: unidades que se quieren tener al cierre",
          "Stock inicial: unidades disponibles al inicio"
        ],
        measures: "Las unidades que hay que producir para cubrir las ventas y la política de inventarios.",
        reads: "Si las ventas son 1.000, el stock final 200 y el inicial 150, la producción es 1.050 unidades.",
        pitfall: "Igualar producción y ventas, o ignorar la capacidad instalada y los tiempos de producción.",
        theoryId: "operativos"
      },
      {
        id: "compras",
        group: "operativo",
        name: "Compras de materias primas",
        expression: "Compras = Consumo + Stock final de materias primas − Stock inicial de materias primas",
        variables: [
          "Consumo: materias primas requeridas por la producción",
          "Stock final: materias primas que se quieren tener al cierre",
          "Stock inicial: materias primas disponibles al inicio"
        ],
        measures: "Las unidades o kilos de materia prima que hay que comprar en el período.",
        reads: "Las compras no dependen solo de la producción: también del stock que se quiere mantener.",
        pitfall: "Calcular las compras sobre las ventas y no sobre el consumo de producción.",
        theoryId: "operativos"
      },
      {
        id: "resultado",
        group: "economico",
        name: "Resultado económico proyectado",
        expression: "Resultado = Ventas − Costo de ventas − Gastos de administración y comercialización − Costos financieros − Impuesto a las ganancias",
        variables: [
          "Ventas: ingresos proyectados del período",
          "Costo de ventas: costo de los bienes vendidos",
          "Gastos de administración y comercialización: gastos operativos del período",
          "Costos financieros e impuesto: cargas de la deuda y del fisco"
        ],
        measures: "El resultado que se espera obtener en el período presupuestado.",
        reads: "Permite ver si el plan genera utilidad antes y después de impuestos, y cuánto aporta cada línea.",
        pitfall: "Mezclar costos de producción con costos de ventas, u omitir los costos financieros y el impuesto.",
        theoryId: "integral"
      },
      {
        id: "caja",
        group: "financiero",
        name: "Saldo final de caja",
        expression: "Saldo final = Saldo inicial + Cobranzas − Pagos + Financiamiento neto",
        variables: [
          "Saldo inicial: caja disponible al inicio",
          "Cobranzas: ingresos efectivos del período",
          "Pagos: egresos efectivos del período",
          "Financiamiento neto: préstamos y aportes recibidos menos cancelaciones de deuda"
        ],
        measures: "La posición de caja al cierre del período, después de las decisiones de financiamiento.",
        reads: "Si el saldo final es menor que el mínimo, hay déficit; si es mayor, hay excedente para colocar.",
        pitfall: "Usar ventas en lugar de cobranzas y costos en lugar de pagos.",
        theoryId: "tesoreria"
      },
      {
        id: "variacion",
        group: "control",
        name: "Variación presupuestaria",
        expression: "Variación % = [frac:Real − Presupuesto|Presupuesto]",
        variables: [
          "Real: valor ejecutado del período",
          "Presupuesto: valor aprobado para el mismo período"
        ],
        measures: "La magnitud relativa del desvío entre lo ejecutado y lo presupuestado.",
        reads: "Una variación de 10% en un costo es un desvío desfavorable; en una venta, favorable.",
        pitfall: "Leer el signo sin mirar la naturaleza de la línea, o calcular el porcentaje sobre un presupuesto cercano a cero: no es lo mismo un desvío en ingresos que en gastos.",
        theoryId: "tesoreria"
      },
      {
        id: "cumplimiento",
        group: "control",
        name: "Índice de cumplimiento",
        expression: "Cumplimiento = [frac:Real|Presupuesto]",
        variables: [
          "Real: valor ejecutado",
          "Presupuesto: valor aprobado"
        ],
        measures: "Qué proporción de la meta se alcanzó.",
        reads: "Un índice de 1,05 indica 105% de cumplimiento; en costos, superar el presupuesto suele ser desfavorable.",
        pitfall: "Interpretar todo índice mayor que 1 como bueno, sin distinguir ingresos de costos.",
        theoryId: "tesoreria"
      }
    ],

    tools: [
      {
        id: "mapa-integral",
        group: "esquemas",
        name: "Mapa del presupuesto integral",
        description: "Un esquema para ordenar el armado y ver cómo se conectan los presupuestos operativos con los estados proyectados.",
        points: [
          "Ventas, producción, compras, mano de obra y gastos de fabricación.",
          "Gastos de administración y comercialización.",
          "Inversiones y capital de trabajo, con sus necesidades de financiamiento.",
          "Presupuesto económico y financiero, que alimentan el ESP y el flujo de efectivo.",
          "Tesorería: cobranzas y pagos del corto plazo, con el saldo mínimo como restricción."
        ],
        source: "Material de clase 11; Mocciaro."
      },
      {
        id: "protocolo-control",
        group: "control",
        name: "Protocolo de control presupuestario",
        description: "Una rutina para comparar lo proyectado con lo ejecutado sin caer en explicaciones generales.",
        points: [
          "Cerrar el período con la misma moneda y el mismo alcance del presupuesto.",
          "Comparar real y presupuesto por línea y por responsable.",
          "Separar desvíos de precio, cantidad y mezcla.",
          "Distinguir causas operativas, de mercado y de decisiones.",
          "Definir medidas correctivas con plazo y responsable; revisar el pronóstico."
        ],
        source: "Elaboración propia sobre Gitman, Cap. 3, y Sbdar, págs. 95–109."
      }
    ],

    practice: {
      tp: "TP N°13",
      title: "Presupuestación integral",
      description: "Construir el presupuesto financiero con apertura cuatrimestral, el estado de resultados proyectado y el estado de situación patrimonial proyectado de FOTOCOPIAR S.A.; analizar después el caso hotelero y los ejercicios de comercio.",
      excel: "../Practica/2026 - TP N°13 Presupuestación.xlsx",
      guide: "../Practica/2026 - Guía de Trabajos Prácticos.pdf",
      objectives: [
        "Ordenar los datos iniciales y separar devengado de percibido.",
        "Proyectar ventas, cobranzas y pagos por período.",
        "Cerrar el presupuesto de tesorería y decidir excedentes o déficits.",
        "Integrar el resultado y el patrimonio proyectados."
      ],
      guided: {
        title: "Ejercicio guiado · FOTOCOPIAR S.A. (13.1)",
        intro: "El caso pide un presupuesto financiero anual con apertura cuatrimestral y los estados proyectados. Antes de armar la planilla, ordená la lógica.",
        steps: [
          {
            title: "Ordená el punto de partida",
            prompt: "¿Qué datos del balance inicial son saldos de caja, qué partidas van a generar cobros y qué partidas van a generar pagos durante el período?",
            hint: "Mirá las fechas de cobro de las cuentas por cobrar y los vencimientos de las deudas.",
            answer: "Caja inicial 15.000, que es también el mínimo. Cuentas por cobrar 450.000: 98.000 de cuenta corriente al 15/10/2014 y 352.000 de documentos prendarios, mitad al 30/01/2015 y mitad seis meses después. Del pasivo salen pagos por deudas comerciales, financieras y fiscales según sus vencimientos."
          },
          {
            title: "Proyectá las ventas del primer cuatrimestre",
            prompt: "Usá las cantidades y precios del caso: 342 equipos a 2.500, 2.135 materiales a 80 y 1.220 abonos de servicio a 120.",
            hint: "Multiplicá cada línea y sumá.",
            answer: "Equipos: 855.000; materiales: 170.800; servicios: 146.400; total: 1.172.200."
          },
          {
            title: "Separá ventas de cobranzas",
            prompt: "Los equipos se cobran 15% al contado, 25% a 30 días y 60% a 120 días; los materiales, 40% al contado y 60% a 30 días; los servicios, 100% al contado. ¿Por qué la caja no coincide con las ventas del cuatrimestre?",
            hint: "Armá un calendario de cobros por mes o por cuatrimestre.",
            answer: "Porque una parte se cobra en el mismo período y otra en períodos posteriores. El presupuesto financiero usa el calendario de cobranzas, no el total facturado. Los servicios y el 15% de los equipos entran de inmediato; el resto queda en cuenta corriente o en documentos."
          },
          {
            title: "Cerrá la caja y decidí",
            prompt: "Con un mínimo de caja de 15.000, ¿qué hacés si el saldo final proyectado queda por debajo? ¿Y si queda por encima?",
            hint: "El caso prevé colocar excedentes a 120 días al 7,5% anual y financiar déficits al 4% cuatrimestral.",
            answer: "Si el saldo final antes de financiamiento es menor que 15.000, tomás deuda por la diferencia; si es mayor, colocás el excedente. El interés del déficit se paga según el vencimiento pactado y puede afectar el período siguiente; el excedente genera un interés activo. La decisión se toma después de sumar cobranzas y restar pagos, no antes."
          }
        ]
      },
      exercises: [
        {
          code: "13.1",
          title: "FOTOCOPIAR S.A.",
          focus: "Presupuesto financiero anual con apertura cuatrimestral, estado de resultados y ESP proyectados al 30/09/2015.",
          href: "../Practica/2026 - TP N°13 Presupuestación.xlsx"
        },
        {
          code: "13.2",
          title: "Hotel MERATHON",
          focus: "Presupuesto de una temporada hotelera: ocupación, tarifas, cobros con tarjeta y canon en euros.",
          href: "../Practica/2026 - TP N°13 Presupuestación.xlsx"
        },
        {
          code: "13.3",
          title: "EL QUINCHO S.A.",
          focus: "Presupuesto financiero mensual con ventas en cuotas, incobrables, stock, IVA y mínimo de caja.",
          href: "../Practica/2026 - TP N°13 Presupuestación.xlsx"
        },
        {
          code: "13.4",
          title: "INTEGRAL S.A.",
          focus: "Presupuesto integral de una empresa de artículos de librería y estados proyectados.",
          href: "../Practica/2026 - TP N°13 Presupuestación.xlsx"
        }
      ],
      tips: [
        "Empezá por ventas, pero validá capacidad, stock y política de cobranza.",
        "Separar devengado de percibido: el resultado y la caja no se mueven al mismo ritmo.",
        "Cerrá el presupuesto en la moneda y el momento que declaraste; no mezcles partidas.",
        "Controlá con la misma vara: mismo alcance, misma moneda, mismo período."
      ]
    },

    quiz: {
      questions: [
        {
          q: "¿Cuál es la diferencia central entre plan y presupuesto?",
          options: [
            "El plan es de largo plazo y el presupuesto de corto; no hay otra diferencia.",
            "El presupuesto es el programa que cuantifica el plan, asigna recursos y fija metas verificables.",
            "El presupuesto es un pronóstico de ventas.",
            "El plan lo hace el área financiera y el presupuesto los demás sectores."
          ],
          correct: 1,
          explanation: "El plan define la dirección y la estrategia; el presupuesto la baja a un período, la cuantifica, asigna recursos y establece responsables. No es un simple pronóstico."
        },
        {
          q: "Una empresa trabaja en un contexto muy cambiante, con ventas que oscilan entre niveles muy distintos. ¿Qué tipo de presupuesto le conviene?",
          options: ["Rígido.", "Flexible.", "Incremental puro.", "Público."],
          correct: 1,
          explanation: "El presupuesto flexible se organiza para introducir cambios cuando se mueven las variables críticas, considera distintos niveles de actividad y separa costos fijos de variables."
        },
        {
          q: "¿Cuál es la crítica principal al presupuesto incremental?",
          options: [
            "Es demasiado caro de implementar.",
            "Toma como base el gasto anterior y tiende a perpetuar la estructura, sin revisar prioridades ni productividad.",
            "No permite calcular el resultado.",
            "Solo sirve para empresas grandes."
          ],
          correct: 1,
          explanation: "El incremental parte de los gastos ejecutados o programados del período anterior y les adiciona sumas. Es simple, pero puede asignar recursos de manera ineficiente y no mide productividad."
        },
        {
          q: "¿Cuáles son los productos finales típicos del presupuesto integral?",
          options: [
            "Solo el presupuesto de ventas.",
            "Presupuesto económico, presupuesto financiero, ESP proyectado y flujo de efectivo proyectado.",
            "Únicamente el estado de resultados.",
            "El balance histórico y el libro mayor."
          ],
          correct: 1,
          explanation: "El presupuesto integral analiza toda la operatoria y produce el presupuesto económico, el financiero, el estado de situación patrimonial proyectado y el estado de flujo de efectivo proyectado."
        },
        {
          q: "¿Qué es una variable crítica en el presupuesto?",
          options: [
            "La variable que más se movió el año anterior.",
            "La que tiene un impacto fuerte en los resultados del negocio que se presupuesta.",
            "La que tiene el valor más alto en el balance.",
            "Cualquier costo fijo."
          ],
          correct: 1,
          explanation: "La variable crítica es la que impacta de forma significativa en los resultados del negocio que se presupuesta. Puede ser ventas, capacidad, mano de obra, proceso productivo o capital disponible."
        },
        {
          q: "En un presupuesto en moneda base, los valores se expresan...",
          options: [
            "A precios corrientes del momento de ejecución.",
            "Con el poder adquisitivo del momento inicial del período.",
            "En dólares al tipo de cambio de cierre.",
            "Sin considerar inflación."
          ],
          correct: 1,
          explanation: "La moneda base o del momento inicial valora todo con el poder adquisitivo del inicio del período presupuestario; para eso se deflactan los datos con un índice de inflación general."
        }
      ],
      open: [
        "¿Por qué un presupuesto puede cerrar en el papel y fracasar en la ejecución? Mencioná al menos tres causas.",
        "¿Cómo cambiarías el presupuesto de una empresa que vende en pesos, compra insumos en dólares y tiene precios regulados?"
      ]
    },

    review: {
      summary: [
        "El presupuesto es el programa que hace efectivo el plan: cuantifica metas, asigna recursos y facilita el control.",
        "Los tipos se combinan: público o privado, rígido o flexible, parcial o integral, continuado o por períodos.",
        "El incremental parte del gasto anterior y tiende a la inercia; el integral alinea áreas y produce estados proyectados.",
        "Los presupuestos operativos encadenan ventas, producción, compras, mano de obra y gastos; el de tesorería ordena cobros y pagos.",
        "En inflación, la moneda y el momento son parte del modelo: base, corriente, ajustada o extranjera."
      ],
      pitfalls: [
        "Confundir presupuesto con pronóstico o con una simple proyección de ventas.",
        "Presupuestar producción igual a ventas sin ajustar por stock y capacidad.",
        "Mezclar devengado y percibido en el presupuesto de tesorería.",
        "Comparar real y presupuesto en monedas o períodos distintos."
      ],
      flashcards: [
        {
          front: "Presupuesto",
          back: "Programa para hacer efectivo el plan: cuantifica metas, asigna recursos, anticipa resultados y facilita el control."
        },
        {
          front: "Presupuesto integral",
          back: "Analiza toda la operatoria y produce presupuesto económico, financiero, ESP proyectado y flujo de efectivo."
        },
        {
          front: "Presupuesto incremental",
          back: "Parte de los gastos del período anterior y les adiciona nuevas sumas; tiende a perpetuar la estructura."
        },
        {
          front: "Presupuesto flexible",
          back: "Se adapta a cambios en variables críticas; considera distintos niveles de actividad y separa costos fijos y variables."
        },
        {
          front: "Variable crítica",
          back: "La que impacta de forma fuerte en los resultados del negocio presupuestado; puede estar en ventas, capacidad, personal, proceso o capital."
        },
        {
          front: "Presupuesto de tesorería",
          back: "Presupuesto de caja de corto plazo: ordena cobros y pagos diarios y determina superávit o déficit."
        },
        {
          front: "Control presupuestario",
          back: "Compara lo proyectado con lo ejecutado, analiza desvíos y permite adoptar medidas correctivas."
        },
        {
          front: "Moneda ajustada",
          back: "Ajusta el presupuesto según la propia canasta de costos; lleva valores a un mismo momento con un índice general o particular."
        }
      ],
      plan: [
        { day: "Día 1", title: "Leer la teoría", detail: "Recorré las ocho secciones y anotá los conceptos que no cierran." },
        { day: "Día 2", title: "Tipos y críticas", detail: "Armá un cuadro comparativo de los tipos y explicá las críticas al incremental." },
        { day: "Día 3", title: "Presupuestos operativos", detail: "Resolvé producción y compras con stocks iniciales y finales." },
        { day: "Día 4", title: "TP13.1 · FOTOCOPIAR", detail: "Armá el calendario de cobranzas y el primer cuatrimestre." },
        { day: "Día 5", title: "Tesorería y control", detail: "Cerrá la caja y calculá desvíos con datos simples." },
        { day: "Día 6", title: "Inflación y moneda", detail: "Compará moneda base, corriente y ajustada con un mismo ejemplo." },
        { day: "Día 7", title: "Explicar de memoria", detail: "Contá el circuito del presupuesto integral en diez minutos." }
      ],
      session: [
        { time: "25′", title: "Teoría", detail: "Plan, tipos, incremental e integral." },
        { time: "25′", title: "Operativos", detail: "Ventas, producción, compras y gastos." },
        { time: "25′", title: "Práctica", detail: "Cobranzas y caja de FOTOCOPIAR." },
        { time: "15′", title: "Cierre", detail: "Control, inflación, quiz y flashcards." }
      ],
      exit: "¿Qué diferencia hay entre que el presupuesto cierre en el papel y que sea útil para gestionar?"
    },

    glossary: [
      {
        term: "Presupuesto",
        definition: "Programa que hace efectivo el plan: cuantifica metas, asigna recursos, anticipa resultados y fija responsabilidades."
      },
      {
        term: "Presupuesto integral",
        definition: "Presupuesto que cubre toda la operatoria y produce el económico, el financiero, el ESP y el flujo de efectivo proyectados."
      },
      {
        term: "Variable crítica",
        definition: "Variable cuyo impacto sobre los resultados del negocio presupuestado es decisivo."
      },
      {
        term: "Presupuesto de tesorería",
        definition: "Presupuesto de caja de corto plazo que ordena cobros y pagos y determina superávit o déficit."
      },
      {
        term: "Control presupuestario",
        definition: "Comparación entre lo proyectado y lo ejecutado, con análisis de desvíos y medidas correctivas."
      },
      {
        term: "Moneda ajustada",
        definition: "Presupuesto ajustado según la propia canasta de costos, llevado a un mismo momento con un índice general o particular."
      }
    ],

    railQuote: {
      text: "El presupuesto no adivina el futuro: obliga a explicitar qué se va a hacer, con qué recursos, en qué momento y cómo se va a medir.",
      source: "Síntesis de la clase 11"
    },

    sources: [
      {
        type: "material",
        typeLabel: "Material de clase",
        citation: "2026 - Cap. 9 - Presupuestación.pdf",
        detail: "Presentación de la clase 11 · Capítulo 9",
        priority: "Núcleo",
        contributes: "Concepto, tipos, presupuesto integral, operativos, tesorería y moneda.",
        href: "../Clases 2026/2026 - Cap. 9 - Presupuestación.pdf",
        available: true
      },
      {
        type: "practice",
        typeLabel: "Práctica",
        citation: "TP N°13: Presupuestación integral",
        detail: "Práctica de la clase 11",
        priority: "Núcleo",
        contributes: "Ejercicios de presupuesto financiero, económico y estados proyectados.",
        href: "../Practica/2026 - TP N°13 Presupuestación.xlsx",
        available: true
      },
      {
        type: "practice",
        typeLabel: "Práctica",
        citation: "2026 - Guía de Trabajos Prácticos.pdf",
        detail: "Guía general de prácticos",
        priority: "Núcleo",
        contributes: "Enunciados y datos de los ejercicios de presupuestación.",
        href: "../Practica/2026 - Guía de Trabajos Prácticos.pdf",
        available: true
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Gitman, L.: Principios de Administración Financiera. 11ª ed. Pearson. Parte 1: Cap. 3.",
        detail: "Clase 11 · Capítulo 9",
        priority: "Núcleo",
        contributes: "Presupuesto financiero y planificación de efectivo.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Mondino, D. y Pendás, E.: Finanzas para empresas competitivas. Granica. Cap. 5.",
        detail: "Clase 11 · Capítulo 9",
        priority: "Núcleo",
        contributes: "Presupuestación, control y gestión financiera.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Sbdar, M.: Diagnóstico financiero. Análisis y planificación. TEMAS. Págs. 95–109.",
        detail: "Clase 11 · Capítulo 9",
        priority: "Núcleo",
        contributes: "Diagnóstico, planificación y control.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Lavolpe, A.; Capasso, G. y Smolje, A.: La gestión presupuestaria. Macchi, 2000.",
        detail: "Clase 11 · Capítulo 9",
        priority: "Ampliación",
        contributes: "Gestión presupuestaria y ajuste por inflación.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Mocciaro, O.: Presupuesto integrado. Macchi, 1997.",
        detail: "Clase 11 · Capítulo 9",
        priority: "Ampliación",
        contributes: "Presupuesto integrado y moneda en contextos inflacionarios.",
        available: false
      }
    ]
  };
})();
