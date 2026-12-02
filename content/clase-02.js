(() => {
  window.AEFE_CLASS_CONTENT = window.AEFE_CLASS_CONTENT || {};

  window.AEFE_CLASS_CONTENT["02"] = {
    hero: {
      eyebrow: "CLASE 02 · CAPÍTULO 2",
      title: "Estados contables",
      question: "¿Qué información contable necesita un analista para empezar a leer una empresa?",
      lead: "Antes de calcular un índice hay que saber qué se está mirando. Esta clase recorre el paquete de estados contables de Agroempresa Colón S.A. y explica cómo se articulan sus partes.",
      meta: ["18/03/2026", "≈ 35 min de lectura", "5 fuentes"]
    },

    theory: {
      intro: "Los estados contables no son un formulario para llenar: son un sistema de representaciones que se explican entre sí. La clave es entender qué pregunta responde cada componente, cómo se conectan y qué límites tiene la información que ofrecen.",
      sections: [
        {
          id: "caso",
          label: "01 / 08",
          kicker: "El caso",
          title: "Agroempresa Colón S.A.: un paquete completo",
          lead: "El caso de la cátedra es una sociedad cordobesa vinculada al agro, con dos negocios distintos y un juego completo de estados contables. Sirve para aprender a recorrer el paquete, no para memorizar cifras.",
          html: `
            <p>Agroempresa Colón S.A. es una sociedad de Jesús María, Córdoba, dedicada a la venta de agroquímicos, fertilizantes y semillas y, además, a la consignación y el acopio de cereales y oleaginosas. Esa doble actividad es clave: no es solo un comercio de insumos; también administra mercadería de terceros y presta servicios de acopio.</p>
            <p>El caso llega con un juego completo de estados contables del ejercicio N° 27, iniciado el 1 de julio de 2018 y cerrado el 30 de junio de 2019, presentado en forma comparativa con el ejercicio cerrado el 30 de junio de 2018. Las cifras están en pesos, en moneda homogénea a junio de 2019.</p>
            <p>El material de la cátedra está escaneado y no permite reconstruir las cifras del balance con seguridad. Por eso esta clase trabaja la estructura y la lectura cualitativa: qué pregunta responde cada estado, cómo se articulan y qué mirar antes de calcular cualquier índice. Inventar números sería peor que no tenerlos.</p>
            <table class="data-table">
              <thead>
                <tr><th>Dato</th><th>Contenido</th></tr>
              </thead>
              <tbody>
                <tr><td>Empresa</td><td>Agroempresa Colón S.A.</td></tr>
                <tr><td>Ubicación</td><td>Jesús María, Córdoba</td></tr>
                <tr><td>Actividad</td><td>Agroquímicos, fertilizantes y semillas; consignación y acopio de cereales y oleaginosas</td></tr>
                <tr><td>Ejercicio</td><td>N° 27, del 1 de julio de 2018 al 30 de junio de 2019</td></tr>
                <tr><td>Comparativo</td><td>Ejercicio cerrado el 30 de junio de 2018</td></tr>
                <tr><td>Moneda</td><td>Pesos, moneda homogénea a junio de 2019</td></tr>
                <tr><td>Capital</td><td>225.010 acciones ordinarias, nominativas, no endosables, de $10 cada una, con derecho a cinco votos cada una</td></tr>
              </tbody>
            </table>
          `,
          keyIdea: "El caso permite ver un paquete completo y dos lógicas de negocio en la misma empresa: venta de insumos y servicios de acopio y consignación.",
          pitfall: "Buscar cifras para completar planillas cuando la fuente no las trae, o tratar el caso como un ejercicio de cálculo en lugar de un ejercicio de lectura.",
          source: "Material de clase, Cap. 2."
        },
        {
          id: "mapa",
          label: "02 / 08",
          kicker: "Estructura",
          title: "Los nueve componentes y la pregunta de cada uno",
          lead: "El paquete de estados contables combina cuatro estados básicos, información complementaria, un relato de gestión y dos informes de control. Cada pieza responde una pregunta distinta.",
          html: `
            <p>Un juego de estados contables no es un solo balance. Es un paquete de piezas que se explican entre sí. En el caso aparecen nueve piezas; el TP N°3 se concentra en siete de ellas y el paquete completo agrega los anexos y el informe del síndico. Cada una tiene una función específica.</p>
            <table class="data-table">
              <thead>
                <tr><th>Pieza</th><th>Para qué sirve</th><th>Pregunta clave</th></tr>
              </thead>
              <tbody>
                <tr><td>Memoria</td><td>Explicación de la conducción sobre el contexto, los negocios, los resultados y lo que espera para adelante</td><td>¿Cómo interpreta la dirección lo que pasó?</td></tr>
                <tr><td>Informe de Auditoría</td><td>Dictamen de un profesional independiente acerca de si las cifras son razonables</td><td>¿Las cifras merecen confianza razonable?</td></tr>
                <tr><td>Estado de Situación Patrimonial</td><td>Radiografía de recursos, deudas y capital propio en una fecha</td><td>¿Qué tiene, qué debe y cuánto es propio?</td></tr>
                <tr><td>Estado de Resultados</td><td>Ingresos, costos y gastos imputados al período según el criterio de devengado</td><td>¿Ganó o perdió, y por qué?</td></tr>
                <tr><td>Estado de Evolución del Patrimonio Neto</td><td>Movimientos del capital propio: aportes, reservas, resultados y distribuciones</td><td>¿Cómo cambió el capital de los dueños?</td></tr>
                <tr><td>Estado de Flujo de Efectivo</td><td>Entradas y salidas de efectivo agrupadas por operación, inversión y financiamiento</td><td>¿De dónde vino y a dónde fue el efectivo?</td></tr>
                <tr><td>Notas</td><td>Criterios contables, detalle de los rubros, riesgos contingentes y obligaciones asumidas</td><td>¿Qué criterios y detalles sostienen las cifras?</td></tr>
                <tr><td>Anexos</td><td>Aperturas de gastos, bienes de uso, previsiones y otros rubros</td><td>¿Cómo se descompone cada rubro?</td></tr>
                <tr><td>Informe del Síndico</td><td>Vigilancia societaria y legal sobre la gestión y la información contable</td><td>¿Se cumplieron las normas y los estatutos?</td></tr>
              </tbody>
            </table>
            <p>Los cuatro estados básicos son el Estado de Situación Patrimonial, el Estado de Resultados, el Estado de Evolución del Patrimonio Neto y el Estado de Flujo de Efectivo. Las notas y los anexos son parte integrante: explican políticas y composición. La memoria es el relato de la dirección. El informe de auditoría y el del síndico son informes de control, no estados contables.</p>
            <p>El orden de lectura importa. Conviene empezar por el informe de auditoría, ubicar período y moneda, leer los cuatro estados, revisar notas y anexos, contrastar la memoria y cerrar con el síndico y el comparativo. Ese recorrido evita la trampa de mirar solo el resultado o solo el patrimonio.</p>
          `,
          keyIdea: "Cada componente responde una pregunta distinta; el paquete se entiende por las articulaciones, no por la suma de las partes.",
          pitfall: "Creer que el balance es todo el paquete o que el informe de auditoría es un estado contable.",
          source: "Material de clase, Cap. 2; Fowler Newton, Cap. 4."
        },
        {
          id: "esp",
          label: "03 / 08",
          kicker: "Foto patrimonial",
          title: "Estado de Situación Patrimonial: qué tiene, qué debe y qué queda",
          lead: "El Estado de Situación Patrimonial, también llamado balance general, muestra a una fecha los recursos de la empresa, sus obligaciones y el capital propio. Es una foto, no una película: no dice por sí solo cómo llegó la empresa a esa situación.",
          html: `
            <p>El activo reúne los recursos controlados por la empresa con potencial de generar beneficios futuros: disponibilidades, créditos por ventas, bienes de cambio, bienes de uso, intangibles. El pasivo reúne las obligaciones presentes: deudas comerciales, financieras, fiscales y sociales, previsiones. El patrimonio neto es la diferencia entre ambos: lo que queda para los propietarios después de considerar todo el pasivo.</p>
            <p>El activo se ordena por liquidez; el pasivo, por exigibilidad. <strong>Corriente</strong> es lo que se espera realizar, consumir o pagar dentro del ciclo normal de la operación o dentro de los doce meses; <strong>no corriente</strong>, el resto. Esa frontera depende del negocio: en una empresa vinculada al agro, el ciclo operativo puede ser anual y no coincide con el año calendario.</p>
            <p>El patrimonio neto es residual. No es un fondo de caja ni el valor de mercado de la empresa: es una medida contable que surge de restar pasivo al activo. Puede ser negativo si las deudas superan los recursos, y eso es una señal de déficit patrimonial, no un detalle de presentación.</p>
            <table class="data-table">
              <thead>
                <tr><th>Bloque</th><th>Qué agrupa</th><th>Qué mirar</th></tr>
              </thead>
              <tbody>
                <tr><td>Activo corriente</td><td>Disponibilidades, créditos, bienes de cambio</td><td>Calidad, plazo de realización y liquidez</td></tr>
                <tr><td>Activo no corriente</td><td>Bienes de uso, intangibles, inversiones de largo plazo</td><td>Capacidad instalada y generación futura</td></tr>
                <tr><td>Pasivo corriente</td><td>Deudas comerciales, financieras, fiscales y sociales</td><td>Vencimientos y presión de pago</td></tr>
                <tr><td>Pasivo no corriente</td><td>Deudas de largo plazo y previsiones</td><td>Costo, garantías y compromisos financieros</td></tr>
                <tr><td>Patrimonio neto</td><td>Capital, reservas y resultados</td><td>Solidez y capacidad de absorber pérdidas</td></tr>
              </tbody>
            </table>
            <p>En Agroempresa Colón, el analista mira con lupa los bienes de cambio, los créditos por ventas, las deudas comerciales y financieras y la evolución del patrimonio neto. No porque esos rubros sean los únicos, sino porque explican el ciclo de compra, acopio, venta y cobro de una empresa agropecuaria.</p>
          `,
          formula: {
            expression: "Activo = Pasivo + Patrimonio Neto",
            legend: [
              ["Activo", "Recursos controlados con potencial de generar beneficios futuros"],
              ["Pasivo", "Obligaciones presentes que la empresa deberá cancelar"],
              ["Patrimonio Neto", "Diferencia entre activo y pasivo; capital propio"]
            ]
          },
          keyIdea: "El ESP es una foto de composición: importa tanto el total como la calidad de los activos y los plazos del pasivo.",
          pitfall: "Leer solo el patrimonio neto o el total del activo, ignorar las notas y comparar saldos nominales de fechas distintas.",
          source: "Material de clase, Cap. 2; Fowler Newton, Cap. 4."
        },
        {
          id: "er",
          label: "04 / 08",
          kicker: "Película del período",
          title: "Estado de Resultados: cómo se llegó al resultado",
          lead: "El ER muestra los ingresos, costos y gastos devengados del período. No dice cuánto dinero entró, sino cuánto se generó económicamente y por qué.",
          html: `
            <p>La estructura básica parte de las ventas y resta el costo de ventas para obtener el margen bruto. Luego descuenta los gastos de administración y comercialización, suma o resta otros resultados, incorpora los resultados financieros y aplica el impuesto a las ganancias. El resultado neto es lo que queda para los propietarios después de todos esos conceptos.</p>
            <p>El costo de ventas no es la compra del período: se ajusta por la variación de inventarios. Si la empresa compró más de lo que vendió, una parte quedó en bienes de cambio; si vendió más de lo que compró, consumió inventario. En una empresa con acopio, además, hay que distinguir el costo de la mercadería propia del costo de los servicios prestados a terceros.</p>
            <table class="data-table">
              <thead>
                <tr><th>Línea</th><th>Qué muestra</th><th>Pregunta útil</th></tr>
              </thead>
              <tbody>
                <tr><td>Ventas</td><td>Ingresos por bienes o servicios</td><td>¿Son recurrentes? ¿Están concentrados? ¿Son comparables?</td></tr>
                <tr><td>Costo de ventas</td><td>Costo de los bienes vendidos o servicios prestados</td><td>¿Acompaña el volumen o crece más rápido?</td></tr>
                <tr><td>Margen bruto</td><td>Ventas menos costo de ventas</td><td>¿Cuánto queda para cubrir la estructura?</td></tr>
                <tr><td>Gastos operativos</td><td>Administración y comercialización</td><td>¿Son fijos o variables? ¿Escalan con la actividad?</td></tr>
                <tr><td>Resultados financieros</td><td>Intereses, diferencias de cambio y otros</td><td>¿Cuánto cuesta financiar la operación?</td></tr>
                <tr><td>Impuesto y resultado neto</td><td>Carga fiscal y excedente final</td><td>¿Qué queda después de todo?</td></tr>
              </tbody>
            </table>
            <p>En una empresa con dos negocios, la mezcla importa. El margen de la venta de agroquímicos no se lee igual que el de la consignación o el acopio: cambian el riesgo, la inversión en inventario, el plazo de cobro y la naturaleza del ingreso. Comparar totales sin abrir la mezcla puede llevar a conclusiones equivocadas.</p>
          `,
          formula: {
            expression: "Margen bruto = [frac:Ventas − Costo de ventas|Ventas]",
            legend: [
              ["Ventas", "Ingresos del período por bienes o servicios"],
              ["Costo de ventas", "Costo de los bienes vendidos o servicios prestados, ajustado por inventarios"]
            ]
          },
          keyIdea: "El ER explica el resultado por capas: margen bruto, gastos de estructura, financiamiento e impuesto. Cada capa tiene una causa distinta.",
          pitfall: "Igualar crecimiento de ventas con mejora del resultado, mirar solo el resultado neto o ignorar el costo del financiamiento.",
          source: "Material de clase, Cap. 2; Fowler Newton, Cap. 4."
        },
        {
          id: "eepn",
          label: "05 / 08",
          kicker: "Capital propio",
          title: "Estado de Evolución del Patrimonio Neto: el puente de los dueños",
          lead: "El EEPN muestra cómo se pasó del patrimonio neto inicial al final. Es el estado que conecta el resultado del ejercicio con el patrimonio que aparece en el ESP.",
          html: `
            <p>El patrimonio neto se compone de capital, aportes adicionales, reservas, resultados no asignados y otros ajustes. El EEPN muestra los movimientos del período: aportes de capital, distribuciones a los propietarios, resultado del ejercicio, transferencias a reservas y ajustes de ejercicios anteriores. También refleja el efecto del ajuste por inflación cuando corresponde.</p>
            <p>La articulación es estricta. El resultado neto del ER debe aparecer como resultado del período en el EEPN; el patrimonio neto de cierre del EEPN debe coincidir con el del ESP. Si no coinciden, hay un error, una reclasificación no explicada o una partida que las notas deberían aclarar.</p>
            <p>En Agroempresa Colón, el capital está formado por 225.010 acciones ordinarias, nominativas, no endosables, de $10 cada una, con derecho a cinco votos cada una. El dato importa por dos razones: muestra la estructura del capital y sugiere un gobierno societario con peso del control. No alcanza para concluir quién controla la sociedad, pero es una señal para mirar las decisiones de distribución y de gobierno.</p>
            <p>Leer el EEPN ayuda a responder si el crecimiento del patrimonio viene de resultados genuinos o de aportes de los dueños, si los dividendos estaban respaldados por resultados y si las reservas son suficientes para absorber pérdidas. También permite ver si el resultado se distribuyó o se reinvirtió.</p>
          `,
          formula: {
            expression: "PN final = PN inicial + Aportes − Distribuciones + Resultado del período ± Ajustes",
            legend: [
              ["PN inicial", "Patrimonio neto al cierre del ejercicio anterior"],
              ["Aportes", "Nuevos recursos aportados por los propietarios"],
              ["Distribuciones", "Dividendos u otras salidas a favor de los propietarios"],
              ["Ajustes", "Ajustes de ejercicios anteriores, ajuste por inflación y otros movimientos que no pasan por el resultado"]
            ]
          },
          keyIdea: "El EEPN es el puente entre el resultado del ER y el patrimonio del ESP. Si el puente no cierra, el análisis pierde base.",
          pitfall: "Confundir patrimonio neto con caja disponible, ignorar el EEPN o creer que el resultado del ejercicio es el saldo final de resultados no asignados.",
          source: "Material de clase, Cap. 2; Fowler Newton, Cap. 4."
        },
        {
          id: "efe",
          label: "06 / 08",
          kicker: "Caja",
          title: "Estado de Flujo de Efectivo: de dónde salió y a dónde fue el dinero",
          lead: "El EFE muestra los movimientos de efectivo del período y los clasifica en actividades operativas, de inversión y de financiamiento. Es la pieza que permite contrastar el resultado contable con la caja.",
          html: `
            <p>Las <strong>actividades operativas</strong> incluyen los cobros de clientes, los pagos a proveedores y empleados, los impuestos y otros movimientos de la operación. Las <strong>actividades de inversión</strong> incluyen la compra y venta de bienes de uso, intangibles y otras inversiones. Las <strong>actividades de financiamiento</strong> incluyen aportes de los propietarios, préstamos recibidos, pagos de capital, intereses y dividendos, según el criterio de presentación.</p>
            <table class="data-table">
              <thead>
                <tr><th>Actividad</th><th>Ejemplos</th><th>Qué revela</th></tr>
              </thead>
              <tbody>
                <tr><td>Operativa</td><td>Cobros de clientes, pagos a proveedores, sueldos, impuestos</td><td>Capacidad de generar caja con el negocio</td></tr>
                <tr><td>De inversión</td><td>Compra de maquinaria, bienes de uso, intangibles</td><td>Apuesta por capacidad futura</td></tr>
                <tr><td>De financiamiento</td><td>Aportes, préstamos, repagos, dividendos</td><td>Cómo se financia y cómo se reparte</td></tr>
              </tbody>
            </table>
            <p>El método directo muestra los cobros y pagos; el método indirecto parte del resultado neto y ajusta las partidas que no afectan la caja y las variaciones del capital de trabajo. Ambos llegan al mismo flujo operativo. La diferencia está en la forma de exponerlo, no en el resultado.</p>
            <p>Leer el EFE es comparar el resultado con la caja. Una empresa puede ganar y no cobrar; puede crecer y consumir caja en inventarios y créditos; puede mostrar un buen resultado y financiar la operación con deuda. En Agroempresa Colón, el acopio y la venta de insumos suponen inventario, crédito a productores y compras estacionales: son movimientos que el EFE debería explicar.</p>
          `,
          formula: {
            expression: "Δ Caja = FEO + FEI + FEF",
            legend: [
              ["Δ Caja", "Variación del efectivo y equivalentes durante el período"],
              ["FEO", "Flujo de efectivo de actividades operativas"],
              ["FEI", "Flujo de efectivo de actividades de inversión"],
              ["FEF", "Flujo de efectivo de actividades de financiamiento"]
            ]
          },
          keyIdea: "El EFE responde una pregunta que el ER no responde: ¿la operación generó caja o solo utilidad contable?",
          pitfall: "Usar el resultado neto como si fuera caja, mirar solo el saldo final de efectivo o confundir un préstamo con un ingreso operativo.",
          source: "Material de clase, Cap. 2; Fowler Newton, Cap. 4."
        },
        {
          id: "devengado",
          label: "07 / 08",
          kicker: "Criterios",
          title: "Devengado, percibido y moneda homogénea",
          lead: "El ER registra hechos cuando ocurren; el EFE registra cuando se mueve la caja. Esa diferencia explica por qué una empresa puede tener utilidad y, al mismo tiempo, quedarse sin efectivo.",
          html: `
            <p>El criterio de <strong>devengado</strong> registra el hecho económico cuando se genera el derecho o la obligación, no cuando se cobra o se paga. Una venta a crédito genera un ingreso y un crédito por cobrar; una compra a crédito genera un costo o un activo y una deuda; la amortización reparte el costo de un bien de uso a lo largo de su vida y no representa una salida de caja del período.</p>
            <p>El criterio de <strong>percibido</strong> mira el movimiento de efectivo. El ER es devengado; el EFE es percibido. La diferencia se explica por los créditos, las deudas, los inventarios, las amortizaciones y las previsiones. Reconciliar esas partidas es lo que permite entender por qué el resultado y la caja no coinciden.</p>
            <table class="data-table">
              <thead>
                <tr><th>Situación</th><th>Estado de Resultados</th><th>Estado de Flujo de Efectivo</th></tr>
              </thead>
              <tbody>
                <tr><td>Venta a crédito</td><td>Ingreso cuando se devenga</td><td>Cobro cuando el cliente paga</td></tr>
                <tr><td>Compra a crédito</td><td>Costo o activo cuando se devenga</td><td>Pago cuando se cancela la deuda</td></tr>
                <tr><td>Amortización</td><td>Gasto del período</td><td>Sin salida de caja</td></tr>
                <tr><td>Previsión por incobrables</td><td>Gasto estimado</td><td>Sin salida de caja hasta la baja</td></tr>
              </tbody>
            </table>
            <p>La <strong>moneda homogénea</strong> es la otra condición para comparar. Si las cifras de distintos momentos se suman o se comparan sin ajustar por inflación, un aumento nominal puede esconder una caída real. En el caso, los estados están expresados en moneda homogénea a junio de 2019, lo que permite leer ambos ejercicios con una unidad de medida común.</p>
            <p>La lectura comparativa exige mismo período, misma moneda, mismas políticas contables y misma clasificación. Después se puede comparar la composición, la variación y el comportamiento frente al sector. Hay que distinguir volumen, precio, mezcla, tipo de cambio e inflación: son causas distintas y no se corrigen con la misma decisión.</p>
          `,
          keyIdea: "El resultado no es caja. La brecha entre ambos se explica por el capital de trabajo, las amortizaciones y las previsiones; la moneda homogénea permite comparar esa brecha en el tiempo.",
          pitfall: "Comparar saldos nominales de años distintos, confundir resultado con efectivo o comparar períodos de distinta duración como si fueran equivalentes.",
          source: "Material de clase, Cap. 2; Fowler Newton, Cap. 4."
        },
        {
          id: "notas-auditoria",
          label: "08 / 08",
          kicker: "Control",
          title: "Notas, anexos, auditoría y síndico: leer la letra chica",
          lead: "Las notas y anexos explican las cifras; la auditoría opina sobre su razonabilidad; el síndico controla la gestión y el cumplimiento societario. Ninguno de los tres es un adorno.",
          html: `
            <p>Las <strong>notas</strong> son parte integrante de los estados contables. Explican las políticas contables, la composición de los rubros, las contingencias, los compromisos, los hechos posteriores al cierre y las operaciones con partes relacionadas. Los <strong>anexos</strong> abren el detalle: gastos, bienes de uso, previsiones, costo de ventas y otras partidas. Sin notas y anexos, las cifras del cuerpo principal son incompletas.</p>
            <p>El <strong>informe de auditoría</strong> es una opinión independiente sobre si los estados presentan razonablemente la situación patrimonial, los resultados y el flujo de efectivo, de acuerdo con el marco contable aplicable. No certifica la rentabilidad futura ni la calidad de la gestión. La responsabilidad por los estados es de la dirección; la del auditor es planificar y ejecutar procedimientos para obtener seguridad razonable.</p>
            <table class="data-table">
              <thead>
                <tr><th>Tipo de opinión</th><th>Qué indica</th></tr>
              </thead>
              <tbody>
                <tr><td>Favorable o sin salvedades</td><td>Los estados presentan razonablemente la situación, en los aspectos significativos</td></tr>
                <tr><td>Con salvedades</td><td>Hay un aspecto que no está resuelto o que se aparta del marco; hay que leerlo</td></tr>
                <tr><td>Adversa</td><td>Los estados no presentan razonablemente la situación</td></tr>
                <tr><td>Abstención de opinión</td><td>El auditor no pudo obtener evidencia suficiente para emitir una opinión</td></tr>
              </tbody>
            </table>
            <p>El <strong>informe del síndico</strong> es un control societario y legal: verifica el cumplimiento de las normas, los estatutos y la gestión, y se pronuncia ante los accionistas. No es una auditoría contable y no reemplaza al auditor externo. La <strong>memoria</strong>, por su parte, es el relato de la dirección: sirve para entender el contexto y las decisiones, pero debe contrastarse con los números y con las notas, no tomarse como una fuente neutral.</p>
            <p>En Agroempresa Colón hay que revisar si la opinión es limpia, si existen salvedades o párrafos de énfasis por la moneda homogénea, la valuación de inventarios, los créditos o las contingencias, y si el informe del síndico coincide con la opinión del auditor. No podemos afirmarlo sin leer el escaneo completo; lo correcto es dejarlo como pregunta de análisis.</p>
          `,
          keyIdea: "Las notas, la auditoría y el síndico condicionan la confianza en las cifras. Un analista los lee antes de concluir, no después.",
          pitfall: "Tomar el informe de auditoría como garantía de resultados futuros, ignorar las salvedades, saltear las notas o confundir al síndico con el auditor.",
          source: "Material de clase, Cap. 2; Fowler Newton, Cap. 4."
        }
      ]
    },

    formulaGroups: [
      { id: "estructura", label: "Estructura patrimonial y resultados" },
      { id: "flujo", label: "Flujo y patrimonio" },
      { id: "lectura", label: "Herramientas de lectura" }
    ],

    formulas: [
      {
        id: "ecuacion-patrimonial",
        group: "estructura",
        name: "Ecuación patrimonial",
        expression: "Activo = Pasivo + Patrimonio Neto",
        variables: ["Activo: recursos controlados con potencial de beneficios futuros", "Pasivo: obligaciones presentes", "Patrimonio Neto: diferencia entre activo y pasivo"],
        measures: "La igualdad fundamental de la contabilidad y la estructura del Estado de Situación Patrimonial.",
        reads: "El patrimonio neto es residual: lo que queda para los propietarios después de considerar todo el pasivo.",
        pitfall: "Leer la ecuación como una relación causal o creer que el patrimonio neto es el valor de mercado de la empresa.",
        theoryId: "esp"
      },
      {
        id: "margen-bruto",
        group: "estructura",
        name: "Margen bruto",
        expression: "Margen bruto = [frac:Ventas − Costo de ventas|Ventas]",
        variables: ["Ventas del período", "Costo de ventas ajustado por variación de inventarios"],
        measures: "Cuánto queda de cada peso vendido después del costo directo de los bienes o servicios.",
        reads: "Un margen bruto bajo deja poco espacio para cubrir la estructura y el financiamiento.",
        pitfall: "Confundir margen bruto con margen neto o comparar empresas con mezclas de negocio distintas.",
        theoryId: "er"
      },
      {
        id: "flujo-efectivo",
        group: "flujo",
        name: "Variación del efectivo",
        expression: "Δ Caja = FEO + FEI + FEF",
        variables: ["FEO: flujo operativo", "FEI: flujo de inversión", "FEF: flujo de financiamiento"],
        measures: "La variación total del efectivo del período y el aporte de cada tipo de actividad.",
        reads: "Un flujo operativo negativo obliga a financiar la operación con deuda, aportes o venta de activos.",
        pitfall: "Sumar un préstamo como ingreso operativo o mirar solo el saldo final de caja.",
        theoryId: "efe"
      },
      {
        id: "puente-caja",
        group: "flujo",
        name: "Puente devengado a caja",
        expression: "FEO ≈ Resultado neto + Amortizaciones ± Variación del capital de trabajo",
        variables: ["Resultado neto del ER", "Amortizaciones y otras partidas no monetarias", "Variación del capital de trabajo: créditos, inventarios y deudas operativas"],
        measures: "Una aproximación al flujo operativo a partir del resultado devengado.",
        reads: "Si el capital de trabajo aumenta, consume caja; si disminuye, la libera. La amortización se suma porque es un gasto que no implicó salida de efectivo.",
        pitfall: "Usarlo como sustituto del EFE completo o ignorar partidas no monetarias distintas de la amortización.",
        theoryId: "devengado"
      },
      {
        id: "variacion-pn",
        group: "flujo",
        name: "Variación del patrimonio neto",
        expression: "PN final = PN inicial + Aportes − Distribuciones + Resultado del período ± Ajustes",
        variables: ["PN inicial", "Aportes de los propietarios", "Distribuciones a los propietarios", "Resultado del período y ajustes"],
        measures: "Los movimientos que explican el paso del patrimonio neto inicial al final.",
        reads: "Permite ver si el patrimonio creció por resultados, por aportes o por ajustes contables.",
        pitfall: "Confundir el resultado del período con el saldo final de resultados no asignados o con la caja disponible.",
        theoryId: "eepn"
      }
    ],

    tools: [
      {
        id: "mapa-estados",
        group: "lectura",
        name: "Mapa de los estados contables",
        description: "Ordena los nueve componentes del paquete y la pregunta que responde cada uno.",
        points: [
          "Estados básicos: Estado de Situación Patrimonial, Estado de Resultados, Estado de Evolución del Patrimonio Neto y Estado de Flujo de Efectivo.",
          "Información complementaria: notas y anexos, que explican políticas y composición.",
          "Relato de gestión: memoria.",
          "Control: informe de auditoría y informe del síndico.",
          "Regla: ningún estado se lee solo; el paquete se articula."
        ],
        source: "Material de clase, Cap. 2; Fowler Newton, Cap. 4."
      },
      {
        id: "protocolo-lectura",
        group: "lectura",
        name: "Protocolo de lectura comparativa",
        description: "Secuencia para leer un juego de estados contables sin perderse y comparar dos ejercicios con criterio.",
        points: [
          "Empezar por el informe de auditoría: opinión, alcance y salvedades.",
          "Ubicar ejercicio, moneda, comparativo y políticas contables.",
          "Leer Estado de Situación Patrimonial, Estado de Resultados, Estado de Evolución del Patrimonio Neto y Estado de Flujo de Efectivo, verificando articulaciones.",
          "Revisar notas y anexos antes de sacar conclusiones.",
          "Comparar con el ejercicio anterior y con el sector, distinguiendo volumen, precio, mezcla e inflación."
        ],
        source: "Material de clase, Cap. 2; Fowler Newton, Cap. 4."
      },
      {
        id: "checklist-auditoria",
        group: "lectura",
        name: "Lista de control del informe de auditoría",
        description: "Preguntas para evaluar la opinión del auditor y el informe del síndico antes de confiar en las cifras.",
        points: [
          "¿Qué opinión se emite y sobre qué estados?",
          "¿Hay salvedades, limitaciones de alcance o párrafos de énfasis?",
          "¿Se identifican las responsabilidades de la dirección y del auditor?",
          "¿El informe del síndico coincide con la opinión del auditor?",
          "¿Qué notas hay que leer junto con la opinión?"
        ],
        source: "Material de clase, Cap. 2; Fowler Newton, Cap. 4."
      }
    ],

    practice: {
      tp: "TP N°3",
      title: "Presentación de estados contables",
      description: "Identificar los componentes de un juego de estados contables y explicar la función de cada parte. El caso Agroempresa Colón S.A. se usa como ejemplo integral; la guía pide trabajar con estados de empresas que cotizan en la Bolsa de Comercio de Buenos Aires.",
      excel: null,
      guide: "../Practica/2026 - Guía de Trabajos Prácticos.pdf",
      objectives: [
        "Reconocer los nueve componentes del paquete y la función de cada uno.",
        "Explicar cómo se articulan el Estado de Situación Patrimonial, el Estado de Resultados, el Estado de Evolución del Patrimonio Neto y el Estado de Flujo de Efectivo.",
        "Distinguir el resultado devengado del flujo de efectivo.",
        "Leer el informe de auditoría y las notas como parte del análisis."
      ],
      guided: {
        title: "Ejercicio guiado · Recorrer un juego de estados",
        intro: "Elegí un juego de estados contables de una empresa que cotiza en la Bolsa de Comercio de Buenos Aires, o usá el caso Agroempresa Colón S.A. como ejemplo. No hace falta calcular índices: el TP N°3 pide identificar componentes y funciones.",
        steps: [
          {
            title: "Inventariar el paquete",
            prompt: "Listá los componentes que encontrás y marcá cuáles son estados básicos, cuáles son información complementaria y cuáles son informes.",
            hint: "No todo lo que viene en la carpeta es un estado contable.",
            answer: "Estados básicos: Estado de Situación Patrimonial, Estado de Resultados, Estado de Evolución del Patrimonio Neto y Estado de Flujo de Efectivo. Información complementaria: notas y anexos. Relato: memoria. Informes: auditoría y síndico. Si falta alguno, anotá la ausencia como dato."
          },
          {
            title: "Ubicar el período y la moneda",
            prompt: "Identificá el ejercicio, la fecha de cierre, la moneda y el comparativo. ¿Las cifras son nominales o de moneda homogénea?",
            hint: "En Agroempresa Colón el ejercicio N° 27 cierra el 30 de junio de 2019 y se presenta comparativo con el ejercicio cerrado el 30 de junio de 2018, en moneda homogénea a junio de 2019.",
            answer: "Ejercicio N° 27: del 1 de julio de 2018 al 30 de junio de 2019. Comparativo: ejercicio cerrado el 30 de junio de 2018. Moneda: pesos de junio de 2019. Sin esa referencia, comparar cifras de distintos años es engañoso."
          },
          {
            title: "Seguir una partida",
            prompt: "Elegí el resultado del ejercicio y rastrealo en el Estado de Resultados, el Estado de Evolución del Patrimonio Neto y el Estado de Situación Patrimonial. ¿Cierra en los tres lugares?",
            hint: "El resultado neto del Estado de Resultados alimenta el Estado de Evolución del Patrimonio Neto y termina en resultados no asignados dentro del patrimonio neto del Estado de Situación Patrimonial.",
            answer: "El resultado neto del Estado de Resultados debe aparecer como resultado del período en el Estado de Evolución del Patrimonio Neto y quedar reflejado en el patrimonio neto de cierre del Estado de Situación Patrimonial, después de las transferencias a reservas y de las distribuciones. Si no cierra, hay que buscar la explicación en las notas."
          },
          {
            title: "Leer el control",
            prompt: "Revisá el informe de auditoría y el del síndico. ¿Qué opinan, sobre qué y con qué alcance?",
            hint: "La auditoría opina sobre la razonabilidad de los estados; el síndico controla la gestión y el cumplimiento societario.",
            answer: "La auditoría emite una opinión sobre los estados contables y explicita alcance, responsabilidades y salvedades. El síndico informa sobre el control societario y legal. No son lo mismo y ninguno garantiza resultados futuros."
          }
        ]
      },
      exercises: [
        { code: "3.1 · A", title: "Inventario de componentes", focus: "Identificar cada parte del paquete y su función.", href: null },
        { code: "3.1 · B", title: "Articulación de estados", focus: "Seguir el resultado y el patrimonio entre Estado de Resultados, Estado de Evolución del Patrimonio Neto y Estado de Situación Patrimonial.", href: null },
        { code: "3.1 · C", title: "Auditoría y notas", focus: "Leer la opinión, las salvedades y las políticas contables.", href: null }
      ],
      tips: [
        "Empezá por el informe de auditoría y por la fecha y moneda; sin eso, el resto se lee mal.",
        "No confundas resultado con caja: el Estado de Resultados es devengado y el Estado de Flujo de Efectivo muestra movimientos de efectivo.",
        "Las notas no son opcionales: explican las políticas y la composición de los rubros."
      ]
    },

    quiz: {
      questions: [
        {
          q: "¿Dónde se explican las políticas contables y la composición de los rubros?",
          options: [
            "En la memoria.",
            "En las notas.",
            "En el informe del síndico.",
            "En el Estado de Flujo de Efectivo."
          ],
          correct: 1,
          explanation: "Las notas son parte integrante de los estados contables y explican políticas, composición de rubros, contingencias y compromisos. La memoria es el relato de la dirección; el síndico es un control societario."
        },
        {
          q: "Si el activo es A y el pasivo es P, ¿cuál es el patrimonio neto?",
          options: [
            "A + P",
            "A − P",
            "P − A",
            "A × P"
          ],
          correct: 1,
          explanation: "La ecuación patrimonial es Activo = Pasivo + Patrimonio Neto. Por lo tanto, el patrimonio neto es el residual: A − P. Puede ser negativo si el pasivo supera al activo."
        },
        {
          q: "Una venta a crédito con vencimiento a 90 días se registra en el Estado de Resultados…",
          options: [
            "Cuando se cobra.",
            "Cuando se devenga la venta.",
            "Solo cuando se emite la factura.",
            "En el Estado de Flujo de Efectivo."
          ],
          correct: 1,
          explanation: "El Estado de Resultados sigue el criterio de devengado: registra el ingreso cuando se genera el derecho, no cuando entra el efectivo. El cobro aparece después en el flujo de efectivo."
        },
        {
          q: "El pago de un préstamo bancario se clasifica en el Estado de Flujo de Efectivo como…",
          options: [
            "Actividad operativa.",
            "Actividad de inversión.",
            "Actividad de financiamiento.",
            "No se registra."
          ],
          correct: 2,
          explanation: "Los préstamos recibidos, sus repagos y los aportes o dividendos son actividades de financiamiento. La compra de maquinaria es inversión; los cobros y pagos de la operación son actividades operativas."
        },
        {
          q: "¿Qué estado muestra cómo se pasó del patrimonio neto inicial al final?",
          options: [
            "El Estado de Situación Patrimonial.",
            "El Estado de Resultados.",
            "El Estado de Evolución del Patrimonio Neto.",
            "El Estado de Flujo de Efectivo."
          ],
          correct: 2,
          explanation: "El Estado de Evolución del Patrimonio Neto muestra aportes, distribuciones, resultado del período, reservas y ajustes. Es el puente entre el resultado del Estado de Resultados y el patrimonio del Estado de Situación Patrimonial."
        },
        {
          q: "¿Qué expresa el informe de auditoría?",
          options: [
            "Una garantía de que la empresa será rentable.",
            "Una opinión sobre la razonabilidad de los estados contables.",
            "El detalle de las políticas contables.",
            "El informe de gestión de la dirección."
          ],
          correct: 1,
          explanation: "El auditor emite una opinión independiente sobre la razonabilidad de los estados, con un alcance y responsabilidades definidas. No garantiza resultados futuros; las políticas están en las notas y la gestión se relata en la memoria."
        }
      ],
      open: [
        "¿Por qué una empresa puede tener utilidad y problemas de caja? Explicá el vínculo entre el Estado de Resultados y el Estado de Flujo de Efectivo.",
        "¿Qué precauciones hay que tomar para comparar los estados de dos ejercicios en un contexto inflacionario?"
      ]
    },

    review: {
      summary: [
        "El paquete de estados contables incluye cuatro estados básicos, notas y anexos, memoria e informes de control.",
        "La ecuación patrimonial es una identidad: Activo = Pasivo + Patrimonio Neto; el patrimonio neto es residual.",
        "El Estado de Resultados es devengado; el Estado de Flujo de Efectivo muestra movimientos de efectivo. La diferencia se explica por créditos, deudas, inventarios y amortizaciones.",
        "El Estado de Evolución del Patrimonio Neto conecta el resultado del ejercicio con el patrimonio del Estado de Situación Patrimonial.",
        "La moneda homogénea y las notas son condiciones para comparar; el informe de auditoría opina sobre la razonabilidad, no garantiza el futuro."
      ],
      pitfalls: [
        "Leer solo el balance y saltear notas, Estado de Evolución del Patrimonio Neto y Estado de Flujo de Efectivo.",
        "Comparar cifras nominales de ejercicios distintos como si fueran comparables.",
        "Tomar el resultado neto como si fuera caja disponible.",
        "Confundir el informe del síndico con una auditoría contable."
      ],
      flashcards: [
        { front: "Ecuación patrimonial", back: "Activo = Pasivo + Patrimonio Neto. El patrimonio neto es el residual: Activo − Pasivo." },
        { front: "Devengado", back: "Registrar el hecho económico cuando ocurre, no cuando se cobra o se paga." },
        { front: "Moneda homogénea", back: "Cifras expresadas en moneda de igual poder adquisitivo para comparar distintos momentos." },
        { front: "Estado de Evolución del Patrimonio Neto", back: "Muestra aportes, distribuciones, resultados y reservas; explica el paso del patrimonio neto inicial al final." },
        { front: "Estado de Flujo de Efectivo", back: "Clasifica los movimientos de efectivo en operativos, de inversión y de financiamiento." },
        { front: "Notas", back: "Explican criterios contables, detalle de rubros, riesgos contingentes y obligaciones asumidas; son parte de los estados." },
        { front: "Informe de auditoría", back: "Dictamen independiente acerca de si las cifras son razonables; no asegura resultados futuros." },
        { front: "Informe del Síndico", back: "Vigilancia societaria y legal de la gestión y la información contable; no es una auditoría contable." }
      ],
      plan: [
        { day: "Día 1", title: "Leer la teoría", detail: "Recorré las ocho secciones y anotá las dudas de vocabulario contable." },
        { day: "Día 2", title: "Memorizar el mapa", detail: "Escribí los nueve componentes y la pregunta que responde cada uno." },
        { day: "Día 3", title: "Recorrer un juego real", detail: "Buscá estados de una empresa que cotiza en la Bolsa y ubicá cada componente." },
        { day: "Día 4", title: "Hacer el TP N°3", detail: "Identificá componentes y funciones; usá Agroempresa Colón como ejemplo." },
        { day: "Día 5", title: "Trazar articulaciones", detail: "Seguí el resultado del Estado de Resultados al Estado de Evolución del Patrimonio Neto y al Estado de Situación Patrimonial." },
        { day: "Día 6", title: "Autoevaluación", detail: "Hacé el quiz y repasá las flashcards que fallaste." },
        { day: "Día 7", title: "Explicar el caso", detail: "Contá Agroempresa Colón en diez minutos, sin mirar el resumen." }
      ],
      session: [
        { time: "20′", title: "Mapa", detail: "Los nueve componentes y sus funciones." },
        { time: "25′", title: "Estados", detail: "Estado de Situación Patrimonial, Estado de Resultados, Estado de Evolución del Patrimonio Neto y Estado de Flujo de Efectivo." },
        { time: "30′", title: "Práctica", detail: "TP N°3 y recorrido del caso Agroempresa Colón." },
        { time: "15′", title: "Cierre", detail: "Quiz, flashcards y pregunta de salida." }
      ],
      exit: "¿Por qué una empresa puede mostrar utilidad y, al mismo tiempo, tener problemas de caja?"
    },

    glossary: [
      { term: "Activo", definition: "Recursos controlados por la empresa con potencial de generar beneficios futuros." },
      { term: "Pasivo", definition: "Obligaciones presentes que la empresa deberá cancelar con recursos." },
      { term: "Patrimonio neto", definition: "Diferencia entre activo y pasivo; es el capital propio de los propietarios." },
      { term: "Devengado", definition: "Criterio por el cual los hechos económicos se registran cuando ocurren, no cuando se cobran o pagan." },
      { term: "Moneda homogénea", definition: "Cifras expresadas en moneda de igual poder adquisitivo, para que sean comparables en el tiempo." },
      { term: "Notas", definition: "Parte integrante de los estados contables que explica criterios, composición de rubros y contingencias." }
    ],

    railQuote: {
      text: "El balance es una foto; el resultado, una película; el flujo de efectivo, la caja que paga las cuentas.",
      source: "Idea de la clase · Capítulo 2"
    },

    sources: [
      {
        type: "material",
        typeLabel: "Material de clase",
        citation: "2026 - Cap. 2 - Estados Contables - Clase 18 03 2026.pdf",
        detail: "Clase 02 · Capítulo 2",
        priority: "Núcleo",
        contributes: "Caso Agroempresa Colón S.A. y recorrido por los componentes.",
        href: "../Clases 2026/2026 - Cap. 2 - Estados Contables - Clase 18 03 2026.pdf",
        available: true
      },
      {
        type: "practice",
        typeLabel: "Práctica",
        citation: "TP N°3: Presentación de estados contables",
        detail: "Práctica de la clase 02",
        priority: "Núcleo",
        contributes: "Consigna para identificar componentes y funciones.",
        href: "../Practica/2026 - Guía de Trabajos Prácticos.pdf",
        available: true
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Fowler Newton, E.: Análisis de estados contables. Cap. 4.",
        detail: "Apoyo del Capítulo 2",
        priority: "Núcleo",
        contributes: "Estructura de los estados y criterios de análisis.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Goxens, M. y Gay, J.: Análisis de estados contables. Prentice Hall. Caps. 6 y 9.",
        detail: "Ampliación del Capítulo 2",
        priority: "Ampliación",
        contributes: "Lectura patrimonial y diagnóstico económico-financiero.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Kennedy y McMullen: Estados financieros. Uthea. Cap. 17.",
        detail: "Ampliación del Capítulo 2",
        priority: "Ampliación",
        contributes: "Análisis de estados financieros y articulación de rubros.",
        available: false
      }
    ]
  };
})();
