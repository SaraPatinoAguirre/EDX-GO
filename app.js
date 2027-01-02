const STORAGE_KEY = "EDX_GO_PLAN_V1";

const PLAN_DAYS = [
  // SEMANA 1
  { id: "d1", week: 1, day: 1, topic: "Tema 1: Introducción al área", title: "Nuestra visión y bienvenida", duration: "1.5 h", type: "video", asset: "assets/videos/dia01-bienvenida.mp4", summary: "Video institucional y video de bienvenida a Galaxia Excelencia.", pages: [{ t: "Misión", d: "Ubicar al analista en el propósito del área de Excelencia de la Experiencia." }, { t: "Recurso local", d: "Guarda el video generado en Flow o Canva en assets/videos/dia01-bienvenida.mp4." }] },
  { id: "d2", week: 1, day: 2, topic: "Tema 1: Introducción al área", title: "Modelo de Desempeño y políticas", duration: "1.5 h", type: "image", asset: "assets/img/dia02-modelo-desempeno.png", summary: "Infografía del Modelo de Desempeño y documento PDF de políticas del área.", doc: "assets/docs/politicas-area.pdf" },
  { id: "d3", week: 1, day: 3, topic: "Tema 1: Introducción al área", title: "Estructura e identidad de marca", duration: "1 h", type: "image", asset: "assets/img/dia03-organigrama.png", summary: "Organigrama del área, dependencias y uso correcto de identidad de marca (logos)." },
  { id: "d4", week: 1, day: 4, topic: "Tema 1: Introducción al área", title: "SGI y misión del monitoreo", duration: "1.5 h", type: "video", asset: "assets/videos/dia04-sgi-monitoreo.mp4", summary: "¿Dónde estamos en el SGI?, misión del monitoreo y por qué se debe monitorear." },
  { id: "d5", week: 1, day: 5, topic: "Tema 1 (cierre) + Tema 2: COPC", title: "Quiz Tema 1 e introducción COPC", duration: "1.5 h", type: "quiz", themeId: "t1", summary: "Quiz interactivo Tema 1 (5 preguntas) + Definición de COPC y relación servicio-costos-satisfacción.", questions: [
      { q: "¿Cuál es el propósito principal del área de Excelencia de la Experiencia?", opts: ["Sancionar a los creadores de experiencia cuando incumplen una meta de ventas.", "Acompañar y cuidar cada momento de la preparación y entrega de las experiencias, cuidando los detalles del proceso e identificando mejoras que nos permiten evolucionar.", "Gestionar únicamente las solicitudes administrativas y de nómina de la operación."], c: 1 },
      { q: "¿Qué niveles busca evaluar el objetivo del área de Excelencia de la Experiencia en las interacciones con el usuario final?", opts: ["Solo llamadas telefónicas y correos internos.", "Únicamente la gestión de los líderes de operación.", "Programa, canales asistidos digitalmente y creador de experiencia, asegurando el cumplimiento de Emtelco S.A.S., clientes corporativos y usuario final."], c: 2 },
      { q: "¿Cuál es el enfoque principal de la norma COPC para la Optimización de la Experiencia de los Clientes?", opts: ["Mejorar la experiencia del cliente, la eficiencia operativa y el desempeño financiero mediante estándares y mejores prácticas de gestión.", "Regular exclusivamente la seguridad física en las sedes de la compañía.", "Sustituir por completo las guías de evaluación aprobadas por cada cliente."], c: 0 },
      { q: "¿Para qué sirve RUICA dentro de nuestro proceso?", opts: ["Es un formato para solicitar vacaciones del equipo.", "Es una herramienta clave para registrar, consultar o gestionar la información y trazabilidad de las interacciones y hallazgos de calidad.", "Es un indicador exclusivo para medir tiempos de conexión en la red."], c: 1 },
      { q: "¿Por qué es fundamental monitorear las interacciones en la operación?", opts: ["Porque permite asegurar la calidad del servicio, detectar oportunidades de mejora y cuidar que cada experiencia con el usuario sea consistente e inolvidable.", "Para llenar informes mensuales sin necesidad de dar retroalimentación.", "Solo para cumplir un requisito temporal cuando hay clientes nuevos."], c: 0 }
    ]
  },

  // SEMANA 2
  { id: "d6", week: 2, day: 6, topic: "Tema 2: Norma COPC (cierre)", title: "Indicadores PECU, PECN, PENC y SPC", duration: "2 h", type: "quiz", themeId: "t2", summary: "Definición de indicador, tabla comparativa de indicadores de calidad y Quiz Tema 2 (5 preguntas).", questions: [
      { q: "¿Cuál es la definición principal de la norma COPC?", opts: ["Un estándar internacional orientado a mejorar la experiencia del cliente, la eficiencia operativa y el desempeño financiero en centros de contacto.", "Una herramienta de software exclusiva para registrar asistencia y turnos del personal.", "Un reglamento interno enfocado únicamente en la seguridad física de las instalaciones."], c: 0 },
      { q: "¿Cómo se explica la relación entre servicio, costos y satisfacción bajo un modelo de excelencia?", opts: ["Para aumentar la satisfacción siempre se deben incrementar los costos operativos sin importar los procesos.", "Un servicio de calidad desde el primer contacto reduce reprocesos y costos, lo que a su vez eleva la satisfacción del usuario.", "Los costos y la satisfacción son totalmente independientes; mejorar uno no afecta al otro."], c: 1 },
      { q: "¿Qué es un indicador en el análisis de procesos?", opts: ["Una opinión subjetiva sobre cómo percibe un líder el ambiente laboral.", "Un dato o medida cuantitativa que permite observar el comportamiento de un proceso, servicio o variable en un periodo determinado.", "Un documento extenso que reemplaza las guías de evaluación del cliente."], c: 1 },
      { q: "¿Qué diferencia a un indicador de gestión de un dato suelto?", opts: ["Que el indicador de gestión se compara contra una meta o estándar establecido para evaluar el desempeño y tomar decisiones.", "Que no utiliza números ni porcentajes para medir resultados.", "Que solo se revisa una vez al año durante las auditorías externas."], c: 0 },
      { q: "En los indicadores de calidad (PECU, PECN, PENC, SPC y Satisfacción de usuarios), ¿cómo se correlacionan entre sí?", opts: ["No tienen relación entre sí y cada uno se calcula sobre procesos distintos.", "Si los errores críticos (PECU, PECN) y no críticos (PENC) disminuyen, el indicador global de calidad (SPC) y la satisfacción del usuario tienden a aumentar.", "A mayor cantidad de errores críticos de usuario (PECU), mayor será la satisfacción del usuario final."], c: 1 }
    ]
  },
  { id: "d7", week: 2, day: 7, topic: "Tema 3: Procesos del área", title: "Estándar de cumplimiento y tipos de monitoreo", duration: "1.5 h", type: "image", asset: "assets/img/dia07-tipos-monitoreo.png", summary: "Metas Emtelco, tipos de monitoreo y definición de asesor nuevo." },
  { id: "d8", week: 2, day: 8, topic: "Tema 3: Procesos del área", title: "Frecuencia y guía de calidad", duration: "1.5 h", type: "image", asset: "assets/img/dia08-guia-calidad.png", summary: "Frecuencia de monitoreos, políticas para agentes nuevos y estructura de la guía.", doc: "assets/docs/plantilla-guia-calidad.xlsx" },
  { id: "d9", week: 2, day: 9, topic: "Tema 3: Procesos del área", title: "Publicación y políticas de auditoría", duration: "1.5 h", type: "image", asset: "assets/img/dia09-ruta-publicacion.png", summary: "Formato de la guía, ruta de publicación y políticas de auditoría.", doc: "assets/docs/formato-guia.xlsx" },
  { id: "d10", week: 2, day: 10, topic: "Tema 3: Procesos del área", title: "Errores críticos, alertas y calibración", duration: "1.5 h", type: "image", asset: "assets/img/dia10-errores-calibracion.png", summary: "Error no crítico vs crítico (usuario-negocio), alertas y objetivo de la calibración." },

  // SEMANA 3
  { id: "d11", week: 3, day: 11, topic: "Tema 3: Procesos del área", title: "Enfoque de calibración y pasa/no pasa", duration: "1.5 h", type: "image", asset: "assets/img/dia11-calibracion.png", summary: "Enfoque de calibración, políticas pasa/no pasa y formato descargable.", doc: "assets/docs/formato-calibracion.xlsx" },
  { id: "d12", week: 3, day: 12, topic: "Tema 3: Procesos del área", title: "Logística y actividades post calibración", duration: "1.5 h", type: "image", asset: "assets/img/dia12-post-calibracion.png", summary: "Checklist de logística, actividades posteriores y aspectos clave." },
  { id: "d13", week: 3, day: 13, topic: "Tema 3 (cierre)", title: "Quiz Tema 3: Procesos", duration: "1 h", type: "quiz", themeId: "t3", summary: "Repaso de modelo de desempeño y evaluación de 5 preguntas.", questions: [
      { q: "¿Cuál es la principal diferencia entre un error no crítico y un error crítico (de usuario o negocio)?", opts: ["El error no crítico afecta directamente el cumplimiento legal, mientras que el crítico solo es un tema de cortesía.", "El error crítico afecta de forma grave al usuario final, al negocio o al cumplimiento (generando una salida no conforme), mientras que el no crítico es una oportunidad de mejora que no invalida el resultado principal.", "No existe diferencia; ambos tienen el mismo peso y siempre generan una Alerta Roja."], c: 1 },
      { q: "¿Qué caracteriza a las políticas y frecuencia de monitoreo para un asesor nuevo (días 1 a 30)?", opts: ["No se le realizan monitoreos durante sus primeros 30 días en la operación.", "Recibe un acompañamiento y seguimiento más frecuente para fortalecer sus habilidades y asegurar la correcta aplicación de los procesos desde el inicio.", "Solo se le evalúan interacciones mediante calibraciones de repetitividad."], c: 1 },
      { q: "Sobre la guía de calidad (estructura, formato, ruta de publicación y políticas de auditoría), ¿por qué es clave consultar siempre la versión oficial vigente?", opts: ["Porque cada programa cuenta con guías aprobadas por el cliente corporativo que estandarizan los criterios de evaluación, garantizando objetividad y trazabilidad en la auditoría.", "Porque las guías son genéricas e idénticas para todos los clientes sin importar el canal.", "Porque permiten al Analista EDX modificar las notas previamente registradas por otros evaluadores."], c: 0 },
      { q: "¿Cuál es el objetivo principal de generar una alerta en la operación?", opts: ["Notificar oportunamente hallazgos relevantes (oportunidades críticas, alertas rojas o felicitaciones) en el formato y canal definidos para que los responsables actúen a tiempo.", "Reemplazar el informe mensual de calibración y el acta en red.", "Guardar un registro privado exclusivo del Analista EDX sin compartirlo con la operación."], c: 0 },
      { q: "¿Cuál es el objetivo principal de una sesión de calibración?", opts: ["Comparar únicamente los tiempos de conexión de los Creadores de Experiencia.", "Alinear conceptos para estandarizar el nivel de exigencia y los criterios con los que se evalúan las interacciones entre los distintos evaluadores.", "Definir las metas comerciales y de ventas para el próximo año."], c: 1 }
    ]
  },
  { id: "d14", week: 3, day: 14, topic: "Tema 4: Herramientas tecnológicas", title: "SIMON, WFO, NICE, Gateway, Velaro, Infoges", duration: "2 h", type: "quiz", themeId: "t4", asset: "assets/videos/dia14-herramientas.mp4", summary: "Video tutoriales, instructivos PDF y Quiz Tema 4 (5 preguntas).", questions: [
      { q: "¿Para qué se usa SIMON?", opts: ["Gestión y registro de monitoreos/reportes de calidad", "Edición de fotos", "Control de acceso"], c: 0 },
      { q: "¿Qué función cumple WFO/NICE?", opts: ["Grabación y consulta de interacciones", "Pago de nómina", "Antivirus"], c: 0 },
      { q: "¿Qué facilita Velaro?", opts: ["Atención y monitoreo de canales digitales", "Impresión", "Inventarios"], c: 0 },
      { q: "¿Qué se registra en Bitácora?", opts: ["Novedades, casos y alertas operativas", "Menú diario", "Turnos de aseo"], c: 0 },
      { q: "¿Cuál es el uso de Infoges?", opts: ["Consulta de informes consolidados", "Creación de correos", "Videojuegos"], c: 0 }
    ]
  },
  { id: "d15", week: 3, day: 15, topic: "Tema 5: Análisis y solución de problemas", title: "Causa-efecto, Pareto y 5W's", duration: "1.5 h", type: "image", asset: "assets/img/dia15-ishikawa-pareto.png", summary: "Ejemplos de Ishikawa, diagrama de Pareto y 5W's.", doc: "assets/docs/plantilla-analisis.xlsx" },

  // SEMANA 4
  { id: "d16", week: 4, day: 16, topic: "Tema 5 (cierre)", title: "Redacción de análisis y Quiz Tema 5", duration: "1 h", type: "quiz", themeId: "t5", summary: "Guía de redacción de análisis y evaluación de 5 preguntas.", questions: [
      { q: "¿Cuál es la función principal del Diagrama Causa-Efecto (Espina de Pescado / Ishikawa)?", opts: ["Definir un problema o efecto y clasificar sus posibles causas en categorías (como personas, métodos, máquinas, materiales, mediciones y entorno).", "Calcular automáticamente el porcentaje acumulado de los errores críticos de un mes.", "Reemplazar el informe final de causa raíz y las actas de calibración."], c: 0 },
      { q: "¿Qué permite identificar el Diagrama de Pareto (Regla 80/20) en un análisis de calidad?", opts: ["Que todas las causas tienen exactamente el mismo impacto y deben atenderse al mismo tiempo.", "Las minorías de causas vitales (20%) que suelen generar la mayor parte de los problemas (80%), para priorizar esfuerzos de mejora.", "El listado de colaboradores que deben recibir una Alerta Roja."], c: 1 },
      { q: "¿Para qué se utiliza la técnica de las 5W's al documentar un caso o problema?", opts: ["Para estructurar de forma clara y completa la situación respondiendo: ¿Qué?, ¿Quién?, ¿Cuándo?, ¿Dónde? y ¿Por qué?", "Para definir únicamente los cinco colores corporativos que llevará una presentación.", "Para evaluar el tiempo de conexión en Genesys Cloud."], c: 0 },
      { q: "Al aplicar la técnica de los 5 ¿Por qué? (metodología del SGI) para llegar a la causa raíz, ¿qué regla clave debemos cumplir?", opts: ["Basar las respuestas en suposiciones y enfocarse en señalar quién cometió el error.", "Realizar siempre exactamente 5 preguntas, aunque la causa raíz ya se haya encontrado en la tercera.", "Basar las respuestas en hechos y evaluar fallos en el proceso (no culpables) para definir acciones que eliminen el origen real."], c: 2 },
      { q: "En la redacción de un informe de análisis de causa raíz, ¿qué elementos son clave incluir para que esté completo y cumpla el estándar?", opts: ["Únicamente un gráfico sin contexto ni propuesta de solución.", "Objetivo, muestra (% y cantidad), contexto, hallazgos, análisis cualitativo, conclusión, propuesta (responsables/fechas/tecnología) y uso de imagen corporativa.", "Solo la conclusión y el nombre del cliente, dejando el seguimiento sin documentar."], c: 1 }
    ]
  },
  { id: "d17", week: 4, day: 17, topic: "Tema 6: Fórmulas en Excel", title: "Filtros, BUSCARV, condicional y ponderado", duration: "2.5 h", type: "video", asset: "assets/videos/dia17-excel.mp4", summary: "Serie de videos: filtros, etiquetar hojas, inmovilizar paneles, ortografía, formato, BUSCARV, promedio-suma-mín-máx y promedio ponderado." },
  { id: "d18", week: 4, day: 18, topic: "Tema 6 (cierre) + Tema 7: Informes", title: "Quiz Tema 6 e informes de calidad", duration: "2 h", type: "quiz", themeId: "t6", summary: "Quiz Tema 6 (5 preguntas) + videos de informes (calidad percibida, retroalimentaciones, canales digitales, metas).", questions: [
      { q: "¿Para qué sirve la opción 'Inmovilizar fila superior' en Excel?", opts: ["Para bloquear la hoja con contraseña.", "Para mantener visibles los encabezados de la tabla mientras te desplazas hacia abajo.", "Para ordenar los datos de la A a la Z automáticamente."], c: 1 },
      { q: "En la fórmula =BUSCARV(valor_buscado; matriz_tabla; indicador_columnas; FALSO), ¿para qué sirve escribir FALSO (o 0) al final?", opts: ["Para que Excel busque una coincidencia exacta.", "Para que Excel oculte las celdas vacías.", "Para calcular el promedio de la columna."], c: 0 },
      { q: "¿Qué permite hacer el Formato Condicional en un informe de calidad?", opts: ["Corregir la ortografía de toda la hoja.", "Cambiar automáticamente el color o aspecto de una celda según el valor que contenga (por ejemplo, verde si cumple la meta y rojo si no).", "Unir dos archivos de Excel distintos."], c: 1 },
      { q: "¿Qué atajo de teclado te permite activar o desactivar los filtros rápidamente en una tabla de Excel?", opts: ["Ctrl + Shift + L", "Ctrl + Z", "F7"], c: 0 },
      { q: "Si necesitas saber el valor total de errores en un rango de celdas y el promedio de notas del mes, ¿qué funciones usas?", opts: ["CONCATENAR y MAYUSC.", "MIN y MAX.", "SUMA y PROMEDIO."], c: 2 }
    ]
  },
  { id: "d19", week: 4, day: 19, topic: "Tema 7: Informes (cierre)", title: "SIREEM, fuentes SIMON y Quiz Tema 7", duration: "1.5 h", type: "quiz", themeId: "t7", summary: "Otros informes (SIREEM), fuentes para el informe mensual en SIMON y Quiz Tema 7 (5 preguntas).", questions: [
      { q: "¿Qué mide un informe de calidad percibida?", opts: ["Valoración directa del usuario", "Turnos nocturnos", "Nómina"], c: 0 },
      { q: "¿Para qué se consulta SIREEM?", opts: ["Otros informes y fuentes mensuales", "Diseño de logos", "Mensajería personal"], c: 0 },
      { q: "¿Qué debe incluir un informe a operaciones?", opts: ["Datos verificados, análisis y plan de mejora", "Solo capturas sin contexto", "Opiniones sin soporte"], c: 0 },
      { q: "¿Qué se analiza en canales digitales?", opts: ["Tiempos de respuesta, resolución y calidad escrita", "Marca de PC", "Tamaño de fuente"], c: 0 },
      { q: "¿Dónde se extraen reportes clave para el informe mensual?", opts: ["SIMON / SIREEM", "Bloc de notas", "Calculadora"], c: 0 }
    ]
  },
  { id: "d20", week: 4, day: 20, topic: "Tema 8: Certificación final", title: "Repaso general y examen (12 preguntas)", duration: "2 h", type: "final", summary: "Refuerzo de dudas de todos los temas y evaluación final de 12 preguntas (80% para certificar, reintento libre).", questions: [
      { q: "1. Misión principal de Excelencia de la Experiencia:", opts: ["Asegurar estándares y mejora continua", "Aumentar precios", "Sancionar asesores"], c: 0 },
      { q: "2. Indicador COPC para error crítico al usuario:", opts: ["PECU", "PENC", "BUSCARV"], c: 0 },
      { q: "3. Objetivo de una sesión de calibración:", opts: ["Homologar criterios entre evaluadores", "Cambiar horarios", "Reducir vacaciones"], c: 0 },
      { q: "4. Plataforma para gestión de monitoreos:", opts: ["SIMON", "Paint", "Spotify"], c: 0 },
      { q: "5. Principio de Pareto:", opts: ["80% de efectos vienen del 20% de causas", "Todo es 50/50", "Sin datos"], c: 0 },
      { q: "6. Función de Excel para buscar datos en otra tabla:", opts: ["BUSCARV", "NEGRITA", "ZOOM"], c: 0 },
      { q: "7. Informe basado en la voz del cliente:", opts: ["Calidad percibida", "Asistencia", "Inventario"], c: 0 },
      { q: "8. Técnica de preguntas sucesivas para causa raíz:", opts: ["5 Porqués", "Lista de chequeo", "Organigrama"], c: 0 },
      { q: "9. Opción para fijar títulos en Excel:", opts: ["Inmovilizar paneles", "Eliminar hoja", "Combinar todo"], c: 0 },
      { q: "10. Error no crítico:", opts: ["PENC", "PECU", "PECN"], c: 0 },
      { q: "11. Diagrama de causa-efecto:", opts: ["Ishikawa", "Gantt", "Torta"], c: 0 },
      { q: "12. Fuente de otros informes mensuales:", opts: ["SIREEM / SIMON", "Correo personal", "Chat"], c: 0 }
    ]
  }
];

