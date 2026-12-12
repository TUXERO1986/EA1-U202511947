/* ==========================================================================
   DATOS INICIALES, AVATARES SVG INTEGRADOS (CERO LATENCIA) Y ESTADO GLOBAL
   ========================================================================== */
const ALL_SKILLS = [
  "UX Design",
  "JavaScript",
  "Gestión de Proyectos",
  "Marketing Digital",
  "Análisis de Datos",
  "Inteligencia Artificial"
];

// Avatares SVG embebidos para evitar latencia de red o imágenes rotas
function createAvatarSVG(initials, bgHex) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">
    <rect width="96" height="96" rx="48" fill="${bgHex}"/>
    <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle"
      fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="34" font-weight="700">${initials}</text>
  </svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

const state = {
  activeScreen: "segmento1",
  searchQuery: "",
  lowLatency: false,
  showHciBadges: false,
  tutorialStep: 0,
  aiFilterMode: "all",
  aiCustomText: "",
  selectedEventId: null,
  userProfile: {
    name: "Ana Torres",
    role: "Diseñadora UX & Desarrolladora Front-End",
    skills: ["UX Design", "JavaScript", "Inteligencia Artificial"]
  },
  events: [
    {
      id: 1,
      title: "Cumbre de Diseño Centrado en el Usuario & Front-End",
      organizer: "Carlos Mendoza",
      organizerRole: "Director de Producto en InnovaLab",
      avatar: createAvatarSVG("CM", "#15803D"),
      timeAgo: "Hace 2 horas",
      date: "2026-12-18",
      modality: "Híbrido",
      segment: "Ambos Segmentos",
      shortDesc: "Encuentro práctico para conectar diseñadores UX y desarrolladores web con líderes de producto.",
      fullDesc: "Sesiones de networking estructurado, revisión de portafolios en vivo y mesas de trabajo sobre sistemas de diseño accesibles y arquitectura front-end moderna.",
      skills: ["UX Design", "JavaScript", "Gestión de Proyectos"],
      applicants: 24,
      joined: false,
      config: { minSim: true, fastApply: true, notifyTalent: true, expressInterview: false }
    },
    {
      id: 2,
      title: "Bootcamp Express de IA Aplicada a Negocios",
      organizer: "Valeria Ríos",
      organizerRole: "Líder de Datos en TechSur",
      avatar: createAvatarSVG("VR", "#0284C7"),
      timeAgo: "Hace 5 horas",
      date: "2026-12-21",
      modality: "Remoto",
      segment: "Oportunistas y Networking",
      shortDesc: "Aprende a integrar flujos de inteligencia artificial y analítica de datos en proyectos reales.",
      fullDesc: "Taller intensivo 100% remoto con casos prácticos de automatización, evaluación de modelos y creación de prototipos inteligentes con baja latencia.",
      skills: ["Inteligencia Artificial", "Análisis de Datos", "JavaScript"],
      applicants: 19,
      joined: false,
      config: { minSim: true, fastApply: true, notifyTalent: false, expressInterview: true }
    },
    {
      id: 3,
      title: "Rueda de Talento Digital y Marketing de Crecimiento",
      organizer: "Jorge Salazar",
      organizerRole: "Talent Acquisition Lead",
      avatar: createAvatarSVG("JS", "#14532D"),
      timeAgo: "Ayer",
      date: "2026-12-23",
      modality: "Presencial",
      segment: "Nuevos Talentos",
      shortDesc: "Entrevistas rápidas de 15 minutos con empresas que buscan nuevos talentos en marketing y diseño.",
      fullDesc: "Conecta directamente con reclutadores sin procesos largos. Trae tu portafolio o caso de estudio para recibir retroalimentación inmediata.",
      skills: ["Marketing Digital", "UX Design", "Gestión de Proyectos"],
      applicants: 15,
      joined: false,
      config: { minSim: false, fastApply: true, notifyTalent: true, expressInterview: true }
    },
    {
      id: 4,
      title: "Foro Abierto de Analítica y Estrategia de Producto",
      organizer: "Lucía Paredes",
      organizerRole: "Coordinadora de Comunidad DataPE",
      avatar: createAvatarSVG("LP", "#0369A1"),
      timeAgo: "Hace 2 días",
      date: "2026-12-27",
      modality: "Remoto",
      segment: "Ambos Segmentos",
      shortDesc: "Espacio colaborativo para compartir métricas de usabilidad, investigación con usuarios y datos.",
      fullDesc: "Charlas breves de 20 minutos seguidas de salas temáticas para formar equipos multidisciplinarios de cara a los proyectos del próximo trimestre.",
      skills: ["Análisis de Datos", "Gestión de Proyectos", "UX Design"],
      applicants: 10,
      joined: false,
      config: { minSim: true, fastApply: true, notifyTalent: true, expressInterview: false }
    }
  ],
  talents: [
    {
      id: 101,
      name: "Diego Fernández",
      role: "Desarrollador Front-End & UI",
      skills: ["JavaScript", "UX Design"],
      immediate: true,
      hasPortfolio: true,
      remoteOk: true,
      shortlisted: false
    },
    {
      id: 102,
      name: "Camila Huamán",
      role: "Especialista en IA y Datos",
      skills: ["Inteligencia Artificial", "Análisis de Datos", "JavaScript"],
      immediate: true,
      hasPortfolio: true,
      remoteOk: true,
      shortlisted: false
    },
    {
      id: 103,
      name: "Mateo Quispe",
      role: "Product Manager & Growth",
      skills: ["Gestión de Proyectos", "Marketing Digital"],
      immediate: false,
      hasPortfolio: true,
      remoteOk: false,
      shortlisted: false
    },
    {
      id: 104,
      name: "Sofía Delgado",
      role: "Investigadora UX Junior",
      skills: ["UX Design", "Análisis de Datos"],
      immediate: true,
      hasPortfolio: false,
      remoteOk: true,
      shortlisted: false
    }
  ]
};

