(() => {
  window.AEFE_CLASS_CONTENT = window.AEFE_CLASS_CONTENT || {};

  window.AEFE_CLASS_CONTENT["01"] = {
    hero: {
      eyebrow: "CLASE 01 · CAPÍTULO 1",
      title: "La empresa y su contexto",
      question: "¿Qué hace que una empresa sea una organización lucrativa y de dónde sale su ventaja competitiva?",
      lead: "Una empresa no flota en el aire: define un propósito, organiza actividades, compite por clientes y depende de un contexto que la condiciona. Esta clase arma el mapa para leer todo eso junto.",
      meta: ["16/03/2026", "≈ 30 min de lectura", "6 fuentes"]
    },

    theory: {
      intro: "El capítulo 1 tiene fama de teórico, pero es el que fija el vocabulario de toda la materia. Si no se distinguen misión y objetivo, o cadena de valor y organigrama, los análisis de los capítulos siguientes pierden sentido. La propuesta es simple: entender qué es una empresa, cómo crea valor y cuánto de su destino depende de ella y cuánto del contexto.",
      sections: [
        {
          id: "empresa",
          label: "01 / 08",
          kicker: "Concepto",
          title: "Qué es una empresa y qué no",
          lead: "Una empresa es una organización que lleva adelante una actividad económica, combina capital y trabajo, ofrece bienes o servicios, carga con el riesgo y persigue un excedente. La definición es breve, pero cada elemento importa.",
          html: `
            <p>Sin organización no hay empresa, sino una suma de esfuerzos. Sin riesgo, el capital no se compromete; sin excedente, no hay recursos para reponerlo y sostener la actividad. La empresa es, al mismo tiempo, una unidad de producción, una red de relaciones y un proyecto que necesita un resultado para continuar.</p>
            <p>La organización es una trama de vínculos internos y externos que se ordena alrededor de un propósito. Los internos son la división del trabajo, la autoridad, los procesos, los contratos y la cultura. Los externos son los vínculos con clientes, proveedores, acreedores, el Estado y la comunidad. Una empresa no es solo un local, una marca o una cuenta bancaria: es una red de relaciones que moviliza recursos.</p>
            <p>El carácter lucrativo no significa que cada decisión se tome para maximizar la ganancia del mes. Significa que la empresa debe generar un excedente para remunerar el capital, sostener la inversión y sobrevivir. Una cooperativa o una organización sin fines de lucro también administran recursos y asumen riesgos, pero su finalidad no es maximizar el beneficio de un propietario. La distinción es de finalidad, no de eficiencia.</p>
            <div class="two-col">
              <div class="mini-card">
                <p><strong>Organización</strong></p>
                <p>Relaciones internas y externas con un propósito. La coordinación es lo que convierte recursos dispersos en una empresa.</p>
              </div>
              <div class="mini-card">
                <p><strong>Riesgo y excedente</strong></p>
                <p>El capital se expone a perder. La ganancia es la recompensa por asumir ese riesgo y sostener la actividad en el tiempo.</p>
              </div>
            </div>
          `,
          keyIdea: "La empresa transforma recursos en valor y asume el riesgo de que ese valor no alcance para cubrir los costos.",
          pitfall: "Confundir empresa con establecimiento o con marca, y confundir facturación con ganancia. Una empresa puede vender mucho y perder dinero.",
          source: "Material de clase, Cap. 1; Drucker, Caps. 4 y 10."
        },
        {
          id: "mision-vision",
          label: "02 / 08",
          kicker: "Propósito",
          title: "Misión, visión y objetivos: tres niveles, no tres eslóganes",
          lead: "La misión dice para qué existe la empresa; la visión, qué quiere ser; los objetivos, qué se propone lograr y cómo se mide. Confundirlos produce planes que suenan bien y no se pueden ejecutar.",
          html: `
            <p>La <strong>misión</strong> es la razón de ser: para qué está la empresa, a quién sirve, qué valor ofrece y qué no hace. Una buena misión orienta decisiones cotidianas. Si la misión dice que la empresa acerca soluciones técnicas al productor, no da lo mismo vender un insumo sin asesoramiento que venderlo con seguimiento.</p>
            <p>La <strong>visión</strong> es el futuro deseado: qué quiere ser la empresa en un horizonte determinado. No es un pronóstico ni un presupuesto; es una aspiración que orienta la estrategia. Debe ser ambiciosa pero creíble, y tiene que poder traducirse en decisiones de inversión, capacidades y mercado.</p>
            <p>Los <strong>objetivos</strong> son el nivel operativo. Responden dónde queremos llegar en términos cuantitativos y cuál es la combinación de productos, servicios y mercados. Un objetivo útil tiene medida, plazo y responsable. “Mejorar la atención” es un deseo; “reducir el tiempo de entrega en la línea de repuestos” es un objetivo, aunque falte fijar la meta numérica.</p>
            <div class="two-col">
              <div class="mini-card">
                <p><strong>Misión</strong></p>
                <p>Para qué existimos. Define propósito, clientes, valor ofrecido y límites.</p>
              </div>
              <div class="mini-card">
                <p><strong>Visión</strong></p>
                <p>Qué queremos ser. Define el horizonte y la ambición que orienta la estrategia.</p>
              </div>
            </div>
            <p>La coherencia se prueba en cadena: misión, visión, objetivos, estrategias e indicadores. Si la visión promete asesoramiento técnico y los objetivos solo miden volumen de ventas, la empresa termina premiando lo contrario de lo que dice ser.</p>
          `,
          keyIdea: "La misión orienta, la visión inspira y los objetivos comprometen. Sin los tres niveles, el propósito queda en la pared y la gestión queda sin rumbo.",
          pitfall: "Escribir una misión decorativa y fijar objetivos sin medida, plazo ni responsable. También es un error confundir la visión con un presupuesto anual.",
          source: "Material de clase, Cap. 1; Drucker, Caps. 4 y 10."
        },
        {
          id: "stakeholders",
          label: "03 / 08",
          kicker: "Relaciones",
          title: "Stakeholders: la empresa como equilibrio de expectativas",
          lead: "La empresa no le responde solo a sus dueños. Le responde a quienes trabajan en ella, a quienes le compran o le venden, a quienes le prestan dinero, a quienes la regulan y a quienes conviven con su actividad. Gestionar es equilibrar esas expectativas.",
          html: `
            <p>Los <strong>stakeholders</strong> son los grupos o personas que afectan o son afectados por las decisiones de la empresa. Los primarios tienen un vínculo directo y, en la mayoría de los casos, contractual: propietarios, empleados, clientes, proveedores, acreedores y el Estado. Los secundarios tienen influencia sin un contrato directo: medios, organizaciones sociales, comunidades, sindicatos y competidores.</p>
            <p>Cada actor espera algo distinto. Los propietarios esperan rentabilidad y riesgo controlado; los empleados, salario, estabilidad y desarrollo; los clientes, calidad, precio y servicio; los proveedores, pago en término y volumen; los acreedores, intereses y repago; el Estado, impuestos y cumplimiento; la comunidad, empleo y cuidado del entorno. Esas expectativas no siempre son compatibles.</p>
            <table class="data-table">
              <thead>
                <tr><th>Actor</th><th>Qué espera</th><th>Qué aporta</th></tr>
              </thead>
              <tbody>
                <tr><td>Propietarios</td><td>Rentabilidad y continuidad</td><td>Capital y tolerancia al riesgo</td></tr>
                <tr><td>Empleados</td><td>Salario, estabilidad y desarrollo</td><td>Trabajo, conocimiento y compromiso</td></tr>
                <tr><td>Clientes</td><td>Calidad, precio y servicio</td><td>Ingresos y reputación</td></tr>
                <tr><td>Proveedores y acreedores</td><td>Pago, volumen y garantías</td><td>Insumos, crédito y financiamiento</td></tr>
                <tr><td>Estado y comunidad</td><td>Cumplimiento, empleo y cuidado del entorno</td><td>Reglas, infraestructura y legitimidad</td></tr>
              </tbody>
            </table>
            <p>Gestionar stakeholders no es complacer a todos. Es identificar quién tiene poder e interés, entender qué espera y decidir cómo se prioriza. Un aumento de precios puede proteger el margen y perder clientes; pagar más tarde a los proveedores puede financiar el stock y romper el abastecimiento. La empresa decide con conflictos, no en un mundo armónico.</p>
          `,
          keyIdea: "La empresa crea valor para varios actores a la vez; su sostenibilidad depende de que ninguno de los vínculos esenciales se rompa.",
          pitfall: "Reducir todo a los dueños o, en el extremo opuesto, tratar a todos los stakeholders como igualmente prioritarios y no decidir nada.",
          source: "Material de clase, Cap. 1; Jarillo, Caps. 1–3."
        },
        {
          id: "cadena-valor",
          label: "04 / 08",
          kicker: "Actividades",
          title: "La cadena de valor: dónde se crea y dónde se consume el margen",
          lead: "La cadena de valor descompone la empresa en actividades que transforman insumos en un bien o servicio. No es el organigrama: es el recorrido del valor hasta el cliente.",
          html: `
            <p>Michael Porter propone mirar la empresa como un conjunto encadenado de tareas sustantivas y de apoyo que, coordinadas, acercan al cliente un bien o un servicio. El valor es lo que el cliente está dispuesto a pagar; el margen es ese valor menos el costo de las actividades. Si el costo supera el valor percibido, la empresa pierde dinero aunque tenga muchas ventas.</p>
            <div class="two-col">
              <div class="mini-card">
                <p><strong>Actividades primarias</strong></p>
                <ul>
                  <li>Logística de entrada: recepción, almacenamiento y control de insumos.</li>
                  <li>Operaciones: transformación del insumo en producto.</li>
                  <li>Logística de salida: distribución y entrega.</li>
                  <li>Marketing y ventas: precio, promoción y canal.</li>
                  <li>Servicio: instalación, garantía y posventa.</li>
                </ul>
              </div>
              <div class="mini-card">
                <p><strong>Actividades de apoyo</strong></p>
                <ul>
                  <li>Abastecimiento o compras.</li>
                  <li>Desarrollo tecnológico y de procesos.</li>
                  <li>Gestión de recursos humanos.</li>
                  <li>Infraestructura: administración, finanzas, calidad y planificación.</li>
                </ul>
              </div>
            </div>
            <p>Las actividades están conectadas. Comprar un insumo más barato puede reducir el costo de compra y aumentar el rechazo, el retrabajo y el costo de garantía. Capacitar al equipo puede mejorar la entrega y bajar el costo de posventa. La ventaja competitiva no está en una actividad aislada, sino en cómo se coordinan y en el costo o la diferenciación que generan.</p>
            <p>La cadena de valor de la empresa se inserta en una cadena más amplia: proveedores, empresa, canal y cliente. En un sector, esa sucesión se llama cadena intrasectorial. Ubicar la empresa en esa cadena ayuda a ver dónde se concentra el margen, quién tiene poder de negociación y qué etapa conviene integrar o tercerizar.</p>
          `,
          keyIdea: "La ventaja competitiva se construye en las actividades y en sus vínculos, no en un departamento ni en un producto aislado.",
          pitfall: "Mapear el organigrama y llamarlo cadena de valor. También es un error mirar solo las actividades internas y olvidar la cadena del sector.",
          source: "Porter, Caps. 1–2; Jarillo, Caps. 2–3."
        },
        {
          id: "ventajas",
          label: "05 / 08",
          kicker: "Estrategia",
          title: "Diferenciar, segmentar o liderar en costos",
          lead: "Una ventaja competitiva es cualquier característica que permita a la empresa diferenciarse de su competencia, reducir la presión que esta ejerce o atender mejor un segmento. Hay tres caminos clásicos, y cada uno tiene su costo y su riesgo.",
          html: `
            <p>La <strong>diferenciación</strong> consiste en ofrecer algo que el cliente valora como único: calidad, diseño, confiabilidad, velocidad, marca, servicio técnico, trazabilidad o financiamiento. Permite cobrar un precio superior o sostener la preferencia. La condición es que el cliente esté dispuesto a pagar más de lo que cuesta diferenciarse.</p>
            <p>La <strong>segmentación</strong>, también llamada enfoque o especialización, consiste en elegir un segmento y servirlo mejor que los competidores generalistas. Puede ser un segmento por producto, por tipo de cliente, por zona o por necesidad. La empresa renuncia a volumen para ganar profundidad, cercanía o adecuación. Un nicho solo es negocio si tiene tamaño, disposición a pagar y posibilidades de defensa.</p>
            <p>El <strong>liderazgo en costos</strong> consiste en tener el costo más bajo del sector para una oferta comparable. No es lo mismo que cobrar barato: una empresa puede tener el costo más bajo y vender al precio del mercado, capturando un margen mayor. Las fuentes son la escala, la tecnología, el proceso, las compras, la logística y la experiencia.</p>
            <table class="data-table">
              <thead>
                <tr><th>Camino</th><th>Fuente principal</th><th>Riesgo típico</th></tr>
              </thead>
              <tbody>
                <tr><td>Diferenciación</td><td>Atributo valorado y difícil de imitar</td><td>Invertir en algo que el cliente no valora o que el competidor copia rápido</td></tr>
                <tr><td>Segmentación</td><td>Conocimiento profundo de un nicho</td><td>Nicho demasiado chico o con clientes sin poder de compra</td></tr>
                <tr><td>Liderazgo en costos</td><td>Escala, proceso y eficiencia</td><td>Recortar costos que el cliente sí valora y destruir la propuesta</td></tr>
              </tbody>
            </table>
            <p>Las estrategias tienen tensiones. El liderazgo en costos suele exigir estandarización y volumen; la diferenciación, inversión y tolerancia a un costo mayor; la segmentación, foco y renuncia a ciertos clientes. Querer las tres cosas a la vez sin elegir puede dejar a la empresa “en el medio”: sin el costo más bajo, sin una diferencia clara y sin un nicho defendible. Una ventaja es sostenible cuando el competidor no puede imitarla rápido o a bajo costo. La protección puede venir de la escala, el conocimiento propio, las relaciones, la marca, la ubicación, los contratos o la curva de aprendizaje. Ninguna ventaja es eterna: el mercado, la tecnología y los competidores cambian.</p>
          `,
          keyIdea: "No hay una única forma de ganar: se puede ganar por precio, por diferenciación o por foco. Lo que no se puede es no elegir y esperar que el mercado premie la ambigüedad.",
          pitfall: "Creer que liderar en costos es sinónimo de precio bajo, que diferenciarse es agregar funciones o que segmentar es vender a un nicho pequeño sin rentabilidad.",
          source: "Porter, Caps. 1–2; Hermida, Serra y Kastika, Cap. 11."
        },
        {
          id: "contexto",
          label: "06 / 08",
          kicker: "Entorno",
          title: "El contexto general: cinco lentes para leer el ambiente",
          lead: "La empresa actúa en un ambiente que la modifica y que ella también modifica. El contexto general se descompone en cinco subcontextos para poder analizarlo sin perderse en noticias sueltas.",
          html: `
            <p>El <strong>contexto general</strong> es el conjunto de condiciones que afectan a todas las empresas, más allá del sector. No es un decorado: cambia la demanda, los costos, el acceso al crédito y las reglas del juego. La empresa recibe el impacto y, a la vez, lo produce con sus decisiones de inversión, empleo, precios y tecnología.</p>
            <table class="data-table">
              <thead>
                <tr><th>Subcontexto</th><th>Qué mira</th><th>Pregunta para la empresa</th></tr>
              </thead>
              <tbody>
                <tr><td>Económico</td><td>Producto, empleo, precios, sector público, sector externo, crédito, infraestructura</td><td>¿Cómo cambia la demanda, el costo y el financiamiento?</td></tr>
                <tr><td>Político-institucional</td><td>Gobierno, poder formal y real, partidos, elecciones, relaciones internacionales</td><td>¿Qué reglas y riesgos políticos condicionan la inversión?</td></tr>
                <tr><td>Socio-cultural</td><td>Población, hábitos, valores, conflictividad, organización social</td><td>¿Qué valora el cliente y qué legitimidad tiene la actividad?</td></tr>
                <tr><td>Tecnológico</td><td>Investigación, adopción, recursos, posición internacional</td><td>¿La tecnología reduce costos, abre mercados o vuelve obsoleto el producto?</td></tr>
                <tr><td>Mundial</td><td>Política, economía, tecnología y tendencias globales</td><td>¿Qué se transmite por comercio, capitales, precios o regulación?</td></tr>
              </tbody>
            </table>
            <p>El subcontexto económico es el más usado en el análisis financiero. Incluye el producto bruto y la demanda agregada, la inversión y el consumo, las importaciones y exportaciones; el gasto y los recursos del sector público y cómo se financia el déficit; la balanza comercial, el balance de pagos y el tipo de cambio; el empleo, los salarios nominales y reales y la distribución del ingreso; la liquidez, la tasa de interés y el desarrollo del mercado de capitales; la infraestructura y la apertura comercial. Cada variable se traduce en ventas, costos, caja o riesgo.</p>
            <p>El análisis político-institucional mira la organización del poder, la forma de elección, los partidos, las relaciones internacionales y la diferencia entre poder formal y poder real. El socio-cultural mira la composición de la población, las comunidades, la discriminación, la conflictividad, la familia y las tendencias de comportamiento. El tecnológico mira la investigación, los recursos disponibles y la posición relativa del país. El mundial mira cómo se transmiten la política, la economía y la tecnología de otros mercados.</p>
            <p>El método no es hacer una lista de noticias. Es seleccionar pocas variables, explicar el canal por el que afectan a la empresa, asignarles un indicador y definir un disparador para actuar. La prospectiva aporta técnicas cualitativas para ordenar escenarios, pero no reemplaza el juicio sobre el negocio.</p>
          `,
          keyIdea: "El contexto no se describe: se traduce. Cada variable relevante tiene que terminar en un efecto sobre ventas, costos, caja o financiamiento.",
          pitfall: "Hacer un listado de temas macro sin conectarlos con la empresa, o tratar el contexto como una foto fija que no cambia durante el ejercicio.",
          source: "Material de clase, Cap. 1; Bas, Cap. 3."
        },
        {
          id: "sectorial",
          label: "07 / 08",
          kicker: "Competencia",
          title: "Del contexto sectorial a las cinco fuerzas",
          lead: "El contexto sectorial es el espacio donde la empresa compite de verdad. La cadena intrasectorial y las cinco fuerzas permiten pasar de la descripción del sector a una hipótesis sobre su atractivo.",
          html: `
            <p>El <strong>contexto sectorial</strong> o de la competencia incluye las etapas productivas de la actividad, la tecnología aplicada, el origen de las materias primas, los principales componentes del costo, el mercado y su composición, el grado de integración, las formas de comercialización, las regulaciones y la localización de los establecimientos. También incluye marcas, patentes, regalías y el esfuerzo de investigación y desarrollo.</p>
            <p>La <strong>cadena intrasectorial</strong> recorre las tareas que van desde la materia prima hasta el consumidor final. Mirarla permite identificar dónde se concentra el valor, qué etapas son cuello de botella y qué poder de negociación tiene cada eslabón. En el sector gasífero, por ejemplo, la cadena suele ordenarse en exploración y producción, transporte, distribución y comercialización; cada etapa tiene inversiones, riesgos y márgenes distintos.</p>
            <p>Las <strong>cinco fuerzas</strong> de Porter ordenan la competencia en cinco presiones: rivalidad entre competidores, amenaza de nuevos entrantes, amenaza de sustitutos, poder de negociación de proveedores y poder de negociación de clientes. No son una lista de control para llenar: son una forma de explicar por qué un sector es más o menos rentable y dónde conviene posicionarse.</p>
            <table class="data-table">
              <thead>
                <tr><th>Fuerza</th><th>Qué la intensifica</th><th>Efecto sobre la empresa</th></tr>
              </thead>
              <tbody>
                <tr><td>Rivalidad</td><td>Muchos competidores, producto parecido, capacidad ociosa, costos fijos altos</td><td>Presión sobre precios y márgenes</td></tr>
                <tr><td>Nuevos entrantes</td><td>Bajas barreras, poco capital, tecnología accesible</td><td>Más oferta y erosión de la ventaja</td></tr>
                <tr><td>Sustitutos</td><td>Alternativas con mejor precio o desempeño</td><td>Techo al precio y pérdida de volumen</td></tr>
                <tr><td>Proveedores</td><td>Concentración, insumos críticos, altos costos de cambio</td><td>Más costo o menor calidad de servicio</td></tr>
                <tr><td>Clientes</td><td>Concentración, bajo costo de cambio, información y poder de compra</td><td>Presión sobre precio, plazo y condiciones</td></tr>
              </tbody>
            </table>
            <p>El atractivo del sector no determina el resultado de la empresa. Una empresa puede ganar en un sector difícil si tiene una posición defendible, y puede perder en un sector próspero si no tiene ventaja. La lectura correcta combina el atractivo del sector con la posición relativa de la empresa en la cadena y con la intensidad de cada fuerza.</p>
          `,
          keyIdea: "Un sector atractivo no garantiza ganancias y un sector difícil no las impide: la posición de la empresa dentro de la cadena y su ventaja hacen la diferencia.",
          pitfall: "Confundir el contexto general con el sectorial, o tomar el promedio del sector como si fuera el destino obligatorio de la empresa.",
          source: "Material de clase, Cap. 1; Porter, Cap. 1."
        },
        {
          id: "foda-pymes",
          label: "08 / 08",
          kicker: "Síntesis",
          title: "FODA y la posición de la PyME",
          lead: "El FODA ordena lo interno y lo externo, pero su valor está en el cruce: convertir un listado en estrategias. En una PyME, ese cruce tiene un sesgo: la escala no suele ser la fortaleza, y la cercanía sí.",
          html: `
            <p>El <strong>FODA</strong> separa dos dimensiones. Lo interno, que la empresa puede gestionar, se ordena en fortalezas y debilidades. Lo externo, que la empresa no controla, se ordena en oportunidades y amenazas. Una fortaleza es una capacidad relativa frente a los competidores; una oportunidad es una condición del entorno que la empresa puede aprovechar. Confundir una debilidad con una amenaza es el error más común.</p>
            <table class="data-table">
              <thead>
                <tr><th>Cruce</th><th>Qué combina</th><th>Pregunta estratégica</th></tr>
              </thead>
              <tbody>
                <tr><td>FO</td><td>Fortalezas y oportunidades</td><td>¿Cómo uso mis capacidades para aprovechar el entorno?</td></tr>
                <tr><td>FA</td><td>Fortalezas y amenazas</td><td>¿Cómo me defiendo con lo que tengo?</td></tr>
                <tr><td>DO</td><td>Debilidades y oportunidades</td><td>¿Qué debo corregir para no perder la oportunidad?</td></tr>
                <tr><td>DA</td><td>Debilidades y amenazas</td><td>¿Qué riesgo debo evitar o reducir?</td></tr>
              </tbody>
            </table>
            <p>Las <strong>PyMEs</strong> tienen un perfil conocido. Como ventajas, suelen estar cerca del cliente, ser flexibles, operar bien en nichos, decidir rápido, lograr compromiso del equipo y tener una comunicación directa entre quien decide y quien ejecuta. Como desventajas, tienen más dificultad para financiarse, acceder a clientes grandes, tecnología y personal con formación específica, sostener costos competitivos y negociar con proveedores; además, son más vulnerables a crisis prolongadas y suelen depender de personas clave.</p>
            <div class="two-col">
              <div class="mini-card">
                <p><strong>Lo que suele jugar a favor</strong></p>
                <ul>
                  <li>Cercanía con el cliente y conocimiento del nicho.</li>
                  <li>Flexibilidad para adaptar producto y servicio.</li>
                  <li>Decisiones rápidas y comunicación directa.</li>
                </ul>
              </div>
              <div class="mini-card">
                <p><strong>Lo que suele jugar en contra</strong></p>
                <ul>
                  <li>Financiamiento más caro o escaso.</li>
                  <li>Menor poder de negociación y escala.</li>
                  <li>Dependencia de personas clave y de pocos clientes.</li>
                </ul>
              </div>
            </div>
            <p>La consecuencia estratégica es clara: una PyME no debería competir de frente en escala con una grande. Le conviene usar su cercanía, su flexibilidad y su conocimiento del nicho para diferenciarse o enfocarse, y profesionalizar la gestión de financiamiento, costos y riesgo de concentración. La ventaja tiene que ser visible para el cliente y difícil de copiar para el competidor.</p>
          `,
          keyIdea: "El FODA sirve cuando termina en una estrategia y en un indicador. En una PyME, la ventaja suele nacer de la cercanía y el foco, no de la escala.",
          pitfall: "Convertir el FODA en una lista de adjetivos, confundir debilidad con amenaza y pretender que una PyME compita con la misma receta que una empresa grande.",
          source: "Hermida, Serra y Kastika, Cap. 11; material de clase, Cap. 1."
        }
      ]
    },

    formulaGroups: [
      { id: "contexto", label: "Lectura del contexto" },
      { id: "estrategia", label: "Estrategia y valor" },
      { id: "diagnostico", label: "Diagnóstico y síntesis" }
    ],

    formulas: [],

    tools: [
      {
        id: "subcontextos",
        group: "contexto",
        name: "Barrido de subcontextos",
        description: "Ordena el contexto general en cinco lentes y obliga a traducir cada una en un efecto concreto sobre la empresa.",
        points: [
          "Económico: demanda, precios, empleo, sector público, sector externo, crédito e infraestructura.",
          "Político-institucional: gobierno, poder formal y real, partidos, elecciones y relaciones internacionales.",
          "Socio-cultural: población, hábitos, valores, conflictividad y organización social.",
          "Tecnológico: investigación, adopción, recursos y posición relativa.",
          "Mundial: política, economía, tecnología y tendencias que se transmiten por comercio, capitales o regulación."
        ],
        source: "Material de clase, Cap. 1; Bas, Cap. 3."
      },
      {
        id: "cinco-fuerzas",
        group: "contexto",
        name: "Cinco fuerzas de Porter",
        description: "Esquema para explicar la intensidad de la competencia y el atractivo de un sector a partir de cinco presiones.",
        points: [
          "Rivalidad entre competidores: número, crecimiento, diferenciación, costos fijos y capacidad ociosa.",
          "Amenaza de nuevos entrantes: barreras de capital, escala, tecnología, marca, regulación y acceso a canales.",
          "Amenaza de sustitutos: alternativas que cumplen la misma función con mejor precio o desempeño.",
          "Poder de proveedores: concentración, criticidad del insumo y costo de cambio.",
          "Poder de clientes: concentración, información, sensibilidad al precio y costo de cambio."
        ],
        source: "Porter, Cap. 1; material de clase, Cap. 1."
      },
      {
        id: "cadena-valor",
        group: "estrategia",
        name: "Cadena de valor",
        description: "Descompone la empresa en actividades primarias y de apoyo para ver dónde se crea valor y dónde se consume margen.",
        points: [
          "Primarias: logística de entrada, operaciones, logística de salida, marketing y ventas, servicio.",
          "De apoyo: abastecimiento, desarrollo tecnológico, recursos humanos e infraestructura.",
          "Vínculos: cambiar una actividad afecta el costo y la calidad de otra.",
          "Cadena ampliada: proveedores, empresa, canal y cliente; en el sector, cadena intrasectorial.",
          "Resultado: margen igual a valor percibido menos costo de las actividades."
        ],
        source: "Porter, Caps. 1–2."
      },
      {
        id: "ventaja-competitiva",
        group: "estrategia",
        name: "Prueba de la ventaja competitiva",
        description: "Cuatro preguntas para distinguir una capacidad interna de una ventaja que el mercado realmente premia.",
        points: [
          "¿El cliente valora el atributo y está dispuesto a pagar por él?",
          "¿El costo de entregarlo es menor que el valor que genera?",
          "¿El competidor puede imitarlo rápido o a bajo costo?",
          "¿La ventaja se sostiene en el segmento y en el contexto en que compite la empresa?"
        ],
        source: "Porter, Caps. 1–2; Hermida, Serra y Kastika, Cap. 11."
      },
      {
        id: "stakeholders",
        group: "diagnostico",
        name: "Mapa de stakeholders",
        description: "Identifica actores, expectativas y poder para decidir a quién escuchar y cómo priorizar conflictos.",
        points: [
          "Listar actores primarios y secundarios.",
          "Para cada uno: qué espera, qué aporta y qué puede bloquear.",
          "Ubicar poder e interés: gestionar de cerca, mantener satisfecho, informar o monitorear.",
          "Definir un canal de diálogo y un indicador de relación.",
          "Revisar el mapa cuando cambia la estrategia o el contexto."
        ],
        source: "Material de clase, Cap. 1; Jarillo, Caps. 1–3."
      },
      {
        id: "foda",
        group: "diagnostico",
        name: "FODA cruzado",
        description: "Convierte el diagnóstico interno y externo en cuatro familias de estrategias y obliga a priorizar.",
        points: [
          "Fortalezas y debilidades: capacidades internas relativas frente a los competidores.",
          "Oportunidades y amenazas: condiciones externas que la empresa no controla.",
          "Cruce FO: usar fortalezas para aprovechar oportunidades.",
          "Cruce FA: usar fortalezas para defenderse de amenazas.",
          "Cruce DO y DA: corregir debilidades y reducir riesgos; elegir una estrategia con indicador."
        ],
        source: "Hermida, Serra y Kastika, Cap. 11."
      },
      {
        id: "pymes",
        group: "diagnostico",
        name: "Fortalezas y límites de la PyME",
        description: "Contrasta las ventajas y desventajas típicas de una PyME para elegir una estrategia posible, no una receta de empresa grande.",
        points: [
          "Ventajas: cercanía, flexibilidad, nicho, rapidez de decisión y compromiso del equipo.",
          "Desventajas: financiamiento, escala, poder de negociación, tecnología y dependencia de personas clave.",
          "Estrategia: diferenciación o foco apoyados en conocimiento del cliente y servicio.",
          "Gestión: profesionalizar costos, financiamiento, riesgo de concentración y sucesión.",
          "Indicador: medir la ventaja en retención, precio, plazo o costo, no solo en volumen."
        ],
        source: "Material de clase, Cap. 1; Porter, Caps. 1–2."
      }
    ],

    practice: {
      tp: "Caso aplicado",
      title: "Metalmecánica del Sudeste: contexto, valor y ventaja",
      description: "Un caso didáctico con una empresa ficticia para aplicar el capítulo a una PyME industrial. No hay TP específico ni planilla: el trabajo es argumentar, ordenar el diagnóstico y elegir una estrategia, no calcular índices.",
      excel: null,
      guide: "../Practica/2026 - Guía de Trabajos Prácticos.pdf",
      objectives: [
        "Describir la empresa como organización lucrativa y distinguir misión, visión y objetivos.",
        "Mapear la cadena de valor y detectar las actividades que sostienen la ventaja.",
        "Traducir el contexto general y sectorial en variables que afectan ventas, costos y financiamiento.",
        "Sintetizar el diagnóstico con cinco fuerzas y FODA cruzado."
      ],
      guided: {
        title: "Ejercicio guiado · De la descripción al diagnóstico",
        intro: "La empresa del caso es una PyME metalmecánica con planta propia, cartera concentrada en pocos clientes industriales y dificultades para acceder a financiamiento de largo plazo. No hay cifras: trabajá con relaciones cualitativas y explicitá los supuestos.",
        steps: [
          {
            title: "Definir el propósito",
            prompt: "Escribí una misión, una visión y dos objetivos para la empresa. Verificá que sean coherentes entre sí.",
            hint: "La misión responde para qué existe; la visión, qué quiere ser; los objetivos, qué se propone lograr y cómo se mide.",
            answer: "Una misión posible: resolver piezas y conjuntos metalúrgicos para la industria agrícola con confiabilidad y plazo. Visión: ser el taller de referencia en piezas críticas del sudeste bonaerense. Objetivos: reducir rechazos y ampliar la participación en clientes actuales. No hay una única respuesta; lo importante es la coherencia y la posibilidad de medir."
          },
          {
            title: "Mapear la cadena de valor",
            prompt: "Identificá las cinco actividades primarias y al menos tres de apoyo. Marcá dos vínculos entre actividades.",
            hint: "No pienses en el organigrama: pensá en actividades que transforman el pedido del cliente en entrega.",
            answer: "Primarias: logística de entrada, operaciones, logística de salida, marketing y ventas, servicio. Apoyo: compras, desarrollo tecnológico y mantenimiento, recursos humanos, administración y finanzas. Un vínculo: comprar acero de calidad reduce rechazos y retrabajo; capacitar operarios mejora la entrega y baja el costo de posventa."
          },
          {
            title: "Leer el contexto",
            prompt: "Elegí tres variables del contexto general y una del sectorial. Para cada una, escribí un efecto posible sobre ventas, costos o financiamiento.",
            hint: "Una variable sin efecto concreto es un dato suelto. Traducila a una decisión o a un indicador.",
            answer: "Ejemplos: tipo de cambio, que encarece insumos importados; tasa de interés, que encarece el capital de trabajo; política arancelaria, que abre o cierra competencia importada; ciclo de la maquinaria agrícola, que mueve la demanda de piezas. En el sector: concentración de clientes y poder de compra. Cada variable debe terminar en un efecto y en una acción."
          },
          {
            title: "Sintetizar con FODA",
            prompt: "Armá un FODA cruzado con dos elementos por cuadrante y elegí una estrategia. Indicá cómo la medirías.",
            hint: "El cruce FO usa fortalezas para aprovechar oportunidades; FA, fortalezas contra amenazas; DO, oportunidades para corregir debilidades; DA, defensa.",
            answer: "Ejemplo: fortaleza en mecanizado de piezas críticas; debilidad en gestión comercial; oportunidad en la demanda de repuestos; amenaza en importaciones. Estrategia FO: ofrecer mecanizado urgente a los clientes actuales. Indicador: porcentaje de pedidos urgentes entregados en plazo. Se evalúa la coherencia, no la respuesta única."
          }
        ]
      },
      exercises: [
        { code: "A", title: "Mapa de contexto", focus: "Construir una tabla de subcontexto, variable, efecto e indicador, y evaluar la fuerza más intensa.", href: null },
        { code: "B", title: "Cadena de valor", focus: "Distinguir actividades primarias y de apoyo, y explicar dos vínculos.", href: null },
        { code: "C", title: "Ventaja competitiva", focus: "Comparar liderazgo en costos, diferenciación y segmentación para el caso.", href: null },
        { code: "D", title: "FODA cruzado", focus: "Proponer una estrategia y un indicador de seguimiento.", href: null }
      ],
      tips: [
        "Separá los hechos de los supuestos: el caso es didáctico y no tiene cifras.",
        "Una fortaleza no es una ventaja competitiva hasta que el cliente la valora y el competidor no la iguala.",
        "Cada variable de contexto tiene que terminar en un efecto sobre ventas, costos, caja o financiamiento."
      ]
    },

    quiz: {
      questions: [
        {
          q: "¿Qué distingue a una empresa de otras organizaciones?",
          options: [
            "Que siempre tiene fines de lucro, aunque no produzca bienes.",
            "Que combina capital y trabajo, ofrece bienes o servicios, asume riesgos y persigue un excedente.",
            "Que pertenece al sector privado.",
            "Que vende productos y no servicios."
          ],
          correct: 1,
          explanation: "La definición combina organización, capital y trabajo, producción de bienes o servicios, riesgo y búsqueda de un excedente. No todas las organizaciones privadas son empresas, y una empresa puede prestar servicios."
        },
        {
          q: "Una empresa define “ser la referencia en asesoramiento técnico de la zona en los próximos años”. ¿Qué es?",
          options: [
            "Una misión.",
            "Una visión.",
            "Un objetivo cuantitativo.",
            "Una ventaja competitiva."
          ],
          correct: 1,
          explanation: "La visión describe el futuro deseado: qué quiere ser la empresa. La misión responde para qué existe; un objetivo cuantitativo necesita medida y plazo; la ventaja es un atributo que la diferencia."
        },
        {
          q: "¿Cuál de estos actores es un stakeholder primario de una fábrica?",
          options: [
            "Un competidor que no interactúa con la empresa.",
            "Un proveedor clave de insumos.",
            "Un medio de comunicación ocasional.",
            "Una organización no gubernamental sin vínculo."
          ],
          correct: 1,
          explanation: "Los stakeholders primarios tienen un vínculo directo y, en general, contractual: propietarios, empleados, clientes, proveedores, acreedores y Estado. Competidores, medios y organizaciones sociales suelen ser secundarios."
        },
        {
          q: "En la cadena de valor de Porter, ¿cuál es una actividad de apoyo?",
          options: [
            "Logística de salida.",
            "Servicio postventa.",
            "Gestión de recursos humanos.",
            "Marketing y ventas."
          ],
          correct: 2,
          explanation: "Las actividades de apoyo son abastecimiento, desarrollo tecnológico, gestión de recursos humanos e infraestructura. Logística, operaciones, marketing y servicio son primarias."
        },
        {
          q: "¿Qué significa liderar en costos?",
          options: [
            "Cobrar siempre el precio más bajo del mercado.",
            "Tener el costo más bajo del sector para una oferta comparable.",
            "Reducir la calidad para bajar costos.",
            "Vender solo a clientes grandes."
          ],
          correct: 1,
          explanation: "El liderazgo en costos es una posición de costo, no una política de precio. La empresa puede vender al precio del mercado y capturar un margen mayor, o bajar el precio para ganar volumen."
        },
        {
          q: "Una empresa detecta que sus clientes tienen bajos costos de cambio y muchos proveedores alternativos. ¿Qué fuerza se refuerza?",
          options: [
            "El poder de negociación de los clientes.",
            "La amenaza de nuevos entrantes.",
            "El poder de negociación de los proveedores.",
            "La amenaza de productos sustitutos."
          ],
          correct: 0,
          explanation: "Si al cliente le cuesta poco cambiar y tiene muchas alternativas, su poder de negociación aumenta: puede presionar por precio, plazo y condiciones. Es una de las cinco fuerzas de Porter."
        }
      ],
      open: [
        "¿Por qué una empresa puede crecer en ventas y, al mismo tiempo, destruir valor? Usá los conceptos de margen, riesgo y contexto.",
        "Elegí una PyME que conozcas y explicá una ventaja competitiva que pueda sostener frente a una empresa grande. ¿Qué la hace difícil de imitar?"
      ]
    },

    review: {
      summary: [
        "La empresa es una organización que lleva adelante una actividad económica, combina capital y trabajo, asume riesgos y persigue un excedente.",
        "Misión, visión y objetivos son tres niveles distintos: propósito, futuro deseado y metas medibles.",
        "Los stakeholders afectan y son afectados; gestionar es equilibrar expectativas, no maximizar una sola.",
        "La cadena de valor descompone las actividades primarias y de apoyo y muestra dónde se crea valor y dónde se consume costo.",
        "La ventaja competitiva surge de diferenciar, segmentar o liderar en costos; en una PyME suele apoyarse en cercanía, flexibilidad y nicho."
      ],
      pitfalls: [
        "Confundir facturación con ganancia y crecimiento con rentabilidad.",
        "Escribir una misión decorativa y objetivos sin medida, plazo ni responsable.",
        "Mapear el organigrama y llamarlo cadena de valor.",
        "Confundir una fortaleza del FODA con una ventaja competitiva sostenible."
      ],
      flashcards: [
        { front: "Empresa", back: "Organización que lleva adelante una actividad económica, combina capital y trabajo, ofrece bienes o servicios, asume riesgos y persigue un excedente." },
        { front: "Misión", back: "Razón de ser: para qué existe la empresa, a quién sirve y qué valor ofrece." },
        { front: "Visión", back: "Futuro deseado: qué quiere ser la empresa y hacia dónde orienta sus esfuerzos." },
        { front: "Stakeholders", back: "Grupos o personas que afectan o son afectados por las decisiones de la empresa." },
        { front: "Cadena de valor", back: "Actividades primarias y de apoyo que transforman insumos en valor para el cliente; el margen es valor menos costo." },
        { front: "Ventaja competitiva", back: "Atributo que permite diferenciarse, liderar en costos o atender un segmento mejor que los competidores." },
        { front: "Cinco fuerzas", back: "Rivalidad, nuevos entrantes, sustitutos, poder de proveedores y poder de clientes." },
        { front: "PyME", back: "Empresa pequeña o mediana: gana en flexibilidad y cercanía; pierde en escala, financiamiento y poder de negociación." }
      ],
      plan: [
        { day: "Día 1", title: "Leer la teoría", detail: "Recorré las ocho secciones y anotá las dudas de vocabulario." },
        { day: "Día 2", title: "Dibujar una cadena de valor", detail: "Elegí una empresa que conozcas y separá actividades primarias y de apoyo." },
        { day: "Día 3", title: "Mapear stakeholders", detail: "Identificá expectativas y poder de cada actor en esa misma empresa." },
        { day: "Día 4", title: "Aplicar cinco fuerzas", detail: "Elegí un sector y explicá cuál de las cinco presiones es la más intensa." },
        { day: "Día 5", title: "Resolver el caso", detail: "Hacé el caso de la PyME metalmecánica y escribí tu FODA cruzado." },
        { day: "Día 6", title: "Autoevaluación", detail: "Hacé el quiz y repasá las flashcards que fallaste." },
        { day: "Día 7", title: "Explicar de memoria", detail: "Contale la clase a alguien en diez minutos, sin leer." }
      ],
      session: [
        { time: "25′", title: "Teoría", detail: "Empresa, propósito, stakeholders y cadena de valor." },
        { time: "20′", title: "Herramientas", detail: "Subcontextos, cinco fuerzas, FODA y límites de la PyME." },
        { time: "30′", title: "Caso", detail: "Metalmecánica del Sudeste: contexto, valor y ventaja." },
        { time: "15′", title: "Cierre", detail: "Quiz, flashcards y pregunta de salida." }
      ],
      exit: "¿Cuál es la diferencia entre una fortaleza y una ventaja competitiva? Respondé con un ejemplo."
    },

    glossary: [
      { term: "Empresa", definition: "Organización que lleva adelante una actividad económica, combina capital y trabajo, ofrece bienes o servicios, asume riesgos y persigue un excedente." },
      { term: "Stakeholder", definition: "Grupo o persona que afecta o es afectado por las decisiones de la empresa." },
      { term: "Cadena de valor", definition: "Conjunto de actividades primarias y de apoyo que transforman insumos en un bien o servicio con valor para el cliente." },
      { term: "Ventaja competitiva", definition: "Atributo que permite diferenciarse, reducir costos o atender mejor un segmento, y que el cliente valora." },
      { term: "Cinco fuerzas", definition: "Esquema de Porter para analizar la competencia: rivalidad, entrantes, sustitutos, proveedores y clientes." },
      { term: "PyME", definition: "Empresa de tamaño pequeño o mediano; su ventaja suele estar en la flexibilidad y la cercanía, y su límite en el financiamiento y la escala." }
    ],

    railQuote: {
      text: "Una ventaja competitiva no es lo que la empresa hace bien, sino lo que el cliente valora y el competidor no puede igualar sin costo.",
      source: "Idea de la clase · Capítulo 1"
    },

    sources: [
      {
        type: "material",
        typeLabel: "Material de clase",
        citation: "2026 - Cap. 1 - La empresa y su contexto - Clase 16 03 2026.pdf",
        detail: "Clase 01 · Capítulo 1",
        priority: "Núcleo",
        contributes: "Ejes, definiciones y esquemas de la presentación.",
        href: "../Clases 2026/2026 - Cap. 1 - La empresa y su contexto - Clase 16 03 2026.pdf",
        available: true
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Porter, M.: Ventaja competitiva. Ed. Rei. Caps. 1 y 2.",
        detail: "Clase 01 · Capítulo 1",
        priority: "Núcleo",
        contributes: "Cadena de valor, ventaja competitiva y cinco fuerzas.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Jarillo, J. C.: Dirección estratégica. McGraw-Hill. Caps. 1, 2 y 3.",
        detail: "Clase 01 · Capítulo 1",
        priority: "Núcleo",
        contributes: "Estrategia, entorno y relaciones de la empresa.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Hermida, J., Serra, R. y Kastika, E.: Administración y estrategia. Macchi. Cap. 11.",
        detail: "Clase 01 · Capítulo 1",
        priority: "Ampliación",
        contributes: "Herramientas de diagnóstico y síntesis estratégica.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Drucker, P.: El Management. Caps. 4 y 10.",
        detail: "Clase 01 · Capítulo 1",
        priority: "Ampliación",
        contributes: "Propósito, objetivos y función de la gestión.",
        available: false
      },
      {
        type: "bibliography",
        typeLabel: "Bibliografía",
        citation: "Bas, E.: Prospectiva. Técnicas de investigación. Cap. 3: Técnicas cualitativas.",
        detail: "Clase 01 · Capítulo 1",
        priority: "Contexto",
        contributes: "Método para ordenar el contexto y construir escenarios.",
        available: false
      }
    ]
  };
})();