const reflexion5PorQues = {
  niveles: [
    {
      pregunta: "1. ¿Por qué dejé esa tarea o pendiente para última hora?",
      opciones: [
        "Porque sentía que todavía tenía tiempo de sobra.",
        "Porque me daba pereza o cansancio empezarla.",
        "Porque no sabía exactamente por dónde arrancar."
      ],
      placeholder: "Escribe tu propia razón (ej. me interrumpieron varias veces...)"
    },
    {
      pregunta: "2. ¿Y por qué pasó eso en ese momento?",
      opciones: [
        "Porque me distraje con otras cosas más fáciles o rápidas.",
        "Porque subestimé cuánto tiempo me iba a tomar.",
        "Porque tenía miedo de no hacerlo perfecto a la primera."
      ],
      placeholder: "Profundiza un poco más con tus propias palabras..."
    },
    {
      pregunta: "3. Si vamos más hondo, ¿por qué se repite ese patrón?",
      opciones: [
        "Porque no suelo dividir las tareas grandes en pasos pequeños.",
        "Porque acumulo varias responsabilidades sin priorizar.",
        "Porque espero 'sentir motivación' para empezar en vez de crear el hábito."
      ],
      placeholder: "Describe el patrón que notas en ti..."
    },
    {
      pregunta: "4. ¿Qué necesidad humana hay detrás de eso?",
      opciones: [
        "Evitar la incomodidad o el estrés inicial de la tarea.",
        "Buscar alivio rápido o descanso inmediato.",
        "Protegerme de equivocarme o ser juzgado(a)."
      ],
      placeholder: "¿Qué estabas buscando sentir o evitar en el fondo?"
    },
    {
      pregunta: "5. Entonces, ¿cuál es mi causa raíz y mi micro-acción de hoy?",
      opciones: [
        "Falta de claridad → Dividiré el próximo reto en 1 primer paso de 5 minutos.",
        "Agotamiento → Cuidaré mejor mis pausas y prioridades antes de saturarme.",
        "Autoexigencia → Empezaré con un borrador imperfecto y luego lo mejoro."
      ],
      placeholder: "Escribe tu causa raíz y una acción pequeña para probar hoy..."
    }
  ],
  cierre:
    "Esta reflexión es solo para ti (no se califica ni se guarda). En Excelencia de la Experiencia (EDX) aplicamos la misma lógica: excavar más allá del síntoma para encontrar el origen real del proceso, no culpables."
};