// Tutorial de máximo 5 ventanas para el Segmento 1 (Organizadores)
const TUTORIAL_STEPS = [
  {
    title: "1. Barra Superior y Buscador Global",
    body: "En la parte superior tienes acceso directo a los 3 segmentos, la pantalla de Creación de Eventos, el buscador con lupa ('Buscar...') y tu icono de perfil."
  },
  {
    title: "2. Gestión de Eventos Publicados",
    body: "En el panel de Organizadores visualizas cada evento como un objeto independiente con su estado, fecha, modalidad y cantidad de postulantes compatibles."
  },
  {
    title: "3. Pantalla de Creación de Eventos",
    body: "Pulsa '+ Crear Evento' o '+ Publicar Nuevo Evento' (múltiples puertas de entrada) para definir descripción, segmento objetivo y habilidades requeridas."
  },
  {
    title: "4. Cálculo Automático de Similitud",
    body: "Las habilidades que elijas al crear tu evento se comparan automáticamente con el perfil de los asistentes para mostrarles su % de similitud."
  },
  {
    title: "5. Baja Latencia y Principios HCI",
    body: "Puedes activar el modo 'Baja latencia' para conexiones lentas o pulsar 'Principios HCI' para inspeccionar cómo cada componente aplica la teoría UX."
  }
];

/* ==========================================================================
   FUNCIONES AUXILIARES DE CÁLCULO Y ESTADO DEL SISTEMA
   ========================================================================== */
function updateSystemStatus(message) {
  const statusEl = document.getElementById("system-status-text");
  if (statusEl) {
    statusEl.textContent = message;
  }
}

function updateProfileSummaryTag() {
  const tag = document.getElementById("active-user-summary");
  if (tag) {
    const skillsText = state.userProfile.skills.length
      ? state.userProfile.skills.join(", ")
      : "Sin habilidades seleccionadas";
    tag.textContent = `Perfil actual: ${state.userProfile.name} (${skillsText})`;
  }
}

// Calcula el porcentaje de similitud entre el perfil del usuario y las habilidades del evento
function calculateSimilarity(eventSkills) {
  const userSkills = state.userProfile.skills;
  if (!eventSkills || eventSkills.length === 0) return 50;
  if (!userSkills || userSkills.length === 0) return 35;

  const matches = eventSkills.filter((skill) => userSkills.includes(skill)).length;
  const union = new Set([...eventSkills, ...userSkills]).size;
  const jaccard = matches / union;
  // Escala realista entre 45% y 99%
  const score = Math.round(45 + jaccard * 54);
  return Math.min(99, Math.max(45, score));
}

