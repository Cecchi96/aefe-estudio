(() => {
  window.AEFE_CLASS_CONTENT = window.AEFE_CLASS_CONTENT || {};

  window.AEFE_CLASS_CONTENT["07"] = {
    hero: {
      eyebrow: "CLASE 07 · CAPÍTULO 5",
      title: "Políticas de administración de capital de trabajo",
      question: "¿Cómo se administran las disponibilidades, los créditos, el stock y los pasivos de corto plazo?",
      lead: "La política de capital de trabajo se juega en cuatro frentes: cuánto efectivo mantener, a quién financiar, cuánto stock acumular y cómo pagar. Cada decisión mejora la liquidez a costa de la rentabilidad, o al revés. El capítulo enseña a encontrar el equilibrio.",
      meta: ["27/04/2026", "≈ 40 min de lectura", "8 fuentes"]
    },

    theory: {
      intro: "El capital de trabajo no se administra con una sola receta. Hay cuatro rubros que se mueven todos los días y una misma tensión detrás: tener recursos para operar sin inmovilizar más capital del necesario. Esta clase recorre las decisiones, los controles y las fórmulas que permiten poner esa tensión en números.",
      sections: [
        {
          id: "politica",
          label: "01 / 08",
          kicker: "Marco",
          title: "Cuatro frentes, una misma tensión",
          lead: "Administrar el circulante es decidir cuánto capital inmovilizar en cada rubro y cómo financiarlo. No hay una política óptima en abstracto: hay una política coherente con el ciclo, el sector y el contexto.",
          html: `
            <p>La política de capital de trabajo es el conjunto de reglas que define el volumen y la calidad de las disponibilidades, las cuentas a cobrar, los bienes de cambio y las cuentas por pagar. También incluye cómo se financia ese circulante y quién toma cada decisión. No es una foto: es un conjunto de criterios que se revisa cuando cambia la actividad, la estacionalidad o el costo del dinero.</p>
            <p>Cada peso invertido en el circulante tiene un costo y un beneficio. Más caja o más stock reducen el riesgo de quedarse sin recursos, pero inmovilizan capital y bajan la rotación. Menos caja o menos stock liberan fondos, pero aumentan la probabilidad de incumplir pagos, perder ventas o frenar la producción. La política busca un equilibrio, no un extremo.</p>
            <div class="compare-grid">
              <article class="compare-card">
                <span class="compare-card__label">Más circulante</span>
                <strong class="compare-card__value">Más liquidez</strong>
                <span class="compare-card__detail">Menos riesgo de corto plazo, más capital inmovilizado y menor rotación.</span>
              </article>
              <article class="compare-card">
                <span class="compare-card__label">Menos circulante</span>
                <strong class="compare-card__value">Más rotación</strong>
                <span class="compare-card__detail">Más eficiencia del capital, más exposición a faltantes y a incumplimientos.</span>
              </article>
            </div>
            <p>La comparación con otras empresas sirve como referencia, no como receta. Un comercio minorista con ventas diarias y cobro inmediato necesita menos caja que una empresa que vende a crédito a 90 días; un fabricante con procesos largos necesita más stock que un distribuidor que compra contra pedido. La política se diseña sobre el ciclo propio y se prueba con escenarios.</p>
          `,
          keyIdea: "La política de capital de trabajo no maximiza la liquidez ni la rentabilidad por separado: sostiene la operación con el menor capital posible y un riesgo aceptable.",
          pitfall: "Copiar la política de otra empresa sin considerar el ciclo operativo, el poder de negociación con proveedores y el contexto inflacionario.",
          source: "Presentación Clase 07, Cap. 5; Mondino y Pendás, Cap. 1."
        },
        {
          id: "disponibilidades",
          label: "02 / 08",
          kicker: "Caja",
          title: "Disponibilidades: monto y calendario",
          lead: "El objetivo no es tener mucha caja ni poca: es tener la caja suficiente, en el momento oportuno. El efectivo da libertad, pero también tiene un costo de oportunidad.",
          html: `
            <p>La administración de disponibilidades tiene dos objetivos que se complementan. Primero, mantener un volumen suficiente para atender los pagos y sostener el nivel de actividad sin excesos. Segundo, tener el dinero en el momento oportuno: no alcanza con que el saldo anual sea alto si en la semana de sueldos no hay fondos. La disponibilidad es una cuestión de monto y de calendario.</p>
            <p>Hay tres motivos para mantener efectivo. El <strong>operativo</strong> cubre las erogaciones corrientes: compras, sueldos, impuestos, servicios. El <strong>precautorio</strong> funciona como colchón ante desvíos en los ingresos o en los pagos: cuanto más predecibles son los flujos, menor es el colchón necesario. El <strong>especulativo</strong> busca aprovechar oportunidades financieras que generen un rendimiento extra, como una colocación transitoria de excedentes.</p>
            <p>El volumen de saldos operativos y precautorios depende de varios factores: la estimación de los flujos probables y sus desvíos, la composición y los vencimientos del pasivo, la capacidad de crédito de la empresa, la preferencia de la gerencia por cierta liquidez, la eficiencia en la gestión y, sobre todo, la comparación entre el costo de mantener disponibilidades y el costo de no tenerlas. Ese último punto es clave: la caja no es gratuita.</p>
            <p>El presupuesto de caja es la herramienta central. Ordena cobranzas y pagos por período y muestra los déficits antes de que ocurran. También existen métodos complementarios: fijar el colchón a partir de una cantidad de días de facturación que la empresa decida cubrir o aplicar modelos matemáticos de optimización. En todos los casos, primero se proyecta el flujo; después se decide el saldo.</p>
          `,
          formula: {
            expression: "Saldo final de caja = Saldo inicial + Cobranzas − Pagos",
            legend: [
              ["Saldo inicial", "Dinero disponible al comienzo del período"],
              ["Cobranzas", "Ingresos efectivos del período, no las ventas devengadas"],
              ["Pagos", "Erogaciones efectivas del período, no los costos devengados"]
            ]
          },
          keyIdea: "Primero se proyecta el flujo; después se decide el saldo. El colchón precautorio se dimensiona por la volatilidad de los ingresos, no por una regla fija.",
          pitfall: "Fijar la caja como un porcentaje fijo de las ventas sin mirar el calendario de pagos, la estacionalidad y los vencimientos de deuda.",
          source: "Presentación Clase 07, Cap. 5; Van Horne y Wachowicz, Parte 4."
        },
        {
          id: "control",
          label: "03 / 08",
          kicker: "Control interno",
          title: "Control: arqueos, conciliaciones y funciones separadas",
          lead: "Una política de disponibilidades que no se controla es una intención. Arqueos, conciliaciones y separación de funciones convierten la intención en práctica.",
          html: `
            <p>La gestión de disponibilidades requiere procedimientos para resguardar a la empresa de hurtos, fraudes y errores. El primer principio es separar funciones: tesorería, emisión de órdenes de pago y registración contable no deberían quedar en manos de la misma persona. Si quien cobra también registra y autoriza pagos, el control se vuelve circular y los desvíos pasan desapercibidos.</p>
            <p>El segundo principio es reducir el manejo de efectivo. La recaudación se deposita y los pagos se canalizan por cheque o transferencia, y se conserva solo el efectivo indispensable para operar. Eso mejora la trazabilidad y disminuye el riesgo de pérdida. Además, la empresa necesita informes diarios y semanales: saldos disponibles de efectivo y cuentas bancarias, movimientos de caja y cuentas corrientes, estados de flujo de efectivo y estados patrimoniales. Los informes no son un adorno: son la base para decidir.</p>
            <table class="data-table">
              <thead>
                <tr><th>Control</th><th>Qué verifica</th><th>Qué detecta</th></tr>
              </thead>
              <tbody>
                <tr><td>Arqueo de caja</td><td>Existencia física contra registros</td><td>Faltantes, vales sin respaldo, errores de cambio</td></tr>
                <tr><td>Conciliación bancaria</td><td>Extracto del banco contra contabilidad</td><td>Cheques pendientes, depósitos en tránsito, comisiones, errores</td></tr>
                <tr><td>Controles cruzados</td><td>Una fuente contra otra</td><td>Pagos duplicados, cobranzas no registradas</td></tr>
                <tr><td>Auditoría interna o externa</td><td>Procesos y movimientos</td><td>Debilidades de control y casos reiterados</td></tr>
              </tbody>
            </table>
            <p>El arqueo debe ser sorpresivo y hacerse con una persona distinta de quien maneja la caja. La conciliación bancaria no se limita a comparar saldos: explica cada diferencia y la documenta. Si se hace varios meses después, pierde utilidad: cuando aparece el error, el dinero ya se movió y la decisión ya se tomó.</p>
          `,
          keyIdea: "El control no evita solo el robo: también detecta errores, pagos duplicados y desvíos de tesorería.",
          pitfall: "Hacer arqueos anunciados y conciliar cuando ya cerró el ejercicio; el control llega tarde y no permite corregir.",
          source: "Presentación Clase 07, Cap. 5; Cuatrecasas y otros, Gestión del circulante."
        },
        {
          id: "cobrar",
          label: "04 / 08",
          kicker: "Crédito comercial",
          title: "Cuentas a cobrar: el crédito como herramienta comercial",
          lead: "Vender a crédito no es regalar plata: es financiar al cliente para vender más. La pregunta es si ese financiamiento se paga solo con mayores ventas o se convierte en un costo que la empresa no puede sostener.",
          html: `
            <p>El objetivo de la administración de cuentas a cobrar es mantener un volumen de créditos de la calidad requerida, suficiente para alcanzar y sostener el nivel de actividad, compatible con los objetivos de mercado y con la rentabilidad esperada, y con un nivel de riesgo aceptable. Las cinco dimensiones van juntas: no sirve vender mucho a clientes que no pagan.</p>
            <p>Los factores determinantes son los objetivos de mercado, el riesgo que la empresa está dispuesta a asumir, la competencia, los costos de mantener cuentas a cobrar y la rentabilidad requerida. El crédito funciona como un instrumento comercial para atraer clientes y alcanzar segmentos que necesitan financiación para completar su propio ciclo operativo. En algunos sectores, no ofrecer plazo equivale a quedar fuera del mercado; en otros, el plazo es un diferencial que se paga con precio.</p>
            <p>Cuando se habla de calidad de las cuentas a cobrar, se mira la probabilidad de que el cliente cumpla. Para estimarla se consideran su liquidez, su historial de pagos, su solvencia y las garantías que ofrece. Un cliente con ventas altas pero pagos crónicamente tardíos puede ser más riesgoso que un cliente más chico que cumple siempre. La calidad no se mide por el monto facturado, sino por la probabilidad de cobro.</p>
            <table class="data-table">
              <thead>
                <tr><th>C</th><th>Qué mira</th><th>Pregunta clave</th></tr>
              </thead>
              <tbody>
                <tr><td>Carácter</td><td>Historial y reputación</td><td>¿Cumplió con sus compromisos anteriores?</td></tr>
                <tr><td>Capacidad</td><td>Flujo de fondos</td><td>¿Puede pagar con la operación?</td></tr>
                <tr><td>Capital</td><td>Patrimonio y solidez</td><td>¿Tiene respaldo si el negocio se complica?</td></tr>
                <tr><td>Colateral</td><td>Garantías</td><td>¿Qué puede ejecutarse si no paga?</td></tr>
                <tr><td>Condiciones</td><td>Contexto sectorial y macro</td><td>¿Qué puede pasar fuera del control del cliente?</td></tr>
              </tbody>
            </table>
            <p>Las cinco C son un estándar de crédito, no una garantía. Ordenan la evaluación y obligan a mirar más de una dimensión. La decisión final sigue siendo económica: el beneficio esperado de vender a crédito debe superar los costos de financiar, cobrar y perder incobrables.</p>
          `,
          keyIdea: "El crédito se justifica si el beneficio esperado de las ventas adicionales supera los costos de financiar, cobrar y perder incobrables.",
          pitfall: "Mirar solo el aumento de ventas y no el capital inmovilizado, la mora y los incobrables que esa política trae aparejados.",
          source: "Presentación Clase 07, Cap. 5; Gitman, Cap. 13."
        },
        {
          id: "politica-credito",
          label: "05 / 08",
          kicker: "Decisión",
          title: "Plazo, monto y descuentos: las perillas de la política",
          lead: "La política de crédito se concreta en cuatro perillas: a quién se le vende, con qué plazo, por qué monto y con qué descuento por pago contado. Cada perilla cambia ventas, inversión y riesgo.",
          html: `
            <p>El plazo a otorgar depende del ciclo operativo del cliente y de la empresa, de la probabilidad de cobro y de las condiciones de mercado: competencia, riesgo, inflación. Un plazo más largo puede estimular las ventas, pero inmoviliza más capital y aumenta la exposición a la mora y a la pérdida del poder adquisitivo. El plazo no se elige por imitación: se elige por ciclo y por riesgo.</p>
            <p>El monto de crédito a conceder depende del tipo de producto, del capital disponible, de la tasa de interés vigente y de la probabilidad de cobro. Una práctica habitual es fijar un límite por cliente y revisarlo cuando cambia su situación. El límite no es un premio: es una exposición máxima que la empresa puede soportar.</p>
            <p>El descuento por pago contado desalienta el uso del plazo: acerca el cobro, reduce el saldo en cuentas a cobrar y ahorra los costos de administrar el crédito. Pero tiene un costo: la empresa cobra menos por la venta. Su conveniencia depende de la tasa de interés bancaria, de la inflación esperada y del costo de oportunidad del capital. No es automáticamente bueno ni malo.</p>
            <ul class="styled-list">
              <li><strong>Costos administrativos:</strong> departamento de créditos, cobranza, gastos legales, sistemas y seguimiento de la mora.</li>
              <li><strong>Costos financieros:</strong> costo de oportunidad del capital inmovilizado, incobrables y pérdida por inflación.</li>
            </ul>
            <p>La inversión en cuentas a cobrar se estima con las ventas a crédito y el plazo promedio de cobro. Ejemplo didáctico: si una empresa factura $3.600.000 anuales a crédito y cobra en 45 días, mantiene unos $450.000 inmovilizados. Si su costo de financiamiento es 20% anual, esos recursos le cuestan $90.000 al año, además de la mora y los incobrables. El descuento por pago contado se evalúa con la misma lógica: con 2% de descuento por pago a 10 días y saldo a 30 días, renunciar al descuento equivale a financiarse 20 días a una tasa anual cercana al 36,7%; para el vendedor, ofrecerlo también tiene un costo, porque resigna 2% para cobrar 20 días antes. La decisión depende de la tasa alternativa de cada parte y del riesgo de cobro.</p>
          `,
          formula: {
            expression: "Inversión en cuentas a cobrar = [frac:Ventas anuales a crédito × Plazo de cobro|360]",
            legend: [
              ["Ventas anuales a crédito", "Facturación del período que se cobra a plazo"],
              ["Plazo de cobro", "Días promedio entre la venta y el cobro"],
              ["360", "Días del año comercial"]
            ]
          },
          keyIdea: "Una política de crédito se evalúa completa: ventas, plazo, descuento, incobrables y costo del capital. Aislar una sola variable lleva a decidir mal.",
          pitfall: "Ofrecer un descuento por pago contado sin comparar su costo anual con el costo de financiar las cuentas a cobrar.",
          source: "Presentación Clase 07, Cap. 5; Gitman, Cap. 13; Kennedy y McMullen, Cap. 15."
        },
        {
          id: "stock",
          label: "06 / 08",
          kicker: "Inventarios",
          title: "Bienes de cambio: costos, lote óptimo y sus límites",
          lead: "El stock asegura continuidad: alimenta la producción y el mercado. Pero cada unidad guardada inmoviliza capital, ocupa espacio y puede perder valor. La política busca el punto en que el costo total es mínimo.",
          html: `
            <p>El objetivo principal de los bienes de cambio es mantener un volumen suficiente para atender la demanda, teniendo en cuenta las demoras en la entrega y las variaciones de la demanda. En contextos inflacionarios aparece un objetivo secundario: resguardar el valor del capital mediante compras especulativas. Ese objetivo no es universal: si la demanda cae o el costo de mantener sube, la compra especulativa puede destruir valor.</p>
            <p>Hay tres razones para tener stock. Las <strong>operativas</strong> atienden la demanda esperada y permiten que la producción no se detenga. Las <strong>precautorias</strong> cubren la incertidumbre de la demanda o de la entrega. Las <strong>especulativas</strong> buscan resultados por tenencia positivos en procesos inflacionarios. La empresa decide qué comprar, cuánto comprar y cuándo comprar; cada pregunta tiene una lógica distinta.</p>
            <p>El volumen depende de la demanda esperada, de los costos de mantener, de ordenar y de quedarse sin stock, del método de abastecimiento y de la capacidad de producción. Ordenar más seguido reduce el inventario promedio pero aumenta los costos administrativos y de transporte; ordenar grandes lotes reduce esos costos pero aumenta el capital inmovilizado, el espacio y la obsolescencia.</p>
            <table class="data-table">
              <thead>
                <tr><th>Costo</th><th>Qué incluye</th><th>Cómo se mueve</th></tr>
              </thead>
              <tbody>
                <tr><td>De ordenar</td><td>Administración, transporte, inspección, recepción</td><td>Sube con la cantidad de pedidos</td></tr>
                <tr><td>De mantener</td><td>Capital, espacio, seguros, obsolescencia, mermas</td><td>Sube con el nivel promedio de stock</td></tr>
                <tr><td>De faltante</td><td>Ventas perdidas, penalidades, paradas de producción</td><td>Sube cuando el stock no alcanza</td></tr>
              </tbody>
            </table>
            <p>El lote económico de compra (EOQ) busca el tamaño de pedido que minimiza la suma de los costos de ordenar y de mantener. Se basa en supuestos fuertes: un solo artículo, demanda constante y conocida, tiempo de entrega constante, sin faltantes, recepción completa del lote, costo unitario constante y costo de mantenimiento proporcional al inventario promedio. Cuando esos supuestos no se cumplen, el resultado es una referencia, no una verdad.</p>
          `,
          formula: {
            expression: "Q° = √([frac:2 × co × d|cm])",
            legend: [
              ["co", "Costo administrativo de generar un pedido"],
              ["d", "Demanda esperada del período"],
              ["cm", "Costo de mantenimiento unitario por período"]
            ]
          },
          keyIdea: "El lote óptimo no minimiza el inventario ni el costo de ordenar: minimiza la suma de ordenar y mantener.",
          pitfall: "Usar el EOQ con demanda estacional, descuentos por cantidad o tiempos de entrega variables, y creer que el resultado es exacto.",
          source: "Presentación Clase 07, Cap. 5; Van Horne y Wachowicz, Parte 4; Gitman, Cap. 14."
        },
        {
          id: "reposicion",
          label: "07 / 08",
          kicker: "Sistemas",
          title: "Reposición: punto de pedido, seguridad e inventario meta",
          lead: "Saber cuánto comprar no alcanza: hay que decidir cuándo. La revisión continua y la revisión periódica responden esa pregunta con lógicas distintas y niveles de stock distintos.",
          html: `
            <p>En el sistema de <strong>revisión continua</strong> se compra una cantidad fija, que puede coincidir con el lote óptimo, cuando el stock llega a un nivel predeterminado. El inventario se controla después de cada movimiento. El punto de pedido es la demanda promedio durante el tiempo de entrega más el stock de seguridad. Ejemplo didáctico: si el proveedor tarda 10 días, la demanda diaria es 40 unidades y se quieren 100 unidades de colchón, el pedido se emite al llegar a 500 unidades.</p>
            <p>El <strong>stock de seguridad</strong> cubre la incertidumbre. Se calcula como el factor de servicio elegido multiplicado por el desvío de la demanda durante el tiempo de entrega. Cuanto mayor sea el nivel de servicio que se quiere dar, mayor será el colchón; cuanto más variable sea la demanda o la entrega, también. El stock de seguridad no es un castigo: es el precio de no perder ventas por faltantes.</p>
            <p>En el sistema de <strong>revisión periódica</strong> se revisa el inventario a intervalos fijos, por ejemplo una vez por semana, y se pide lo necesario para alcanzar un inventario meta. No hay punto de reorden: hay un objetivo. El inventario meta cubre la demanda del intervalo entre revisiones más el tiempo de entrega, más el stock de seguridad. La cantidad a pedir varía según el consumo del período anterior.</p>
            <p>La revisión periódica tiene una ventaja: la reposición se programa con anticipación y se necesitan menos registros. La desventaja es que el inventario promedio suele ser más alto, porque hay que cubrir todo el intervalo hasta la próxima revisión. La elección depende de los períodos de reposición, del tipo de sistema de registro y del costo del artículo. Los sistemas combinados usan revisión periódica con un punto de pedido: si el stock cae por debajo de ese nivel antes de la revisión, se adelanta la orden.</p>
            <table class="data-table">
              <thead>
                <tr><th>Aspecto</th><th>Revisión continua</th><th>Revisión periódica</th></tr>
              </thead>
              <tbody>
                <tr><td>Disparador</td><td>Punto de pedido</td><td>Fecha de revisión</td></tr>
                <tr><td>Cantidad</td><td>Fija, por ejemplo el lote óptimo</td><td>Variable, hasta el inventario meta</td></tr>
                <tr><td>Control</td><td>Después de cada movimiento</td><td>A intervalos fijos</td></tr>
                <tr><td>Inventario promedio</td><td>Más bajo</td><td>Más alto</td></tr>
                <tr><td>Registros</td><td>Más exigentes</td><td>Más simples</td></tr>
              </tbody>
            </table>
          `,
          formula: {
            expression: "Pp = (te × Ddp) + Ss",
            legend: [
              ["te", "Tiempo de entrega del proveedor"],
              ["Ddp", "Demanda diaria promedio"],
              ["Ss", "Stock de seguridad"]
            ]
          },
          keyIdea: "El punto de pedido protege el tiempo de entrega; el stock de seguridad protege la incertidumbre. Son dos cosas distintas y se suman.",
          pitfall: "Confundir el punto de pedido con el stock de seguridad, o usar la demanda anual en lugar de la demanda durante el tiempo de entrega.",
          source: "Presentación Clase 07, Cap. 5; Van Horne y Wachowicz, Parte 4; Cuatrecasas y otros."
        },
        {
          id: "pagar",
          label: "08 / 08",
          kicker: "Financiamiento",
          title: "Cuentas por pagar: financiarse sin perder el control",
          lead: "El pasivo de corto plazo no es solo deuda bancaria: proveedores, salarios, impuestos y operaciones de mercado financian el ciclo. Cada fuente tiene un costo, un plazo y una exigencia distinta.",
          html: `
            <p>El objetivo de la administración de cuentas por pagar es mantener un volumen de financiamiento que acompañe al ciclo operativo, con un costo que la rentabilidad pueda absorber, y calzar los vencimientos de la deuda con el tiempo que tarda el activo circulante en convertirse en caja. Si la deuda vence antes de que el activo se convierta en caja, aparece la necesidad de refinanciar, y con ella el riesgo. Los pasivos de corto plazo pueden ser comerciales (proveedores, acreedores varios), financieros (bancarios, bursátiles, otros), sociales (salarios) o fiscales (impuestos, contribuciones previsionales y aportes sociales). No todos son iguales: algunos son obligatorios y tienen vencimientos rígidos; otros se negocian con el proveedor o con el banco. La empresa debe saber qué fuente está usando para financiar qué parte del ciclo.</p>
            <p>El crédito comercial es fácil de obtener, se renueva con la actividad, se adapta al volumen de compras y normalmente no exige garantías colaterales. Su costo es implícito: si el proveedor ofrece un descuento por pago contado y la empresa no lo toma, está pagando por financiarse. También puede haber esperas y presiones de cobro que afectan la relación comercial. El crédito de proveedores parece gratis, pero no siempre lo es.</p>
            <p>El costo del crédito comercial se calcula comparando el descuento resignado con el precio neto y anualizando por los días adicionales de plazo. Ejemplo didáctico: con 2% de descuento por pago a 10 días y saldo a 30 días, el costo es 2 sobre 98 multiplicado por 360 sobre 20, aproximadamente 36,7% anual. Si la empresa puede financiarse a una tasa menor, renunciar al descuento es caro; si su alternativa es más cara, puede tener sentido estirar el pago, siempre que no dañe el abastecimiento.</p>
            <table class="data-table">
              <thead>
                <tr><th>Fuente</th><th>Costo</th><th>Garantía</th><th>Flexibilidad</th></tr>
              </thead>
              <tbody>
                <tr><td>Proveedores</td><td>Implícito: descuento resignado</td><td>Normalmente no</td><td>Alta: acompaña el volumen de compras</td></tr>
                <tr><td>Banco</td><td>Tasa, comisiones, mantenimiento</td><td>Pagaré, garantía, carpeta de crédito</td><td>Media: requiere aprobación y cumplimiento</td></tr>
                <tr><td>Mercado bursátil</td><td>Tasa, aforo, comisiones</td><td>Valores en caución o cheques</td><td>Media: depende de la liquidez del mercado</td></tr>
              </tbody>
            </table>
            <p>El crédito bancario proviene de las entidades reguladas por la Ley 21.526 de Entidades Financieras. Requiere una cuenta corriente disponible, genera costos de mantenimiento, suele usarse para financiar capital circulante y exige más formalidades: carpeta de crédito, garantías y cumplimiento estricto. Las tasas suelen ser altas y pueden incorporar cobertura por inflación. Las operaciones típicas incluyen créditos directos con pagaré a sola firma, descuento de pagarés de terceros o cheques, adelantos en cuenta corriente, negociación de cheques y factoring. Las operaciones bursátiles ofrecen otras alternativas: los cheques de pago diferido pueden ser patrocinados, avalados o endosados, y cada modalidad cambia quién respalda el pago. La caución bursátil permite que un tomador obtenga fondos ofreciendo una cartera de valores, con un aforo o límite de financiamiento. El inversor que presta recibe al vencimiento el capital más un rendimiento cierto. La caución no transfiere la propiedad de los títulos: los inmoviliza por un plazo determinado.</p>
          `,
          keyIdea: "El crédito de proveedores parece gratis, pero el descuento que se resigna tiene un costo anual que puede superar al bancario.",
          pitfall: "Financiar activos fijos de largo plazo con pasivos de corto plazo, o estirar pagos sin medir el costo del descuento perdido y el riesgo de desabastecimiento.",
          source: "Presentación Clase 07, Cap. 5; Gitman, Cap. 14; Van Horne y Wachowicz, Parte 4."
        }
      ]
    },

    formulaGroups: [
      { id: "cobrar", label: "Cuentas a cobrar" },
      { id: "stock", label: "Bienes de cambio" },
      { id: "pagar", label: "Cuentas por pagar" }
    ],

    formulas: [
      {
        id: "inversion-cobrar",
        group: "cobrar",
        name: "Inversión en cuentas a cobrar",
        expression: "Inversión en cuentas a cobrar = [frac:Ventas anuales a crédito × Plazo de cobro|360]",
        variables: ["Ventas anuales a crédito: facturación del período que se cobra a plazo", "Plazo de cobro: días promedio entre la venta y el cobro", "360: días del año comercial"],
        measures: "El capital inmovilizado en el financiamiento a clientes.",
        reads: "Si las ventas a crédito son $3.600.000 y el plazo promedio es de 45 días, la inversión es $450.000.",
        pitfall: "Usar las ventas totales cuando una parte se cobra de contado, o mezclar el plazo promedio con el plazo nominal.",
        theoryId: "politica-credito"
      },
      {
        id: "lote-optimo",
        group: "stock",
        name: "Lote económico de compra",
        expression: "Q° = √([frac:2 × co × d|cm])",
        variables: ["co: costo administrativo de generar un pedido", "d: demanda esperada del período", "cm: costo de mantenimiento unitario por período"],
        measures: "El tamaño de pedido que minimiza la suma de los costos de ordenar y de mantener inventario.",
        reads: "Con co = $100, d = 10.000 unidades y cm = $2, el lote óptimo es 1.000 unidades.",
        pitfall: "Aplicarlo con demanda estacional, descuentos por cantidad o tiempos de entrega variables.",
        theoryId: "stock"
      },
      {
        id: "punto-pedido",
        group: "stock",
        name: "Punto de pedido",
        expression: "Pp = (te × Ddp) + Ss",
        variables: ["te: tiempo de entrega del proveedor", "Ddp: demanda diaria promedio", "Ss: stock de seguridad"],
        measures: "El nivel de inventario que dispara una nueva orden en el sistema de revisión continua.",
        reads: "Con te = 10 días, Ddp = 40 unidades por día y Ss = 100, el pedido se emite al llegar a 500 unidades.",
        pitfall: "Usar la demanda anual en lugar de la demanda diaria durante el tiempo de entrega.",
        theoryId: "reposicion"
      },
      {
        id: "stock-seguridad",
        group: "stock",
        name: "Stock de seguridad",
        expression: "Ss = z × σ",
        variables: ["z: factor asociado al nivel de servicio elegido", "σ: desvío de la demanda durante el tiempo de entrega"],
        measures: "El colchón que cubre variaciones imprevistas de demanda o de entrega.",
        reads: "Con z = 2 y σ = 50 unidades, el stock de seguridad es 100 unidades.",
        pitfall: "Fijar el stock de seguridad por intuición y no revisarlo cuando cambia la variabilidad de la demanda.",
        theoryId: "reposicion"
      },
      {
        id: "inventario-meta",
        group: "stock",
        name: "Inventario meta",
        expression: "T = (p + te) × Ddp + Ss",
        variables: ["p: tiempo entre revisiones; si se parte del lote, p = Q sobre Ddp", "te: tiempo de entrega", "Ddp: demanda diaria promedio", "Ss: stock de seguridad"],
        measures: "El nivel al que se repone el inventario en el sistema de revisión periódica.",
        reads: "Con p = 7 días, te = 10 días, Ddp = 40 y Ss = 100, el inventario meta es 780 unidades.",
        pitfall: "Usar el punto de pedido como inventario meta, o revisar el stock sin ajustar el objetivo por el consumo del período.",
        theoryId: "reposicion"
      },
      {
        id: "costo-credito-comercial",
        group: "pagar",
        name: "Costo del crédito comercial",
        expression: "K = [frac:Descuento|Precio neto] × [frac:360|Días adicionales]",
        variables: ["Descuento: monto del descuento ofrecido por pago contado", "Precio neto: precio de la factura menos el descuento", "Días adicionales: plazo sin descuento menos plazo con descuento"],
        measures: "El costo anual implícito de renunciar al descuento por pago contado.",
        reads: "Con 2% de descuento por pago a 10 días y saldo a 30 días, el costo es [frac:2|98] × [frac:360|20] ≈ 36,7% anual.",
        pitfall: "Comparar el 2% del descuento con la tasa anual sin anualizarlo por los días que se posterga el pago.",
        theoryId: "pagar"
      }
    ],

    tools: [
      {
        id: "cinco-c",
        group: "cobrar",
        name: "Las 5 C del crédito",
        description: "Un estándar para evaluar el riesgo de crédito de un cliente antes de otorgar plazo. No reemplaza el análisis de los estados contables, pero ordena la decisión.",
        points: [
          "Carácter: historial de cumplimiento y reputación comercial.",
          "Capacidad: flujo de fondos disponible para pagar la deuda.",
          "Capital: patrimonio y solidez financiera del cliente.",
          "Colateral: bienes o garantías que respaldan el crédito.",
          "Condiciones: contexto del sector y de la economía que pueden afectar el pago."
        ],
        source: "Presentación Clase 07, Cap. 5; Gitman, Cap. 13."
      },
      {
        id: "revisiones",
        group: "stock",
        name: "Revisión continua vs. revisión periódica",
        description: "Dos lógicas para decidir cuándo reponer stock. La elección depende del valor del artículo, del volumen de registros y de la regularidad del consumo.",
        points: [
          "Revisión continua: se controla el stock después de cada movimiento y se pide una cantidad fija al llegar al punto de pedido.",
          "Revisión periódica: se revisa a intervalos fijos y se pide lo necesario para llegar al inventario meta.",
          "Continua: menos stock promedio, más registros y control.",
          "Periódica: menos registros, pero inventario promedio más alto.",
          "Combinada: revisión periódica con punto de pedido para adelantar la orden si el stock cae antes."
        ],
        source: "Presentación Clase 07, Cap. 5; Van Horne y Wachowicz, Parte 4."
      }
    ],

    practice: {
      tp: "TP N°8 y TP N°10",
      title: "Capital de trabajo, financiamiento y gestión del circulante",
      description: "El TP N°8 proyecta el capital de trabajo requerido, la generación de fondos y la sensibilidad ante cambios de plazos y precios. El TP N°10 baja esa lógica a la gestión diaria: política de crédito, stock, disponibilidades y financiamiento de corto plazo.",
      excel: "../Practica/2026 - TP N°8 - Capital de trabajo, necesidad de financiamiento y análisis de sensibilidad.xlsx",
      guide: "../Practica/2026 - Guía de Trabajos Prácticos.pdf",
      objectives: [
        "Determinar el capital de trabajo requerido y la necesidad de financiamiento a partir de duraciones y costos.",
        "Medir la sensibilidad del capital de trabajo ante cambios en plazos, precios y condiciones de proveedores.",
        "Evaluar políticas de crédito, stock y financiamiento de corto plazo comparando rentabilidad y riesgo.",
        "Convertir el diagnóstico en decisiones de tesorería, cobranza e inventario."
      ],
      guided: {
        title: "Ejercicio guiado · SERES S.A. (TP 8.1)",
        intro: "El TP 8.1 parte de precios, costos y duraciones para proyectar el capital de trabajo. Recorré el cálculo por partes: primero el ciclo, después las erogaciones y al final la sensibilidad.",
        steps: [
          {
            title: "Ordená el ciclo operativo",
            prompt: "Identificá las duraciones de materia prima, proceso, productos terminados, créditos y financiamiento de proveedores. ¿Cómo se arma el ciclo?",
            hint: "Sumá los días que el capital está inmovilizado desde la compra hasta el cobro; separá el financiamiento de proveedores porque no financia los mismos costos.",
            answer: "Materia prima 30 días + proceso 10 + productos terminados 40 + créditos 180 = 260 días de ciclo operativo. Los proveedores financian 60 días de materia prima y 15 días de mano de obra y gastos; no se restan de forma directa porque cada plazo se aplica a una base de costos distinta."
          },
          {
            title: "Separá costos erogables de no erogables",
            prompt: "Con costos fijos de $250.000, de los cuales $120.000 son no erogables, y un nivel de 25.000 unidades, calculá los costos fijos erogables y la contribución unitaria.",
            hint: "Precio $40, materia prima $12, mano de obra y gastos $10. La contribución unitaria es precio menos costo variable unitario.",
            answer: "Costos fijos erogables = $250.000 − $120.000 = $130.000. Costo variable unitario = $12 + $10 = $22. Contribución unitaria = $40 − $22 = $18. Ventas = 25.000 × $40 = $1.000.000; contribución total = $450.000; resultado = $450.000 − $250.000 = $200.000."
          },
          {
            title: "Calculá la inversión de un rubro",
            prompt: "Estimá la inversión en materia prima y en créditos. Usá el costo anual, dividí por 360 para obtener el costo diario y multiplicá por los días de inmovilización.",
            hint: "Materia prima: 25.000 unidades × $12 = $300.000 anuales, 30 días. Créditos: ventas de $1.000.000 anuales, 180 días.",
            answer: "Materia prima: $300.000 sobre 360 = $833,33 por día; × 30 días = $25.000. Créditos: $1.000.000 sobre 360 = $2.777,78 por día; × 180 días = $500.000. Proveedores de materia prima: $300.000 sobre 360 × 60 = $50.000. La planilla completa producción, productos terminados, mano de obra y gastos con la misma lógica."
          },
          {
            title: "Analizá la sensibilidad",
            prompt: "Elegí uno de los escenarios del TP: menor plazo de productos terminados, aumento de precio, mayor plazo de créditos o menor financiamiento de proveedores. ¿Qué cambia y por qué?",
            hint: "Pensá qué base de costos se multiplica por los días y qué pasa con la contribución cuando cambia el precio.",
            answer: "Si baja el plazo de productos terminados, se libera el costo diario de producción multiplicado por los días que se reducen. Si sube el precio, aumentan las ventas y la inversión en créditos, pero también la contribución marginal; el efecto neto se lee en la planilla. Si sube el plazo de créditos, se inmoviliza más capital en cuentas a cobrar. Si baja el financiamiento de proveedores de mano de obra y gastos, aumenta la necesidad de capital."
          }
        ]
      },
      exercises: [
        { code: "8.1", title: "SERES S.A.", focus: "Capital de trabajo requerido, generación provisoria y definitiva de fondos, y sensibilidad de plazos y precios.", href: "../Practica/2026 - TP N°8 - Capital de trabajo, necesidad de financiamiento y análisis de sensibilidad.xlsx" },
        { code: "10.1", title: "CANTÓN S.A.", focus: "Política de crédito, margen, incobrables y financiamiento bancario en dólares.", href: "../Practica/2026 - TP N°10 Gestión del Capital de Trabajo.xlsx" },
        { code: "10.2", title: "BAMBI S.A.", focus: "Lote de compra, costos de mantenimiento, inflación y rentabilidad.", href: "../Practica/2026 - TP N°10 Gestión del Capital de Trabajo.xlsx" },
        { code: "10.3", title: "YAGUARETÉ S.A.", focus: "Cambio de política de compras y crédito, capital de trabajo y elección de financiamiento.", href: "../Practica/2026 - TP N°10 Gestión del Capital de Trabajo.xlsx" }
      ],
      tips: [
        "Separá siempre costos erogables de no erogables: el capital de trabajo se financia con salidas de caja, no con amortizaciones.",
        "Trabajá con días y tasas en la misma unidad. Si la tasa es anual, el plazo también debe expresarse en años o en días sobre 360.",
        "En sensibilidad, cambiá una variable por vez y explicá el efecto; después combiná escenarios para ver si el riesgo se acumula."
      ]
    },

    quiz: {
      questions: [
        {
          q: "¿Cuál es el objetivo de la administración de disponibilidades?",
          options: [
            "Mantener el mayor saldo posible para eliminar todo riesgo.",
            "Mantener un volumen suficiente para los pagos, disponible en el momento oportuno y sin excesos.",
            "Minimizar el saldo de caja todos los días, aunque haya que postergar pagos.",
            "Invertir todo el excedente en bienes de cambio."
          ],
          correct: 1,
          explanation: "El objetivo tiene dos partes: volumen suficiente para atender los pagos y sostener la actividad sin excesos, y disponibilidad en el momento oportuno. Maximizar o minimizar el saldo sin mirar el calendario no es una política."
        },
        {
          q: "Una empresa recibe ventas con fuerte estacionalidad y no puede predecir con precisión cuándo cobrará. ¿Qué motivo explica el colchón de efectivo que mantiene?",
          options: [
            "El motivo operativo.",
            "El motivo precautorio.",
            "El motivo especulativo.",
            "El motivo fiscal."
          ],
          correct: 1,
          explanation: "El motivo precautorio cubre desvíos imprevistos en los flujos de ingresos o pagos. Cuanto más predecibles son los flujos, menor es el colchón necesario; cuanto más volátiles, mayor."
        },
        {
          q: "En las 5 C del crédito, ¿cuál se refiere a la disposición histórica del cliente a cumplir sus pagos?",
          options: [
            "Capacidad.",
            "Capital.",
            "Carácter.",
            "Colateral."
          ],
          correct: 2,
          explanation: "El carácter mira el historial y la reputación de pago. La capacidad mira el flujo de fondos; el capital, el patrimonio; el colateral, las garantías."
        },
        {
          q: "Si la demanda anual se duplica y los demás parámetros del lote óptimo se mantienen, ¿qué ocurre con Q°?",
          options: [
            "Se duplica.",
            "Aumenta aproximadamente 1,41 veces.",
            "Se reduce a la mitad.",
            "No cambia."
          ],
          correct: 1,
          explanation: "Q° depende de la raíz cuadrada de la demanda. Si la demanda se duplica, el lote aumenta por un factor cercano a la raíz de 2, es decir, 1,41."
        },
        {
          q: "¿Qué diferencia hay entre el punto de pedido y el stock de seguridad?",
          options: [
            "Son lo mismo: ambos se calculan con z y σ.",
            "El punto de pedido es el nivel que dispara la orden e incluye la demanda durante la entrega; el stock de seguridad cubre la incertidumbre.",
            "El stock de seguridad se usa solo en revisión periódica.",
            "El punto de pedido se calcula como z × σ."
          ],
          correct: 1,
          explanation: "El punto de pedido es la demanda esperada durante el tiempo de entrega más el stock de seguridad. El stock de seguridad es el colchón que cubre variaciones imprevistas; se calcula con z y σ."
        },
        {
          q: "Una empresa compra con plazo de 30 días y descuento de 2% por pago a 10 días. ¿Qué implica renunciar al descuento?",
          options: [
            "Un costo nulo, porque el proveedor financia gratis.",
            "Un costo anual cercano al 36,7%, que debe compararse con la tasa de financiamiento alternativa.",
            "Un costo anual exactamente igual a 2%.",
            "Un beneficio, porque se paga más tarde."
          ],
          correct: 1,
          explanation: "Renunciar al descuento equivale a pagar 2% más por 20 días adicionales. Anualizado, el costo es 2 sobre 98 multiplicado por 360 sobre 20, aproximadamente 36,7%. Se compara con la tasa a la que la empresa puede financiarse."
        }
      ],
      open: [
        "¿Por qué una empresa puede quebrar aun con utilidad contable? Relacioná la respuesta con las disponibilidades y el calendario de pagos.",
        "¿Qué información necesitarías para decidir si conviene ofrecer un descuento por pago contado? Enumerá los costos y beneficios que compararías."
      ]
    },

    review: {
      summary: [
        "La política de capital de trabajo decide volumen y calidad de disponibilidades, cuentas a cobrar, bienes de cambio y cuentas por pagar, y cómo se financian.",
        "La caja se administra por monto y por calendario. Los motivos operativo, precautorio y especulativo explican por qué se mantiene efectivo.",
        "El control se apoya en separación de funciones, arqueos sorpresivos, conciliaciones bancarias y auditorías.",
        "El crédito a clientes es una herramienta comercial: se evalúa con las 5 C y se compara el beneficio de las ventas con el costo de financiar, cobrar y perder incobrables.",
        "El stock se gestiona con lote óptimo, punto de pedido, stock de seguridad e inventario meta. El crédito de proveedores tiene un costo implícito que se anualiza."
      ],
      pitfalls: [
        "Confundir saldo mínimo de caja con saldo cero: la empresa necesita un colchón para operar y para cubrir desvíos.",
        "Vender a crédito sin medir la inversión en cuentas a cobrar, la mora y los incobrables.",
        "Usar el EOQ fuera de sus supuestos, como si la demanda y los tiempos de entrega fueran siempre constantes.",
        "Creer que el crédito de proveedores es gratuito y no calcular el costo de renunciar al descuento."
      ],
      flashcards: [
        { front: "Disponibilidades", back: "Efectivo y valores realizables de alta liquidez. El objetivo es mantener un volumen suficiente y oportuno, sin excesos." },
        { front: "Motivo precautorio", back: "Colchón para desvíos imprevistos en cobros y pagos. Es menor cuando los flujos son predecibles y mayor cuando son volátiles." },
        { front: "Las 5 C", back: "Carácter, capacidad, capital, colateral y condiciones. Son estándares para evaluar el riesgo de crédito de un cliente." },
        { front: "Lote económico de compra", back: "Q° = raíz de (2 × co × d sobre cm). Minimiza la suma de los costos de ordenar y de mantener inventario." },
        { front: "Punto de pedido", back: "Pp = demanda durante el tiempo de entrega + stock de seguridad. Es el nivel que dispara la orden en revisión continua." },
        { front: "Stock de seguridad", back: "Ss = z × σ. Protege contra variaciones de demanda o demoras en la entrega." },
        { front: "Inventario meta", back: "T = (p + te) × Ddp + Ss. Se usa en revisión periódica: se pide lo necesario para llegar a ese nivel." },
        { front: "Costo del crédito comercial", back: "K = (descuento sobre precio neto) × (360 sobre días adicionales). Mide el costo anual de renunciar al descuento." }
      ],
      plan: [
        { day: "Día 1", title: "Leer y mapear", detail: "Recorré las ocho secciones y anotá qué decisión toma cada una." },
        { day: "Día 2", title: "Formulario activo", detail: "Reescribí las seis fórmulas y resolvé un ejemplo numérico de cada una." },
        { day: "Día 3", title: "TP8.1 · SERES", detail: "Proyectá el capital de trabajo y la generación de fondos." },
        { day: "Día 4", title: "TP10 · política de crédito", detail: "Trabajá CANTÓN y compará la política actual con la nueva." },
        { day: "Día 5", title: "TP10 · stock y financiamiento", detail: "Resolvé BAMBI y YAGUARETÉ; mirá el costo del crédito comercial." },
        { day: "Día 6", title: "Quiz y flashcards", detail: "Hacé la autoevaluación y repasá las tarjetas que fallaste." },
        { day: "Día 7", title: "Explicar de memoria", detail: "Contá la política de circulante en diez minutos, con un ejemplo." }
      ],
      session: [
        { time: "25′", title: "Teoría", detail: "Los cuatro rubros y la tensión entre liquidez y rentabilidad." },
        { time: "25′", title: "Formulario", detail: "EOQ, punto de pedido, stock de seguridad, inventario meta y costo del crédito comercial." },
        { time: "30′", title: "Práctica", detail: "TP8.1 y una comparación de políticas del TP10." },
        { time: "10′", title: "Cierre", detail: "Quiz, flashcards y pregunta de salida." }
      ],
      exit: "¿Qué decisión de capital de trabajo tomarías si el ciclo operativo se alarga y el banco sube la tasa de interés?"
    },

    glossary: [
      { term: "Disponibilidades", definition: "Efectivo en caja y bancos y valores realizables de alta liquidez. Se administran por monto y por momento de disponibilidad." },
      { term: "Cuentas a cobrar", definition: "Créditos otorgados a clientes por ventas a plazo. Inmovilizan capital y tienen riesgo de mora e incobrabilidad." },
      { term: "Punto de pedido", definition: "Nivel de inventario que dispara una nueva orden en revisión continua. Incluye la demanda durante el tiempo de entrega y el stock de seguridad." },
      { term: "Stock de seguridad", definition: "Colchón de inventario que cubre variaciones imprevistas de la demanda o demoras en la entrega." },
      { term: "Crédito comercial", definition: "Financiamiento que otorgan los proveedores al vender a plazo. Su costo es implícito y se mide por el descuento al que se renuncia." },
      { term: "Caución bursátil", definition: "Operación en la que un tomador obtiene fondos entregando valores en garantía, con un aforo, sin transferir su propiedad." }
    ],

    railQuote: {
      text: "La política de capital de trabajo no maximiza la liquidez: sostiene la operación con el menor capital posible y un riesgo aceptable.",
      source: "Síntesis de la clase 07"
    },

    sources: [
      {
        type: "material",
        typeLabel: "Material de clase",
        citation: "2026 - Cap. 5 - Políticas de Administración de Capital de Trabajo - Clase 27 04 2026.pdf",
        detail: "Presentación de la clase 07 · Capítulo 5",
        priority: "Núcleo",
        contributes: "Estructura de la clase, motivos de liquidez, EOQ, sistemas de reposición y financiamiento de corto plazo.",
        href: "../Clases 2026/2026 - Cap. 5 - Políticas de Administración de Capital de Trabajo - Clase 27 04 2026.pdf",
        available: true
      },
      {
        type: "practice",
        typeLabel: "Práctica",
        citation: "TP N°8: Capital de trabajo, necesidad de financiamiento y análisis de sensibilidad",
        detail: "Práctica de la clase 07",
        priority: "Núcleo",
        contributes: "Proyección del capital de trabajo y sensibilidad ante cambios de plazos y precios.",
        href: "../Practica/2026 - TP N°8 - Capital de trabajo, necesidad de financiamiento y análisis de sensibilidad.xlsx",
        available: true
      },
      {
        type: "practice",
        typeLabel: "Práctica",
        citation: "TP N°10: Gestión del capital de trabajo y financiamiento de corto plazo",
        detail: "Práctica de la clase 07",
        priority: "Núcleo",
        contributes: "Políticas de crédito, stock, disponibilidades y elección de financiamiento.",
        href: "../Practica/2026 - TP N°10 Gestión del Capital de Trabajo.xlsx",
        available: true
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Cuatrecasas Arbós, L. y otros: Gestión del circulante. Profit Editorial.",
        detail: "Clase 07 · Capítulo 5",
        priority: "Núcleo",
        contributes: "Gestión operativa del circulante y control de tesorería.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Van Horne, J. y Wachowicz, J.: Fundamentos de Administración Financiera. Prentice Hall. Parte 3: Cap. 6; Parte 4: Caps. 8–11.",
        detail: "Clase 07 · Capítulo 5",
        priority: "Núcleo",
        contributes: "Administración de efectivo, créditos e inventarios; análisis financiero de corto plazo.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Mondino, D. y Pendás, E.: Finanzas para empresas competitivas. Granica. Cap. 1.",
        detail: "Clase 07 · Capítulo 5",
        priority: "Núcleo",
        contributes: "Marco de gestión y decisiones de corto plazo.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Gitman, L.: Principios de Administración Financiera. 11ª ed. Pearson. Parte 5: Caps. 13 y 14.",
        detail: "Clase 07 · Capítulo 5",
        priority: "Núcleo",
        contributes: "Política de crédito y administración de inventarios.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Kennedy y McMullen: Estados financieros. Uthea. Cap. 15.",
        detail: "Clase 07 · Capítulo 5",
        priority: "Ampliación",
        contributes: "Análisis del capital de trabajo mediante razones.",
        available: false
      }
    ]
  };
})();