let pasoActualReflexion = 0;
let respuestasReflexion = [];

function renderReflexion() {
  const contenedor = document.getElementById("reflexion-contenido");
  const progreso = document.getElementById("reflexion-progreso");
  if (!contenedor || !progreso) return;

  if (pasoActualReflexion < reflexion5PorQues.niveles.length) {
    const actual = reflexion5PorQues.niveles[pasoActualReflexion];
    progreso.textContent = `Paso ${pasoActualReflexion + 1} de ${reflexion5PorQues.niveles.length}`;

    contenedor.innerHTML = `
      <h4>${actual.pregunta}</h4>
      <div class="reflexion-opciones">
        ${actual.opciones
          .map(
            (op, idx) =>
              `<button type="button" class="reflexion-btn-opcion" data-idx="${idx}">${op}</button>`
          )
          .join("")}
      </div>
      <div class="reflexion-custom">
        <label for="reflexion-input">O escribe tu propia respuesta:</label>
        <textarea id="reflexion-input" placeholder="${actual.placeholder}"></textarea>
        <button type="button" id="reflexion-guardar" class="reflexion-btn-primary">
          Usar mi respuesta →
        </button>
      </div>
    `;

    contenedor.querySelectorAll(".reflexion-btn-opcion").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-idx"));
        avanzarReflexion(actual.pregunta, actual.opciones[idx]);
      });
    });

    document.getElementById("reflexion-guardar").addEventListener("click", () => {
      const texto = document.getElementById("reflexion-input").value.trim();
      if (!texto) return;
      avanzarReflexion(actual.pregunta, texto);
    });
  } else {
    progreso.textContent = "Reflexión completada ✨";
    contenedor.innerHTML = `
      <h4>Tu Espejo de Causa Raíz</h4>
      <ul class="reflexion-resumen-lista">
        ${respuestasReflexion
          .map(
            (item) => `<li><strong>${item.pregunta}</strong><br>${item.respuesta}</li>`
          )
          .join("")}
      </ul>
      <div class="reflexion-cierre">${reflexion5PorQues.cierre}</div>
      <div style="margin-top: 14px; text-align: right;">
        <button type="button" id="reflexion-reiniciar" class="reflexion-btn-primary">
          Volver a reflexionar
        </button>
      </div>
    `;

    document.getElementById("reflexion-reiniciar").addEventListener("click", () => {
      pasoActualReflexion = 0;
      respuestasReflexion = [];
      renderReflexion();
    });
  }
}