function matchesSearch(textFields) {
  const q = state.searchQuery.trim().toLowerCase();
  if (!q) return true;
  return textFields.some((field) => String(field).toLowerCase().includes(q));
}

/* ==========================================================================
   NAVEGACIÓN ENTRE PANTALLAS (TOPBAR)
   ========================================================================== */
function switchScreen(screenName) {
  state.activeScreen = screenName;

  document.querySelectorAll(".screen").forEach((sec) => {
    sec.classList.remove("active");
  });
  const target = document.getElementById(`screen-${screenName}`);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.nav === screenName);
  });

  const labels = {
    segmento1: "Segmento 1: Panel de Organizadores",
    "crear-evento": "Pantalla de Creación de Eventos",
    segmento2: "Segmento 2: Búsqueda de Oportunidades",
    segmento3: "Segmento 3: Búsqueda de Nuevos Talentos"
  };
  updateSystemStatus(`Vista activa: ${labels[screenName] || screenName}.`);
  renderAll();
}

/* ==========================================================================
   RENDERIZADO DE SEGMENTO 1: ORGANIZADORES
   ========================================================================== */
function renderSegmento1() {
  const container = document.getElementById("organizer-events-list");
  const totalEventsEl = document.getElementById("kpi-total-events");
  const totalApplicantsEl = document.getElementById("kpi-total-applicants");

  const filtered = state.events.filter((ev) =>
    matchesSearch([ev.title, ev.shortDesc, ev.segment, ev.modality, ...ev.skills])
  );

  totalEventsEl.textContent = state.events.length;
  totalApplicantsEl.textContent = state.events.reduce((acc, ev) => acc + ev.applicants, 0);

  if (filtered.length === 0) {
    container.innerHTML = `<p>No se encontraron eventos publicados con "${state.searchQuery}".</p>`;
    return;
  }

  container.innerHTML = filtered
    .map(
      (ev) => `
      <article class="org-card">
        <div>
          <div class="org-card-top">
            <span class="status-pill">Activo · ${ev.modality}</span>
            <span class="fb-author-meta">${ev.date}</span>
          </div>
          <h3 style="margin-top:8px;">${ev.title}</h3>
          <p style="margin-top:6px;">${ev.shortDesc}</p>
        </div>
        <div>
          <div class="tag-row" style="margin-bottom:10px;">
            ${ev.skills.map((s) => `<span class="skill-tag">${s}</span>`).join("")}
          </div>
          <div class="org-card-top">
            <span class="fb-author-meta">Objetivo: <strong>${ev.segment}</strong></span>
            <span class="fb-author-meta"><strong>${ev.applicants}</strong> interesados</span>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

/* ==========================================================================
   RENDERIZADO DE SEGMENTO 2: PUBLICACIONES ESTILO FACEBOOK + IA SIMULADA
   ========================================================================== */
function renderQuickProfileSkills() {
  const container = document.getElementById("quick-profile-skills");
  container.innerHTML = ALL_SKILLS.map((skill) => {
    const checked = state.userProfile.skills.includes(skill) ? "checked" : "";
    return `
      <label class="check-chip">
        <input type="checkbox" value="${skill}" ${checked} data-quick-skill="${skill}" />
        ${skill}
      </label>
    `;
  }).join("");

  container.querySelectorAll("input[data-quick-skill]").forEach((input) => {
    input.addEventListener("change", (e) => {
      const skill = e.target.value;
      if (e.target.checked) {
        if (!state.userProfile.skills.includes(skill)) state.userProfile.skills.push(skill);
      } else {
        state.userProfile.skills = state.userProfile.skills.filter((s) => s !== skill);
      }
      updateProfileSummaryTag();
      updateSystemStatus(`Perfil actualizado: Porcentajes de similitud recalculados.`);
      renderAll();
    });
  });
}

function renderSegmento2() {
  renderQuickProfileSkills();
  const feed = document.getElementById("opportunities-feed");

  // Calcular similitud y ordenar de mayor a menor afinidad
  let enriched = state.events.map((ev) => ({
    ...ev,
    similarity: calculateSimilarity(ev.skills)
  }));

  enriched.sort((a, b) => b.similarity - a.similarity);

  // Filtro por barra de búsqueda global
  enriched = enriched.filter((ev) =>
    matchesSearch([ev.title, ev.organizer, ev.shortDesc, ev.modality, ...ev.skills])
  );

  // Filtro de IA Simulada
  if (state.aiFilterMode === "high-match") {
    enriched = enriched.filter((ev) => ev.similarity >= 80);
  } else if (state.aiFilterMode === "remote") {
    enriched = enriched.filter((ev) => ev.modality === "Remoto" || ev.modality === "Híbrido");
  } else if (state.aiFilterMode === "networking") {
    enriched = enriched.filter((ev) => ev.segment.includes("Oportunistas") || ev.segment.includes("Ambos"));
  } else if (state.aiFilterMode === "custom" && state.aiCustomText.trim()) {
    const q = state.aiCustomText.toLowerCase();
    enriched = enriched.filter(
      (ev) =>
        ev.title.toLowerCase().includes(q) ||
        ev.shortDesc.toLowerCase().includes(q) ||
        ev.modality.toLowerCase().includes(q) ||
        ev.skills.some((s) => s.toLowerCase().includes(q))
    );
  }

  if (enriched.length === 0) {
    feed.innerHTML = `
      <div class="fb-card">
        <p>No hay eventos que coincidan con los filtros actuales. Prueba ajustar tus habilidades o restablecer el filtro de IA.</p>
      </div>
    `;
    return;
  }

  feed.innerHTML = enriched
    .map(
      (ev) => `
      <article class="fb-card">
        <!-- Esquina superior izquierda: Foto del organizador | Esquina superior derecha: % similitud -->
        <div class="fb-card-header">
          <div class="fb-author">
            <img class="fb-avatar" src="${ev.avatar}" alt="Foto de ${ev.organizer}" />
            <div>
              <div class="fb-author-name">${ev.organizer}</div>
              <div class="fb-author-meta">${ev.organizerRole} · ${ev.timeAgo} · ${ev.modality}</div>
            </div>
          </div>
          <span class="fb-similarity-badge" title="Compatibilidad calculada con tu perfil">
            ${ev.similarity}% Similitud
          </span>
        </div>

        <!-- Cuerpo de la publicación con breve descripción del evento -->
        <div class="fb-card-body">
          <h3>${ev.title}</h3>
          <p class="fb-brief-desc">${ev.shortDesc}</p>
          <div class="tag-row">
            ${ev.skills
              .map((s) => {
                const isMatch = state.userProfile.skills.includes(s);
                return `<span class="skill-tag ${isMatch ? "matched" : ""}">${s}</span>`;
              })
              .join("")}
          </div>
        </div>

        <!-- Pie dentro del recuadro: botón "Más información" en esquina inferior derecha -->
        <div class="fb-card-footer">
          <span class="fb-meta-info">Fecha: ${ev.date} · ${ev.applicants} personas reunidas</span>
          <button type="button" class="btn-more-info" data-detail-id="${ev.id}">
            Más información
          </button>
        </div>
      </article>
    `
    )
    .join("");

  feed.querySelectorAll("[data-detail-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openEventDetailModal(Number(btn.dataset.detailId));
    });
  });
}

/* ==========================================================================
   RENDERIZADO DE SEGMENTO 3: BÚSQUEDA DE NUEVOS TALENTOS
   ========================================================================== */
function renderSegmento3() {
  const onlyHigh = document.getElementById("chk-t-high").checked;
  const onlyImmediate = document.getElementById("chk-t-immediate").checked;
  const onlyPortfolio = document.getElementById("chk-t-portfolio").checked;
  const onlyRemote = document.getElementById("chk-t-remote").checked;

  // Filtrar talentos rápidamente
  let filteredTalents = state.talents.map((t) => ({
    ...t,
    similarity: calculateSimilarity(t.skills)
  }));

  filteredTalents = filteredTalents.filter((t) => {
    if (!matchesSearch([t.name, t.role, ...t.skills])) return false;
    if (onlyHigh && t.similarity < 80) return false;
    if (onlyImmediate && !t.immediate) return false;
    if (onlyPortfolio && !t.hasPortfolio) return false;
    if (onlyRemote && !t.remoteOk) return false;
    return true;
  });

  document.getElementById("talent-count").textContent = filteredTalents.length;
  const talentsList = document.getElementById("talents-list");

  talentsList.innerHTML = filteredTalents.length
    ? filteredTalents
        .map(
          (t) => `
        <article class="talent-row-card">
          <div class="talent-row-info">
            <h3>${t.name} <span class="fb-author-meta">(${t.role})</span></h3>
            <p>${t.immediate ? "Disponibilidad inmediata" : "Disponibilidad programada"} · ${
            t.hasPortfolio ? "Portafolio verificado" : "Sin portafolio adjunto"
          }</p>
            <div class="tag-row">
              ${t.skills.map((s) => `<span class="skill-tag">${s}</span>`).join("")}
            </div>
          </div>
          <div class="talent-actions">
            <span class="fb-similarity-badge">${t.similarity}% Match</span>
            <button type="button" class="${t.shortlisted ? "btn-secondary" : "btn-accent"}" data-shortlist-id="${t.id}">
              ${t.shortlisted ? "Preseleccionado ✓" : "Conectar rápido"}
            </button>
          </div>
        </article>
      `
        )
        .join("")
    : `<p>Ningún talento coincide con los checkboxes marcados.</p>`;

  talentsList.querySelectorAll("[data-shortlist-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.shortlistId);
      const talent = state.talents.find((item) => item.id === id);
      if (talent) {
        talent.shortlisted = !talent.shortlisted;
        updateSystemStatus(
          talent.shortlisted
            ? `Talento ${talent.name} añadido a tu lista rápida de contacto.`
            : `Talento ${talent.name} retirado de la preselección.`
        );
        renderSegmento3();
      }
    });
  });

  // Filtrar eventos activos de captación
  const filteredEvents = state.events.filter((ev) => {
    const sim = calculateSimilarity(ev.skills);
    if (!matchesSearch([ev.title, ev.segment, ev.modality, ...ev.skills])) return false;
    if (onlyHigh && sim < 80) return false;
    if (onlyRemote && ev.modality === "Presencial") return false;
    return true;
  });

  document.getElementById("talent-events-count").textContent = filteredEvents.length;
  const talentEventsList = document.getElementById("talent-events-list");

  talentEventsList.innerHTML = filteredEvents.length
    ? filteredEvents
        .map(
          (ev) => `
        <article class="talent-row-card">
          <div class="talent-row-info">
            <h3>${ev.title}</h3>
            <p>${ev.modality} · ${ev.date} · Segmento: ${ev.segment}</p>
            <div class="tag-row">
              ${ev.skills.map((s) => `<span class="skill-tag">${s}</span>`).join("")}
            </div>
          </div>
          <div class="talent-actions">
            <button type="button" class="btn-outline-sm" data-detail-id="${ev.id}">Ver detalles</button>
          </div>
        </article>
      `
        )
        .join("")
    : `<p>Ningún evento coincide con los filtros actuales.</p>`;

  talentEventsList.querySelectorAll("[data-detail-id]").forEach((btn) => {
    btn.addEventListener("click", () => openEventDetailModal(Number(btn.dataset.detailId)));
  });
}

/* ==========================================================================
   TUTORIAL EMERGENTE (MÁXIMO 5 VENTANAS) — SEGMENTO 1
   ========================================================================== */
function renderTutorialModal() {
  const modal = document.getElementById("tutorial-modal");
  const stepData = TUTORIAL_STEPS[state.tutorialStep];
  document.getElementById("tut-step-badge").textContent = `Ventana ${state.tutorialStep + 1} de ${TUTORIAL_STEPS.length}`;
  document.getElementById("tut-title").textContent = stepData.title;
  document.getElementById("tut-body").textContent = stepData.body;

  const dotsContainer = document.getElementById("tut-dots");
  dotsContainer.innerHTML = TUTORIAL_STEPS.map(
    (_, idx) => `<span class="tut-dot ${idx === state.tutorialStep ? "active" : ""}"></span>`
  ).join("");

  document.getElementById("btn-tut-prev").disabled = state.tutorialStep === 0;
  document.getElementById("btn-tut-next").textContent =
    state.tutorialStep === TUTORIAL_STEPS.length - 1 ? "Finalizar" : "Siguiente";

  modal.classList.remove("hidden");
}

function closeTutorialModal() {
  document.getElementById("tutorial-modal").classList.add("hidden");
  updateSystemStatus("Tutorial cerrado. Puedes volver a abrirlo desde el botón 'Tutorial (5 pasos)'.");
}

/* ==========================================================================
   MODAL DE DETALLE DE EVENTO ("MÁS INFORMACIÓN") Y MODAL DE PERFIL
   ========================================================================== */
function openEventDetailModal(eventId) {
  const ev = state.events.find((item) => item.id === eventId);
  if (!ev) return;

  state.selectedEventId = eventId;
  const sim = calculateSimilarity(ev.skills);
  const matchedSkills = ev.skills.filter((s) => state.userProfile.skills.includes(s));

  document.getElementById("detail-ev-similarity").textContent = `${sim}% Similitud`;
  document.getElementById("detail-ev-title").textContent = ev.title;
  document.getElementById("detail-ev-organizer").textContent = `Organizado por ${ev.organizer} (${ev.organizerRole}) · ${ev.date} · Modalidad ${ev.modality}`;
  document.getElementById("detail-ev-desc").textContent = ev.fullDesc;

  document.getElementById("detail-ev-skills").innerHTML = ev.skills
    .map((s) => `<span class="skill-tag ${matchedSkills.includes(s) ? "matched" : ""}">${s}</span>`)
    .join("");

  document.getElementById("detail-ev-match-reason").textContent = matchedSkills.length
    ? `Coincides en ${matchedSkills.length} habilidad(es) clave: ${matchedSkills.join(", ")}.`
    : "Este evento te permite explorar nuevas áreas fuera de tus habilidades actuales.";

  const joinBtn = document.getElementById("btn-join-event");
  joinBtn.textContent = ev.joined ? "Ya estás registrado ✓" : "Participar / Reunirme";

  document.getElementById("event-detail-modal").classList.remove("hidden");
}

function openProfileModal() {
  document.getElementById("prof-name").value = state.userProfile.name;
  document.getElementById("prof-role").value = state.userProfile.role;

  const container = document.getElementById("modal-profile-skills");
  container.innerHTML = ALL_SKILLS.map((skill) => {
    const checked = state.userProfile.skills.includes(skill) ? "checked" : "";
    return `
      <label class="check-chip">
        <input type="checkbox" value="${skill}" ${checked} />
        ${skill}
      </label>
    `;
  }).join("");

  document.getElementById("profile-modal").classList.remove("hidden");
}

function renderAll() {
  renderSegmento1();
  renderSegmento2();
  renderSegmento3();
}

/* ==========================================================================
   INICIALIZACIÓN DE EVENTOS E INTERACCIONES
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  // Navegación superior
  document.querySelectorAll("[data-nav]").forEach((el) => {
    el.addEventListener("click", () => switchScreen(el.dataset.nav));
  });

  // Buscador global en barra superior
  document.getElementById("global-search").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    updateSystemStatus(
      state.searchQuery
        ? `Filtrando resultados por: "${state.searchQuery}"`
        : "Mostrando todos los resultados disponibles."
    );
    renderAll();
  });

  // Modo de baja latencia (Principio de Inclusión)
  document.getElementById("btn-low-latency").addEventListener("click", (e) => {
    state.lowLatency = !state.lowLatency;
    document.body.classList.toggle("low-latency", state.lowLatency);
    const btn = e.currentTarget;
    btn.classList.toggle("active-mode", state.lowLatency);
    btn.querySelector("span").textContent = `Baja latencia: ${state.lowLatency ? "ON" : "OFF"}`;
    updateSystemStatus(
      state.lowLatency
        ? "Modo Baja Latencia activado: Animaciones y avatares pesados deshabilitados."
        : "Modo estándar activado."
    );
  });

  // Guía de Principios HCI
  document.getElementById("btn-hci-guide").addEventListener("click", (e) => {
    state.showHciBadges = !state.showHciBadges;
    document.body.classList.toggle("show-hci-badges", state.showHciBadges);
    document.getElementById("hci-principles-drawer").classList.toggle("hidden", !state.showHciBadges);
    e.currentTarget.classList.toggle("active-mode", state.showHciBadges);
  });

  document.getElementById("btn-close-hci").addEventListener("click", () => {
    state.showHciBadges = false;
    document.body.classList.remove("show-hci-badges");
    document.getElementById("hci-principles-drawer").classList.add("hidden");
    document.getElementById("btn-hci-guide").classList.remove("active-mode");
  });

  // Tutorial Segmento 1 (5 ventanas)
  document.getElementById("btn-reopen-tutorial").addEventListener("click", () => {
    state.tutorialStep = 0;
    renderTutorialModal();
  });

  document.getElementById("btn-tut-prev").addEventListener("click", () => {
    if (state.tutorialStep > 0) {
      state.tutorialStep--;
      renderTutorialModal();
    }
  });

  document.getElementById("btn-tut-next").addEventListener("click", () => {
    if (state.tutorialStep < TUTORIAL_STEPS.length - 1) {
      state.tutorialStep++;
      renderTutorialModal();
    } else {
      closeTutorialModal();
    }
  });

  document.getElementById("btn-close-tutorial").addEventListener("click", closeTutorialModal);

  // Formulario de Creación de Eventos
  document.getElementById("create-event-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const selectedSkills = Array.from(
      document.querySelectorAll("#ev-skills-group input:checked")
    ).map((chk) => chk.value);

    const newEvent = {
      id: Date.now(),
      title: document.getElementById("ev-title").value.trim(),
      organizer: state.userProfile.name,
      organizerRole: state.userProfile.role,
      avatar: createAvatarSVG(
        state.userProfile.name
          .split(" ")
          .map((n) => n[0])
          .join("")
          .slice(0, 2)
          .toUpperCase(),
        "#15803D"
      ),
      timeAgo: "Justo ahora",
      date: document.getElementById("ev-date").value,
      modality: document.getElementById("ev-modality").value,
      segment: document.getElementById("ev-segment").value,
      shortDesc: document.getElementById("ev-short-desc").value.trim(),
      fullDesc: document.getElementById("ev-full-desc").value.trim(),
      skills: selectedSkills.length ? selectedSkills : ["UX Design"],
      applicants: 1,
      joined: false,
      config: {
        minSim: document.getElementById("cfg-min-sim").checked,
        fastApply: document.getElementById("cfg-fast-apply").checked,
        notifyTalent: document.getElementById("cfg-notify-talent").checked,
        expressInterview: document.getElementById("cfg-express-interview").checked
      }
    };

    state.events.unshift(newEvent);
    e.target.reset();
    updateSystemStatus(`Evento "${newEvent.title}" publicado con éxito en los 3 segmentos.`);
    switchScreen("segmento1");
  });

  // Segmento 2: Asistente IA Simulado
  document.getElementById("btn-toggle-ai").addEventListener("click", () => {
    document.getElementById("ai-assistant-panel").classList.toggle("hidden");
  });

  document.getElementById("btn-close-ai").addEventListener("click", () => {
    document.getElementById("ai-assistant-panel").classList.add("hidden");
  });

  document.querySelectorAll("[data-ai-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = btn.dataset.aiPreset;
      state.aiFilterMode = preset === "reset" ? "all" : preset;
      const msgs = {
        "high-match": "IA Simulada: Filtrando eventos con similitud mayor o igual al 80% respecto a tus habilidades.",
        remote: "IA Simulada: Mostrando eventos remotos o híbridos para facilitar tu participación desde cualquier lugar.",
        networking: "IA Simulada: Priorizando espacios de networking y oportunidades profesionales.",
        reset: "IA Simulada: Filtros restablecidos. Mostrando todos los eventos ordenados por similitud."
      };
      document.getElementById("ai-feedback-msg").textContent = msgs[preset];
      updateSystemStatus(msgs[preset]);
      renderSegmento2();
    });
  });

  document.getElementById("btn-run-ai").addEventListener("click", () => {
    const promptText = document.getElementById("ai-prompt-input").value.trim();
    if (!promptText) return;
    state.aiFilterMode = "custom";
    state.aiCustomText = promptText;
    const msg = `IA Simulada: Analizando coincidencias semánticas para "${promptText}"...`;
    document.getElementById("ai-feedback-msg").textContent = msg;
    updateSystemStatus(msg);
    renderSegmento2();
  });

  // Segmento 3: Checkboxes de filtro y preconfiguración antes de crear
  ["chk-t-high", "chk-t-immediate", "chk-t-portfolio", "chk-t-remote"].forEach((id) => {
    document.getElementById(id).addEventListener("change", () => {
      updateSystemStatus("Filtros rápidos de talento actualizados.");
      renderSegmento3();
    });
  });

  document.getElementById("btn-reset-seg3").addEventListener("click", () => {
    ["chk-t-high", "chk-t-immediate", "chk-t-portfolio", "chk-t-remote"].forEach((id) => {
      document.getElementById(id).checked = false;
    });
    updateSystemStatus("Filtros de Nuevos Talentos restablecidos.");
    renderSegmento3();
  });

  document.getElementById("btn-create-from-talent").addEventListener("click", () => {
    // Transfiere los checkboxes configurados en Segmento 3 hacia la pantalla Crear Evento
    document.getElementById("cfg-min-sim").checked = document.getElementById("pre-cfg-sim").checked;
    document.getElementById("cfg-fast-apply").checked = document.getElementById("pre-cfg-fast").checked;
    document.getElementById("cfg-notify-talent").checked = document.getElementById("pre-cfg-notify").checked;
    document.getElementById("cfg-express-interview").checked = document.getElementById("pre-cfg-interview").checked;
    document.getElementById("ev-segment").value = "Nuevos Talentos";

    switchScreen("crear-evento");
    updateSystemStatus("Configuración de checkboxes transferida al formulario de creación de evento.");
  });

  // Modal Detalle de Evento ("Más información")
  const closeDetail = () => document.getElementById("event-detail-modal").classList.add("hidden");
  document.getElementById("btn-close-detail").addEventListener("click", closeDetail);
  document.getElementById("btn-close-detail-2").addEventListener("click", closeDetail);

  document.getElementById("btn-join-event").addEventListener("click", () => {
    const ev = state.events.find((item) => item.id === state.selectedEventId);
    if (ev && !ev.joined) {
      ev.joined = true;
      ev.applicants += 1;
      updateSystemStatus(`¡Te has registrado en "${ev.title}"!`);
      openEventDetailModal(ev.id);
      renderAll();
    }
  });

  // Modal de Perfil (Puerta desde barra superior y desde Segmento 2)
  document.getElementById("btn-open-profile").addEventListener("click", openProfileModal);
  document.getElementById("btn-edit-profile-inline").addEventListener("click", openProfileModal);

  const closeProfile = () => document.getElementById("profile-modal").classList.add("hidden");
  document.getElementById("btn-close-profile").addEventListener("click", closeProfile);
  document.getElementById("btn-cancel-profile").addEventListener("click", closeProfile);

  document.getElementById("profile-form").addEventListener("submit", (e) => {
    e.preventDefault();
    state.userProfile.name = document.getElementById("prof-name").value.trim() || "Ana Torres";
    state.userProfile.role = document.getElementById("prof-role").value.trim();
    state.userProfile.skills = Array.from(
      document.querySelectorAll("#modal-profile-skills input:checked")
    ).map((chk) => chk.value);

    updateProfileSummaryTag();
    closeProfile();
    updateSystemStatus("Perfil actualizado. Porcentajes de similitud recalculados en todas las publicaciones.");
    renderAll();
  });

  // Render inicial + apertura automática del tutorial de 5 ventanas en Segmento 1
  updateProfileSummaryTag();
  renderAll();
  renderTutorialModal();
});