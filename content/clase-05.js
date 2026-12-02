(() => {
  window.AEFE_CLASS_CONTENT = window.AEFE_CLASS_CONTENT || {};

  window.AEFE_CLASS_CONTENT["05"] = {
    hero: {
      eyebrow: "CLASE 05 · CAPÍTULO 3",
      title: "Estructura de la inversión y del financiamiento",
      question: "¿Cómo se relacionan el plazo de la inversión y el plazo del financiamiento?",
      lead: "Toda empresa es, a la vez, un conjunto de activos y un conjunto de fuentes de fondos. La pregunta central no es solo cuánto invertir, sino con qué plazo y con qué riesgo se financia esa inversión.",
      meta: ["06/04/2026", "≈ 35 min de lectura", "8 fuentes"]
    },

    theory: {
      intro: "El balance tiene dos caras que se explican mutuamente. El activo muestra dónde está puesto el dinero; el pasivo y el patrimonio neto, quién lo puso y con qué derecho lo puede reclamar. Este capítulo propone leer esas dos caras juntas, porque la salud financiera no depende de cuánto se invierte ni de cuánto se debe por separado, sino de cómo se corresponden los plazos, los riesgos y los costos.",
      sections: [
        {
          id: "dos-caras",
          label: "01 / 08",
          kicker: "Punto de partida",
          title: "Inversión y financiamiento: dos caras del mismo balance",
          lead: "El activo muestra en qué se puso el dinero; el pasivo y el patrimonio neto, de dónde salió. Ninguna de las dos columnas se entiende sin la otra.",
          html: `
            <p>El balance de una empresa se puede leer en dos direcciones. Hacia la izquierda, el activo muestra en qué se aplicaron los fondos: efectivo, créditos, inventarios, máquinas, marcas. Hacia la derecha, el pasivo y el patrimonio neto muestran de dónde salieron esos fondos: deudas con terceros y aportes o ganancias de los propietarios.</p>
            <p>Por eso la igualdad contable no es un detalle técnico: expresa que toda inversión tuvo un financiamiento. Si la empresa compra una máquina y el proveedor le da un plazo para pagar, el activo aumenta y el pasivo aumenta en la misma magnitud. Si la paga con un aporte de los socios, el activo aumenta y el patrimonio neto también. El problema aparece cuando el plazo de la deuda es menor que el tiempo que la máquina tarda en generar el dinero para pagarla.</p>
            <p>La distinción importa porque el activo y el financiamiento tienen tiempos distintos. Un activo puede tardar años en convertirse en dinero; una deuda puede vencer en semanas. La estructura financiera es, en el fondo, un problema de calendario.</p>
          `,
          formula: {
            expression: "Activo = Pasivo + Patrimonio neto",
            legend: [
              ["Activo", "Bienes y derechos afectados a la actividad"],
              ["Pasivo", "Deudas y obligaciones con terceros"],
              ["Patrimonio neto", "Aportes de los propietarios y resultados acumulados"]
            ]
          },
          keyIdea: "Inversión y financiamiento son dos lecturas del mismo balance: no se puede analizar una sin la otra.",
          pitfall: "Mirar solo el total del activo o solo el nivel de deuda, sin comparar los plazos de realización y de exigibilidad.",
          source: "Macario; Sbdar, pp. 67–109."
        },
        {
          id: "clases-activos",
          label: "02 / 08",
          kicker: "Composición",
          title: "No todos los activos son iguales",
          lead: "Un activo se clasifica por su naturaleza, por su función en el ciclo y por su comportamiento frente a la inflación. Cada criterio ilumina una dimensión distinta de la inversión.",
          html: `
            <p>Por su naturaleza, se distingue entre activos financieros, reales e intangibles. Los financieros son el efectivo y los títulos que tienen liquidez y poder cancelatorio. Los reales son los inventarios, las materias primas y los bienes de uso. Los intangibles son las marcas, las patentes, las concesiones y otros derechos que no tienen sustancia física pero sí valor económico.</p>
            <p>Por su función en el ciclo, los activos pueden ser operativos o no operativos. Los operativos sostienen la actividad: disponibilidades, créditos por ventas, bienes de cambio, bienes de uso. Los no operativos no participan directamente: activos de reserva, inmuebles ociosos o activos en desuso. Dentro de los operativos, la presentación distingue actividades principales y secundarias, y activos circulantes y fijos. Los lucrativos son los afectados a actividades secundarias que generan ingresos, como un inmueble alquilado.</p>
            <p>También importa el criterio de permanencia. Hay activos permanentes, que la empresa necesita mantener aunque cambie el nivel de actividad, y activos transitorios, que aparecen y desaparecen con el ciclo. Frente a la inflación, hay activos expuestos, como la caja o los créditos en pesos, y activos no expuestos, que conservan mejor su valor en términos reales.</p>
            <table class="data-table">
              <thead>
                <tr><th>Criterio</th><th>Categorías</th><th>Para qué sirve</th></tr>
              </thead>
              <tbody>
                <tr><td>Naturaleza</td><td>Financieros, reales e intangibles</td><td>Ver liquidez, sustancia física y valor de conocimiento.</td></tr>
                <tr><td>Función</td><td>Operativos y no operativos</td><td>Separar la inversión que sostiene el negocio de la que no.</td></tr>
                <tr><td>Permanencia</td><td>Permanentes y transitorios</td><td>Decidir qué parte necesita financiamiento estable.</td></tr>
                <tr><td>Inflación</td><td>Expuestos y no expuestos</td><td>Medir la exposición a la pérdida de poder adquisitivo.</td></tr>
              </tbody>
            </table>
            <p>La clasificación no es única ni definitiva. Un inmueble puede ser operativo para una fábrica y no operativo para un estudio contable. Una inversión financiera puede ser transitoria para una empresa industrial y permanente para una compañía de seguros. Lo importante es explicar el criterio que se usa y mantenerlo a lo largo del análisis.</p>
          `,
          keyIdea: "Clasificar activos es una decisión analítica: permite ver qué inversión es líquida, cuál sostiene la operación y cuál protege o pierde valor con la inflación.",
          pitfall: "Tratar todo el activo corriente como si fuera efectivo disponible, o todo el activo fijo como si fuera imprescindible para la operación.",
          source: "Goxens y Gay, Caps. 6 y 9; Kennedy y McMullen, Cap. 17."
        },
        {
          id: "magnitud",
          label: "03 / 08",
          kicker: "Dimensión",
          title: "¿Cuánto hay que invertir?",
          lead: "La magnitud de la inversión no sale de una fórmula única. Depende del sector, de la tecnología, del mercado y de las políticas que la empresa decide sostener.",
          html: `
            <p>No hay un nivel de inversión universalmente correcto. Una siderúrgica necesita una inversión fija enorme para producir; un estudio de servicios puede operar con equipos modestos y mucho capital humano. La tecnología disponible también cambia la ecuación: una máquina automatizada puede reemplazar mano de obra, pero aumenta la inversión inicial y los costos fijos.</p>
            <p>Las políticas de la empresa terminan de definir la magnitud. Cuánto stock de seguridad mantener, si se compra o se alquila, si se integra verticalmente, cuál es el nivel de servicio prometido al cliente, cuánta capacidad ociosa se conserva para crecer: todas esas decisiones son, en los hechos, decisiones de inversión.</p>
            <p>La magnitud no es solo un número: cambia la estructura de costos y el riesgo. Más activos fijos suelen traer más costos fijos y más apalancamiento operativo. Más activos corrientes traen más necesidad de financiamiento de corto plazo. La decisión de inversión y la de financiamiento se condicionan mutuamente.</p>
            <div class="compare-grid">
              <article class="compare-card">
                <span class="compare-card__label">Estructura liviana</span>
                <strong class="compare-card__value">Más flexible</strong>
                <span class="compare-card__detail">Menos activos fijos, más subcontratación, menor barrera de salida.</span>
              </article>
              <article class="compare-card">
                <span class="compare-card__label">Estructura pesada</span>
                <strong class="compare-card__value">Más escala</strong>
                <span class="compare-card__detail">Más activos fijos, más costo fijo, más sensibilidad a las ventas.</span>
              </article>
            </div>
          `,
          keyIdea: "La magnitud adecuada no es la máxima ni la mínima: es la que sostiene la estrategia con un nivel de riesgo aceptable.",
          pitfall: "Copiar la estructura de un competidor sin considerar tecnología, escala, mercado y política de la empresa.",
          source: "Macario; Candioti, Cap. 6."
        },
        {
          id: "fuentes",
          label: "04 / 08",
          kicker: "Origen",
          title: "De dónde sale el dinero",
          lead: "El financiamiento puede venir de los dueños, de terceros o de la propia operación. Cada fuente tiene costo, plazo, exigibilidad y un efecto distinto sobre el control.",
          html: `
            <p>Las fuentes se agrupan en tres grandes familias. El capital propio viene de los propietarios: aportes, ampliaciones de capital y utilidades retenidas. El capital ajeno viene de terceros: proveedores, bancos, obligaciones negociables, organismos públicos. El autofinanciamiento es el capital generado por la propia empresa: utilidades que no se distribuyen y, en sentido amplio, fondos retenidos por la amortización de activos cuando no se destinan a reponerlos.</p>
            <p>Después se clasifican según el acreedor: comercial, cuando el proveedor financia la compra; financiero, cuando lo hace un banco o el mercado de capitales; fiscal, cuando el fisco financia a través de impuestos; previsional, cuando lo hacen los organismos de seguridad social. Según el plazo, se habla de corto, mediano y largo. Según la moneda, de financiamiento local o extranjero.</p>
            <p>El capital propio no exige devolución en una fecha fija, pero exige rentabilidad y diluye el control si se incorporan nuevos socios. El capital ajeno tiene un costo explícito y un vencimiento; si no se paga, la empresa puede entrar en cesación de pagos. El autofinanciamiento parece barato, pero tiene costo de oportunidad y depende de que la empresa genere excedentes.</p>
            <table class="data-table">
              <thead>
                <tr><th>Fuente</th><th>Quién la aporta</th><th>Exigibilidad</th><th>Costo</th><th>Efecto principal</th></tr>
              </thead>
              <tbody>
                <tr><td>Capital propio</td><td>Socios o accionistas</td><td>Residual</td><td>Rentabilidad exigida</td><td>Dilución del control</td></tr>
                <tr><td>Capital ajeno</td><td>Terceros</td><td>Contractual</td><td>Intereses y comisiones</td><td>Riesgo financiero</td></tr>
                <tr><td>Autofinanciamiento</td><td>La propia operación</td><td>No contractual</td><td>Costo de oportunidad</td><td>Depende del resultado</td></tr>
              </tbody>
            </table>
            <p>No hay una fuente gratuita. Hasta el autofinanciamiento tiene un costo: el que se deja de ganar por no distribuir esos fondos o por no destinarlos a otra inversión. La elección depende del plazo del activo, de la moneda, de la capacidad de pago y de cuánto control se quiere conservar.</p>
          `,
          keyIdea: "Cada fuente de financiamiento tiene un costo, un plazo y un efecto sobre el control; elegir solo por tasa es mirar una parte del problema.",
          pitfall: "Comparar un préstamo con un aporte propio solo por el costo explícito, ignorando el riesgo, el plazo y la dilución.",
          source: "Macario; Sbdar, pp. 67–109; Candioti, Cap. 6."
        },
        {
          id: "equilibrio",
          label: "05 / 08",
          kicker: "Regla",
          title: "La regla del equilibrio financiero mínimo",
          lead: "El plazo del financiamiento debe acompañar el tiempo que tarda el activo en convertirse en dinero. Esa es la regla que ordena toda la estructura.",
          html: `
            <p>La regla del equilibrio financiero mínimo parte de una idea simple: una inversión no debería sostenerse con deuda que vence antes de que esa inversión empiece a devolver el dinero. Dicho de otro modo, el plazo del financiamiento tiene que ser compatible con el tiempo que el activo tarda en transformarse en caja.</p>
            <p>De ahí surgen tres ideas prácticas. Los activos no corrientes, que tardan años en generar efectivo, se financian con patrimonio neto o deuda de largo plazo. Los activos corrientes transitorios, como el stock de una temporada, pueden financiarse con deuda de corto plazo. Los activos corrientes permanentes, como el stock mínimo o los créditos que siempre existen, necesitan financiamiento de largo plazo, aunque contablemente sean corrientes.</p>
            <p>El fondo de maniobra es la diferencia entre activo corriente y pasivo corriente. Si es positivo, una parte del activo corriente está financiada con fondos de largo plazo. Si es negativo, el pasivo corriente está financiando parte del activo no corriente. El fondo de maniobra funciona como margen de seguridad: cubre demoras en el cobro, aumentos de stock o caídas de ventas. No es una cifra fija: depende de la actividad, del ciclo y de la estacionalidad, y cambia con el tiempo. Por eso se revisa periódicamente. Además, el costo del financiamiento suele aumentar con el plazo: el dinero estable suele ser más caro, y esa diferencia es el precio de la seguridad.</p>
            <p>No es una ley física ni exige una igualdad exacta. Es un mínimo de prudencia. Una empresa puede apartarse si tiene un riesgo operativo muy bajo, un poder de negociación fuerte o una velocidad de conversión y cancelación que justifique la diferencia. Lo que no puede es ignorar el descalce sin medir sus consecuencias.</p>
          `,
          formula: {
            expression: "FM = Activo corriente − Pasivo corriente",
            legend: [
              ["FM", "Fondo de maniobra o margen de seguridad"],
              ["Activo corriente", "Activos que se esperan realizar en el corto plazo"],
              ["Pasivo corriente", "Obligaciones que vencen en el corto plazo"]
            ]
          },
          keyIdea: "La regla no exige igualdad exacta: exige que el financiamiento no venza antes de que el activo se convierta en dinero.",
          pitfall: "Financiar una inversión de largo plazo con un crédito de corto plazo porque la cuota parece más baja.",
          source: "Macario; Sbdar; Kennedy y McMullen, Cap. 17."
        },
        {
          id: "ciclo",
          label: "06 / 08",
          kicker: "Dinámica",
          title: "El ciclo operativo: el reloj de la inversión",
          lead: "El ciclo operativo, o D-M-D, mide cuánto tarda el dinero en volver a ser dinero. Es la brújula para decidir el plazo del financiamiento.",
          html: `
            <p>El ciclo operativo es el recorrido que hace el dinero desde que se invierte hasta que se libera. Se lo representa como D-M-D: dinero que se convierte en mercaderías, materias primas o servicios, y que vuelve a ser dinero cuando se cobra la venta. Ese recorrido puede tener etapas comerciales, industriales o de servicios, y cada etapa agrega tiempo.</p>
            <p>En una empresa comercial, el ciclo suele ser más corto: compra mercadería, la vende y cobra. En una industrial, se agregan materias primas, productos en proceso y productos terminados. En servicios, el ciclo puede ser casi instantáneo o extenderse por la prestación y el cobro. Los bienes de uso no forman parte del ciclo, pero lo sostienen: sin capacidad instalada no hay operación.</p>
            <p>La duración del ciclo operativo es la suma de las duraciones de sus componentes. Si las disponibilidades tardan 3 días, los bienes de cambio 15 y los créditos por ventas 30, el ciclo dura 48 días. Puede haber etapas superpuestas, cuando varias órdenes avanzan al mismo tiempo, o sucesivas, cuando una etapa empieza recién al terminar la anterior. La forma concreta cambia la necesidad de capital de trabajo.</p>
            <p>El ciclo de caja es una lectura complementaria: resta al ciclo operativo el plazo que los proveedores financian las compras. Si el ciclo operativo dura 48 días y los proveedores financian una parte, la empresa debe cubrir el resto con recursos propios o crédito.</p>
          `,
          formula: {
            expression: "CO = dDisponibilidades + dBienes de cambio + dCréditos por ventas",
            legend: [
              ["CO", "Duración del ciclo operativo en días"],
              ["dDisponibilidades", "Días promedio de caja"],
              ["dBienes de cambio", "Días promedio de stock"],
              ["dCréditos por ventas", "Días promedio de cobro"]
            ]
          },
          keyIdea: "El ciclo operativo es el reloj que marca cuánto tiempo queda inmovilizado el dinero.",
          pitfall: "Sumar días de etapas que en realidad ocurren en paralelo, o ignorar el plazo de pago a proveedores al calcular la necesidad de financiamiento.",
          source: "Sbdar, pp. 67–109; Goxens y Gay, Cap. 6."
        },
        {
          id: "rotacion",
          label: "07 / 08",
          kicker: "Medición",
          title: "Rotación y duración: cuántas veces y cuántos días",
          lead: "La rotación compara un flujo del período con un stock promedio. La duración traduce esa rotación a días, que es la unidad en la que se piensan los vencimientos.",
          html: `
            <p>La rotación mide cuántas veces un rubro se renueva en el período. Se calcula relacionando una variable de flujo, que ocurre a lo largo del tiempo, con una variable de stock, que es una foto en un momento. Las ventas, las compras, las cobranzas y el costo de ventas son flujos. Las disponibilidades, los créditos, el inventario y los proveedores son stocks.</p>
            <p>La clave está en que el flujo tenga una relación directa con el stock. Para inventarios, el flujo natural es el costo de los productos vendidos, no las ventas: el inventario está valuado a costo. Para créditos por ventas, el flujo es la venta a crédito. Para proveedores, el flujo son las compras. En una empresa industrial, el estado de costos permite identificar esos flujos: consumo de materias primas, costo de producción terminada y costo de productos vendidos. Para la caja, el flujo puede medirse por las entradas, como las cobranzas, o por las salidas, como los pagos, según el objetivo del análisis. Si se mezclan magnitudes, la rotación pierde sentido.</p>
            <p>La duración traduce la rotación a días: se divide la cantidad de días del período por la rotación. Una rotación de 6 veces por año equivale a una duración de unos 61 días. La duración es más fácil de comparar con los plazos de financiamiento que la rotación, porque ambos se expresan en días.</p>
            <table class="data-table">
              <thead>
                <tr><th>Rubro</th><th>Variable de flujo</th><th>Variable de stock</th></tr>
              </thead>
              <tbody>
                <tr><td>Bienes de cambio</td><td>Costo de los productos vendidos</td><td>Stock promedio</td></tr>
                <tr><td>Créditos por ventas</td><td>Ventas a crédito</td><td>Créditos promedio</td></tr>
                <tr><td>Proveedores</td><td>Compras</td><td>Deuda promedio</td></tr>
                <tr><td>Disponibilidades</td><td>Cobranzas o pagos</td><td>Saldo promedio de caja</td></tr>
              </tbody>
            </table>
            <p>Usar promedios evita distorsiones cuando el saldo cambió mucho durante el período. Comparar un flujo anual con una foto de cierre puede exagerar o esconder la rotación real. Lo mismo vale para las ventas: si una parte se cobra de contado, la rotación de créditos debe calcularse solo sobre la porción a crédito.</p>
          `,
          formula: {
            expression: "Rotación = [frac:Variable de flujo|Variable de stock]",
            legend: [
              ["Variable de flujo", "Ventas, compras, cobranzas o costo de ventas del período"],
              ["Variable de stock", "Saldo promedio del rubro que se quiere rotar"]
            ]
          },
          keyIdea: "Rotación y duración son dos caras de lo mismo: la primera dice cuántas veces; la segunda, cada cuántos días.",
          pitfall: "Usar ventas para rotar inventarios, el stock de cierre en lugar del promedio, o mezclar un flujo anual con un stock mensual.",
          source: "Sbdar, pp. 67–109; Goxens y Gay, Cap. 9."
        },
        {
          id: "riesgo",
          label: "08 / 08",
          kicker: "Decisión",
          title: "Riesgo operativo, control y flexibilidad",
          lead: "El endeudamiento no se decide solo con la tasa. También pesan la volatilidad del negocio, el control que se quiere conservar y la capacidad de reaccionar.",
          html: `
            <p>El nivel de endeudamiento no se decide solo por la tasa. Hay que mirar el riesgo operativo de la actividad: una empresa con ventas muy volátiles o márgenes ajustados tolera menos deuda que una con ingresos estables. También hay que mirar la capacidad de reembolso: los intereses y el capital deben poder pagarse con el flujo de fondos, no con una expectativa optimista.</p>
            <p>La cobertura de intereses relaciona la utilidad antes de intereses e impuestos con los intereses de la deuda. Si la cobertura es baja, cualquier caída de ventas deja a la empresa sin margen para pagar. La cobertura del servicio de deuda amplía la mirada e incluye los pagos de capital. Además, hay que proyectar flujos de fondos: el resultado contable no alcanza para saber si habrá caja en la fecha del vencimiento.</p>
            <p>El financiamiento también afecta el control. La deuda impone covenants, garantías y fechas; el capital propio diluye a los dueños. La flexibilidad tiene valor económico: una línea de crédito disponible o una deuda que se puede prepagar permiten atravesar una caída de ventas sin vender activos a pérdida. Un mercado de capitales profundo amplía las opciones de deuda larga y capital; uno poco profundo deja a la empresa dependiendo del crédito bancario de corto plazo y del autofinanciamiento. Las expectativas sobre el contexto y las políticas del grupo fundador terminan de definir la estructura posible.</p>
            <div class="two-col">
              <div class="mini-card">
                <p><strong>Más deuda</strong></p>
                <p>Más riesgo financiero, más presión de caja y menos dilución para los dueños. Puede mejorar la rentabilidad si el activo rinde más que la deuda.</p>
              </div>
              <div class="mini-card">
                <p><strong>Más capital propio</strong></p>
                <p>Menos riesgo y más flexibilidad, pero más dilución y una exigencia de rentabilidad sobre un capital mayor.</p>
              </div>
            </div>
            <p>Si el activo rinde más que el costo del pasivo, el endeudamiento suma rentabilidad para los propietarios; si rinde menos, la resta. Esa diferencia es la palanca financiera que se estudia más adelante. La relación entre el resultado operativo y la utilidad por acción muestra cómo el endeudamiento amplifica el efecto sobre los propietarios. Pero la palanca amplifica en los dos sentidos: mejora los años buenos y castiga los malos.</p>
          `,
          formula: {
            expression: "Cobertura de intereses = [frac:Utilidad antes de intereses e impuestos|Intereses de la deuda]",
            legend: [
              ["Utilidad antes de intereses e impuestos", "Resultado operativo del período"],
              ["Intereses de la deuda", "Carga financiera contractual"]
            ]
          },
          keyIdea: "La estructura de financiamiento óptima no existe en abstracto: depende del riesgo del negocio, del flujo de fondos y de cuánto control se quiere conservar.",
          pitfall: "Endeudarse en la fase expansiva sin probar cómo resiste la estructura una caída de ventas o un cierre del mercado de crédito.",
          source: "Macario; Kennedy y McMullen, Cap. 17; Sbdar, pp. 67–109."
        }
      ]
    },

    formulaGroups: [
      { id: "estructura", label: "Estructura y equilibrio" },
      { id: "ciclo", label: "Ciclo operativo y rotación" },
      { id: "riesgo", label: "Riesgo y decisión" }
    ],

    formulas: [
      {
        id: "ecuacion",
        group: "estructura",
        name: "Ecuación patrimonial",
        expression: "Activo = Pasivo + Patrimonio neto",
        variables: ["Activo: bienes y derechos afectados a la actividad", "Pasivo: deudas y obligaciones con terceros", "Patrimonio neto: aportes y resultados acumulados"],
        measures: "Muestra que toda inversión tiene una fuente de financiamiento.",
        reads: "El activo total siempre iguala la suma del pasivo y del patrimonio neto.",
        pitfall: "Leer la igualdad como una relación causal: no dice qué activo financia qué fuente; para eso hay que mirar plazos y composición.",
        theoryId: "dos-caras"
      },
      {
        id: "fondo-maniobra",
        group: "estructura",
        name: "Fondo de maniobra",
        expression: "FM = Activo corriente − Pasivo corriente",
        variables: ["Activo corriente: activos realizables en el corto plazo", "Pasivo corriente: obligaciones exigibles en el corto plazo"],
        measures: "El margen de seguridad del corto plazo y la parte del activo corriente financiada con fondos de largo plazo.",
        reads: "Un FM positivo indica que los fondos de largo plazo cubren el activo no corriente y una parte del corriente.",
        pitfall: "Calcularlo con un activo corriente que incluye partidas no líquidas o de difícil realización.",
        theoryId: "equilibrio"
      },
      {
        id: "rotacion",
        group: "ciclo",
        name: "Rotación",
        expression: "Rotación = [frac:Variable de flujo|Variable de stock]",
        variables: ["Variable de flujo: ventas, compras, cobranzas o costo de ventas", "Variable de stock: saldo promedio del rubro"],
        measures: "Cuántas veces se renueva un rubro en el período.",
        reads: "Una rotación de 4 veces por año indica que el stock se renueva cuatro veces en ese período.",
        pitfall: "Usar una variable de flujo que no corresponde al stock, por ejemplo ventas para rotar inventarios.",
        theoryId: "rotacion"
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
        theoryId: "rotacion"
      },
      {
        id: "ciclo-operativo",
        group: "ciclo",
        name: "Duración del ciclo operativo",
        expression: "CO = dDisponibilidades + dBienes de cambio + dCréditos por ventas",
        variables: ["dDisponibilidades: días de caja", "dBienes de cambio: días de stock", "dCréditos por ventas: días de cobro"],
        measures: "La duración total del ciclo operativo, desde la inmovilización hasta la liberación.",
        reads: "Un CO de 48 días indica que el dinero tarda, en promedio, 48 días en volver.",
        pitfall: "Sumar etapas superpuestas como si fueran sucesivas.",
        theoryId: "ciclo"
      },
      {
        id: "cobertura-intereses",
        group: "riesgo",
        name: "Cobertura de intereses",
        expression: "Cobertura de intereses = [frac:Utilidad antes de intereses e impuestos|Intereses de la deuda]",
        variables: ["Utilidad antes de intereses e impuestos (EBIT)", "Intereses de la deuda"],
        measures: "Cuántas veces el resultado operativo cubre los intereses.",
        reads: "Una cobertura de 3 veces indica que el EBIT puede caer dos tercios antes de no cubrir intereses.",
        pitfall: "Usar el resultado neto, después de intereses, para calcular la cobertura.",
        theoryId: "riesgo"
      }
    ],

    tools: [
      {
        id: "mapa-fuentes",
        group: "estructura",
        name: "Mapa de fuentes de financiamiento",
        description: "Ordena las fuentes por origen, acreedor, plazo y moneda para comparar costo, riesgo y control.",
        points: [
          "Origen: propio, ajeno o autofinanciamiento.",
          "Acreedor: comercial, financiero, fiscal o previsional.",
          "Plazo: corto, mediano o largo; debe acompañar la realización del activo.",
          "Moneda: local o extranjera; agrega riesgo cambiario.",
          "Efecto sobre el control: deuda con covenants o capital con dilución."
        ],
        source: "Macario; Sbdar, pp. 67–109."
      },
      {
        id: "checklist-equilibrio",
        group: "riesgo",
        name: "Checklist de equilibrio financiero",
        description: "Cinco preguntas para revisar si la estructura de financiamiento acompaña a la inversión.",
        points: [
          "¿Qué activos tardan más en convertirse en dinero?",
          "¿Qué deudas vencen antes de que esos activos se realicen?",
          "¿El fondo de maniobra cubre demoras razonables?",
          "¿La cobertura de intereses resiste una caída de ventas?",
          "¿La empresa conserva flexibilidad para refinanciar o prepagar?"
        ],
        source: "Sbdar; Kennedy y McMullen, Cap. 17."
      }
    ],

    practice: {
      tp: "Caso aplicado · TP N°4 y TP N°5",
      title: "La estructura de OFICENTER S.R.L.",
      description: "Leer el balance como dos columnas que se explican: qué inversión sostiene la operación y con qué fuentes se financia. Se usan los datos de OFICENTER del TP N°4 y se complementa con los índices del TP N°5. Los estados están expresados en miles.",
      excel: "../Practica/2026 - TP N°4 - Análisis de Estructura y Tendencia.xlsx",
      guide: "../Practica/2026 - Guía de Trabajos Prácticos.pdf",
      objectives: [
        "Reclasificar activos y pasivos por plazo y función.",
        "Calcular la estructura, el fondo de maniobra y la razón corriente.",
        "Evaluar la regla del equilibrio financiero mínimo.",
        "Conectar la duración del ciclo con el plazo del financiamiento."
      ],
      guided: {
        title: "Ejercicio guiado · OFICENTER al 31/03/2014",
        intro: "Los importes surgen de los estados del TP N°4. Los porcentajes, rotaciones y duraciones son cálculos propios para interpretar la estructura. Trabajá con los totales del balance y no con cada cuenta por separado hasta el final.",
        steps: [
          {
            title: "Ordená las dos columnas",
            prompt: "Identificá el activo corriente, el activo no corriente, el pasivo corriente, el pasivo no corriente y el patrimonio neto. Calculá el peso de cada bloque sobre el total.",
            hint: "El total del activo es 97.572. El activo corriente está formado por disponibilidades, créditos por ventas, otros créditos y bienes de cambio.",
            answer: "Activo corriente 71.922 (73,7% del total); activo no corriente 25.650 (26,3%). Pasivo corriente 61.858 (63,4%); pasivo no corriente 25.844 (26,5%); patrimonio neto 9.870 (10,1%)."
          },
          {
            title: "Calculá el fondo de maniobra",
            prompt: "Restá el pasivo corriente al activo corriente. Calculá también la razón corriente y explicá qué significa.",
            hint: "FM = 71.922 − 61.858. La razón corriente se obtiene dividiendo el activo corriente por el pasivo corriente.",
            answer: "FM = 71.922 − 61.858 = 10.064. La razón corriente es 71.922 sobre 61.858 = 1,16. El fondo de maniobra cubre apenas el 16,3% del pasivo corriente: es positivo, pero no holgado."
          },
          {
            title: "Aplicá la regla del equilibrio",
            prompt: "Compará los fondos de largo plazo con el activo no corriente. ¿La regla se cumple? ¿Qué riesgos aparecen si el ciclo se alarga?",
            hint: "Los fondos de largo plazo son el pasivo no corriente más el patrimonio neto: 25.844 + 9.870 = 35.714.",
            answer: "Los fondos de largo plazo (35.714) superan al activo no corriente (25.650) en 10.064, que es exactamente el FM. La regla se cumple en el agregado, pero el margen es chico: el 63,4% del financiamiento es de corto plazo y el patrimonio neto representa solo el 10,1% del total. Una demora de cobro o un aumento de stock puede obligar a refinanciar."
          },
          {
            title: "Medí el ciclo y compará plazos",
            prompt: "Calculá la rotación y la duración del stock con el costo de productos vendidos de 152.967 y el stock promedio. Después compará con el plazo que financian los proveedores.",
            hint: "Stock promedio = (39.020 + 25.741) sobre 2 = 32.380,5. Proveedores promedio = (37.340 + 47.432) sobre 2 = 42.386; compras = 159.333.",
            answer: "Rotación del stock = 152.967 sobre 32.380,5 = 4,72 veces; duración = 365 sobre 4,72 = 77 días. Créditos: ventas a crédito 144.020 sobre 30.252,5 = 4,76 veces; duración ≈ 77 días. El ciclo operativo, sumando stock y créditos, ronda los 154 días. Con compras de 159.333 y proveedores promedio de 42.386, la financiación comercial alcanza para unos 97 días; en esta aproximación, quedan casi 57 días de ciclo a financiar con fondo de maniobra o deuda de corto plazo. Es un cálculo aproximado con los datos disponibles."
          }
        ]
      },
      exercises: [
        { code: "4.1", title: "OFICENTER S.R.L.", focus: "Estructura y tendencia del activo, el pasivo y el patrimonio neto.", href: "../Practica/2026 - TP N°4 - Análisis de Estructura y Tendencia.xlsx" },
        { code: "4.2", title: "PRODALI S.A.", focus: "Estructura de una empresa comercial con fuerte peso del activo fijo.", href: "../Practica/2026 - TP N°4 - Análisis de Estructura y Tendencia.xlsx" },
        { code: "5.1", title: "PRAIA DOS REIS S.A.", focus: "Índices de liquidez, solvencia y endeudamiento.", href: "../Practica/2026 - TP N°5 Índices Financieros.xlsx" },
        { code: "5.2", title: "Distribuidora Sol S.A.", focus: "Situación financiera de corto plazo y plazos medios.", href: "../Practica/2026 - TP N°5 Índices Financieros.xlsx" }
      ],
      tips: [
        "Separá el activo operativo del no operativo antes de calcular porcentajes: no todo el activo corriente es liquidez disponible.",
        "No compares el fondo de maniobra con el resultado del ejercicio: son magnitudes distintas y miden cosas distintas.",
        "Pasá siempre la rotación a días antes de compararla con los vencimientos de la deuda."
      ]
    },

    quiz: {
      questions: [
        {
          q: "En el balance, ¿qué representa el financiamiento?",
          options: [
            "El conjunto de bienes y derechos afectados a la actividad.",
            "El pasivo más el patrimonio neto.",
            "Solo las deudas bancarias.",
            "El activo corriente menos el pasivo corriente."
          ],
          correct: 1,
          explanation: "El financiamiento es el origen de los fondos: pasivo (capital ajeno) más patrimonio neto (capital propio y resultados acumulados). El activo es la aplicación de esos fondos."
        },
        {
          q: "Una empresa tiene activo corriente de $100 y pasivo corriente de $80. ¿Qué indica un fondo de maniobra de $20?",
          options: [
            "Que la empresa no tiene deudas.",
            "Que los fondos de largo plazo financian $20 del activo corriente.",
            "Que el activo corriente es improductivo.",
            "Que el pasivo corriente supera al activo corriente."
          ],
          correct: 1,
          explanation: "FM = 100 − 80 = 20. Los fondos de largo plazo (patrimonio neto más pasivo no corriente) superan al activo no corriente en 20, y esa diferencia financia parte del activo corriente."
        },
        {
          q: "¿Cuál es la consecuencia más directa de financiar una máquina con un crédito de corto plazo?",
          options: [
            "Se reduce el riesgo financiero.",
            "Se viola la regla del equilibrio financiero mínimo y aparece riesgo de refinanciación.",
            "Aumenta el patrimonio neto.",
            "Mejora el fondo de maniobra."
          ],
          correct: 1,
          explanation: "La máquina es un activo de largo plazo y el crédito vence en el corto plazo. La empresa tendrá que pagar o renovar antes de que el activo genere el dinero suficiente: eso es descalce de plazos."
        },
        {
          q: "Para calcular la rotación de bienes de cambio, ¿qué variable de flujo corresponde?",
          options: [
            "Ventas.",
            "Costo de los productos vendidos.",
            "Compras de bienes de uso.",
            "Resultado neto."
          ],
          correct: 1,
          explanation: "El inventario está valuado a costo. Por eso el flujo que mejor lo rota es el costo de los productos vendidos, no las ventas, que incluyen margen."
        },
        {
          q: "Si un rubro rota 6 veces por año, ¿cuál es su duración aproximada?",
          options: [
            "6 días.",
            "30 días.",
            "61 días.",
            "365 días."
          ],
          correct: 2,
          explanation: "Duración = 365 sobre 6 = 60,8 días, aproximadamente 61 días."
        },
        {
          q: "¿Qué decisión aumenta el riesgo financiero sin cambiar la estructura de activos?",
          options: [
            "Reemplazar deuda de largo plazo por deuda de corto plazo.",
            "Aumentar el capital propio.",
            "Vender un activo en desuso.",
            "Reducir el plazo de cobro a clientes."
          ],
          correct: 0,
          explanation: "La estructura de activos no cambia, pero la deuda de corto plazo vence antes y exige refinanciación. Eso aumenta el riesgo financiero y reduce el margen de seguridad."
        }
      ],
      open: [
        "¿Por qué una empresa puede mostrar utilidad y, al mismo tiempo, tener problemas para pagar sus deudas?",
        "Elegí una empresa comercial y una industrial. ¿Cómo cambiaría la estructura de su capital de trabajo y el plazo de su financiamiento?"
      ]
    },

    review: {
      summary: [
        "La inversión es el activo; el financiamiento es el pasivo más el patrimonio neto. Toda inversión tuvo una fuente y todo financiamiento tiene un costo.",
        "Los activos se clasifican por naturaleza, función, permanencia y exposición a la inflación. Cada criterio cambia la forma de financiarlos.",
        "La regla del equilibrio financiero mínimo exige que el financiamiento no venza antes de que el activo se convierta en dinero.",
        "El fondo de maniobra es el margen de seguridad del corto plazo: activo corriente menos pasivo corriente.",
        "La rotación y la duración traducen el ciclo operativo a número de veces y a días, que son las unidades para comparar con los vencimientos."
      ],
      pitfalls: [
        "Mirar el nivel de deuda sin comparar los plazos de realización de los activos y de exigibilidad de las deudas.",
        "Financiar activos fijos con pasivos corrientes porque la tasa de corto plazo parece más baja.",
        "Calcular rotaciones mezclando ventas con costo o usando el stock de cierre en lugar del promedio.",
        "Endeudarse sin probar la estructura con una caída de ventas o un cierre del mercado de crédito."
      ],
      flashcards: [
        { front: "Inversión", back: "Conjunto de activos afectados a la actividad. En el balance, es el activo." },
        { front: "Financiamiento", back: "Pasivo más patrimonio neto: fondos de terceros y de los propietarios." },
        { front: "Activo financiero, real e intangible", back: "Financiero: efectivo y títulos con liquidez. Real: inventarios y bienes de uso. Intangible: marcas, patentes y concesiones." },
        { front: "Fondo de maniobra", back: "Activo corriente − pasivo corriente. Mide el margen de seguridad del corto plazo." },
        { front: "Regla del equilibrio financiero mínimo", back: "El plazo del financiamiento debe ser igual o mayor al tiempo de realización del activo que financia." },
        { front: "Rotación", back: "[frac:Variable de flujo|Variable de stock]. Cantidad de veces que un rubro se renueva en el período." },
        { front: "Duración", back: "[frac:Días del período|Rotación]. Días promedio que tarda el recambio completo." },
        { front: "Cobertura de intereses", back: "[frac:Utilidad antes de intereses e impuestos|Intereses de la deuda]. Mide cuántas veces el resultado cubre los intereses." }
      ],
      plan: [
        { day: "Día 1", title: "Leer la teoría", detail: "Recorré las ocho secciones y anotá las dudas sobre plazos y clasificación de activos." },
        { day: "Día 2", title: "Reescribir el formulario", detail: "Copiá las seis fórmulas y explicá en voz alta qué mide cada una." },
        { day: "Día 3", title: "OFICENTER · estructura", detail: "Calculá porcentajes, fondo de maniobra y razón corriente sin mirar la guía." },
        { day: "Día 4", title: "TP N°5 · índices", detail: "Resolvé PRAIA DOS REIS y compará liquidez con endeudamiento." },
        { day: "Día 5", title: "Rotación y duración", detail: "Calculá stock, créditos y proveedores de OFICENTER y armá el ciclo de caja." },
        { day: "Día 6", title: "Autoevaluación", detail: "Hacé el quiz y repasá las flashcards que fallaste." },
        { day: "Día 7", title: "Explicar de memoria", detail: "Contale la relación inversión-financiamiento a alguien en diez minutos." }
      ],
      session: [
        { time: "25′", title: "Teoría", detail: "Las dos columnas del balance, clases de activos y regla del equilibrio." },
        { time: "20′", title: "Formulario", detail: "Ecuación, fondo de maniobra, rotación, duración, ciclo y cobertura." },
        { time: "30′", title: "Práctica", detail: "OFICENTER: estructura, FM y ciclo operativo." },
        { time: "15′", title: "Cierre", detail: "Quiz, flashcards y pregunta de salida." }
      ],
      exit: "¿Por qué una empresa puede tener buen resultado y, al mismo tiempo, un problema de financiamiento?"
    },

    glossary: [
      { term: "Activo", definition: "Conjunto de bienes y derechos afectados a la actividad. Representa la inversión de la empresa." },
      { term: "Financiamiento", definition: "Origen de los fondos: pasivo (capital ajeno) más patrimonio neto (capital propio y resultados acumulados)." },
      { term: "Fondo de maniobra", definition: "Diferencia entre activo corriente y pasivo corriente. Mide el margen de seguridad del corto plazo." },
      { term: "Rotación", definition: "Cantidad de veces que un rubro se renueva en el período. Relaciona una variable de flujo con una de stock." },
      { term: "Duración", definition: "Días promedio que tarda el recambio de un rubro. Se obtiene dividiendo los días del período por la rotación." },
      { term: "Equilibrio financiero mínimo", definition: "Regla según la cual el plazo del financiamiento debe ser igual o mayor al tiempo de realización del activo que financia." }
    ],

    railQuote: {
      text: "El activo dice dónde está el dinero; el pasivo y el patrimonio dicen quién lo puso y cuándo lo puede reclamar. La salud financiera vive en esa correspondencia.",
      source: "Síntesis de la clase 05"
    },

    sources: [
      {
        type: "material",
        typeLabel: "Material de clase",
        citation: "2026 - Cap. 3 - Estructura de la inversión y del financiamiento de la empresa - Clase 06 04 2026.pdf",
        detail: "Clase 05 · Capítulo 3",
        priority: "Núcleo",
        contributes: "Estructura de la clase, regla del equilibrio, ciclo operativo y rotación.",
        href: "../Clases 2026/2026 - Cap. 3 - Estructura de la inversión y del financiamiento de la empresa - Clase 06 04 2026.pdf",
        available: true
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Macario, A.: Magnitud y estructura de las inversiones de la empresa.",
        detail: "Clase 05 · Capítulo 3",
        priority: "Núcleo",
        contributes: "Magnitud y estructura de la inversión; criterios de financiamiento.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Goxens, M. y Gay, J.: Análisis de estados contables. Prentice Hall. Caps. 6 y 9.",
        detail: "Clase 05 · Capítulo 3",
        priority: "Núcleo",
        contributes: "Diagnóstico económico-financiero y análisis de estructura.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Kennedy y McMullen: Estados financieros. Uthea. Cap. 17.",
        detail: "Clase 05 · Capítulo 3",
        priority: "Ampliación",
        contributes: "Análisis de estados financieros y cobertura de deuda.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Sbdar, M.: Diagnóstico financiero. Análisis y planificación. TEMAS. Págs. 67–109.",
        detail: "Clase 05 · Capítulo 3",
        priority: "Núcleo",
        contributes: "Diagnóstico y planificación; rotación y duración.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Candioti, E.: Administración financiera a base de recetas caseras. U.A.P. Entre Ríos. Cap. 6.",
        detail: "Clase 05 · Capítulo 3",
        priority: "Ampliación",
        contributes: "Enfoque aplicado de administración financiera.",
        available: false
      },
      {
        type: "practice",
        typeLabel: "Práctica",
        citation: "TP N°4: Análisis de estructura y tendencia",
        detail: "Práctica de la clase 05",
        priority: "Núcleo",
        contributes: "Caso OFICENTER y análisis de estructura patrimonial.",
        href: "../Practica/2026 - TP N°4 - Análisis de Estructura y Tendencia.xlsx",
        available: true
      },
      {
        type: "practice",
        typeLabel: "Práctica",
        citation: "TP N°5: Índices financieros",
        detail: "Práctica de la clase 05",
        priority: "Núcleo",
        contributes: "Liquidez, solvencia y plazos medios de realización y cancelación.",
        href: "../Practica/2026 - TP N°5 Índices Financieros.xlsx",
        available: true
      }
    ]
  };
})();