function avanzarReflexion(pregunta, respuesta) {
  respuestasReflexion.push({ pregunta, respuesta });
  pasoActualReflexion++;
  renderReflexion();
}

document.addEventListener("DOMContentLoaded", renderReflexion);

let state = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
  currentIndex: 0,
  completed: [],
  attempts: {},
  studentName: ""
};
let selectedAnswers = {};

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function resetProgress() {
  if (confirm("¿Seguro que deseas reiniciar todo el avance de EDX GO?")) {
    localStorage.removeItem(STORAGE_KEY);
    state = { currentIndex: 0, completed: [], attempts: {}, studentName: "" };
    render();
  }
}

function goHome() {
  state.currentIndex = 0;
  save();
  render();
}

function selectDay(idx) {
  const maxUnlocked = Math.min(PLAN_DAYS.length - 1, state.completed.length);
  if (idx > maxUnlocked) return;
  state.currentIndex = idx;
  selectedAnswers = {};
  save();
  render();
}

function prevStep() {
  if (state.currentIndex > 0) selectDay(state.currentIndex - 1);
}

function nextStep() {
  const item = PLAN_DAYS[state.currentIndex];
  if (item.type !== "quiz" && item.type !== "final") {
    markCompleted(item.id);
  }
  if (state.completed.includes(item.id) && state.currentIndex < PLAN_DAYS.length - 1) {
    selectDay(state.currentIndex + 1);
  }
}

