const STORAGE_KEY = "EDX_GO_PLAN_V1";

const PLAN_DAYS = [
  // SEMANA 1
  { id: "d1", week: 1, day: 1, topic: "Tema 1: Introducción al área", title: "Nuestra visión y bienvenida", duration: "1.5 h", type: "video", asset: "assets/videos/dia01-bienvenida.mp4", summary: "Video institucional y video de bienvenida a Galaxia Excelencia.", pages: [{ t: "Misión", d: "Ubicar al analista en el propósito del área de Excelencia de la Experiencia." }, { t: "Recurso local", d: "Guarda el video generado en Flow o Canva en assets/videos/dia01-bienvenida.mp4." }] },
  { id: "d2", week: 1, day: 2, topic: "Tema 1: Introducción al área", title: "Modelo de Desempeño y políticas", duration: "1.5 h", type: "image", asset: "assets/img/dia02-modelo-desempeno.png", summary: "Infografía del Modelo de Desempeño y documento PDF de políticas del área.", doc: "assets/docs/politicas-area.pdf" },
  { id: "d3", week: 1, day: 3, topic: "Tema 1: Introducción al área", title: "Estructura e identidad de marca", duration: "1 h", type: "image", asset: "assets/img/dia03-organigrama.png", summary: "Organigrama del área, dependencias y uso correcto de identidad de marca (logos)." },
  { id: "d4", week: 1, day: 4, topic: "Tema 1: Introducción al área", title: "SGI y misión del monitoreo", duration: "1.5 h", type: "video", asset: "assets/videos/dia04-sgi-monitoreo.mp4", summary: "¿Dónde estamos en el SGI?, misión del monitoreo y por qué se debe monitorear." },
  { id: "d5", week: 1, day: 5, topic: "Tema 1 (cierre) + Tema 2: COPC", title: "Quiz Tema 1 e introducción COPC", duration: "1.5 h", type: "quiz", themeId: "t1", summary: "Quiz interactivo Tema 1 (5 preguntas) + Definición de COPC y relación servicio-costos-satisfacción.", questions: [
      { q: "¿Cuál es el propósito principal del monitoreo en el SGI?", opts: ["Supervisar horarios", "Asegurar estándares e impulsar mejora continua", "Contabilizar descansos"], c: 1 },
      { q: "¿A qué área corresponde la visión expuesta en la bienvenida?", opts: ["Gestión Humana", "Excelencia de la Experiencia", "Compras"], c: 1 },
      { q: "¿Qué define el Modelo de Desempeño?", opts: ["Lineamientos operativos y políticas del área", "Precios de proveedores", "Turnos de cafetería"], c: 0 },
      { q: "¿Para qué sirve el manual de identidad de marca?", opts: ["Uso personal", "Garantizar alineación visual e institucional", "No aplica"], c: 1 },
      { q: "¿Cuál es la relación equilibrada en la Norma COPC?", opts: ["Servicio - Costos - Satisfacción", "Ventas - Multas - Turnos", "Auditoria - Salida - Horas"], c: 0 }
    ]
  },

  // SEMANA 2
  { id: "d6", week: 2, day: 6, topic: "Tema 2: Norma COPC (cierre)", title: "Indicadores PECU, PECN, PENC y SPC", duration: "2 h", type: "quiz", themeId: "t2", summary: "Definición de indicador, tabla comparativa de indicadores de calidad y Quiz Tema 2 (5 preguntas).", questions: [
      { q: "¿Qué significa PECU?", opts: ["Punto de Error Crítico al Usuario", "Proceso de Control Único", "Promedio de Eficiencia"], c: 0 },
      { q: "¿Un error no crítico corresponde a?", opts: ["PECU", "PENC", "SPC"], c: 1 },
      { q: "¿Qué busca un indicador de gestión?", opts: ["Monitorear rendimiento y activar mejoras", "Reducir nómina", "Crear archivos sin uso"], c: 0 },
      { q: "¿Qué refleja el enfoque PECN?", opts: ["Error crítico de negocio", "Tiempo de almuerzo", "Asistencia"], c: 0 },
      { q: "¿Qué mide la satisfacción global en COPC?", opts: ["Percepción final del usuario", "Número de correos internos", "Tamaño de la base"], c: 0 }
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
      { q: "¿Cuál es el objetivo principal de la calibración?", opts: ["Homologar criterios entre evaluadores", "Imponer sanciones", "Asignar turnos"], c: 0 },
      { q: "¿Cuándo se genera una alerta?", opts: ["Ante un hallazgo crítico o desviación recurrente", "Solo a fin de año", "Al cerrar sesión"], c: 0 },
      { q: "¿Qué diferencia al error crítico usuario vs negocio?", opts: ["Afecta experiencia del cliente o reglas/costos de la compañía", "No hay diferencia", "El color del formato"], c: 0 },
      { q: "¿Qué incluye el formato de calibración?", opts: ["Ítems evaluados, acuerdos y observaciones", "Lista de vacaciones", "Presupuesto"], c: 0 },
      { q: "¿Por qué hay políticas especiales para asesor nuevo?", opts: ["Para acompañarlo en su curva de aprendizaje", "Para no evaluarlo nunca", "Por error del sistema"], c: 0 }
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
      { q: "¿Qué establece la regla de Pareto?", opts: ["80% de consecuencias provienen del 20% de las causas", "50/50 siempre", "100% errores diarios"], c: 0 },
      { q: "¿Para qué sirven los 5 Porqués?", opts: ["Encontrar la causa raíz", "Listar turnos", "Elegir colores"], c: 0 },
      { q: "¿Cómo se conoce también al diagrama de Ishikawa?", opts: ["Espina de pescado / Causa-efecto", "Gráfico circular", "Cronograma"], c: 0 },
      { q: "¿Qué va primero en un buen análisis?", opts: ["Definir claramente el problema con datos", "Poner una sanción", "Omitir evidencias"], c: 0 },
      { q: "En 5W2H, 'Why' significa:", opts: ["Razón o justificación del problema/acción", "Costo total", "Lugar físico"], c: 0 }
    ]
  },
  { id: "d17", week: 4, day: 17, topic: "Tema 6: Fórmulas en Excel", title: "Filtros, BUSCARV, condicional y ponderado", duration: "2.5 h", type: "video", asset: "assets/videos/dia17-excel.mp4", summary: "Serie de videos: filtros, etiquetar hojas, inmovilizar paneles, ortografía, formato, BUSCARV, promedio-suma-mín-máx y promedio ponderado." },
  { id: "d18", week: 4, day: 18, topic: "Tema 6 (cierre) + Tema 7: Informes", title: "Quiz Tema 6 e informes de calidad", duration: "2 h", type: "quiz", themeId: "t6", summary: "Quiz Tema 6 (5 preguntas) + videos de informes (calidad percibida, retroalimentaciones, canales digitales, metas).", questions: [
      { q: "¿Para qué sirve BUSCARV?", opts: ["Buscar un valor en una tabla y traer información asociada", "Cambiar color de fuente", "Cerrar el archivo"], c: 0 },
      { q: "¿Qué permite 'Inmovilizar paneles'?", opts: ["Fijar encabezados al desplazarse", "Bloquear el teclado", "Eliminar filas"], c: 0 },
      { q: "¿Qué hace el formato condicional?", opts: ["Resalta celdas según reglas o valores", "Envía correos", "Imprime en PDF"], c: 0 },
      { q: "¿Qué diferencia al promedio ponderado?", opts: ["Asigna pesos distintos a cada valor", "Solo usa texto", "No admite decimales"], c: 0 },
      { q: "¿Para qué se bloquean celdas/hojas?", opts: ["Proteger fórmulas y evitar cambios accidentales", "Ahorrar espacio", "Quitar filtros"], c: 0 }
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
  document.getElementById("progress-text").textContent = `${pct}% completado`;
  document.getElementById("step-indicator").textContent = `Semana ${activeDay.week} · Día ${activeDay.day} de 20`;
  document.getElementById("btn-prev").disabled = state.currentIndex === 0;
  document.getElementById("btn-next").disabled = (activeDay.type === "quiz" || activeDay.type === "final") && !state.completed.includes(activeDay.id);
}

function jumpWeek(w) {
  const firstIdx = PLAN_DAYS.findIndex(d => d.week === w);
  const maxUnlocked = Math.min(PLAN_DAYS.length - 1, state.completed.length);
  if (firstIdx <= maxUnlocked) selectDay(firstIdx);
}

function renderStage() {
  const item = PLAN_DAYS[state.currentIndex];
  const stage = document.getElementById("stage-content");

  let bodyHtml = "";
  if (item.type === "video") {
    bodyHtml = `
      <div class="media-frame">
        <video controls src="${item.asset}"></video>
        <div class="placeholder-box">
          Cuando tengas el archivo listo en Flow o Canva, guárdalo aquí:<br>
          <code>${item.asset}</code>
        </div>
      </div>`;
  } else if (item.type === "image") {
    bodyHtml = `
      <div class="media-frame">
        <img src="${item.asset}" alt="${item.title}" onerror="this.style.display='none'">
        <div class="placeholder-box">
          Guarda tu infografía o imagen en:<br>
          <code>${item.asset}</code>
          ${item.doc ? `<br><br>Documento descargable: <code>${item.doc}</code>` : ""}
        </div>
      </div>`;
  } else if (item.type === "quiz" || item.type === "final") {
    const doneFinal = item.type === "final" && state.completed.includes(item.id);
    if (doneFinal) {
      bodyHtml = `
        <div class="placeholder-box">
          <h3 style="color:var(--green); margin-bottom:10px;">¡Misión completada, ${state.studentName}!</h3>
          <p style="margin-bottom:16px;">Aprobaste la certificación final de EDX GO.</p>
          <button class="btn-primary" onclick="downloadPDF()">Descargar Certificado PDF</button>
          <button class="btn-secondary" style="margin-left:8px;" onclick="downloadExcel()">Descargar Reporte Excel</button>
        </div>`;
    } else {
      bodyHtml = `
        ${item.type === "final" ? `<input id="student-name" type="text" placeholder="Escribe tu nombre completo" value="${state.studentName || ""}" style="padding:10px;border-radius:8px;border:1px solid var(--border);background:#070b18;color:#fff;">` : `<p class="subtitle">Intentos fallidos actuales: <strong>${state.attempts[item.id] || 0} / 2</strong> (Mínimo 4/5 para aprobar).</p>`}
        <div class="quiz-box">
          ${item.questions.map((q, qIdx) => `
            <div class="q-card">
              <p>${q.q}</p>
              ${q.opts.map((opt, oIdx) => `<div class="q-opt" onclick="pickOption(${qIdx}, ${oIdx}, this)">${opt}</div>`).join("")}
            </div>`).join("")}
        </div>
        <button class="btn-primary" style="width:fit-content;" onclick='submitQuiz(PLAN_DAYS[${state.currentIndex}])'>Validar respuestas</button>`;
    }
  }

  const pagesHtml = item.pages ? `<div class="book-pages">${item.pages.map(p => `<div class="book-page"><h4>${p.t}</h4><p>${p.d}</p></div>`).join("")}</div>` : "";

  stage.innerHTML = `
    <span class="tag">SEMANA ${item.week} · DÍA ${item.day} · ${item.duration}</span>
    <h2>${item.title}</h2>
    <p class="subtitle"><strong>${item.topic}:</strong> ${item.summary}</p>
    ${pagesHtml}
    ${bodyHtml}`;
}

function render() {
  renderSidebarAndProgress();
  renderStage();
}

document.addEventListener("DOMContentLoaded", render);
