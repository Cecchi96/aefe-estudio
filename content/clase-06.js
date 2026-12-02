(() => {
  window.AEFE_CLASS_CONTENT = window.AEFE_CLASS_CONTENT || {};

  window.AEFE_CLASS_CONTENT["06"] = {
    hero: {
      eyebrow: "CLASE 06 · CAPÍTULO 4",
      title: "Capital de trabajo",
      question: "¿Cuánto capital necesita la operación para funcionar y cómo se financia?",
      lead: "El capital de trabajo es el combustible del ciclo operativo. Si falta, la empresa se ahoga aunque venda; si sobra, pierde rentabilidad. El desafío es dimensionarlo y financiarlo con el plazo correcto.",
      meta: ["13/04/2026", "≈ 35 min de lectura", "7 fuentes"]
    },

    theory: {
      intro: "El capital de trabajo es una de esas ideas que parecen simples hasta que hay que decidir cuánto dinero dejar inmovilizado en la operación. No alcanza con mirar la caja: hay que entender qué activos sostienen el ciclo, cuánto tardan en volver a ser dinero y qué parte de esa inversión ya está financiada por proveedores, sueldos e impuestos. Este capítulo ordena esa conversación y la conecta con la rentabilidad, la liquidez y el riesgo.",
      sections: [
        {
          id: "concepto",
          label: "01 / 08",
          kicker: "Concepto",
          title: "Qué es el capital de trabajo",
          lead: "Es el conjunto de activos circulantes que la empresa necesita para sostener el ciclo operativo. Se puede mirar en bruto, como inversión total, o en neto, como lo que queda después de los pasivos corrientes.",
          html: `
            <p>El capital de trabajo es la inversión en activos circulantes que la operación necesita para funcionar. No es un rubro con ese nombre en el balance: es una lectura de los activos que se renuevan en el corto plazo. Según el criterio, incluye disponibilidades, créditos por ventas, bienes de cambio y otros créditos operativos.</p>
            <p>Se puede medir en bruto o en neto. El capital de trabajo bruto, en sentido amplio, es el total del activo corriente; en sentido restringido, se limita a los activos operativos del ciclo. El capital de trabajo neto resta el pasivo corriente: es la parte de esa inversión que queda financiada con recursos de largo plazo o con patrimonio. La diferencia entre ambos es el pasivo corriente; una parte puede ser financiamiento espontáneo de proveedores, sueldos e impuestos, y otra, deuda financiera de corto plazo.</p>
            <p>El criterio amplio toma todo el activo corriente. El criterio restringido se concentra en los activos operativos y excluye colocaciones financieras o créditos que no tienen relación con la operación. Ninguno es el correcto en abstracto: el criterio debe ser consistente con el objetivo del análisis y con la forma en que la empresa gestiona sus recursos.</p>
            <table class="data-table">
              <thead>
                <tr><th>Medida</th><th>Qué incluye</th><th>Qué responde</th></tr>
              </thead>
              <tbody>
                <tr><td>Capital de trabajo bruto</td><td>Activo corriente en el criterio amplio; activos operativos en el restringido</td><td>Cuánto capital hay inmovilizado en el ciclo.</td></tr>
                <tr><td>Capital de trabajo neto</td><td>Activo corriente menos pasivo corriente</td><td>Cuánto de esa inversión queda financiada con fondos estables.</td></tr>
                <tr><td>Criterio restringido</td><td>Solo activos operativos del ciclo</td><td>Cuánto exige la operación, sin colocaciones ajenas.</td></tr>
              </tbody>
            </table>
            <p>El capital de trabajo es inversión, no resultado. Una empresa puede tener utilidades y, al mismo tiempo, necesitar más capital de trabajo porque creció, porque sus clientes pagan más tarde o porque acumuló stock. También puede tener pérdidas y liberar caja si reduce inventarios o cobra más rápido. Por eso se analiza junto con el ciclo y con el flujo de fondos, no con el estado de resultados aislado. También es el vehículo de la ganancia: la empresa gana con los activos que rota, no con los que acumula sin uso.</p>
          `,
          formula: {
            expression: "CTN = Activo corriente − Pasivo corriente",
            legend: [
              ["CTN", "Capital de trabajo neto"],
              ["Activo corriente", "Disponibilidades, créditos, bienes de cambio y otros activos corrientes"],
              ["Pasivo corriente", "Deudas comerciales, financieras, sociales y fiscales de corto plazo"]
            ]
          },
          keyIdea: "El capital de trabajo es inversión, no resultado: representa recursos inmovilizados para que la operación no se corte.",
          pitfall: "Confundir capital de trabajo con la caja disponible o con el resultado del ejercicio.",
          source: "Sbdar, pp. 69 y sigs.; Messuti, Cap. V."
        },
        {
          id: "rentabilidad-liquidez",
          label: "02 / 08",
          kicker: "Trilema",
          title: "Rentabilidad, liquidez y riesgo operativo",
          lead: "Más capital de trabajo compra tranquilidad, pero inmoviliza fondos. Menos capital de trabajo libera recursos, pero acerca el riesgo de no poder pagar.",
          html: `
            <p>El administrador financiero enfrenta tres objetivos que compiten: rentabilidad, liquidez y riesgo operativo. Más capital de trabajo mejora la liquidez y reduce el riesgo de interrupción, pero inmoviliza fondos que podrían destinarse a inversiones más rentables. Menos capital de trabajo libera recursos y mejora la rotación, pero deja a la empresa expuesta a demoras de cobro, aumentos de precios o caídas de ventas.</p>
            <p>La rentabilidad se mide sobre la inversión realizada. La liquidez es la disponibilidad de recursos en tiempo y forma para honrar los compromisos financieros. El riesgo operativo es la probabilidad de obtener un resultado distinto del esperado. Los tres se mueven juntos: una política que maximiza uno suele sacrificar otro.</p>
            <p>Por eso no existe un nivel óptimo universal. La respuesta depende de la actividad, del ciclo, de la volatilidad de las ventas, del poder de negociación con proveedores y clientes, y del acceso al crédito. Una empresa con ingresos estables y proveedores pacientes puede operar con menos capital de trabajo que una empresa estacional o con clientes que pagan tarde.</p>
            <div class="compare-grid">
              <article class="compare-card">
                <span class="compare-card__label">Más capital de trabajo</span>
                <strong class="compare-card__value">Más liquidez</strong>
                <span class="compare-card__detail">Menos riesgo de corte, pero más inversión inmovilizada y menor rotación.</span>
              </article>
              <article class="compare-card">
                <span class="compare-card__label">Menos capital de trabajo</span>
                <strong class="compare-card__value">Más rentabilidad</strong>
                <span class="compare-card__detail">Más recursos libres, pero más exposición a demoras y a caídas de ventas.</span>
              </article>
            </div>
          `,
          keyIdea: "El capital de trabajo se decide en un trilema: rentabilidad, liquidez y riesgo operativo no se maximizan al mismo tiempo.",
          pitfall: "Creer que tener más liquidez siempre es mejor; el exceso también tiene costo de oportunidad.",
          source: "Sbdar, pp. 69 y sigs.; Mondino y Pendás, Cap. 4."
        },
        {
          id: "componentes",
          label: "03 / 08",
          kicker: "Composición",
          title: "Erogables, no erogables y añadidos",
          lead: "No todos los componentes del capital de trabajo consumen caja por igual. Distinguir erogables de no erogables es clave para saber cuánto financiamiento real necesita el ciclo.",
          html: `
            <p>Dentro del capital de trabajo hay componentes que consumen caja y otros que no. Los erogables son los que exigen una salida de fondos: compra de mercaderías, materias primas, pago de salarios, gastos de producción, administración y ventas. Los no erogables son asignaciones contables que no implican una salida de caja en el período: previsiones y amortizaciones de activos fijos, cuyos desembolsos ya ocurrieron o se estiman. Los añadidos son los que se incorporan al precio o al costo sin ser parte del costo directo: impuestos, cargas financieras (intereses, gastos de otorgamiento y sellados) y utilidad.</p>
            <p>La distinción es clave para la faz financiera. Cuando la empresa cobra una venta, recibe dinero por los costos erogables, por los no erogables y por la ganancia. Pero los no erogables no vuelven a salir en el período: la salida ocurrió antes o es una estimación. Esa diferencia explica por qué una empresa puede tener pérdida contable y, al mismo tiempo, caja disponible.</p>
            <p>No significa que la amortización sea dinero gratis. Es un costo que reduce el resultado y los impuestos, pero no reemplaza la necesidad de reponer el activo en el futuro. Si la empresa no reserva fondos para esa reposición, puede mostrar ganancias y quedarse sin capacidad operativa.</p>
            <table class="data-table">
              <thead>
                <tr><th>Componente</th><th>Ejemplos</th><th>Efecto en caja</th><th>Efecto en resultado</th></tr>
              </thead>
              <tbody>
                <tr><td>Erogable</td><td>Mercaderías, materias primas, salarios, gastos</td><td>Salida de fondos</td><td>Costo del período</td></tr>
                <tr><td>No erogable</td><td>Amortizaciones, previsiones</td><td>Sin salida en el período</td><td>Costo del período</td></tr>
                <tr><td>Añadido</td><td>Impuestos, intereses, sellados, utilidad</td><td>Según el concepto</td><td>Reduce o integra el resultado</td></tr>
              </tbody>
            </table>
          `,
          keyIdea: "No todos los costos del capital de trabajo son salidas de caja del período; distinguirlos evita confundir utilidad con liquidez.",
          pitfall: "Restar la amortización como si fuera un pago de caja o sumar la utilidad como si estuviera disponible.",
          source: "Messuti, Cap. V; Sbdar, pp. 69 y sigs."
        },
        {
          id: "factores",
          label: "04 / 08",
          kicker: "Determinantes",
          title: "Qué hace que una empresa necesite más o menos capital de trabajo",
          lead: "La magnitud no depende solo de las ventas. La actividad, el ciclo, la tecnología, la estacionalidad, los impuestos y la inflación cambian la necesidad.",
          html: `
            <p>La magnitud del capital de trabajo depende de varios factores. El primero es la naturaleza de la actividad: no necesita lo mismo un supermercado que una fábrica de maquinaria pesada. También influyen las características de la demanda y de la oferta, la forma de comercialización, la cantidad y variedad de procesos y la tecnología empleada.</p>
            <p>El nivel de actividad es otro factor central: más ventas suelen exigir más créditos, más stock y más caja, aunque no en forma lineal. Las etapas del ciclo operativo, la cantidad de solapamientos entre etapas, el costo del producto, el ciclo de la economía, la estacionalidad en el abastecimiento y el sistema impositivo también cambian la necesidad.</p>
            <p>La inflación agrega una capa: altera el valor nominal de las ventas, de los costos y de los activos; cambia el costo del dinero y castiga la posición monetaria. En contextos inflacionarios, la empresa necesita revisar más seguido sus precios, sus plazos y sus coberturas. No alcanza con mirar el capital de trabajo en pesos corrientes.</p>
            <table class="data-table">
              <thead>
                <tr><th>Factor</th><th>Efecto sobre el capital de trabajo</th><th>Ejemplo</th></tr>
              </thead>
              <tbody>
                <tr><td>Naturaleza de la actividad</td><td>Define la intensidad de stock y de crédito.</td><td>Comercio minorista versus industria pesada.</td></tr>
                <tr><td>Nivel de actividad</td><td>Más volumen suele exigir más inversión circulante.</td><td>Un aumento de ventas sostenido.</td></tr>
                <tr><td>Duración del ciclo</td><td>Más etapas o más días inmovilizan más fondos.</td><td>Producción con varios procesos.</td></tr>
                <tr><td>Estacionalidad</td><td>Exige stock y caja en picos de demanda.</td><td>Juguetes antes de fin de año.</td></tr>
                <tr><td>Inflación</td><td>Distorsiona valores y acelera decisiones.</td><td>Reposición de stock a precios cambiantes.</td></tr>
              </tbody>
            </table>
            <p>La consecuencia práctica es que el capital de trabajo no se proyecta como un porcentaje fijo de ventas. Hay que modelar los plazos, los volúmenes y los precios de cada componente. Un cambio de política comercial puede aumentar las ventas y, al mismo tiempo, aumentar la necesidad de financiamiento.</p>
          `,
          formula: {
            expression: "CT requerido = Disponibilidades mínimas + Bienes de cambio + Créditos por ventas − Financiamiento de proveedores",
            legend: [
              ["Disponibilidades mínimas", "Saldo de caja que la empresa decide mantener"],
              ["Bienes de cambio", "Inventario necesario para el nivel de actividad"],
              ["Créditos por ventas", "Inversión en cuentas a cobrar"],
              ["Financiamiento de proveedores", "Compras financiadas por los proveedores"]
            ]
          },
          keyIdea: "El capital de trabajo no escala solo con las ventas: la actividad, el ciclo, los plazos y el contexto cambian la necesidad.",
          pitfall: "Proyectar el capital de trabajo como un porcentaje fijo de ventas sin revisar plazos, stock y precios.",
          source: "Sbdar, pp. 69 y sigs.; Macario, artículo citado."
        },
        {
          id: "ciclo-faz",
          label: "05 / 08",
          kicker: "Dinámica",
          title: "El ciclo operativo y su faz financiera",
          lead: "El ciclo D-M-D tiene dos lecturas: la económica, que mira costos y resultado, y la financiera, que mira cuándo sale y cuándo entra el dinero.",
          html: `
            <p>El ciclo operativo D-M-D tiene dos lecturas. La económica mira costos, precios y resultado: cuánto cuesta producir, cuánto se vende y cuánto queda. La financiera mira el calendario del dinero: cuándo sale, cuándo entra y cuánto tiempo queda inmovilizado. Las dos lecturas son necesarias, pero no siempre coinciden.</p>
            <p>Al inicio del ciclo, la empresa aplica capital: compra materias primas, paga salarios, financia producción y vende a crédito. Al final, cuando cobra, libera fondos. Esa liberación contiene la recuperación de los costos erogables, la recuperación de los costos no erogables y la ganancia. Si el precio no cubre todos los costos, la liberación es insuficiente.</p>
            <p>El autofinanciamiento por mantenimiento permite reponer los recursos consumidos y repetir el ciclo. El autofinanciamiento por enriquecimiento aparece cuando queda un excedente después de cubrir costos; ese excedente puede retenerse para crecer, renovar activos o pagar deuda, o distribuirse a los propietarios. Si la empresa opera con pérdidas, hay que distinguir si cubre al menos los costos erogables: sostener una pérdida que no cubre la caja solo es posible por poco tiempo y con financiamiento externo.</p>
            <p>Los fondos liberados no son libres. Compiten entre financiar un ciclo de crecimiento, distribuir utilidades, renovar activos fijos, pagar impuestos y cancelar deudas. La decisión de qué hacer con ellos es una decisión financiera de primer orden, no un residuo de la operación.</p>
          `,
          formula: {
            expression: "Ciclo de caja = Ciclo operativo − Plazo de pago a proveedores",
            legend: [
              ["Ciclo operativo", "Días desde la inmovilización hasta el cobro"],
              ["Plazo de pago a proveedores", "Días que la empresa tarda en pagar sus compras"]
            ]
          },
          keyIdea: "El ciclo operativo se financia con el ciclo anterior; si la liberación no alcanza, la empresa necesita capital externo.",
          pitfall: "Mirar solo el resultado económico y no el momento en que el dinero entra y sale.",
          source: "Sbdar, pp. 69 y sigs.; Messuti, Cap. V."
        },
        {
          id: "insuficiencia-exceso",
          label: "06 / 08",
          kicker: "Desequilibrios",
          title: "Cuando el capital de trabajo falta o sobra",
          lead: "La insuficiencia y el exceso tienen causas distintas y efectos distintos. Diagnosticarlos bien evita recetas equivocadas.",
          html: `
            <p>La insuficiencia de capital de trabajo aparece cuando la empresa no tiene recursos suficientes para sostener el ciclo. Las causas pueden ser un aumento de la demanda que exige más stock y más crédito, un alargamiento del ciclo por demoras de producción o cobro, pérdidas operativas o extraordinarias, dificultades para obtener financiamiento, una distribución excesiva de utilidades o la aplicación de capital de trabajo a inversiones fijas.</p>
            <p>También puede originarse en decisiones de financiamiento: pagar deudas de corto plazo por compra de bienes de uso, no reservar fondos para vencimientos de largo plazo, usar el fondo de amortizaciones para retirar acciones u obligaciones, o sufrir pérdidas por inflación. Los efectos se ven en la operación: incumplimiento de pagos, mala atención a los clientes, escasez de crédito, compras ineficientes, pérdida de descuentos, costos por falta de efectivo y menor rentabilidad.</p>
            <p>El exceso tiene causas y efectos distintos. Puede aparecer por una reducción del ciclo, una caída de la demanda, retención de utilidades sin destino rentable, conversión de inmovilizaciones en activos circulantes, exceso de financiamiento de largo plazo o políticas de precio con traslación positiva. El resultado es menor rentabilidad, liquidez ociosa y riesgo de malas inversiones.</p>
            <table class="data-table">
              <thead>
                <tr><th>Desequilibrio</th><th>Causas típicas</th><th>Efectos</th><th>Recomposición</th></tr>
              </thead>
              <tbody>
                <tr><td>Insuficiencia</td><td>Más demanda, ciclo más largo, pérdidas, dividendos excesivos, capital de trabajo aplicado a activos fijos.</td><td>Incumplimientos, mala atención, compras ineficientes, pérdida de descuentos.</td><td>Acortar el ciclo, renegociar plazos, recalcular precios, refinanciar, moderar dividendos.</td></tr>
                <tr><td>Exceso</td><td>Caída de demanda, ciclo más corto, utilidades retenidas sin destino, exceso de financiamiento largo.</td><td>Menor rentabilidad, liquidez ociosa, malas inversiones.</td><td>Distribuir excedentes, recomprar deuda, invertir en activos productivos, revisar precios.</td></tr>
              </tbody>
            </table>
            <p>Recomponer no es aplicar una receta única. Si la causa es el crecimiento, el problema puede ser de financiamiento, no de eficiencia. Si la causa es una pérdida operativa, recortar stock puede aliviar la caja pero agravar la caída de ventas. Primero se diagnostica el origen; después se elige la herramienta.</p>
          `,
          keyIdea: "Insuficiencia y exceso son desequilibrios opuestos: el primero compromete la continuidad; el segundo, la rentabilidad.",
          pitfall: "Resolver la insuficiencia cortando stock o postergando pagos sin analizar el efecto sobre ventas y proveedores.",
          source: "Sbdar, pp. 69 y sigs.; Messuti, Cap. V."
        },
        {
          id: "financiamiento",
          label: "07 / 08",
          kicker: "Fuentes",
          title: "Financiamiento natural y regla del equilibrio",
          lead: "Parte del capital de trabajo se financia solo: proveedores, sueldos, impuestos y otros pasivos que se renuevan con la operación. El resto exige una decisión financiera.",
          html: `
            <p>Una parte del capital de trabajo se financia sola. Proveedores, sueldos, cargas sociales e impuestos generan pasivos que se renuevan con la operación. Ese financiamiento natural o espontáneo reduce la necesidad de recursos propios o bancarios. Pero no es capital propio: depende de que la empresa siga operando y de que sus acreedores mantengan las condiciones.</p>
            <p>¿Puede un pasivo corriente ser permanente? Sí, en la práctica: si la empresa renueva todos los meses su deuda con proveedores, el saldo puede mantenerse estable. Pero esa estabilidad es condicional: una caída de ventas, un cambio de proveedor o una crisis de crédito pueden cortar la renovación. Por eso el financiamiento natural no reemplaza al fondo de maniobra.</p>
            <p>La regla del equilibrio financiero mínimo vuelve a aparecer: cada activo debería tener detrás un financiamiento que no venza antes de que ese activo se convierta en caja. El margen de seguridad o fondo de maniobra es la reserva que cubre demoras; cuando se usa el mismo criterio de clasificación, coincide numéricamente con el capital de trabajo neto, aunque la lectura sea distinta. Si es positivo, hay colchón; si es neutro, la operación está al límite; si es negativo, el corto plazo está financiando activos de largo plazo. Una estrategia conservadora prioriza la liquidez y acepta menor rentabilidad; una agresiva prioriza la rentabilidad, opera con fondo de maniobra nulo o negativo y asume más riesgo financiero.</p>
            <p>Se puede quebrar la regla en casos justificados: bajo riesgo operativo, fuerte poder de negociación o velocidades de conversión y cancelación muy distintas. Pero quebrarla por descuido no es una estrategia: es un descalce que tarde o temprano se paga con refinanciamiento, venta de activos o cesación de pagos.</p>
            <table class="data-table">
              <thead>
                <tr><th>Dimensión</th><th>Estrategia conservadora</th><th>Estrategia agresiva</th></tr>
              </thead>
              <tbody>
                <tr><td>Fondo de maniobra</td><td>Alto</td><td>Nulo o negativo</td></tr>
                <tr><td>Prioridad</td><td>Liquidez</td><td>Rentabilidad</td></tr>
                <tr><td>Rentabilidad esperada</td><td>Menor</td><td>Mayor</td></tr>
                <tr><td>Capital propio</td><td>Alta proporción</td><td>Baja proporción</td></tr>
                <tr><td>Riesgo financiero</td><td>Bajo</td><td>Alto</td></tr>
              </tbody>
            </table>
          `,
          keyIdea: "El financiamiento natural ayuda, pero no es un colchón ilimitado: el margen de seguridad sigue siendo necesario.",
          pitfall: "Tomar el saldo de proveedores como si fuera capital permanente y financiar con él activos fijos.",
          source: "Sbdar, pp. 69 y sigs.; Macario, artículo citado."
        },
        {
          id: "inflacion",
          label: "08 / 08",
          kicker: "Contexto",
          title: "Inflación, amortizaciones y caja",
          lead: "La inflación distorsiona las cifras y castiga la posición monetaria. Las amortizaciones, en cambio, no son salida de caja: son una asignación de costo.",
          html: `
            <p>La inflación erosiona el poder adquisitivo de la moneda y complica las decisiones financieras porque altera el valor tiempo del dinero. Su magnitud es incierta; impacta en los ingresos, en los activos y en la confianza de los actores; afecta las decisiones de financiamiento y de distribución de utilidades. En un contexto inflacionario, el capital de trabajo medido en pesos puede crecer sin que crezca en términos reales.</p>
            <p>La posición monetaria importa. El capital monetario, entendido como la diferencia entre activos y pasivos monetarios, muestra cuánto gana o pierde la empresa con la inflación. Quien mantiene activos monetarios, como caja o créditos en pesos, pierde poder adquisitivo. Quien mantiene pasivos monetarios, como deudas en pesos, se beneficia si la inflación supera la tasa pactada, aunque asume riesgo de renovación. Las coberturas, los precios y los plazos son parte de la gestión del capital de trabajo, no un tema separado.</p>
            <p>Las amortizaciones merecen una aclaración: son un costo no erogable y una forma de licuar el valor de los activos fijos. No son una salida de caja del período. Una pérdida económica no implica necesariamente un flujo de caja negativo, y las reservas patrimoniales no son recursos líquidos: son ganancias retenidas que ya se usaron para financiar otras inversiones. Confundir estas categorías lleva a decisiones equivocadas.</p>
            <p>El desafío inflacionario no se resuelve solo con una fórmula. Exige revisar precios, acortar plazos cuando sea posible, cubrir la posición monetaria y mantener un margen de seguridad. La empresa que gana en términos nominales puede estar perdiendo en términos reales; la que muestra pérdida contable puede estar generando caja. Hay que leer las dos dimensiones al mismo tiempo.</p>
          `,
          keyIdea: "En inflación, el capital de trabajo se defiende con precios, plazos y coberturas; no alcanza con mirar el saldo nominal.",
          pitfall: "Creer que las reservas del patrimonio son un colchón de caja o que una pérdida contable siempre significa falta de fondos.",
          source: "Macario, artículo citado; Sbdar, pp. 69 y sigs."
        }
      ]
    },

    formulaGroups: [
      { id: "concepto", label: "Concepto y medida" },
      { id: "ciclo", label: "Ciclo operativo y caja" },
      { id: "magnitud", label: "Magnitud y financiamiento" }
    ],

    formulas: [
      {
        id: "ctb",
        group: "concepto",
        name: "Capital de trabajo bruto",
        expression: "CTB = Activo corriente",
        variables: ["Activo corriente: disponibilidades, créditos, bienes de cambio y otros activos corrientes, según el criterio amplio o restringido"],
        measures: "La inversión bruta en activos circulantes; en el criterio restringido, solo los operativos.",
        reads: "Un CTB de $100 indica que la empresa tiene $100 inmovilizados en activos corrientes.",
        pitfall: "Incluir colocaciones financieras o activos corrientes no operativos sin aclarar el criterio.",
        theoryId: "concepto"
      },
      {
        id: "ctn",
        group: "concepto",
        name: "Capital de trabajo neto",
        expression: "CTN = Activo corriente − Pasivo corriente",
        variables: ["Activo corriente", "Pasivo corriente: deudas de corto plazo"],
        measures: "La parte del activo corriente que queda financiada con recursos de largo plazo o patrimonio; es la base del margen de seguridad.",
        reads: "Un CTN positivo indica que el pasivo corriente no alcanza a financiar todo el activo corriente.",
        pitfall: "Confundir CTN con fondo de maniobra cuando se usan criterios distintos de clasificación.",
        theoryId: "concepto"
      },
      {
        id: "rotacion",
        group: "ciclo",
        name: "Rotación",
        expression: "Rotación = [frac:Variable de flujo|Variable de stock]",
        variables: ["Variable de flujo: ventas, compras, cobranzas o costo de ventas", "Variable de stock: saldo promedio del rubro"],
        measures: "Cuántas veces se renueva un rubro en el período.",
        reads: "Una rotación de 6 veces por año indica que el stock se renueva seis veces en ese período.",
        pitfall: "Usar ventas para rotar inventarios o el stock de cierre en lugar del promedio.",
        theoryId: "ciclo-faz"
      },
      {
        id: "duracion",
        group: "ciclo",
        name: "Duración de la rotación",
        expression: "Duración = [frac:Días del período|Rotación]",
        variables: ["Días del período: 365, 180, 90 o 30", "Rotación del rubro"],
        measures: "Días promedio que tarda el recambio completo del valor inmovilizado.",
        reads: "Una rotación de 6 veces por año equivale a unos 61 días.",
        pitfall: "Usar 365 días para un período trimestral o mensual.",
        theoryId: "ciclo-faz"
      },
      {
        id: "ciclo-caja",
        group: "ciclo",
        name: "Ciclo de caja",
        expression: "Ciclo de caja = Ciclo operativo − Plazo de pago a proveedores",
        variables: ["Ciclo operativo: días desde la inmovilización hasta el cobro", "Plazo de pago a proveedores: días de financiamiento comercial"],
        measures: "Los días que la empresa debe financiar entre el pago a proveedores y el cobro de las ventas.",
        reads: "Si el ciclo operativo es 60 días y los proveedores financian 30, el ciclo de caja es 30 días.",
        pitfall: "Restar el plazo de pago sin verificar que las compras y las ventas sean comparables.",
        theoryId: "ciclo-faz"
      },
      {
        id: "ct-requerido",
        group: "magnitud",
        name: "Capital de trabajo requerido",
        expression: "CT requerido = Disponibilidades mínimas + Bienes de cambio + Créditos por ventas − Financiamiento de proveedores",
        variables: ["Disponibilidades mínimas: saldo de caja objetivo", "Bienes de cambio: inventario necesario", "Créditos por ventas: inversión en cuentas a cobrar", "Financiamiento de proveedores: compras financiadas"],
        measures: "La inversión neta que la operación exige para un nivel de actividad y plazos dados.",
        reads: "Si el resultado es positivo, la empresa necesita financiar ese monto; si es negativo, la operación libera fondos.",
        pitfall: "Olvidar el costo del financiamiento y los impuestos al estimar la necesidad.",
        theoryId: "factores"
      }
    ],

    tools: [
      {
        id: "componentes-ct",
        group: "concepto",
        name: "Mapa de componentes del capital de trabajo",
        description: "Separa los componentes por su efecto en caja y por su función en el ciclo.",
        points: [
          "Erogables: mercaderías, materias primas, salarios y gastos que exigen salida de fondos.",
          "No erogables: amortizaciones y previsiones, costos ya erogados o estimados.",
          "Añadidos: impuestos, cargas financieras y utilidad.",
          "Separá lo operativo de lo no operativo antes de sumar.",
          "Pasá cada componente a días de ciclo para compararlo con los plazos de financiamiento."
        ],
        source: "Messuti, Cap. V; Sbdar, pp. 69 y sigs."
      },
      {
        id: "matriz-estrategias",
        group: "magnitud",
        name: "Matriz de estrategias de capital de trabajo",
        description: "Compara una política conservadora con una agresiva en las dimensiones que importan.",
        points: [
          "Conservadora: alto fondo de maniobra, prioridad a la liquidez, menor rentabilidad esperada y bajo riesgo financiero.",
          "Agresiva: fondo de maniobra nulo o negativo, prioridad a la rentabilidad y mayor riesgo financiero.",
          "Moderada: fondo de maniobra positivo pero acotado, con revisión frecuente del ciclo.",
          "Revisá el riesgo operativo antes de elegir: ventas volátiles toleran menos agresividad.",
          "Medí el efecto de cada política sobre la rentabilidad y sobre la caja disponible."
        ],
        source: "Sbdar, pp. 69 y sigs.; Macario, artículo citado."
      }
    ],

    practice: {
      tp: "TP N°6 y TP N°7",
      title: "Del ciclo operativo a la magnitud del capital de trabajo",
      description: "Primero se mide cuánto dura el ciclo; después, cuánto capital exige y cómo se financia. Se usan los datos del TP N°6 y la planilla del TP N°7. Los cálculos del ejercicio guiado son propios y usan supuestos simplificadores.",
      excel: "../Practica/2026 - TP N°7 Magnitud del capital de trabajo requerido.xlsx",
      guide: "../Practica/2026 - Guía de Trabajos Prácticos.pdf",
      objectives: [
        "Calcular rotaciones, duraciones y ciclo de caja.",
        "Distinguir capital de trabajo bruto, neto y necesidad de financiamiento.",
        "Estimar el efecto de cambios en volumen y plazos.",
        "Evaluar la conveniencia de una política de crédito más larga."
      ],
      guided: {
        title: "Ejercicio guiado · TP N°7.1, empresa ZZ",
        intro: "Usamos los datos del TP N°7.1 con supuestos simplificadores: costo de ventas igual al 70% de las ventas, compras iguales al costo de ventas, rotación de stock de 6 veces por año y plazos de 30 y 45 días. La planilla del TP permite incorporar el detalle impositivo, los sellados y el momento de las erogaciones. Los importes están redondeados; los totales pueden diferir en una unidad por redondeo.",
        steps: [
          {
            title: "Reconstruí el resultado",
            prompt: "Con 250.000 unidades a $25, margen bruto sobre ventas del 30% y costos fijos de $1.200.000, armá el resultado antes y después de impuestos.",
            hint: "Ventas = 250.000 × 25. Costo de ventas = 70% de las ventas. Los costos fijos totales incluyen $200.000 no erogables.",
            answer: "Ventas 6.250.000; costo de ventas 4.375.000; margen bruto 1.875.000; costos fijos 1.200.000; resultado operativo 675.000; impuesto 35% = 236.250; resultado neto 438.750."
          },
          {
            title: "Dimensioná el capital de trabajo",
            prompt: "Calculá disponibilidades mínimas, créditos por ventas, bienes de cambio y financiamiento de proveedores. Luego obtené el capital de trabajo bruto y el neto.",
            hint: "Créditos = ventas × 30 sobre 365. Stock = costo de ventas sobre 6. Proveedores = compras × 45 sobre 365.",
            answer: "Disponibilidades 5.000; créditos 513.698,63; bienes de cambio 729.166,67; capital de trabajo bruto 1.247.865,30. Proveedores 539.383,56; capital de trabajo neto 708.481,74."
          },
          {
            title: "Calculá la necesidad y el costo",
            prompt: "Si los propietarios aportan $10.000, ¿cuánto financiamiento externo se necesita? Estimá el costo anual al 15% real y la generación de fondos después de ese costo.",
            hint: "Necesidad = CTN − aporte propio. Costo = necesidad × 15% real. Para la generación, sumá las amortizaciones al resultado después del costo financiero.",
            answer: "Necesidad = 708.481,74 − 10.000 = 698.481,74. Costo anual = 104.772,26. Después del impuesto, el costo neto es 68.101,97. Resultado después del costo financiero: (675.000 − 104.772,26) × 0,65 = 370.648,03. Generación de fondos = 370.648,03 + 200.000 de amortizaciones = 570.648,03. La generación provisoria, antes del costo financiero, sería 438.750 + 200.000 = 638.750; la diferencia con la definitiva es el costo financiero neto de impuesto. Es una aproximación: la planilla del TP permite tratar el IVA, los sellados y el momento de las erogaciones."
          },
          {
            title: "Probá el escenario de crecimiento",
            prompt: "Suponiendo que las ventas suben 10%, el plazo de créditos pasa a 45 días y los proveedores mantienen 45 días, calculá el nuevo capital de trabajo y la necesidad adicional. Los costos fijos no cambian.",
            hint: "Ventas = 6.875.000; costo = 70%; créditos a 45 días; stock = costo sobre 6; proveedores = compras × 45 sobre 365.",
            answer: "Ventas 6.875.000; costo 4.812.500; margen bruto 2.062.500; resultado operativo 862.500. Créditos 847.602,74; stock 802.083,33; capital de trabajo bruto 1.654.686,07; proveedores 593.321,92; capital de trabajo neto 1.061.364,15; necesidad 1.051.364,15. El aumento es 352.882,41, un 50,5% más. El crecimiento consume caja: si no se financia, la empresa puede vender más y quedarse sin liquidez."
          }
        ]
      },
      exercises: [
        { code: "6.1", title: "WORST S.A.", focus: "Ciclo operativo y ciclo de caja de una empresa comercial.", href: "../Practica/2026 - TP N°6 Determinación del Ciclo Operativo.xlsx" },
        { code: "6.2", title: "PATAGONIA S.A.", focus: "Ciclo operativo, actividad y factores de mercado.", href: "../Practica/2026 - TP N°6 Determinación del Ciclo Operativo.xlsx" },
        { code: "7.1", title: "Empresa ZZ", focus: "Capital de trabajo requerido, necesidad de financiamiento y sensibilidad.", href: "../Practica/2026 - TP N°7 Magnitud del capital de trabajo requerido.xlsx" },
        { code: "7.2", title: "Proyecto de inversión", focus: "Capital de trabajo necesario para distintas hipótesis de venta y financiación.", href: "../Practica/2026 - TP N°7 Magnitud del capital de trabajo requerido.xlsx" }
      ],
      tips: [
        "No mezcles ventas con costo al rotar stock: el inventario está valuado a costo.",
        "Pasá todos los plazos a días y usá el mismo período para ventas, compras y saldos.",
        "Separá la necesidad operativa del costo financiero y del impuesto: son capas distintas del mismo cálculo."
      ]
    },

    quiz: {
      questions: [
        {
          q: "¿Qué diferencia al capital de trabajo bruto del neto?",
          options: [
            "El bruto incluye activos fijos; el neto no.",
            "El bruto es el activo corriente; el neto resta el pasivo corriente.",
            "El neto incluye la deuda de largo plazo.",
            "Son dos nombres para la misma cosa."
          ],
          correct: 1,
          explanation: "El capital de trabajo bruto es el activo corriente afectado a la operación. El neto resta el pasivo corriente y muestra la parte del activo corriente que queda financiada con fondos de largo plazo o patrimonio."
        },
        {
          q: "¿Cuál de estos componentes es no erogable?",
          options: [
            "Compra de mercaderías.",
            "Pago de salarios.",
            "Amortización de bienes de uso.",
            "Pago de impuestos."
          ],
          correct: 2,
          explanation: "La amortización es la asignación contable de un costo ya erogado al comprar el activo. No genera una salida de caja en el período."
        },
        {
          q: "Una empresa vende más, pero otorga un plazo de crédito más largo. ¿Qué efecto probable tiene sobre el capital de trabajo?",
          options: [
            "Lo reduce, porque vende más.",
            "Lo aumenta, porque crecen los créditos por ventas.",
            "No lo afecta.",
            "Lo elimina."
          ],
          correct: 1,
          explanation: "Más ventas a crédito aumentan las cuentas a cobrar y el tiempo que el dinero queda inmovilizado. El capital de trabajo necesario sube, aunque la empresa venda más."
        },
        {
          q: "¿Qué significa un fondo de maniobra negativo?",
          options: [
            "Que el activo corriente supera al pasivo corriente.",
            "Que el pasivo corriente financia parte del activo no corriente.",
            "Que la empresa no tiene deudas.",
            "Que la empresa tiene exceso de liquidez."
          ],
          correct: 1,
          explanation: "Si el pasivo corriente es mayor que el activo corriente, el fondo de maniobra es negativo. Eso implica que parte de los activos de largo plazo se financia con obligaciones de corto plazo: una situación agresiva y de mayor riesgo."
        },
        {
          q: "¿Cómo afecta la inflación a quien mantiene activos monetarios?",
          options: [
            "Aumenta su poder adquisitivo.",
            "No tiene efecto.",
            "Erosiona su poder adquisitivo.",
            "Solo afecta a las deudas."
          ],
          correct: 2,
          explanation: "Los activos monetarios, como la caja o los créditos en pesos, pierden poder adquisitivo cuando los precios suben. Los pasivos monetarios tienen el efecto contrario, aunque su renovación no está garantizada."
        },
        {
          q: "¿Por qué la amortización no es una salida de caja del período?",
          options: [
            "Porque la paga el proveedor.",
            "Porque es la asignación de un costo ya erogado al comprar el activo.",
            "Porque no afecta al resultado.",
            "Porque se paga con utilidades."
          ],
          correct: 1,
          explanation: "La compra del activo fue la erogación. La amortización reparte ese costo a lo largo de su vida útil, pero no vuelve a sacar dinero de la caja."
        }
      ],
      open: [
        "¿Por qué crecer puede provocar insuficiencia de capital de trabajo?",
        "¿Cómo recompondrías el capital de trabajo de una empresa que paga tarde a proveedores y pierde descuentos?"
      ]
    },

    review: {
      summary: [
        "El capital de trabajo es la inversión en activos circulantes que sostiene el ciclo operativo. Se mide en bruto o en neto.",
        "Rentabilidad, liquidez y riesgo operativo compiten: más capital de trabajo compra tranquilidad, pero inmoviliza fondos.",
        "Los componentes erogables consumen caja; los no erogables, como las amortizaciones, no son salida de caja del período; los añadidos integran impuestos, cargas financieras y utilidad.",
        "La insuficiencia y el exceso tienen causas y efectos distintos. Recomponer exige diagnosticar el origen antes de recortar o invertir.",
        "El financiamiento natural ayuda, pero no reemplaza el margen de seguridad. La regla del equilibrio financiero mínimo sigue siendo la brújula."
      ],
      pitfalls: [
        "Confundir utilidad con caja disponible.",
        "Financiar activos fijos con pasivos corrientes.",
        "Proyectar el capital de trabajo como un porcentaje fijo de ventas.",
        "Creer que las reservas patrimoniales son un colchón de liquidez."
      ],
      flashcards: [
        { front: "Capital de trabajo bruto", back: "Activo corriente afectado a la operación. Mide la inversión total en el ciclo." },
        { front: "Capital de trabajo neto", back: "Activo corriente − pasivo corriente. Mide la parte del activo corriente que queda financiada con fondos de largo plazo o patrimonio." },
        { front: "Erogable", back: "Componente que exige una salida de fondos: mercaderías, salarios, gastos." },
        { front: "No erogable", back: "Costo sin salida de caja en el período: amortizaciones y previsiones." },
        { front: "Ciclo operativo", back: "Tiempo desde que se invierte el dinero hasta que se libera al cobrar la venta." },
        { front: "Ciclo de caja", back: "Ciclo operativo menos el plazo de pago a proveedores. Son los días que la empresa debe financiar." },
        { front: "Fondo de maniobra", back: "Activo corriente − pasivo corriente. Es el margen de seguridad del corto plazo." },
        { front: "Capital de trabajo requerido", back: "Disponibilidades mínimas + bienes de cambio + créditos por ventas − financiamiento de proveedores." }
      ],
      plan: [
        { day: "Día 1", title: "Leer la teoría", detail: "Recorré las ocho secciones y anotá las diferencias entre bruto, neto y requerido." },
        { day: "Día 2", title: "Reescribir el formulario", detail: "Copiá las seis fórmulas y explicá en voz alta qué mide cada una." },
        { day: "Día 3", title: "TP N°6 · ciclo", detail: "Calculá rotaciones, duraciones y ciclo de caja de WORST y PATAGONIA." },
        { day: "Día 4", title: "TP N°7 · magnitud", detail: "Resolvé la empresa ZZ y compará el capital de trabajo bruto con el neto." },
        { day: "Día 5", title: "Sensibilidad", detail: "Repetí el escenario de +10% de ventas y +15 días de crédito." },
        { day: "Día 6", title: "Autoevaluación", detail: "Hacé el quiz y repasá las flashcards que fallaste." },
        { day: "Día 7", title: "Explicar de memoria", detail: "Contale a alguien por qué crecer puede dejar a una empresa sin caja." }
      ],
      session: [
        { time: "25′", title: "Teoría", detail: "Capital de trabajo bruto y neto, componentes y ciclo." },
        { time: "20′", title: "Formulario", detail: "CTB, CTN, rotación, duración, ciclo de caja y capital requerido." },
        { time: "30′", title: "Práctica", detail: "TP N°7.1 y escenario de crecimiento." },
        { time: "15′", title: "Cierre", detail: "Quiz, flashcards y pregunta de salida." }
      ],
      exit: "¿Por qué una empresa puede crecer, vender más y quedarse sin caja?"
    },

    glossary: [
      { term: "Capital de trabajo bruto", definition: "Activo corriente afectado a la operación. Mide la inversión total inmovilizada en el ciclo." },
      { term: "Capital de trabajo neto", definition: "Activo corriente menos pasivo corriente. Mide la parte del activo corriente que queda financiada con fondos de largo plazo o patrimonio." },
      { term: "Ciclo operativo", definition: "Tiempo que transcurre desde que se invierte el dinero hasta que se libera al cobrar la venta." },
      { term: "Ciclo de caja", definition: "Ciclo operativo menos el plazo de pago a proveedores. Son los días que la empresa debe financiar." },
      { term: "Financiamiento natural", definition: "Pasivos que se generan y renuevan con la operación: proveedores, sueldos, cargas sociales e impuestos." },
      { term: "Margen de seguridad", definition: "Exceso de activo corriente sobre pasivo corriente. Cubre demoras y cambios en el ciclo." }
    ],

    railQuote: {
      text: "El capital de trabajo no es la caja que se ve: es el dinero que la operación necesita tener inmovilizado para que el ciclo no se corte.",
      source: "Síntesis de la clase 06"
    },

    sources: [
      {
        type: "material",
        typeLabel: "Material de clase",
        citation: "2026 - Cap. 4 - Capital de trabajo - Clase 13 04 2026.pdf",
        detail: "Clase 06 · Capítulo 4",
        priority: "Núcleo",
        contributes: "Estructura de la clase, componentes, ciclo operativo y desequilibrios.",
        href: "../Clases 2026/2026 - Cap. 4 - Capital de trabajo - Clase 13 04 2026.pdf",
        available: true
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Sbdar, M.: Diagnóstico financiero. Análisis y planificación. Temas, 2006. Págs. 69 y sigs.",
        detail: "Clase 06 · Capítulo 4",
        priority: "Núcleo",
        contributes: "Capital de trabajo, diagnóstico y planificación.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Messuti, D.: Ensayo sobre administración y análisis financiero. Contabilidad Moderna, 1977. Cap. V.",
        detail: "Clase 06 · Capítulo 4",
        priority: "Núcleo",
        contributes: "Enfoque clásico de los componentes y la faz financiera.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Mondino, D. y Pendás, E.: Finanzas para empresas competitivas. Granica, 2007. Cap. 4.",
        detail: "Clase 06 · Capítulo 4",
        priority: "Ampliación",
        contributes: "Gestión del capital de trabajo y criterios de decisión.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Macario, A.: El financiamiento del capital de trabajo en condiciones de alta inflación e incertidumbre. Rev. Administración de Empresas, Tomo XVI.",
        detail: "Clase 06 · Capítulo 4",
        priority: "Contexto",
        contributes: "Inflación, incertidumbre y decisiones de financiamiento.",
        available: false
      },
      {
        type: "practice",
        typeLabel: "Práctica",
        citation: "TP N°6: Determinación del ciclo operativo",
        detail: "Práctica de la clase 06",
        priority: "Núcleo",
        contributes: "Rotaciones, duraciones y ciclo de caja.",
        href: "../Practica/2026 - TP N°6 Determinación del Ciclo Operativo.xlsx",
        available: true
      },
      {
        type: "practice",
        typeLabel: "Práctica",
        citation: "TP N°7: Magnitud del capital de trabajo",
        detail: "Práctica de la clase 06",
        priority: "Núcleo",
        contributes: "Capital de trabajo requerido, necesidad de financiamiento y sensibilidad.",
        href: "../Practica/2026 - TP N°7 Magnitud del capital de trabajo requerido.xlsx",
        available: true
      }
    ]
  };
})();