function markCompleted(dayId) {
  if (!state.completed.includes(dayId)) state.completed.push(dayId);
  save();
  renderSidebarAndProgress();
}

function pickOption(qIdx, oIdx, el) {
  selectedAnswers[qIdx] = oIdx;
  el.parentElement.querySelectorAll(".q-opt").forEach(o => o.classList.remove("selected"));
  el.classList.add("selected");
}

function submitQuiz(item) {
  if (Object.keys(selectedAnswers).length < item.questions.length) {
    alert(`Responde todas las ${item.questions.length} preguntas antes de validar.`);
    return;
  }
  let ok = 0;
  item.questions.forEach((q, i) => { if (selectedAnswers[i] === q.c) ok++; });
  const pct = Math.round((ok / item.questions.length) * 100);

  if (item.type === "final") {
    const name = document.getElementById("student-name").value.trim();
    if (!name) { alert("Escribe tu nombre completo para generar el certificado."); return; }
    state.studentName = name;
    if (pct >= 80) {
      markCompleted(item.id);
      render();
    } else {
      alert(`Obtuviste ${ok}/12 (${pct}%). Necesitas mínimo 80%. Puedes intentarlo de nuevo.`);
      selectedAnswers = {};
      renderStage();
    {pagesHtml}
    {bodyHtml}
    {renderExtra(item.id)}`;
    }
    return;
  }

  // Quiz de módulo (mínimo 4/5, 2 intentos)
  if (ok >= 4) {
    state.attempts[item.id] = 0;
    alert(`¡Aprobado! ${ok}/5 respuestas correctas.`);
    markCompleted(item.id);
    if (state.currentIndex < PLAN_DAYS.length - 1) selectDay(state.currentIndex + 1);
    else render();
  } else {
    state.attempts[item.id] = (state.attempts[item.id] || 0) + 1;
    save();
    if (state.attempts[item.id] >= 2) {
      state.attempts[item.id] = 0;
      alert(`Obtuviste ${ok}/5 y completaste 2 intentos fallidos. Repasa el tema anterior antes de reintentar.`);
      state.currentIndex = Math.max(0, state.currentIndex - 1);
      save();
      render();
    } else {
      alert(`Obtuviste ${ok}/5. Te queda 1 intento antes de regresar a repasar el material.`);
      selectedAnswers = {};
      renderStage();
      {pagesHtml}
    {bodyHtml}
    {renderExtra(item.id)}`;
    }
  }
}

