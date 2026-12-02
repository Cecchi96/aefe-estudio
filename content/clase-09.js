(() => {
  window.AEFE_CLASS_CONTENT = window.AEFE_CLASS_CONTENT || {};

  window.AEFE_CLASS_CONTENT["09"] = {
    hero: {
      eyebrow: "CLASE 09 · CAPÍTULO 7",
      title: "Punto de equilibrio",
      question: "¿Cuál es el nivel mínimo de ventas que cubre los costos y a partir de qué punto la empresa gana?",
      lead: "El punto de equilibrio separa la operación en costos fijos y variables y responde una pregunta simple: cuánto hay que vender para no perder. Después distingue el equilibrio económico del financiero y muestra cuánto margen tiene la empresa antes de caer en zona de pérdida.",
      meta: ["A confirmar", "≈ 30 min de lectura", "7 fuentes"]
    },

    theory: {
      intro: "El punto de equilibrio es una herramienta de análisis marginal: mira cómo cambia el resultado cuando cambia el volumen. No es una proyección de ventas ni un presupuesto. Es una frontera que permite comparar estructuras de costos, medir el colchón de seguridad y entender por qué dos empresas con las mismas ventas pueden ganar muy distinto.",
      sections: [
        {
          id: "concepto",
          label: "01 / 08",
          kicker: "Concepto",
          title: "La pregunta mínima: ¿cuánto hay que vender para no perder?",
          lead: "El punto de equilibrio es el nivel de actividad en el que los ingresos igualan a los costos totales. Por debajo se pierde; por encima se gana. Es una frontera, no un objetivo.",
          html: `
            <p>En sentido económico, el punto de equilibrio iguala los ingresos de la empresa con sus costos totales de operación. Los ingresos son la cantidad vendida por el precio de venta promedio; los costos totales se separan en variables y fijos. En ese nivel, el resultado operativo es cero: la empresa cubre todo, pero no gana. Por eso el punto de equilibrio se lee como un umbral, no como una meta.</p>
            <p>La representación gráfica es lineal. Los costos fijos son una línea horizontal; los costos totales arrancan en ese nivel y suben con el costo variable unitario; las ventas arrancan en cero y suben con el precio. La intersección de ventas y costos totales es el punto de equilibrio. A la izquierda se pierde; a la derecha se gana. La distancia vertical entre ventas y costos totales es el resultado.</p>
            <p>Ejemplo de la cátedra: ventas de $100, costos variables de $50, contribución marginal de $50, costos fijos de $20 y resultado neto de $30. El punto de equilibrio en pesos es $20 sobre 0,50 = $40. Con un precio de $2 y un costo variable de $1, el equilibrio son 20 unidades. La empresa vende 50: tiene 30 unidades de colchón antes de entrar en pérdida.</p>
          `,
          formula: {
            expression: "Ingresos totales = Costos variables + Costos fijos",
            legend: [
              ["Ingresos totales", "Cantidad vendida por precio de venta promedio"],
              ["Costos variables", "Los que cambian con el nivel de actividad"],
              ["Costos fijos", "Los que se mantienen dentro del rango de capacidad"]
            ]
          },
          chart: "break-even",
          keyIdea: "El punto de equilibrio es una frontera: no dice cuánto se gana, dice desde dónde se empieza a ganar.",
          pitfall: "Tratarlo como un presupuesto de ventas o como una meta de gestión, en lugar de un umbral de análisis.",
          source: "Presentación Clase 09, Cap. 7; Mondino y Pendás, Cap. 2."
        },
        {
          id: "costos",
          label: "02 / 08",
          kicker: "Clasificación",
          title: "Costos fijos, variables y los grises del medio",
          lead: "La fórmula del equilibrio necesita dos bloques: costos que no cambian con el volumen y costos que sí. La realidad rara vez es tan limpia: hay costos semifijos y semivariables.",
          html: `
            <p>Los <strong>costos fijos</strong> se mantienen constantes ante cambios en el nivel de actividad dentro de un rango de capacidad. Son ejemplos el alquiler, la supervisión, los seguros y las amortizaciones. Los <strong>costos variables</strong> cambian en función del nivel de actividad: materias primas, envases, comisiones de venta, parte del consumo de energía. El costo variable unitario se supone constante; el costo variable total crece con las unidades.</p>
            <p>Los <strong>semifijos</strong> se mantienen constantes mientras la actividad no cruza cierto umbral, pero saltan cuando eso ocurre: un supervisor adicional, un segundo turno, un nuevo depósito. Los <strong>semivariables</strong> tienen un componente fijo y otro variable: la energía eléctrica con cargo fijo más consumo, o un vendedor con sueldo base más comisión. Ignorar esos grises distorsiona el punto de equilibrio.</p>
            <p>La clasificación depende del horizonte y del rango de actividad. Un costo puede ser fijo en el corto plazo y variable en el largo, cuando la empresa puede ajustar la capacidad. Además, el punto de equilibrio calculado con los costos fijos actuales deja de valer si las ventas proyectadas superan la capacidad instalada: en ese punto aparecen nuevos costos fijos y la estructura cambia.</p>
            <table class="data-table">
              <thead>
                <tr><th>Tipo</th><th>Comportamiento</th><th>Ejemplos</th><th>Tratamiento</th></tr>
              </thead>
              <tbody>
                <tr><td>Fijo</td><td>Constante dentro del rango</td><td>Alquiler, seguros, amortizaciones</td><td>CFT</td></tr>
                <tr><td>Variable</td><td>Proporcional a la actividad</td><td>Materias primas, envases, comisiones</td><td>cvu</td></tr>
                <tr><td>Semifijo</td><td>Fijo por tramos; salta al cambiar la capacidad</td><td>Supervisor adicional, segundo turno</td><td>CFT por tramos</td></tr>
                <tr><td>Semivariable</td><td>Componente fijo más componente variable</td><td>Energía, sueldo más comisión</td><td>Separar las dos partes</td></tr>
              </tbody>
            </table>
          `,
          keyIdea: "Un costo no es fijo o variable en abstracto: lo es para un horizonte y un rango de actividad.",
          pitfall: "Sumar todos los costos en dos columnas sin revisar si hay escalones de capacidad o componentes mixtos.",
          source: "Presentación Clase 09, Cap. 7; Sallenave, Cap. 5 (anexo)."
        },
        {
          id: "contribucion",
          label: "03 / 08",
          kicker: "Motor",
          title: "Contribución marginal: lo que cada venta aporta",
          lead: "Cada unidad vendida deja un excedente después de cubrir su costo variable. Ese excedente es la contribución marginal: primero paga los costos fijos y, cuando los cubre, se convierte en resultado.",
          html: `
            <p>La contribución marginal unitaria es el precio de venta menos el costo variable unitario. La contribución marginal total es la diferencia entre ventas y costos variables totales. Expresada sobre ventas, da la contribución marginal porcentual, que indica cuántos centavos de cada peso vendido quedan para cubrir los costos fijos y generar resultado.</p>
            <p>En el punto de equilibrio, la contribución marginal total iguala a los costos fijos. De ahí sale la fórmula en unidades: se divide el costo fijo total por la contribución marginal unitaria. Si el precio es $2, el costo variable es $1 y los costos fijos son $20, cada unidad aporta $1; hacen falta 20 unidades para cubrir los $20 fijos. La unidad 21 empieza a generar resultado.</p>
            <p>No es lo mismo contribución marginal que margen bruto. El margen bruto suele restar solo el costo de las mercaderías vendidas; la contribución marginal resta todos los costos variables, incluidos los de comercialización, fletes o comisiones. Usar el margen bruto en la fórmula del equilibrio sobreestima la contribución y subestima el volumen necesario.</p>
            <p>Con varios productos, la contribución marginal porcentual es un promedio ponderado por la composición de las ventas. Si esa composición cambia, cambia la contribución y cambia el punto de equilibrio. Por eso el modelo exige suponer un mix constante, o recalcularlo para cada escenario.</p>
          `,
          formula: {
            expression: "q = [frac:CFT|pv − cvu]",
            legend: [
              ["q", "Cantidad vendida en el punto de equilibrio"],
              ["CFT", "Costos fijos totales"],
              ["pv", "Precio de venta unitario"],
              ["cvu", "Costo variable unitario"]
            ]
          },
          keyIdea: "El punto de equilibrio se alcanza cuando la contribución marginal total iguala a los costos fijos.",
          pitfall: "Usar el margen bruto en lugar de la contribución marginal y omitir costos variables de comercialización.",
          source: "Presentación Clase 09, Cap. 7; López Dumrauf, Cap. 16."
        },
        {
          id: "economico",
          label: "04 / 08",
          kicker: "Cálculo",
          title: "Punto de equilibrio económico: unidades y pesos",
          lead: "Con la contribución marginal se llega a las dos versiones de la fórmula: en unidades, para un producto; en pesos, para un negocio con varios productos o para leer ventas.",
          html: `
            <p>La fórmula en unidades divide los costos fijos totales por la contribución marginal unitaria. La fórmula en pesos divide los costos fijos totales por la contribución marginal porcentual, expresada como decimal. Las dos llegan al mismo punto si se trabaja con un solo producto y con los mismos datos: 20 unidades a $2 son $40 de ventas.</p>
            <p>La versión en unidades es útil para decidir cuántas unidades producir o vender. La versión en pesos es útil cuando hay varios productos con márgenes distintos, porque no se pueden sumar unidades de productos diferentes. En ese caso, el punto de equilibrio se calcula en moneda y se interpreta como el nivel de ventas totales que cubre la estructura, con el mix actual.</p>
            <table class="data-table">
              <thead>
                <tr><th>Concepto</th><th class="num">Situación actual</th><th class="num">Punto de equilibrio</th></tr>
              </thead>
              <tbody>
                <tr><td>Ventas</td><td class="num">100</td><td class="num">40</td></tr>
                <tr><td>Costos variables</td><td class="num">50</td><td class="num">20</td></tr>
                <tr><td>Contribución marginal</td><td class="num">50</td><td class="num">20</td></tr>
                <tr><td>Costos fijos</td><td class="num">20</td><td class="num">20</td></tr>
                <tr class="is-total"><td>Resultado</td><td class="num">30</td><td class="num">0</td></tr>
              </tbody>
            </table>
            <p>El punto de equilibrio no dice que la empresa deba vender $40. Dice que, con esa estructura de precios y costos, por debajo de $40 pierde y por encima gana. La distancia entre las ventas actuales y ese umbral es el margen de seguridad, que se analiza más adelante.</p>
          `,
          formula: {
            expression: "V = [frac:CFT|CM %]",
            legend: [
              ["V", "Ventas en el punto de equilibrio"],
              ["CFT", "Costos fijos totales"],
              ["CM %", "Contribución marginal sobre ventas, expresada como decimal"]
            ]
          },
          keyIdea: "El punto de equilibrio en unidades sirve para un producto; el punto de equilibrio en pesos sirve para varios o para comparar con el estado de resultados.",
          pitfall: "Mezclar unidades y pesos en la misma fórmula, o usar el margen neto como si fuera la contribución marginal porcentual.",
          source: "Presentación Clase 09, Cap. 7; Goxens y Gay, Cap. 10."
        },
        {
          id: "financiero",
          label: "05 / 08",
          kicker: "Caja",
          title: "Punto de equilibrio financiero: cubrir las salidas de caja",
          lead: "El equilibrio económico incluye costos que no salen de la caja, como las amortizaciones. El financiero los excluye: mide el nivel de ventas que cubre solo los costos erogables. Es el punto de cierre.",
          html: `
            <p>Las amortizaciones y depreciaciones de bienes de uso reducen el resultado contable, pero no implican una salida de efectivo del período. Para saber cuánto hay que vender para cubrir los pagos operativos, se excluyen esos costos no erogables de los costos fijos. El resultado es el costo fijo erogable, que se usa en la misma fórmula de contribución marginal.</p>
            <p>Con el ejemplo de la cátedra, si de los $20 de costos fijos $5 son amortizaciones, quedan $15 erogables. El punto de equilibrio financiero es 15 unidades y $30 de ventas. La empresa cubre sus pagos operativos con menos ventas que las necesarias para el equilibrio económico, porque no está reponiendo el desgaste de sus activos fijos.</p>
            <p>Entre el punto de equilibrio financiero y el económico, la empresa cubre la caja pero no la reposición de su capacidad instalada. Puede operar en el corto plazo, pero está consumiendo capital. Por debajo del punto financiero no puede afrontar los pagos operativos; por eso se lo llama punto de cierre. Cuanto mayor es la inversión en activos fijos y, por lo tanto, la amortización, mayor es la distancia entre ambos puntos. Si no hubiera costos no erogables, ambos coincidirían.</p>
            <p>Es un punto de cierre operativo, no una medida completa de solvencia. No incluye el servicio de la deuda, los impuestos ni las inversiones de reposición que se financian con otros flujos. Para evaluar si la empresa puede pagar todas sus obligaciones hay que mirar el presupuesto de caja, no solo el punto de equilibrio financiero.</p>
          `,
          formula: {
            expression: "q_fin = [frac:CFErog|pv − cvu]",
            legend: [
              ["q_fin", "Unidades del punto de equilibrio financiero"],
              ["CFErog", "Costos fijos erogables, sin amortizaciones ni otros cargos no erogables"],
              ["pv", "Precio de venta unitario"],
              ["cvu", "Costo variable unitario"]
            ]
          },
          keyIdea: "El punto de equilibrio financiero es más bajo que el económico porque las amortizaciones no se pagan todos los meses; la diferencia es el colchón que financia la reposición de activos.",
          pitfall: "Creer que una empresa que supera el punto de cierre ya es rentable o puede reponer su capacidad instalada.",
          source: "Presentación Clase 09, Cap. 7; Mondino y Pendás, Cap. 2."
        },
        {
          id: "supuestos",
          label: "06 / 08",
          kicker: "Límites",
          title: "Supuestos y límites: cuándo el cálculo deja de servir",
          lead: "El punto de equilibrio es una foto lineal de un mundo que rara vez es lineal. Sirve si se explicitan sus supuestos y se lo usa dentro del rango para el que fue construido.",
          html: `
            <p>El modelo supone que los precios de venta permanecen constantes, que la composición de las ventas se mantiene cuando hay varios productos, que los costos fijos son constantes dentro de la capacidad instalada, que los costos variables unitarios no cambian y que la eficiencia de los factores productivos se mantiene. Con esos supuestos, las funciones son lineales y el punto de equilibrio es único.</p>
            <p>Si los precios cambian por inflación o por descuentos, el punto de equilibrio se mueve. Si cambia el mix de productos, cambia la contribución marginal porcentual. Si la actividad supera la capacidad instalada, aparecen costos fijos por tramos. Si la eficiencia cae, sube el costo variable unitario. El cálculo original deja de representar la realidad y hay que rehacerlo con los nuevos parámetros.</p>
            <p>Cuando se comercializan varios productos con márgenes distintos, solo tiene sentido calcular el equilibrio en unidades monetarias. El resultado es un umbral de ventas totales, no una meta por producto. También hay que recordar que, en el modelo simplificado, el impuesto a las ganancias no modifica el punto de equilibrio: si el resultado operativo es cero, no hay base imponible. El impuesto aparece sobre las ganancias que se generan por encima del equilibrio, no en el punto mismo.</p>
            <p>El modelo tampoco reemplaza al presupuesto de caja ni incorpora automáticamente los costos financieros. Es una herramienta de análisis operativo. Para decidir si la empresa puede crecer, reponer activos o pagar deuda, hay que combinarlo con el flujo de fondos y con el análisis de rentabilidad.</p>
          `,
          keyIdea: "Un punto de equilibrio calculado fuera de sus supuestos es un número, no un diagnóstico.",
          pitfall: "Proyectar el punto de equilibrio con precios y costos actuales en un contexto inflacionario y compararlo con ventas nominales de varios meses.",
          source: "Presentación Clase 09, Cap. 7; Sbdar, pp. 111–123."
        },
        {
          id: "margen",
          label: "07 / 08",
          kicker: "Riesgo",
          title: "Margen de seguridad y sensibilidad",
          lead: "El margen de seguridad dice cuánto puede caer la venta antes de entrar en pérdida. La sensibilidad muestra qué variable golpea más ese colchón.",
          html: `
            <p>El margen de seguridad relaciona las ventas actuales con las ventas del punto de equilibrio. Se calcula como la diferencia entre ambas dividida por las ventas actuales. Si la empresa vende $100 y su punto de equilibrio es $40, el margen es 60%: podría perder más de la mitad de sus ventas antes de entrar en zona de pérdida. También se puede calcular en unidades: 30 unidades de colchón sobre 50 vendidas.</p>
            <p>La sensibilidad analiza qué pasa si cambia una variable. Una baja de precio reduce la contribución marginal unitaria y eleva el punto de equilibrio; un aumento del costo variable tiene un efecto parecido; un aumento de los costos fijos desplaza el umbral hacia arriba, pero no cambia la pendiente de la contribución. No todas las variables golpean con la misma fuerza.</p>
            <table class="data-table">
              <thead>
                <tr><th>Escenario</th><th class="num">PE unidades</th><th class="num">PE ventas</th><th class="num">Resultado</th><th class="num">Margen</th></tr>
              </thead>
              <tbody>
                <tr><td>Base</td><td class="num">20,0</td><td class="num">40,0</td><td class="num">30,0</td><td class="num">60,0%</td></tr>
                <tr><td>Precio −10%</td><td class="num">25,0</td><td class="num">45,0</td><td class="num">20,0</td><td class="num">50,0%</td></tr>
                <tr><td>Costo variable +10%</td><td class="num">22,2</td><td class="num">44,4</td><td class="num">25,0</td><td class="num">55,6%</td></tr>
                <tr><td>Costos fijos +20%</td><td class="num">24,0</td><td class="num">48,0</td><td class="num">26,0</td><td class="num">52,0%</td></tr>
              </tbody>
            </table>
            <p>En el ejemplo, una caída de 10% en el precio reduce la contribución unitaria de $1 a $0,80 y eleva el punto de equilibrio de 20 a 25 unidades. El resultado cae de $30 a $20. La misma caída porcentual en el precio tiene un efecto más que proporcional sobre el resultado. Esa es la información que el margen de seguridad y la sensibilidad aportan para decidir.</p>
          `,
          formula: {
            expression: "Margen de seguridad = [frac:V − V_pe|V]",
            legend: [
              ["V", "Ventas actuales o proyectadas"],
              ["V_pe", "Ventas en el punto de equilibrio"]
            ]
          },
          keyIdea: "El margen de seguridad traduce el punto de equilibrio en un colchón; la sensibilidad muestra cuán rápido se consume ese colchón.",
          pitfall: "Calcular el margen con ventas proyectadas y compararlo con un punto de equilibrio calculado con otra estructura de costos.",
          source: "Presentación Clase 09, Cap. 7; Mondino y Pendás, Cap. 2."
        },
        {
          id: "rentabilidad",
          label: "08 / 08",
          kicker: "Conexión",
          title: "PE, activos fijos, rentabilidad y apalancamiento",
          lead: "El punto de equilibrio no termina en el cálculo: explica por qué dos empresas con las mismas ventas ganan distinto, por qué la inversión en activos fijos pesa y por qué el apalancamiento operativo amplifica los resultados.",
          html: `
            <p>El punto de equilibrio se conecta con la rentabilidad a través del resultado operativo. Por encima del equilibrio, cada unidad adicional aporta su contribución marginal al resultado. Pero la rentabilidad también depende del capital invertido: una empresa puede tener un resultado alto y una rentabilidad baja si necesita muchos activos para operar. El punto de equilibrio ayuda a entender el volumen, no reemplaza el análisis de la inversión.</p>
            <p>La inversión en activos fijos cambia la estructura. Más automatización suele aumentar los costos fijos por amortización y mantenimiento, pero reducir los costos variables unitarios. El punto de equilibrio puede subir o bajar en unidades, según cómo se compensen el mayor costo fijo y la mayor contribución marginal; lo que cambia es la sensibilidad del resultado. Si la empresa logra volumen, la mayor contribución por unidad se traduce en más resultado; si no lo logra, la estructura fija la castiga. Esa es la contracara del apalancamiento operativo.</p>
            <table class="data-table">
              <thead>
                <tr><th>Concepto</th><th class="num">Empresa A</th><th class="num">Empresa B</th></tr>
              </thead>
              <tbody>
                <tr><td>Costos fijos</td><td class="num">100.000</td><td class="num">50.000</td></tr>
                <tr><td>Costo variable unitario</td><td class="num">80</td><td class="num">80</td></tr>
                <tr><td>Precio de venta</td><td class="num">120</td><td class="num">100</td></tr>
                <tr><td>Contribución marginal unitaria</td><td class="num">40</td><td class="num">20</td></tr>
                <tr><td>Punto de equilibrio</td><td class="num">2.500 u</td><td class="num">2.500 u</td></tr>
                <tr><td>Resultado con 1.000 u</td><td class="num">−60.000</td><td class="num">−30.000</td></tr>
                <tr class="is-total"><td>Resultado con 3.500 u</td><td class="num">40.000</td><td class="num">20.000</td></tr>
              </tbody>
            </table>
            <p>Las dos empresas del ejemplo de Mondino y Pendás tienen el mismo punto de equilibrio: 2.500 unidades. Sin embargo, la empresa A tiene una estructura más apalancada: pierde más cuando vende poco y gana más cuando vende mucho. La B es más conservadora. Ninguna es mejor en abstracto; depende del volumen esperado y de la tolerancia al riesgo.</p>
            <p>El grado de apalancamiento operativo mide esa sensibilidad. Se calcula como contribución marginal sobre resultado operativo. Cerca del punto de equilibrio, el resultado operativo se acerca a cero y el indicador se dispara: un pequeño cambio en ventas produce un cambio enorme en el resultado. La clase 10 desarrolla el tema, pero la conexión es directa: el punto de equilibrio es el punto donde el apalancamiento operativo se vuelve extremo.</p>
          `,
          formula: {
            expression: "GAO = [frac:Contribución marginal|Resultado operativo]",
            legend: [
              ["Contribución marginal", "Ventas menos costos variables"],
              ["Resultado operativo", "Contribución marginal menos costos fijos"]
            ]
          },
          keyIdea: "Dos empresas pueden tener el mismo punto de equilibrio y reaccionar muy distinto a un cambio de ventas: la diferencia está en la estructura de costos y en el apalancamiento.",
          pitfall: "Concluir que la empresa con menor punto de equilibrio es siempre la mejor, sin mirar el margen de contribución, el volumen esperado y el riesgo.",
          source: "Mondino y Pendás, Cap. 2; Sallenave, Cap. 5 (anexo); Sbdar, pp. 111–123."
        }
      ]
    },

    formulaGroups: [
      { id: "economico", label: "Punto de equilibrio económico" },
      { id: "financiero", label: "Punto de equilibrio financiero" },
      { id: "riesgo", label: "Margen y apalancamiento" }
    ],

    formulas: [
      {
        id: "q-economico",
        group: "economico",
        name: "Punto de equilibrio económico en unidades",
        expression: "q = [frac:CFT|pv − cvu]",
        variables: ["q: cantidad vendida en el punto de equilibrio", "CFT: costos fijos totales", "pv: precio de venta unitario", "cvu: costo variable unitario"],
        measures: "Las unidades mínimas que cubren todos los costos operativos.",
        reads: "Con CFT = $20, pv = $2 y cvu = $1, el equilibrio es 20 unidades.",
        pitfall: "Usar costos fijos erogables cuando se busca el equilibrio económico, o mezclar valores totales con unitarios.",
        theoryId: "economico"
      },
      {
        id: "v-economico",
        group: "economico",
        name: "Punto de equilibrio económico en pesos",
        expression: "V = [frac:CFT|CM %]",
        variables: ["V: ventas en el punto de equilibrio", "CFT: costos fijos totales", "CM %: contribución marginal sobre ventas, expresada como decimal"],
        measures: "El nivel de ventas que cubre todos los costos operativos.",
        reads: "Con CFT = $20 y CM % = 0,50, el equilibrio es $40 de ventas.",
        pitfall: "Usar el margen bruto en lugar de la contribución marginal, o dejar la CM % como porcentaje sin convertirla a decimal.",
        theoryId: "economico"
      },
      {
        id: "q-financiero",
        group: "financiero",
        name: "Punto de equilibrio financiero en unidades",
        expression: "q_fin = [frac:CFErog|pv − cvu]",
        variables: ["q_fin: unidades del punto de equilibrio financiero", "CFErog: costos fijos erogables", "pv: precio de venta unitario", "cvu: costo variable unitario"],
        measures: "Las unidades mínimas que cubren los costos operativos que salen de caja.",
        reads: "Con CFErog = $15, pv = $2 y cvu = $1, el equilibrio financiero es 15 unidades.",
        pitfall: "Incluir amortizaciones y otros costos no erogables en el cálculo financiero.",
        theoryId: "financiero"
      },
      {
        id: "v-financiero",
        group: "financiero",
        name: "Punto de equilibrio financiero en pesos",
        expression: "V_fin = [frac:CFErog|CM %]",
        variables: ["V_fin: ventas del punto de equilibrio financiero", "CFErog: costos fijos erogables", "CM %: contribución marginal sobre ventas"],
        measures: "El nivel de ventas que cubre los costos operativos erogables.",
        reads: "Con CFErog = $15 y CM % = 0,50, el equilibrio financiero es $30 de ventas.",
        pitfall: "Confundir el punto de cierre operativo con el punto de equilibrio económico.",
        theoryId: "financiero"
      },
      {
        id: "margen-seguridad",
        group: "riesgo",
        name: "Margen de seguridad",
        expression: "Margen de seguridad = [frac:V − V_pe|V]",
        variables: ["V: ventas actuales o proyectadas", "V_pe: ventas en el punto de equilibrio"],
        measures: "El porcentaje de ventas que se puede perder antes de entrar en zona de pérdida.",
        reads: "Con V = $100 y V_pe = $40, el margen de seguridad es 60%.",
        pitfall: "Calcularlo con ventas y punto de equilibrio que no corresponden a la misma estructura de costos.",
        theoryId: "margen"
      },
      {
        id: "gao",
        group: "riesgo",
        name: "Grado de apalancamiento operativo",
        expression: "GAO = [frac:Contribución marginal|Resultado operativo]",
        variables: ["Contribución marginal: ventas menos costos variables", "Resultado operativo: contribución marginal menos costos fijos"],
        measures: "La sensibilidad del resultado operativo ante cambios porcentuales en las ventas.",
        reads: "Si la contribución marginal es $50 y el resultado operativo es $30, el GAO es 1,67: un aumento de 1% en ventas mejora el resultado 1,67%.",
        pitfall: "Usarlo con resultados operativos negativos o cercanos a cero sin advertir que el indicador se vuelve extremo.",
        theoryId: "rentabilidad"
      }
    ],

    tools: [],

    practice: {
      tp: "TP N°11",
      title: "Punto de equilibrio económico y financiero",
      description: "Calcular el nivel mínimo de ventas en unidades y en pesos, distinguir el equilibrio económico del financiero y usar el margen de seguridad para evaluar el riesgo operativo.",
      excel: "../Practica/2026 - TP N° 11 y 12 Punto de equilibrio.xlsx",
      guide: "../Practica/2026 - Guía de Trabajos Prácticos.pdf",
      objectives: [
        "Calcular el punto de equilibrio económico y financiero en unidades y en pesos.",
        "Identificar costos fijos erogables y no erogables, y explicar la diferencia entre ambos puntos.",
        "Evaluar el margen de seguridad y la sensibilidad del resultado ante cambios en precio, costo y volumen.",
        "Relacionar el punto de equilibrio con la estructura de costos y el riesgo operativo."
      ],
      guided: {
        title: "Ejercicio guiado · TP 11.1",
        intro: "La empresa comercial del TP 11.1 tiene costos fijos de $10.500.000, de los cuales 10% son amortizaciones; vende a $200 y tiene un costo variable erogable de $100 por unidad. Usá esos datos para recorrer las dos fronteras.",
        steps: [
          {
            title: "Separá los costos",
            prompt: "Identificá los costos fijos totales, las amortizaciones y los costos fijos erogables.",
            hint: "Las amortizaciones son el 10% de $10.500.000. El costo fijo erogable es lo que queda.",
            answer: "CFT = $10.500.000. Amortizaciones = $1.050.000. Costos fijos erogables = $10.500.000 − $1.050.000 = $9.450.000."
          },
          {
            title: "Calculá el equilibrio económico",
            prompt: "Usá la contribución marginal unitaria para obtener las unidades y las ventas del punto de equilibrio económico.",
            hint: "Contribución marginal = $200 − $100 = $100 por unidad. Dividí los costos fijos totales por esa contribución.",
            answer: "q = $10.500.000 sobre $100 = 105.000 unidades. Ventas = 105.000 × $200 = $21.000.000."
          },
          {
            title: "Calculá el equilibrio financiero",
            prompt: "Reemplazá los costos fijos totales por los erogables y repetí el cálculo.",
            hint: "$9.450.000 sobre $100.",
            answer: "q_fin = $9.450.000 sobre $100 = 94.500 unidades. Ventas = 94.500 × $200 = $18.900.000. La diferencia de 10.500 unidades es el efecto de las amortizaciones."
          },
          {
            title: "Leé el margen de seguridad",
            prompt: "Si la empresa vende 125.000 unidades, calculá el margen de seguridad y el resultado operativo.",
            hint: "Ventas = 125.000 × $200. Contribución total = 125.000 × $100. Restá los costos fijos totales para el resultado.",
            answer: "Ventas = $25.000.000. Contribución marginal = $12.500.000. Resultado = $12.500.000 − $10.500.000 = $2.000.000. Margen de seguridad = ($25.000.000 − $21.000.000) sobre $25.000.000 = 16%."
          }
        ]
      },
      exercises: [
        { code: "11.1", title: "Empresa comercial", focus: "Punto de equilibrio económico y financiero, gráfico y lectura del apalancamiento operativo.", href: "../Practica/2026 - TP N° 11 y 12 Punto de equilibrio.xlsx" },
        { code: "11.2", title: "HELATODO S.A.", focus: "Equilibrio con precio y estructura de costos; precio necesario para alcanzar cada punto.", href: "../Practica/2026 - TP N° 11 y 12 Punto de equilibrio.xlsx" },
        { code: "12.1", title: "Familia García", focus: "Puente con apalancamiento operativo: punto de equilibrio y sensibilidad del beneficio.", href: "../Practica/2026 - TP N° 11 y 12 Punto de equilibrio.xlsx" }
      ],
      tips: [
        "Separá amortizaciones y otros costos no erogables antes de calcular el punto financiero: son la clave de la diferencia entre ambos puntos.",
        "Usá contribución marginal, no margen bruto. Incluí todos los costos variables, también los de comercialización.",
        "Revisá si el nivel de ventas calculado cabe dentro de la capacidad instalada. Si no cabe, aparecen costos fijos por tramos y el cálculo cambia."
      ]
    },

    quiz: {
      questions: [
        {
          q: "¿Qué iguala el punto de equilibrio económico?",
          options: [
            "Los ingresos y los costos variables.",
            "Los ingresos y los costos totales de operación.",
            "Los ingresos y los costos fijos.",
            "Las ventas y el activo total."
          ],
          correct: 1,
          explanation: "En el punto de equilibrio económico, los ingresos igualan a los costos totales de operación, es decir, a la suma de costos variables y fijos. En ese nivel, el resultado operativo es cero."
        },
        {
          q: "El alquiler de una sucursal que se mantiene constante hasta cierto nivel de actividad y luego salta al abrir una nueva sucursal es un ejemplo de...",
          options: [
            "Costo variable.",
            "Costo semifijo.",
            "Costo semivariable.",
            "Costo hundido."
          ],
          correct: 1,
          explanation: "El costo semifijo se comporta como fijo dentro de un rango y salta cuando se cruza un umbral de capacidad. El semivariable tiene un componente fijo y otro variable dentro del mismo rango."
        },
        {
          q: "Con ventas de $100, costos variables de $50 y costos fijos de $20, ¿cuál es el punto de equilibrio en pesos?",
          options: [
            "$20.",
            "$40.",
            "$50.",
            "$100."
          ],
          correct: 1,
          explanation: "La contribución marginal es $50 sobre $100, es decir, 50%. El punto de equilibrio es $20 sobre 0,50 = $40."
        },
        {
          q: "Si los costos fijos totales son $20 y $5 son amortizaciones, con precio $2 y costo variable $1, ¿cuál es el punto de equilibrio financiero en unidades?",
          options: [
            "10 unidades.",
            "15 unidades.",
            "20 unidades.",
            "25 unidades."
          ],
          correct: 1,
          explanation: "Los costos fijos erogables son $15. La contribución marginal unitaria es $1. El punto de equilibrio financiero es $15 sobre $1 = 15 unidades."
        },
        {
          q: "Si las ventas actuales son $100 y el punto de equilibrio es $40, el margen de seguridad es...",
          options: [
            "40%.",
            "50%.",
            "60%.",
            "70%."
          ],
          correct: 2,
          explanation: "El margen de seguridad es ($100 − $40) sobre $100 = 60%. La empresa podría perder 60% de sus ventas antes de entrar en zona de pérdida."
        },
        {
          q: "A medida que las ventas se acercan al punto de equilibrio, el grado de apalancamiento operativo...",
          options: [
            "Disminuye, porque el resultado se hace más estable.",
            "Aumenta, porque el resultado operativo se acerca a cero y el mismo cambio de ventas pesa más.",
            "Se mantiene constante.",
            "Se vuelve negativo."
          ],
          correct: 1,
          explanation: "El GAO es contribución marginal sobre resultado operativo. Cerca del punto de equilibrio, el resultado operativo se acerca a cero y el indicador se dispara: pequeñas variaciones de ventas producen variaciones muy grandes del resultado."
        }
      ],
      open: [
        "¿Por qué el punto de equilibrio financiero es menor que el económico? ¿Qué implica operar entre ambos?",
        "¿Qué supuestos del modelo se rompen en un contexto inflacionario y cómo afecta la lectura del punto de equilibrio?"
      ]
    },

    review: {
      summary: [
        "El punto de equilibrio económico es el nivel de ventas en el que los ingresos igualan a los costos totales de operación; por debajo se pierde y por encima se gana.",
        "Los costos se clasifican en fijos y variables, con casos semifijos y semivariables. La clasificación vale para un horizonte y un rango de actividad.",
        "La contribución marginal es precio menos costo variable unitario. El equilibrio se alcanza cuando la contribución total cubre los costos fijos.",
        "El punto de equilibrio financiero excluye amortizaciones y otros costos no erogables. Es el punto de cierre operativo y siempre es menor o igual que el económico.",
        "El margen de seguridad mide el colchón de ventas; la sensibilidad y el apalancamiento operativo muestran cuán rápido se consume ese colchón."
      ],
      pitfalls: [
        "Confundir margen bruto con contribución marginal y omitir costos variables de comercialización.",
        "Usar el punto de equilibrio económico para decidir si la empresa puede pagar sus obligaciones de caja en el corto plazo.",
        "Ignorar el mix de productos o la capacidad instalada al proyectar el punto de equilibrio.",
        "Comparar puntos de equilibrio de empresas con estructuras de costos distintas como si fueran equivalentes."
      ],
      flashcards: [
        { front: "Punto de equilibrio económico", back: "Nivel de ventas en el que los ingresos igualan a los costos totales de operación. q = CFT sobre (pv − cvu)." },
        { front: "Contribución marginal", back: "Precio de venta menos costo variable unitario. Es lo que cada unidad aporta para cubrir costos fijos y generar resultado." },
        { front: "Contribución marginal porcentual", back: "(Ventas − costos variables) sobre ventas. Se usa para calcular el punto de equilibrio en pesos." },
        { front: "Punto de equilibrio financiero", back: "Nivel de ventas que cubre solo los costos operativos erogables. Excluye amortizaciones y otros costos no erogables." },
        { front: "Punto de cierre", back: "Nivel mínimo de ventas que permite afrontar los pagos operativos. Por debajo, la empresa no cubre sus costos erogables." },
        { front: "Margen de seguridad", back: "(Ventas − ventas del punto de equilibrio) sobre ventas. Porcentaje de ventas que se puede perder sin entrar en pérdida." },
        { front: "Apalancamiento operativo", back: "Contribución marginal sobre resultado operativo. Mide la sensibilidad del resultado a los cambios de ventas; se dispara cerca del punto de equilibrio." },
        { front: "Supuesto clave", back: "Precio, costo variable unitario, mix de productos y costos fijos constantes dentro del rango relevante." }
      ],
      plan: [
        { day: "Día 1", title: "Leer y separar costos", detail: "Recorré las ocho secciones y clasificá los costos de un caso simple." },
        { day: "Día 2", title: "Formulario", detail: "Reescribí las seis fórmulas y resolvé el ejemplo base en unidades y en pesos." },
        { day: "Día 3", title: "TP11.1", detail: "Calculá el equilibrio económico y financiero de la empresa comercial." },
        { day: "Día 4", title: "TP11.2", detail: "Trabajá HELATODO y calculá el precio necesario para cada punto." },
        { day: "Día 5", title: "Sensibilidad", detail: "Armá una tabla de escenarios y explicá qué variable golpea más el resultado." },
        { day: "Día 6", title: "Quiz y flashcards", detail: "Hacé la autoevaluación y repasá las tarjetas que fallaste." },
        { day: "Día 7", title: "Explicar y aplicar", detail: "Contá la diferencia entre los dos equilibrios y usala en un caso real." }
      ],
      session: [
        { time: "25′", title: "Teoría", detail: "Punto de equilibrio económico, financiero y supuestos." },
        { time: "20′", title: "Formulario", detail: "Las seis fórmulas y el ejemplo base en unidades y pesos." },
        { time: "35′", title: "Práctica", detail: "TP11.1 y TP11.2." },
        { time: "10′", title: "Cierre", detail: "Quiz, flashcards y pregunta de salida." }
      ],
      exit: "¿Qué le dirías a un gerente que quiere bajar el precio 10% para aumentar volumen? ¿Cómo lo analizarías con el punto de equilibrio?"
    },

    glossary: [
      { term: "Punto de equilibrio económico", definition: "Nivel de ventas en el que los ingresos igualan a los costos totales de operación, incluidos los costos no erogables." },
      { term: "Contribución marginal", definition: "Diferencia entre el precio de venta y el costo variable unitario. Aporta a cubrir los costos fijos y a generar resultado." },
      { term: "Costo semifijo", definition: "Costo que se mantiene fijo dentro de un rango de actividad y salta cuando se cruza un umbral de capacidad." },
      { term: "Punto de equilibrio financiero", definition: "Nivel de ventas que cubre los costos operativos erogables. Excluye amortizaciones y otros costos no erogables; se lo llama punto de cierre." },
      { term: "Margen de seguridad", definition: "Porcentaje de ventas que se puede perder antes de entrar en zona de pérdida. Relaciona las ventas actuales con las del punto de equilibrio." },
      { term: "Apalancamiento operativo", definition: "Sensibilidad del resultado operativo a los cambios de ventas. Se mide como contribución marginal sobre resultado operativo." }
    ],

    railQuote: {
      text: "El punto de equilibrio no dice cuánto se gana: dice desde dónde se empieza a ganar.",
      source: "Síntesis de la clase 09"
    },

    sources: [
      {
        type: "material",
        typeLabel: "Material de clase",
        citation: "2026 - Cap. 7 - Punto de Equilibrio.pdf",
        detail: "Presentación de la clase 09 · Capítulo 7",
        priority: "Núcleo",
        contributes: "Definiciones, clasificación de costos, fórmulas, ejemplo base y punto de equilibrio financiero.",
        href: "../Clases 2026/2026 - Cap. 7 - Punto de Equilibrio.pdf",
        available: true
      },
      {
        type: "practice",
        typeLabel: "Práctica",
        citation: "TP N°11: Punto de equilibrio",
        detail: "Práctica de la clase 09",
        priority: "Núcleo",
        contributes: "Cálculo del equilibrio económico y financiero, y precio necesario para alcanzarlo.",
        href: "../Practica/2026 - TP N° 11 y 12 Punto de equilibrio.xlsx",
        available: true
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Mondino, D. y Pendás, E.: Finanzas para empresas competitivas. Granica. Cap. 2.",
        detail: "Clase 09 · Capítulo 7",
        priority: "Núcleo",
        contributes: "Punto de equilibrio, análisis marginal y comparación de estructuras de costos.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "López Dumrauf, G.: Finanzas corporativas. Grupo Guía. Cap. 16.",
        detail: "Clase 09 · Capítulo 7",
        priority: "Núcleo",
        contributes: "Punto de equilibrio y análisis de sensibilidad.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Goxens, M. y Gay, J.: Análisis de estados contables. Prentice Hall. Cap. 10.",
        detail: "Clase 09 · Capítulo 7",
        priority: "Ampliación",
        contributes: "Análisis económico-financiero y lectura de resultados.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Sallenave, Jean-Paul: Gerencia y planeación estratégica. Norma. Cap. 5, anexo.",
        detail: "Clase 09 · Capítulo 7",
        priority: "Ampliación",
        contributes: "Análisis marginal y decisiones de gestión.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Sbdar, M.: Diagnóstico financiero. Análisis y planificación. TEMAS. Págs. 111–123.",
        detail: "Clase 09 · Capítulo 7",
        priority: "Ampliación",
        contributes: "Diagnóstico y planificación a partir del punto de equilibrio.",
        available: false
      }
    ]
  };
})();