function downloadPDF() {
  if (!window.jspdf) { alert("Coloca jspdf.umd.min.js en assets/js/ para descargar sin internet."); return; }
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: "landscape" });
  doc.setFillColor(7, 11, 24); doc.rect(0, 0, 297, 210, "F");
  doc.setDrawColor(0, 210, 255); doc.setLineWidth(2); doc.rect(12, 12, 273, 186);
  doc.setTextColor(0, 210, 255); doc.setFontSize(26);
  doc.text("CERTIFICADO GALAXIA EXCELENCIA", 148, 55, { align: "center" });
  doc.setTextColor(255, 255, 255); doc.setFontSize(16);
  doc.text(`Otorgado a: ${state.studentName.toUpperCase()}`, 148, 95, { align: "center" });
  doc.setFontSize(13);
  doc.text("Por completar el Plan de Entrenamiento Analistas EDX GO (4 semanas · 20 días)", 148, 122, { align: "center" });
  doc.save(`Certificado_EDX_GO_${state.studentName.replace(/\s+/g, "_")}.pdf`);
}

function downloadExcel() {
  if (!window.XLSX) { alert("Coloca xlsx.full.min.js en assets/js/ para descargar sin internet."); return; }
  const rows = [["Analista", "Programa", "Días completados", "Fecha"], [state.studentName, "EDX GO", `${state.completed.length}/20`, new Date().toLocaleDateString()]];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(rows), "Avance");
  XLSX.writeFile(wb, `Reporte_EDX_GO_${state.studentName.replace(/\s+/g, "_")}.xlsx`);
}

function renderSidebarAndProgress() {
  const activeDay = PLAN_DAYS[state.currentIndex];
  const weekTabs = document.getElementById("week-tabs");
  weekTabs.innerHTML = [1, 2, 3, 4].map(w => `
    <button class="week-tab ${activeDay.week === w ? "active" : ""}" onclick="jumpWeek(${w})">Sem ${w}</button>
  `).join("");

  const list = document.getElementById("step-list");
  list.innerHTML = "";
  const maxUnlocked = Math.min(PLAN_DAYS.length - 1, state.completed.length);

  PLAN_DAYS.filter(d => d.week === activeDay.week).forEach(d => {
    const idx = PLAN_DAYS.findIndex(x => x.id === d.id);
    const done = state.completed.includes(d.id);
    const locked = idx > maxUnlocked;
    const el = document.createElement("div");
    el.className = `step-item ${idx === state.currentIndex ? "active" : ""} ${done ? "done" : ""} ${locked ? "locked" : ""}`;
    el.onclick = () => selectDay(idx);
    el.innerHTML = `
      <div class="step-dot">${done ? "✓" : d.day}</div>
      <div class="step-meta">
        <strong>Día ${d.day}: ${d.title}</strong>
        <span>${d.duration} · ${d.topic}</span>
      </div>`;
    list.appendChild(el);
  });

  const pct = Math.round((state.completed.length / PLAN_DAYS.length) * 100);
  document.getElementById("progress-fill").style.width = `${pct}%`;
  document.getElementById

// ==========================================
// ACTIVIDADES EXTRA INTEGRADAS POR DÍA
// ==========================================
const EXTRA_ACTIVITIES = {
  d4: {
    type: "mini-quiz",
    title: "Quiz rápido del SGI (5 preguntas)",
    questions: [
      { q: "¿Qué es una acción de mejora?", opts: ["a. Acción de mitigar las causas de una no conformidad u otra situación potencial no deseada.", "b. Acción de eliminar la causa de una no conformidad y evitar que vuelva a ocurrir.", "c. Acción para mejorar y aprovechar las oportunidades presentes que permita fortalecer los procesos y mejores resultados."], c: 2 },
      { q: "¿Qué es el SGI?", opts: ["a. Una herramienta que nos ayuda a centralizar los procesos para lograr la mejora continua.", "b. Una herramienta que nos ha permitido descentralizar los procesos para que cada uno sea independiente.", "c. Una herramienta exclusiva para el uso administrativo orientada principalmente a la gestión de recursos."], c: 0 },
      { q: "¿En qué normas contamos con certificación?", opts: ["a. ISO 9001, ISO 31000, ISO 27001, GMD, ISO 45001", "b. ISO 9001, PCI DSS, ISO 27001, ISO 45001", "c. ISO 9001, ISO 19011, ISO 27001, COPC GMD ISO 45001"], c: 1 },
      { q: "¿Cuál es la importancia del SGI?", opts: ["a. Garantizar que los procesos logren los resultados esperados y adopten las mejores prácticas del mercado, facilitando cumplir con regulaciones legales y mejorar continuamente.", "b. Solo mejorar los procesos internos.", "c. Reducir costos y adoptar un modelo de excelencia supervisado por múltiples faros para cada sistema."], c: 0 },
      { q: "¿Cómo puedes contribuir a la mejora continua del SGI?", opts: ["a. Aplicar de forma nula o parcial las mejores prácticas documentadas en el proceso.", "b. Ignorando tus responsabilidades asignadas dentro del sistema.", "c. Participando activamente en el cumplimiento de los procesos e identificando oportunidades de mejora para la organización."], c: 2 }
    ]
  },
  d10: {
    type: "casos",
    title: "Práctica: Clasifica el tipo de error",
    items: [
      { caso: "1. El usuario no recibe información correcta durante la interacción.", opts: ["Error No Crítico", "Error Crítico de Usuario", "Error Crítico de Negocio"], c: 1, ok: "¡Muy bien! Es Crítico de Usuario porque afecta directamente la experiencia y solución del usuario final.", err: "Ojo: al entregar información incorrecta, se impacta directamente al usuario final (Error Crítico de Usuario)." },
      { caso: "2. El Creador de Experiencia no escala de manera correcta el caso, así que el usuario recibirá respuesta después de que Back Office reclasifique la gestión.", opts: ["Error No Crítico", "Error Crítico de Usuario", "Error Crítico de Negocio"], c: 2, ok: "¡Muy bien! Es Crítico de Negocio dado que la operación deberá asumir un reproceso adicional que se pudo evitar.", err: "Revisa el impacto: aquí se genera un reproceso operativo para Back Office (Error Crítico de Negocio)." },
      { caso: "3. El Creador de Experiencia saluda de forma muy amable, pero 5 segundos después del tiempo que pide el cliente corporativo.", opts: ["Error No Crítico", "Error Crítico de Usuario", "Error Crítico de Negocio"], c: 0, ok: "¡Muy bien! Es un Error No Crítico. Debemos cuidar este indicador para evitar que escale a un problema mayor.", err: "No vuelve defectuosa toda la transacción; al ser un tema de oportunidad en el saludo, es un Error No Crítico." },
      { caso: "4. El Creador de Experiencia no proyecta disposición ni interés para atender la solicitud del usuario.", opts: ["Error No Crítico", "Error Crítico de Usuario", "Error Crítico de Negocio"], c: 1, ok: "¡Muy bien! Es fundamental garantizar que los creadores proyecten disponibilidad y respeto hacia nuestros usuarios.", err: "La falta de disposición afecta directamente la experiencia del usuario final (Error Crítico de Usuario)." }
    ]
  },
  d12: {
    type: "orden",
    title: "Práctica: Ordena los 5 pasos de una calibración exitosa",
    pasos: [
      { id: 1, texto: "Seleccionar un número impar de interacciones (máx. 24 h de antigüedad) y enviar la citación mínimo 3 días hábiles antes." },
      { id: 2, texto: "Evaluar previamente todas las interacciones en el formato PASA / NO PASA y enviarlo máximo 24 h hábiles antes de la sesión." },
      { id: 3, texto: "Ingresar 5 min antes, verificar quórum (tolerancia 10 min), socializar diferencias y llegar a un consenso." },
      { id: 4, texto: "Cerrar el espacio definiendo acuerdos, pendientes y responsables con todos los asistentes." },
      { id: 5, texto: "Dentro de las 24 h hábiles siguientes: diligenciar asistencia, informe PASA / NO PASA y publicar el acta en red." }
    ]
  },
  d15: {
    type: "checklist",
    title: "Checklist de 8 puntos: Informe de Causa Raíz",
    items: [
      "Objetivo: Define claramente el propósito del informe y el indicador o situación a analizar.",
      "Muestra: Incluye el total de la muestra evaluada tanto en porcentaje (%) como en cantidad.",
      "Contexto: Explica brevemente el panorama general, periodo evaluado y alcance del análisis.",
      "Hallazgos: Presenta los datos clave y las tendencias identificadas de forma objetiva.",
      "Análisis cualitativo: Profundiza en el porqué de los hallazgos (más allá de los números).",
      "Conclusión: Resume de manera concreta la causa raíz principal identificada.",
      "Propuesta: Plantea acciones viables, responsables y propuestas tecnológicas en la medida de lo posible.",
      "Imagen corporativa: Verifica el uso de logos y colores corporativos acordes a Emtelco y al cliente."
    ]
  }
};

let extraAnswers = {};
let ordenActual = [3, 1, 5, 2, 4];

function renderExtra(dayId) {
  const extra = EXTRA_ACTIVITIES[dayId];
  if (!extra) return "";

  if (extra.type === "mini-quiz") {
    return `
      <div class="placeholder-box" style="margin-top:20px; text-align:left;">
        <h3 style="margin-bottom:12px;">${extra.title}</h3>
        ${extra.questions.map((q, qi) => `
          <div class="q-card">
            <p>${q.q}</p>
            ${q.opts.map((opt, oi) => `<div class="q-opt" onclick="checkMiniQuiz('${dayId}', ${qi}, ${oi}, this)">${opt}</div>`).join("")}
            <small id="mini-fb-${qi}" style="display:block; margin-top:6px;"></small>
          </div>`).join("")}
      </div>`;
  }

  if (extra.type === "casos") {
    return `
      <div class="placeholder-box" style="margin-top:20px; text-align:left;">
        <h3 style="margin-bottom:12px;">${extra.title}</h3>
        ${extra.items.map((it, i) => `
          <div class="q-card">
            <p>${it.caso}</p>
            ${it.opts.map((opt, oi) => `<div class="q-opt" onclick="checkCaso('${dayId}', ${i}, ${oi}, this)">${opt}</div>`).join("")}
            <small id="caso-fb-${i}" style="display:block; margin-top:6px;"></small>
          </div>`).join("")}
      </div>`;
  }

  if (extra.type === "orden") {
    return `
      <div class="placeholder-box" style="margin-top:20px; text-align:left;">
        <h3 style="margin-bottom:8px;">${extra.title}</h3>
        <p class="subtitle" style="margin-bottom:12px;">Usa los botones ↑ y ↓ para dejarlos en el orden correcto (Antes → Durante → Después).</p>
        <div id="orden-lista">
          ${ordenActual.map((id, idx) => {
            const p = extra.pasos.find(x => x.id === id);
            return `
              <div class="q-card" style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
                <span><strong>${idx + 1}.</strong> ${p.texto}</span>
                <span style="white-space:nowrap;">
                  <button class="btn-secondary" onclick="moverPaso(${idx}, -1)">↑</button>
                  <button class="btn-secondary" onclick="moverPaso(${idx}, 1)">↓</button>
                </span>
              </div>`;
          }).join("")}
        </div>
        <button class="btn-primary" onclick="validarOrden()">Validar orden</button>
        <p id="orden-fb" style="margin-top:10px;"></p>
      </div>`;
  }

  if (extra.type === "checklist") {
    return `
      <div class="placeholder-box" style="margin-top:20px; text-align:left;">
        <h3 style="margin-bottom:12px;">${extra.title}</h3>
        ${extra.items.map((txt, i) => `
          <label style="display:flex; gap:10px; align-items:flex-start; margin-bottom:10px; cursor:pointer;">
            <input type="checkbox" style="margin-top:4px;">
            <span>${txt}</span>
          </label>`).join("")}
      </div>`;
  }
  return "";
}

function checkMiniQuiz(dayId, qi, oi, el) {
  const q = EXTRA_ACTIVITIES[dayId].questions[qi];
  el.parentElement.querySelectorAll(".q-opt").forEach(o => o.classList.remove("selected"));
  el.classList.add("selected");
  const fb = document.getElementById(`mini-fb-${qi}`);
  fb.textContent = oi === q.c ? "✓ ¡Correcto!" : "✗ Revisa esa opción e intenta de nuevo.";
  fb.style.color = oi === q.c ? "var(--green)" : "#ff6b6b";
}

function checkCaso(dayId, i, oi, el) {
  const it = EXTRA_ACTIVITIES[dayId].items[i];
  el.parentElement.querySelectorAll(".q-opt").forEach(o => o.classList.remove("selected"));
  el.classList.add("selected");
  const fb = document.getElementById(`caso-fb-${i}`);
  fb.textContent = oi === it.c ? it.ok : it.err;
  fb.style.color = oi === it.c ? "var(--green)" : "#ff6b6b";
}

function moverPaso(idx, dir) {
  const nuevo = idx + dir;
  if (nuevo < 0 || nuevo >= ordenActual.length) return;
  [ordenActual[idx], ordenActual[nuevo]] = [ordenActual[nuevo], ordenActual[idx]];
  renderStage();
  {pagesHtml}
    {bodyHtml}
    {renderExtra(item.id)}`;
}

function validarOrden() {
  const ok = ordenActual.every((val, i) => val === i + 1);
  const fb = document.getElementById("orden-fb");
  fb.textContent = ok
    ? "¡Misión cumplida! Dominas la secuencia oficial de una calibración exitosa."
    : "Revisa el orden de la línea de tiempo (Antes → Durante → Después) e inténtalo de nuevo.";
  fb.style.color = ok ? "var(--green)" : "#ff6b6b";
}

document.addEventListener("DOMContentLoaded", render);
