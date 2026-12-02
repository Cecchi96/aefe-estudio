/* =========================================================
   AEFE · Aula de estudio · Mockup 0.1
   Router, render, progreso, quiz, flashcards, laboratorio y búsqueda.
   ========================================================= */

(() => {
  "use strict";

  const DATA = window.AEFE_DATA;
  const CHARTS = window.AEFE_CHARTS;
  const CONTENT = Object.assign({}, window.AEFE_CLASS_CONTENT || {});
  if (!CONTENT["08"]) CONTENT["08"] = DATA.demoClass;
  Object.keys(CONTENT).forEach((id) => { CONTENT[id].id = CONTENT[id].id || id; });
  const DEMO = CONTENT["08"];
  const CLASS_MAP = new Map(DATA.classes.map((item) => [item.id, item]));
  const COURSE_TOTAL = DATA.classes.length;
  const FEATURED_ID = CONTENT["01"] ? "01" : "08";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const STORAGE = {
    theme: "aefe-mockup-theme",
    progress: "aefe-mockup-progress",
    quiz: "aefe-mockup-quiz",
    flashcards: "aefe-mockup-flashcards",
    open: "aefe-mockup-open"
  };

  const REMOTE_KEY = "aefe-aula-v1";
  const SYNC_DELAY = 700;
  let remoteReady = false;
  let syncTimer = null;

  const TAB_LABELS = {
    teoria: "Teoría",
    formulario: "Formulario",
    practica: "Práctica",
    autoevaluacion: "Autoevaluación",
    repaso: "Repaso",
    fuentes: "Fuentes"
  };

  const TABS = [
    { id: "teoria", label: "Teoría" },
    { id: "formulario", label: "Formulario" },
    { id: "practica", label: "Práctica", count: "TP9" },
    { id: "autoevaluacion", label: "Autoevaluación" },
    { id: "repaso", label: "Repaso" },
    { id: "fuentes", label: "Fuentes", count: "8" }
  ];

  const STATUS = {
    available: { label: "Disponible", cls: "badge--available" },
    preview: { label: "Vista previa", cls: "badge--preview" },
    soon: { label: "En preparación", cls: "badge--soon" }
  };

  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"></path><path d="M5 9.5V21h14V9.5"></path><path d="M9 21v-6h6v6"></path>',
    map: '<path d="M9 4 3 6.5v13L9 17l6 2.5 6-2.5v-13L15 6.5 9 4Z"></path><path d="M9 4v13M15 6.5v13"></path>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5v-13Z"></path><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20"></path>',
    formula: '<path d="M5 5h9M5 9h6"></path><path d="m14 12 4 7M18 12l-4 7"></path><path d="M4 19h16"></path>',
    pencil: '<path d="m4 20 4.5-1L20 7.5a2.1 2.1 0 0 0-3-3L5.5 16 4 20Z"></path><path d="m14.5 6.5 3 3"></path>',
    help: '<circle cx="12" cy="12" r="9"></circle><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.8.4-1 .9-1 1.7"></path><path d="M12 17h.01"></path>',
    rotate: '<path d="M20 7v5h-5"></path><path d="M4 17v-5h5"></path><path d="M6.1 8.5A7 7 0 0 1 19 12M18 15.5A7 7 0 0 1 5 12"></path>',
    bookmark: '<path d="M6 3h12v18l-6-4-6 4V3Z"></path>',
    list: '<path d="M8 6h13M8 12h13M8 18h13"></path><path d="M3 6h.01M3 12h.01M3 18h.01"></path>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>',
    target: '<circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="5"></circle><circle cx="12" cy="12" r="1"></circle>',
    search: '<circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.2-3.2"></path>',
    sun: '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path>',
    moon: '<path d="M20.5 14.3A8.5 8.5 0 0 1 9.7 3.5 8.5 8.5 0 1 0 20.5 14.3Z"></path>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"></path>',
    close: '<path d="M18 6 6 18M6 6l12 12"></path>',
    check: '<path d="m5 12 4.5 4.5L19 7"></path>',
    chevron: '<path d="m6 9 6 6 6-6"></path>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"></path>',
    arrowUp: '<path d="m18 15-6-6-6 6"></path>',
    external: '<path d="M14 4h6v6"></path><path d="M20 4 10 14"></path><path d="M20 14v6H4V4h6"></path>',
    clock: '<circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"></path><path d="M14 3v6h6"></path>',
    print: '<path d="M6 9V3h12v6"></path><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><path d="M6 14h12v7H6z"></path>',
    alert: '<path d="M12 3 2 21h20L12 3Z"></path><path d="M12 9v5M12 18h.01"></path>',
    bulb: '<path d="M9 18h6M10 21h4"></path><path d="M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.6-1 1.2-1 2.5H9.5c0-1.3-.2-1.9-1-2.5Z"></path>',
    calculator: '<rect x="4" y="3" width="16" height="18" rx="2"></rect><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"></path>',
    chart: '<path d="M4 20V4"></path><path d="M4 20h16"></path><path d="m7 15 4-4 3 2 5-6"></path>',
    play: '<path d="m8 5 11 7-11 7V5Z"></path>',
    focus: '<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"></path>',
    annotation: '<path d="M4 20.5 8.6 19 19 8.6a2.1 2.1 0 0 0-3-3L5.6 16 4 20.5Z"></path><path d="m14.5 5.5 4 4"></path><path d="M4 20.5h16"></path>',
    spark: '<path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8"></path>'
  };

  const state = {
    theme: document.documentElement.dataset.theme || "light",
    progress: readJSON(STORAGE.progress, {}),
    quiz: readJSON(STORAGE.quiz, {}),
    flashcards: readJSON(STORAGE.flashcards, {}),
    open: readJSON(STORAGE.open, {}),
    sourceFilter: "all",
    searchIndex: [],
    searchResults: [],
    searchActive: -1,
    sidebarOpen: false,
    focus: false,
    collapsedParts: [],
    pendingScroll: null,
    userEmail: "",
    syncMode: "local",
    syncText: "Solo este dispositivo"
  };

  function migrateState() {
    if (state.quiz && state.quiz.answers && !state.quiz["08"]) state.quiz = { "08": state.quiz };
    if (state.flashcards && state.flashcards.known && !state.flashcards["08"]) state.flashcards = { "08": state.flashcards };
    if (state.open && Object.keys(state.open).length && Object.keys(state.open).every((key) => /^\d+$/.test(key))) {
      state.open = { "08": state.open };
    }
  }
  migrateState();

  /* ----------------------------- Storage ----------------------------- */
  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      /* Sin persistencia: el mockup sigue funcionando en memoria. */
    }
  }

  function saveProgress() { writeJSON(STORAGE.progress, state.progress); scheduleRemoteSave(); }
  function saveQuiz() { writeJSON(STORAGE.quiz, state.quiz); scheduleRemoteSave(); }
  function saveFlashcards() { writeJSON(STORAGE.flashcards, state.flashcards); scheduleRemoteSave(); }
  function saveOpen() { writeJSON(STORAGE.open, state.open); scheduleRemoteSave(); }

  function persistLocalState() {
    writeJSON(STORAGE.progress, state.progress);
    writeJSON(STORAGE.quiz, state.quiz);
    writeJSON(STORAGE.flashcards, state.flashcards);
    writeJSON(STORAGE.open, state.open);
  }

  function stateHasData(value) {
    if (!value) return false;
    return ["progress", "quiz", "flashcards", "open"].some((key) =>
      value[key] && Object.keys(value[key]).length > 0
    );
  }

  function remotePayload() {
    return {
      version: 1,
      updatedAt: Date.now(),
      state: {
        progress: state.progress,
        quiz: state.quiz,
        flashcards: state.flashcards,
        open: state.open
      }
    };
  }

  function scheduleRemoteSave() {
    if (!remoteReady || !window.storage) return;
    setSyncStatus("saving");
    window.clearTimeout(syncTimer);
    syncTimer = window.setTimeout(pushRemoteState, SYNC_DELAY);
  }

  async function pushRemoteState() {
    if (!remoteReady || !window.storage) return;
    try {
      const payload = remotePayload();
      await window.storage.set(REMOTE_KEY, JSON.stringify(payload));
      setSyncStatus("saved", payload.updatedAt);
    } catch (error) {
      console.error("[sync] no se pudo guardar en Supabase:", error);
      setSyncStatus("local");
    }
  }

  async function hydrateRemoteState() {
    if (!window.storage || typeof window.storage.get !== "function" || !window.fukuro || !window.fukuro.ready) {
      setSyncStatus("local");
      return;
    }

    setSyncStatus("connecting");
    try {
      const user = await window.fukuro.ready;
      setAccount(user);
      setSyncStatus("connecting");

      const remote = await window.storage.get(REMOTE_KEY);
      let envelope = remote && remote.value;
      if (typeof envelope === "string") {
        try { envelope = JSON.parse(envelope); } catch (error) { envelope = null; }
      }
      const remoteState = envelope && envelope.state
        ? envelope.state
        : (envelope && (envelope.progress || envelope.quiz || envelope.flashcards || envelope.open) ? envelope : null);

      if (remoteState && (stateHasData(remoteState) || !stateHasData(state))) {
        state.progress = remoteState.progress || {};
        state.quiz = remoteState.quiz || {};
        state.flashcards = remoteState.flashcards || {};
        state.open = remoteState.open || {};
        migrateState();
        persistLocalState();
        remoteReady = true;
        setSyncStatus("saved", envelope.updatedAt);
        render();
        return;
      }

      remoteReady = true;
      await pushRemoteState();
    } catch (error) {
      console.error("[sync] no se pudo conectar con Supabase:", error);
      remoteReady = false;
      setSyncStatus("local");
    }
  }

  function setSyncStatus(mode, updatedAt) {
    state.syncMode = mode;
    const labels = {
      connecting: "Conectando…",
      saving: "Guardando…",
      saved: "Sincronizado",
      local: "Solo este dispositivo"
    };
    state.syncText = labels[mode] || "Sincronizado";
    const pill = $("#syncPill");
    const text = $("#syncText");
    if (pill) {
      pill.hidden = !state.userEmail;
      pill.dataset.state = mode;
      if (mode === "saved" && updatedAt) {
        const time = new Date(updatedAt).toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit" });
        pill.title = `Guardado en tu cuenta · ${time}`;
      } else if (mode === "local") {
        pill.title = "Sin conexión con Supabase: el progreso queda guardado en este dispositivo.";
      } else {
        pill.title = "Progreso vinculado a tu cuenta de Fukuro.";
      }
    }
    if (text) text.textContent = state.syncText;
  }

  function accountInitials(email) {
    if (!email) return "AE";
    const local = email.split("@")[0].replace(/[^a-zA-Z0-9]/g, "").slice(0, 2).toUpperCase();
    return local || "AE";
  }

  function setAccount(user) {
    state.userEmail = user && user.email ? user.email : "";
    const button = $("#accountBtn");
    const email = $("#accountEmail");
    const pill = $("#syncPill");
    if (button) {
      button.hidden = !state.userEmail;
      if (state.userEmail) {
        button.textContent = accountInitials(state.userEmail);
        button.title = `Cuenta: ${state.userEmail}`;
        button.setAttribute("aria-label", `Cuenta: ${state.userEmail}`);
      }
    }
    if (email) email.textContent = state.userEmail;
    if (pill) pill.hidden = !state.userEmail;
  }

  function getQuizState(classId) {
    if (!state.quiz[classId]) state.quiz[classId] = { answers: {}, best: null };
    return state.quiz[classId];
  }

  function getFlashState(classId) {
    if (!state.flashcards[classId]) state.flashcards[classId] = { known: [], review: [], flipped: [] };
    return state.flashcards[classId];
  }

  function getOpenState(classId) {
    if (!state.open[classId]) state.open[classId] = {};
    return state.open[classId];
  }

  /* ----------------------------- Helpers ----------------------------- */
  function icon(name, cls = "") {
    return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[char]));
  }

  function fmt(value, digits = 1) {
    return Number(value).toFixed(digits).replace(".", ",");
  }

  function encodePath(path) {
    return encodeURI(path);
  }

  function canOpenLocalFiles() {
    if (location.protocol === "file:") return true;
    return location.hostname === "localhost" || location.hostname === "127.0.0.1";
  }

  function fileAction(href, label, className, iconName = "external") {
    if (canOpenLocalFiles()) {
      return `<a class="${className}" href="${encodePath(href)}" target="_blank" rel="noopener">${icon(iconName)} ${label}</a>`;
    }
    return `<button class="${className}" type="button" data-action="toast" data-message="Este archivo está en la carpeta del curso. En la versión publicada no se incluye.">${icon(iconName)} ${label}</button>`;
  }

  function fileNote() {
    return canOpenLocalFiles()
      ? "Los PDFs de clase, la guía de TP y las planillas están enlazados."
      : "En la versión publicada no se incluyen los PDFs ni las planillas: quedan en la carpeta del curso.";
  }

  function normalize(value) {
    return String(value).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function matchesQuery(text, query) {
    const normalized = normalize(text);
    if (!query) return true;
    if (query.includes(" ")) return normalized.includes(query);
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, "i").test(normalized);
  }

  function renderFormulaText(text) {
    return String(text).replace(/\[frac:([^|\]]+)\|([^\]]+)\]/g, (_, numerator, denominator) =>
      `<span class="frac"><span class="frac__num">${numerator}</span><span class="frac__den">${denominator}</span></span>`
    );
  }

  function formulaPlainText(text) {
    return String(text).replace(/\[frac:([^|\]]+)\|([^\]]+)\]/g, "$1 / $2");
  }

  function tabLabel(tab) {
    return TAB_LABELS[tab] || "Teoría";
  }

  function getContent(classId) {
    return CONTENT[classId] || null;
  }

  function effectiveStatus(classItem) {
    return CONTENT[classItem.id] ? "available" : classItem.status;
  }

  function statusOf(classItem) {
    return STATUS[effectiveStatus(classItem)] || STATUS.soon;
  }

  function classProgress(content) {
    const sections = content && content.theory ? content.theory.sections : [];
    const total = sections.length;
    const done = sections.filter((section) => Boolean(state.progress[`${content.id}:${section.id}`])).length;
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function courseProgress() {
    const total = COURSE_TOTAL;
    const done = DATA.classes.filter((classItem) => {
      const content = getContent(classItem.id);
      if (!content) return false;
      const progress = classProgress(content);
      return progress.total > 0 && progress.done === progress.total;
    }).length;
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function isSectionDone(key) {
    return Boolean(state.progress[key]);
  }

  function getActiveContent() {
    const route = parseRoute();
    return route.name === "clase" ? getContent(route.classId) : null;
  }

  /* ----------------------------- Router ----------------------------- */
  function parseRoute() {
    const raw = window.location.hash.replace(/^#\/?/, "");
    const parts = raw.split("/").filter(Boolean);
    if (!parts.length || parts[0] === "inicio") return { name: "inicio" };
    if (parts[0] === "mapa") return { name: "mapa" };
    if (parts[0] === "fuentes") return { name: "fuentes" };
    if (parts[0] === "practica") return { name: "practica" };
    if (parts[0] === "clase") {
      const classId = parts[1] || FEATURED_ID;
      const tab = TAB_LABELS[parts[2]] ? parts[2] : "teoria";
      return { name: "clase", classId, tab };
    }
    return { name: "inicio" };
  }

  function go(hash, scrollId = null) {
    state.pendingScroll = scrollId;
    if (window.location.hash === hash) {
      render();
      scrollPending();
      return;
    }
    window.location.hash = hash;
  }

  function scrollPending() {
    if (state.pendingScroll) {
      const target = document.getElementById(state.pendingScroll);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        state.pendingScroll = null;
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
    state.pendingScroll = null;
  }

  /* ----------------------------- Theme ----------------------------- */
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem(STORAGE.theme, theme); } catch (error) {}
    const button = $(".theme-btn");
    if (button) {
      button.setAttribute("aria-label", theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
    }
  }

  function toggleTheme() {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  }

  /* ----------------------------- Sidebar ----------------------------- */
  function renderSidebar(route) {
    const activeClass = route.name === "clase" ? route.classId : null;
    const activeContent = activeClass ? getContent(activeClass) : null;
    const courseProg = courseProgress();
    const classProg = activeContent ? classProgress(activeContent) : null;
    const progress = classProg || courseProg;
    const progressStrong = activeContent
      ? `Clase ${CLASS_MAP.get(activeContent.id)?.number || activeContent.id} de 11`
      : `${courseProg.done} de ${courseProg.total} clases`;
    const progressMeta = activeContent
      ? `${classProg.done} de ${classProg.total} secciones de esta clase`
      : `${courseProg.done} de ${courseProg.total} clases completas`;

    const partsHTML = DATA.parts.map((part) => {
      const collapsed = state.collapsedParts.includes(part.id);
      const classesHTML = part.classIds.map((id) => {
        const classItem = CLASS_MAP.get(id);
        const active = activeClass === id;
        const status = effectiveStatus(classItem);
        const statusClass = status === "available" ? "is-available" : status === "preview" ? "is-preview" : "is-soon";
        return `<a class="side-class ${statusClass} ${active ? "is-active" : ""}" href="#/clase/${classItem.id}/teoria" data-nav="#/clase/${classItem.id}/teoria"${active ? ' aria-current="page"' : ""}>
          <span class="side-class__num">${classItem.number}</span>
          <span class="side-class__label">${classItem.title}</span>
          <span class="side-dot" aria-hidden="true"></span>
        </a>`;
      }).join("");

      return `<div class="side-part ${collapsed ? "is-collapsed" : ""}" data-part="${part.id}">
        <button class="side-part__head" type="button" data-action="toggle-part" data-part="${part.id}" aria-expanded="${!collapsed}">
          <span class="side-part__roman">${part.roman}</span>
          <span>${part.title}</span>
          ${icon("chevron", "chevron")}
        </button>
        <div class="side-part__list">${classesHTML}</div>
      </div>`;
    }).join("");

    $("#sidebarInner").innerHTML = `
      <div class="sidebar__brand">
        <a class="brand" href="#/inicio" data-nav="#/inicio">
          <span class="brand__mark">AEFE</span>
          <span class="brand__text">
            <strong>Análisis Económico-Financiero</strong>
            <span>Aula de estudio</span>
          </span>
        </a>
      </div>
      <div class="sidebar__progress">
        <div class="progress-label"><span>Recorrido</span><strong>${progressStrong}</strong></div>
        <div class="progress-bar"><span style="width:${progress.pct}%"></span></div>
        <div class="progress-meta">${progressMeta}</div>
      </div>
      <button class="mockup-pill" type="button" data-action="mockup">VERSIÓN DE ESTUDIO · 11 CLASES</button>
      <nav class="side-nav" aria-label="Programa de la materia">${partsHTML}</nav>
      <div class="side-tools">
        <span class="side-label">Herramientas</span>
        <a class="side-tool" href="#/practica" data-nav="#/practica">${icon("list")} Guía de TP</a>
        <a class="side-tool" href="#/fuentes" data-nav="#/fuentes">${icon("bookmark")} Biblioteca de fuentes</a>
        <button class="side-tool" type="button" data-action="toast" data-message="El trabajo grupal se sumará en la próxima etapa.">${icon("users")} Trabajo grupal</button>
        <a class="side-tool" href="#/mapa" data-nav="#/mapa">${icon("target")} Preparar parciales</a>
      </div>
      <div class="sidebar__footer">
        <span>Material de estudio personal · 2026</span>
      </div>
    `;
  }

  function renderTopbar(route) {
    const crumbs = breadcrumbs(route);
    $("#topbarInner").innerHTML = `
      <div class="topbar__left">
        <button class="icon-btn menu-btn" type="button" data-action="menu" aria-label="Abrir menú" aria-expanded="${state.sidebarOpen}">${icon("menu")}</button>
        <div class="breadcrumbs">${crumbs}</div>
      </div>
      <div class="topbar__right">
        <button class="search-trigger" type="button" data-action="search" aria-label="Buscar un concepto, una fórmula o una clase… Ctrl K">
          ${icon("search")}
          <span class="search-trigger__label">Buscar un concepto, una fórmula o una clase…</span>
          <kbd aria-hidden="true">Ctrl K</kbd>
        </button>
        <span class="sync-pill" id="syncPill" ${state.userEmail ? "" : "hidden"} data-state="${state.syncMode || "local"}" title="Progreso vinculado a tu cuenta de Fukuro">
          <span class="sync-dot" aria-hidden="true"></span>
          <span id="syncText">${state.syncText || "Conectando…"}</span>
        </span>
        <button class="icon-btn top-action" type="button" data-action="toast" data-message="Las anotaciones se sumarán en una próxima versión." aria-label="Anotaciones">${icon("annotation")}<span class="label">Anotaciones</span></button>
        <button class="icon-btn top-action" type="button" data-action="focus" aria-label="Concentración">${icon("focus")}<span class="label">Concentración</span></button>
        <button class="icon-btn theme-btn" type="button" data-action="theme" aria-label="Cambiar entre modo claro y oscuro">${icon("sun", "icon-sun")}${icon("moon", "icon-moon")}</button>
        <div class="account-wrap">
          <button class="account-btn" id="accountBtn" type="button" data-action="account" aria-haspopup="true" aria-expanded="false" title="Cuenta" ${state.userEmail ? "" : "hidden"}>${accountInitials(state.userEmail)}</button>
          <div class="account-menu" id="accountMenu" hidden>
            <small>Sesión iniciada como</small>
            <b id="accountEmail">${state.userEmail || ""}</b>
            <button type="button" data-action="signout">Cerrar sesión</button>
          </div>
        </div>
      </div>
    `;
  }

  function breadcrumbs(route) {
    const home = `<a href="#/inicio" data-nav="#/inicio">AEFE</a>`;
    const sep = "<span>/</span>";
    if (route.name === "inicio") return `${home}${sep}<b>Inicio</b>`;
    if (route.name === "mapa") return `${home}${sep}<b>Programa</b>`;
    if (route.name === "fuentes") return `${home}${sep}<b>Fuentes</b>`;
    if (route.name === "practica") return `${home}${sep}<b>Guía de TP</b>`;
    if (route.name === "clase") {
      const classItem = CLASS_MAP.get(route.classId);
      const classLabel = classItem ? `Clase ${classItem.number}` : "Clase";
      return `${home}${sep}<span class="crumb-class">${classLabel}</span>${sep}<b>${tabLabel(route.tab)}</b>`;
    }
    return `${home}${sep}<b>Inicio</b>`;
  }

  /* ----------------------------- Render root ----------------------------- */
  function render() {
    const route = parseRoute();
    renderSidebar(route);
    renderTopbar(route);

    const view = $("#view");
    if (route.name === "inicio") view.innerHTML = renderHome();
    else if (route.name === "mapa") view.innerHTML = renderMap();
    else if (route.name === "fuentes") view.innerHTML = renderSourcesPage();
    else if (route.name === "practica") view.innerHTML = renderPracticePage();
    else view.innerHTML = renderClassRoute(route);

    wrapTables(view);

    if (state.sidebarOpen) closeMenu();
    updateScrollTop();
    if ($("#lab")) updateLab();
    updateSearchShortcutHint();
  }

  function renderClassRoute(route) {
    const classItem = CLASS_MAP.get(route.classId);
    if (!classItem) return renderHome();
    const content = getContent(route.classId);
    if (content) return renderClass(route, content);
    if (classItem.id === "09" && classItem.preview) return renderPreview(classItem);
    return renderSoon(classItem);
  }

  function tabsForContent(content) {
    const tp = content.practice && content.practice.tp ? content.practice.tp : "";
    const tpCount = /^TP/i.test(tp) ? tp.replace(/^TP\s*(N[°º]\s*)?/i, "TP") : "";
    const sourcesCount = content.sources ? content.sources.length : 0;
    return [
      { id: "teoria", label: "Teoría" },
      { id: "formulario", label: "Formulario" },
      { id: "practica", label: "Práctica", count: tpCount },
      { id: "autoevaluacion", label: "Autoevaluación" },
      { id: "repaso", label: "Repaso" },
      { id: "fuentes", label: "Fuentes", count: String(sourcesCount) }
    ];
  }

  function featuredBars(content, progress) {
    if (content.id === "08") return CHARTS.miniRatRpn(2.57, 3.63);
    return `<div class="mini-bars">
      <div class="mini-bars__row"><span>Avance</span><i><b style="width:${progress.pct}%"></b></i><em>${progress.pct}%</em></div>
      <div class="mini-bars__row"><span>Secciones</span><i><b class="is-amber" style="width:${progress.pct}%"></b></i><em>${progress.done}/${progress.total}</em></div>
    </div>`;
  }

  function wrapTables(root) {
    $$(".data-table", root).forEach((table) => {
      if (table.closest(".table-scroll")) return;
      const wrapper = document.createElement("div");
      wrapper.className = "table-scroll";
      table.parentNode.insertBefore(wrapper, table);
      wrapper.appendChild(table);
    });
  }

  /* ----------------------------- Home ----------------------------- */
  function renderHome() {
    const classItem = CLASS_MAP.get(FEATURED_ID);
    const content = getContent(FEATURED_ID);
    const progress = classProgress(content);
    const hero = content.hero || {};

    const feature = `<aside class="hero-feature" style="--feature-number: '${classItem.number}'">
      <div class="hero-feature__top">
        <span class="hero-feature__chapter">Clase ${classItem.number} · ${classItem.chapterLabel}</span>
        <span class="badge badge--available">Disponible</span>
      </div>
      <h2>${hero.title || classItem.title}</h2>
      <p class="hero-feature__question">${hero.question || classItem.question}</p>
      ${featuredBars(content, progress)}
      <div class="hero-feature__progress">
        ${CHARTS.progressRing(progress.pct, 64, 5)}
        <div class="hero-feature__progress-text">
          <strong>${progress.done} de ${progress.total} secciones</strong>
          <span>${progress.done === 0 ? "Todavía no empezaste" : progress.pct === 100 ? "Clase completa" : "En curso"}</span>
        </div>
      </div>
      <a class="btn btn--primary btn--block" href="#/clase/${FEATURED_ID}/teoria" data-nav="#/clase/${FEATURED_ID}/teoria">
        ${progress.done ? "Continuar la clase" : "Empezar la clase"} ${icon("arrowRight")}
      </a>
    </aside>`;

    const parts = DATA.parts.map((part, index) => {
      const classes = part.classIds.map((id) => CLASS_MAP.get(id));
      const list = classes.map((item) => `<a class="part-card__class" href="#/clase/${item.id}/teoria" data-nav="#/clase/${item.id}/teoria"><span>${item.number}</span><span>${item.title}</span></a>`).join("");
      return `<article class="part-card part-card--${index + 1}">
        <div class="part-card__top">
          <span class="part-card__roman">${part.roman}</span>
          <span class="part-card__count">${classes.length} ${classes.length === 1 ? "clase" : "clases"}</span>
        </div>
        <h3>${part.title}</h3>
        <p>${part.subtitle}</p>
        <div class="part-card__list">${list}</div>
      </article>`;
    }).join("");

    const tabs = DATA.home.tabs.map((tab) => `<article class="tab-card">
      <span class="tab-card__icon">${icon(tab.icon)}</span>
      <div><h3>${tab.title}</h3><p>${tab.text}</p></div>
    </article>`).join("");

    const tools = DATA.home.tools.map((tool) => {
      if (tool.title === "Trabajo grupal") {
        return `<button class="tool-card" type="button" data-action="toast" data-message="El trabajo grupal se sumará en la próxima etapa.">
          ${icon(tool.icon)}<strong>${tool.title}</strong><span>${tool.text}</span>
        </button>`;
      }
      return `<a class="tool-card" href="${tool.href}" data-nav="${tool.href}">
        ${icon(tool.icon)}<strong>${tool.title}</strong><span>${tool.text}</span>
      </a>`;
    }).join("");

    return `<section class="home-hero">
      <div class="home-hero__copy">
        <span class="eyebrow">${DATA.home.eyebrow}</span>
        <h1>${DATA.home.title}</h1>
        <p class="lead">${DATA.home.lead}</p>
        <p class="sublead">${DATA.home.sublead}</p>
        <div class="home-hero__actions">
          <a class="btn btn--primary btn--lg" href="#/clase/${FEATURED_ID}/teoria" data-nav="#/clase/${FEATURED_ID}/teoria">Empezar por la Clase ${classItem.number} ${icon("arrowRight")}</a>
          <a class="btn btn--secondary btn--lg" href="#/mapa" data-nav="#/mapa">Recorrer el programa</a>
        </div>
        <div class="home-hero__meta">${DATA.home.meta.map((item) => `<span>${item}</span>`).join("")}</div>
      </div>
      ${feature}
    </section>
    <section class="section-block">
      <div class="section-block__head">
        <div><span class="eyebrow">El recorrido</span><h2>Cómo está organizado</h2></div>
        <p>Tres partes, nueve capítulos y once clases. Todo el programa, con teoría, formulario, práctica y repaso.</p>
      </div>
      <div class="parts-grid">${parts}</div>
    </section>
    <section class="section-block">
      <div class="section-block__head">
        <div><span class="eyebrow">La clase</span><h2>Qué vas a encontrar</h2></div>
        <p>Seis formas de volver sobre el mismo contenido, para no leer todo de nuevo.</p>
      </div>
      <div class="tab-grid">${tabs}</div>
    </section>
    <section class="section-block">
      <div class="section-block__head">
        <div><span class="eyebrow">Herramientas</span><h2>Para seguir estudiando</h2></div>
      </div>
      <div class="tools-grid">${tools}</div>
    </section>
    <section class="section-block" style="border-bottom:0">
      <div class="note-panel">
        <strong>Una nota sobre el material.</strong> Este sitio se apoya en las presentaciones de la cátedra y en la bibliografía que ellas citan. No reemplaza la cursada ni la lectura de la bibliografía. Los textos de teoría son una explicación original; las fórmulas y los datos de los casos se tomaron de las presentaciones de la cátedra.
      </div>
    </section>`;
  }

  /* ----------------------------- Map ----------------------------- */
  function renderMap() {
    const columns = DATA.parts.map((part) => {
      const classes = part.classIds.map((id) => CLASS_MAP.get(id));
      const cards = classes.map((classItem) => {
        const status = statusOf(classItem);
        const statusKey = effectiveStatus(classItem);
        return `<a class="map-class is-${statusKey}" href="#/clase/${classItem.id}/teoria" data-nav="#/clase/${classItem.id}/teoria">
          <div class="map-class__top">
            <span class="map-class__num">Clase ${classItem.number} · ${classItem.chapterLabel}</span>
            <span class="badge ${status.cls}">${status.label}</span>
          </div>
          <h3>${classItem.title}</h3>
          <p>${classItem.question}</p>
          <div class="map-class__tags">${classItem.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
        </a>`;
      }).join("");
      return `<section class="map-column">
        <div class="map-column__head">
          <span class="map-column__roman">${part.roman}</span>
          <h2>${part.title}</h2>
          <p>${part.subtitle}</p>
        </div>
        <div class="map-column__list">${cards}</div>
      </section>`;
    }).join("");

    return `<header class="page-head">
      <span class="eyebrow">Programa de la materia</span>
      <h1>El programa, clase por clase</h1>
      <p class="lead">Tres partes, nueve capítulos, once clases. Elegí por dónde entrar: todo el programa está disponible, con teoría, formulario, práctica y repaso.</p>
      <div class="page-head__meta"><span>3 partes</span><span>9 capítulos</span><span>11 clases</span><span>11 trabajos prácticos</span></div>
    </header>
    <div class="map-legend">
      <span class="legend-item is-available"><i></i> ${DATA.classes.filter((classItem) => getContent(classItem.id)).length} de ${COURSE_TOTAL} clases disponibles</span>
    </div>
    <div class="map-grid">${columns}</div>`;
  }

  /* ----------------------------- Class ----------------------------- */
  function renderClass(route, content) {
    const tab = TAB_LABELS[route.tab] ? route.tab : "teoria";
    const classItem = CLASS_MAP.get(content.id);
    const progress = classProgress(content);
    const hero = content.hero || {};
    const tabs = tabsForContent(content);
    const meta = hero.meta || [classItem.date, `≈ ${classItem.duration} min de lectura`, `${content.sources ? content.sources.length : 0} fuentes`];

    const tabsHTML = tabs.map((item) => {
      const active = item.id === tab;
      const href = `#/clase/${content.id}/${item.id}`;
      return `<a class="class-tab ${active ? "is-active" : ""}" href="${href}" data-nav="${href}"${active ? ' aria-current="page"' : ""}>
        ${item.label}${item.count ? `<span class="class-tab__count">${item.count}</span>` : ""}
      </a>`;
    }).join("");

    return `<section class="class-hero">
      <div>
        <span class="eyebrow">${hero.eyebrow || `CLASE ${classItem.number} · ${classItem.chapterLabel.toUpperCase()}`}</span>
        <h1>${hero.title || classItem.title}</h1>
        <p class="class-hero__question">${hero.question || classItem.question}</p>
        <p class="lead">${hero.lead || "Teoría, práctica y repaso para llevar la clase a la planilla."}</p>
        <div class="class-hero__meta">
          ${meta.map((item) => `<span>${item}</span>`).join("")}
        </div>
      </div>
      <aside class="class-figure">
        <div class="class-figure__top">
          <span class="class-figure__num">${String(classItem.chapter).padStart(2, "0")}</span>
          <span class="class-figure__label">${classItem.chapterLabel}</span>
        </div>
        <div class="class-figure__bars">${featuredBars(content, progress)}</div>
        <div class="class-figure__foot"><span>Clase ${classItem.number} de 11</span><span class="class-progress-count">${progress.done}/${progress.total} secciones</span></div>
      </aside>
    </section>
    <nav class="class-tabs" aria-label="Secciones de la clase">${tabsHTML}</nav>
    <div class="class-layout">
      <div class="class-content">${renderTab(tab, content)}</div>
      ${renderRail(content, tab)}
    </div>`;
  }

  function renderTab(tab, content) {
    if (tab === "formulario") return renderFormulasTab(content);
    if (tab === "practica") return renderPracticeTab(content);
    if (tab === "autoevaluacion") return `<div id="quizRoot">${renderQuizTab(content)}</div>`;
    if (tab === "repaso") return renderReviewTab(content);
    if (tab === "fuentes") return renderFuentesTab(content);
    return renderTheory(content);
  }

  /* ----------------------------- Theory ----------------------------- */
  function renderTheory(content) {
    const sectionsSource = content.theory.sections;
    const map = sectionsSource.map((section) => `<li><a href="#/clase/${content.id}/teoria" data-nav="#/clase/${content.id}/teoria" data-scroll="s-${section.id}">${section.title}</a></li>`).join("");

    const sections = sectionsSource.map((section) => {
      const key = `${content.id}:${section.id}`;
      const done = isSectionDone(key);
      return `<section class="theory-section" id="s-${section.id}">
        <div class="theory-section__head">
          <span class="section-label">${section.label}</span>
          <span class="section-kicker">${section.kicker}</span>
        </div>
        <h2>${section.title}</h2>
        <p class="section-lead">${section.lead}</p>
        <div class="prose">${renderFormulaText(section.html)}</div>
        ${section.formula ? formulaBlock(section.formula) : ""}
        ${section.chart ? chartCard(section.chart) : ""}
        ${section.keyIdea ? callout("key", "Idea clave", section.keyIdea) : ""}
        ${section.pitfall ? callout("pitfall", "Error típico", section.pitfall) : ""}
        <div class="section-footer">
          <span class="source-chip">${icon("book")} ${section.source}</span>
          <button class="btn btn--ghost btn--sm ${done ? "is-done" : ""}" type="button" data-progress="${key}">${done ? "Estudiada ✓" : "Marcar como estudiada"}</button>
        </div>
      </section>`;
    }).join("");

    return `<div class="theory-intro">
      <div>
        <div class="theory-intro__label">En 30 segundos</div>
        <h2>Una pregunta, varias capas</h2>
        <p>${content.theory.intro}</p>
      </div>
      <div class="theory-intro__map">
        <h3>Mapa de la clase</h3>
        <ol>${map}</ol>
      </div>
    </div>
    ${sections}`;
  }

  function formulaBlock(formula) {
    return `<div class="formula-block">
      <div class="formula-expression">${renderFormulaText(formula.expression)}</div>
      <div class="formula-legend">${formula.legend.map(([key, value]) => `<div><strong>${key}</strong><span>${renderFormulaText(value)}</span></div>`).join("")}</div>
    </div>`;
  }

  function callout(type, title, text) {
    const mark = type === "pitfall" ? "!" : "i";
    return `<div class="callout callout--${type}">
      <span class="callout__mark">${mark}</span>
      <div><strong>${title}</strong><p>${text}</p></div>
    </div>`;
  }

  function chartCard(chartId) {
    const charts = {
      "rat-composition": {
        title: "Composición de la RAT",
        subtitle: "RENDA S.A. · Capítulo 6",
        svg: CHARTS.ratComposition,
        note: "La operación principal explica la mayor parte de la RAT por su peso, aunque su rentabilidad sea menor que la de las operaciones secundarias."
      },
      "rat-rpn-bridge": {
        title: "Puente RAT → RPN",
        subtitle: "RENDA S.A. · Capítulo 6",
        svg: CHARTS.ratToRpnBridge,
        note: "El efecto del endeudamiento agrega 1,06 puntos porcentuales porque la RAT supera al costo promedio del pasivo."
      },
      "leverage-sensitivity": {
        title: "RPN y endeudamiento",
        subtitle: "Sensibilidad con RAT y CP constantes",
        svg: CHARTS.leverageSensitivity,
        note: "Si la RAT cayera por debajo del CP, la pendiente se invertiría: más deuda reduciría la RPN en lugar de aumentarla."
      },
      "break-even": {
        title: "Punto de equilibrio",
        subtitle: "Ejemplo de la cátedra",
        svg: CHARTS.breakEven,
        note: "Con precio 2, costo variable 1 y costos fijos 20, el punto de equilibrio es 20 unidades. El margen de seguridad es 60%."
      }
    };
    const chart = charts[chartId];
    if (!chart) return "";
    return `<div class="chart-card">
      <div class="chart-card__head"><h4>${chart.title}</h4><span>${chart.subtitle}</span></div>
      ${chart.svg()}
      <p class="chart-card__note">${chart.note}</p>
    </div>`;
  }

  /* ----------------------------- Rail ----------------------------- */
  function renderRail(content, tab) {
    const progress = classProgress(content);
    const sectionsSource = content.theory.sections;
    const sections = sectionsSource.map((section) => {
      const key = `${content.id}:${section.id}`;
      const done = isSectionDone(key);
      return `<li class="rail-item ${done ? "is-done" : ""}">
        <button class="rail-item__check" type="button" data-progress="${key}" aria-label="${done ? "Marcar como no estudiada" : "Marcar como estudiada"}">${done ? icon("check") : ""}</button>
        <a class="rail-item__label" href="#/clase/${content.id}/teoria" data-nav="#/clase/${content.id}/teoria" data-scroll="s-${section.id}">${section.title}</a>
      </li>`;
    }).join("");

    const quote = content.railQuote || {
      text: sectionsSource[0] ? sectionsSource[0].keyIdea : "Una clase, varias capas.",
      source: sectionsSource[0] ? sectionsSource[0].source : ""
    };
    const glossary = content.glossary || [];

    return `<aside class="rail">
      <div class="rail-card">
        <div class="rail-title"><span>En esta clase</span><span class="rail-count">${progress.done}/${progress.total}</span></div>
        <ul class="rail-list">${sections}</ul>
      </div>
      <div class="rail-card">
        <div class="rail-title">Tu progreso</div>
        <div class="rail-progress">
          ${CHARTS.progressRing(progress.pct, 54, 4)}
          <div class="rail-progress__text">
            <strong>${progress.done} de ${progress.total}</strong>
            <span>${progress.done === 0 ? "Sin empezar" : progress.done === progress.total ? "Clase completa" : "En curso"}</span>
          </div>
        </div>
      </div>
      <div class="rail-card">
        <div class="rail-title">Fuente al paso</div>
        <p class="rail-quote">“${quote.text}”<small>${quote.source}</small></p>
      </div>
      ${glossary.length ? `<div class="rail-card">
        <div class="rail-title">Glosario</div>
        <div class="rail-glossary">
          ${glossary.map((item) => `<details><summary>${item.term}</summary><p>${item.definition}</p></details>`).join("")}
        </div>
      </div>` : ""}
    </aside>`;
  }

  /* ----------------------------- Formulas ----------------------------- */
  function deriveFormulaGroups(content) {
    const ids = [];
    (content.formulas || []).forEach((formula) => {
      if (formula.group && !ids.includes(formula.group)) ids.push(formula.group);
    });
    (content.tools || []).forEach((tool) => {
      if (tool.group && !ids.includes(tool.group)) ids.push(tool.group);
    });
    return ids.map((id) => ({ id, label: id }));
  }

  function formulaCard(formula, group, content) {
    const link = formula.theoryId
      ? `<a href="#/clase/${content.id}/teoria" data-nav="#/clase/${content.id}/teoria" data-scroll="s-${formula.theoryId}">Ver en la teoría →</a>`
      : "";
    return `<article class="formula-card">
      <div class="formula-card__top">
        <span class="formula-card__name">${formula.name}</span>
        <span class="badge badge--nucleo">${group.label}</span>
      </div>
      <div class="formula-card__expr">${renderFormulaText(formula.expression)}</div>
      <div class="formula-card__vars"><strong>Variables:</strong> ${renderFormulaText((formula.variables || []).join(" · "))}</div>
      <div class="formula-card__reads"><strong>Qué mide:</strong> ${formula.measures || ""}<br><strong>Cómo se lee:</strong> ${formula.reads || ""}</div>
      <div class="formula-card__foot">
        <span class="small muted">${formula.pitfall || ""}</span>
        ${link}
      </div>
    </article>`;
  }

  function toolCard(tool, group) {
    const points = (tool.points || []).map((point) => `<li>${point}</li>`).join("");
    const formula = tool.formula
      ? `<div class="formula-card__expr">${renderFormulaText(tool.formula)}</div>`
      : "";
    return `<article class="formula-card formula-card--tool">
      <div class="formula-card__top">
        <span class="formula-card__name">${tool.name}</span>
        <span class="badge badge--ampliacion">${group.label}</span>
      </div>
      ${formula}
      <div class="formula-card__reads">${tool.description || ""}</div>
      ${points ? `<ul class="objective-list">${points}</ul>` : ""}
      <div class="formula-card__foot"><span class="small muted">${tool.source || ""}</span></div>
    </article>`;
  }

  function renderFormulasTab(content) {
    const formulas = content.formulas || [];
    const tools = content.tools || [];
    const groups = content.formulaGroups && content.formulaGroups.length
      ? content.formulaGroups
      : deriveFormulaGroups(content);
    const hasFormulas = formulas.length > 0;
    const hasTools = tools.length > 0;
    const title = hasFormulas && hasTools ? "Fórmulas y esquemas de la clase" : hasFormulas ? "Las fórmulas de la clase" : "Esquemas y definiciones";
    const intro = hasFormulas
      ? "Variables, interpretación y errores típicos. Usá el laboratorio para ver cómo se mueven los indicadores."
      : "Los esquemas, definiciones y herramientas que ordenan la clase.";

    const groupsHTML = groups.map((group) => {
      const groupFormulas = formulas.filter((formula) => formula.group === group.id);
      const groupTools = tools.filter((tool) => tool.group === group.id);
      if (!groupFormulas.length && !groupTools.length) return "";
      return `<section class="formula-group">
        <div class="formula-group__head"><h3>${group.label}</h3></div>
        <div class="formula-grid">
          ${groupFormulas.map((formula) => formulaCard(formula, group, content)).join("")}
          ${groupTools.map((tool) => toolCard(tool, group)).join("")}
        </div>
      </section>`;
    }).join("");

    return `<div class="tab-intro">
      <div><span class="eyebrow">Formulario</span><h2>${title}</h2></div>
      <p>${intro}</p>
    </div>
    ${groupsHTML}
    ${content.id === "08" ? renderLab() : ""}
    <div class="mt-2" style="display:flex;justify-content:flex-end;">
      <button class="btn btn--secondary btn--sm" type="button" data-action="print">${icon("print")} Imprimir formulario</button>
    </div>`;
  }

  function renderLab() {
    return `<section class="lab" id="lab">
      <div class="lab__head">
        <div><h3>Laboratorio de rentabilidad</h3><p>Mové los supuestos y mirá cómo cambian la RAT, la RPN y la palanca. Es un modelo didáctico, no una proyección.</p></div>
        <span class="badge badge--preview">Interactivo</span>
      </div>
      <div class="lab-grid">
        <div>
          ${labControl("margin", "Margen sobre ventas", "%", 6, 0, 30, 0.5)}
          ${labControl("rotation", "Rotación del activo", "x", 1.2, 0.1, 4, 0.1)}
          ${labControl("cp", "Costo promedio del pasivo", "%", 4.5, 0, 25, 0.5)}
          ${labControl("ie", "Índice de endeudamiento", "x", 1.4, 0, 3, 0.1)}
          <div class="lab-presets">
            <button type="button" data-preset="conservadora">Conservadora</button>
            <button type="button" data-preset="apalancada">Apalancada</button>
            <button type="button" data-preset="neutra">RAT = CP</button>
          </div>
        </div>
        <div class="lab-results">
          <div class="lab-result"><span>RAT</span><b id="lab-rat">—</b></div>
          <div class="lab-result"><span>RPN</span><b id="lab-rpn" class="is-amber">—</b></div>
          <div class="lab-result"><span>Palanca</span><b id="lab-leverage">—</b></div>
          <div class="lab-bars">
            <div class="lab-bar"><span>RAT</span><i><b id="lab-bar-rat"></b></i><em id="lab-value-rat">—</em></div>
            <div class="lab-bar"><span>RPN</span><i><b id="lab-bar-rpn" class="is-amber"></b></i><em id="lab-value-rpn">—</em></div>
          </div>
          <p class="lab-note">Modelo didáctico, sin impuestos ni inflación. No reproduce el caso RENDA; sirve para ver la lógica de la palanca.</p>
        </div>
      </div>
    </section>`;
  }

  function labControl(id, label, suffix, value, min, max, step) {
    return `<div class="lab-control">
      <label class="lab-control__label" for="lab-${id}"><span>${label}</span><b id="lab-${id}-value">${fmt(value)}${suffix}</b></label>
      <input id="lab-${id}" data-lab="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${value}">
      <span class="lab-hint">${min}${suffix} – ${max}${suffix}</span>
    </div>`;
  }

  function updateLab() {
    const marginInput = $("#lab-margin");
    if (!marginInput) return;

    const margin = Number($("#lab-margin").value);
    const rotation = Number($("#lab-rotation").value);
    const cp = Number($("#lab-cp").value);
    const ie = Number($("#lab-ie").value);

    const rat = margin * rotation;
    const rpn = rat + (rat - cp) * ie;
    const leverage = rpn - rat;

    $("#lab-margin-value").textContent = `${fmt(margin)}%`;
    $("#lab-rotation-value").textContent = `${fmt(rotation)}x`;
    $("#lab-cp-value").textContent = `${fmt(cp)}%`;
    $("#lab-ie-value").textContent = `${fmt(ie)}x`;

    $("#lab-rat").textContent = `${fmt(rat)}%`;
    $("#lab-rpn").textContent = `${fmt(rpn)}%`;
    const leverageEl = $("#lab-leverage");
    leverageEl.textContent = `${leverage >= 0 ? "+" : ""}${fmt(leverage)} pp`;
    leverageEl.classList.toggle("is-brick", leverage < 0);
    leverageEl.classList.toggle("is-amber", leverage >= 0);

    const maxBar = Math.max(rat, rpn, 10);
    $("#lab-bar-rat").style.width = `${Math.max(2, (rat / maxBar) * 100)}%`;
    $("#lab-bar-rpn").style.width = `${Math.max(2, (rpn / maxBar) * 100)}%`;
    $("#lab-value-rat").textContent = `${fmt(rat)}%`;
    $("#lab-value-rpn").textContent = `${fmt(rpn)}%`;
  }

  function applyLabPreset(preset) {
    const presets = {
      conservadora: { margin: 12, rotation: 0.8, cp: 8, ie: 0.4 },
      apalancada: { margin: 6, rotation: 1.5, cp: 4, ie: 1.8 },
      neutra: { margin: 8, rotation: 1, cp: 8, ie: 1 }
    };
    const values = presets[preset];
    if (!values) return;
    Object.entries(values).forEach(([key, value]) => {
      const input = document.getElementById(`lab-${key}`);
      if (input) input.value = value;
    });
    updateLab();
  }

  /* ----------------------------- Practice ----------------------------- */
  function renderPracticeTab(content) {
    const practice = content.practice || {};
    const classItem = CLASS_MAP.get(content.id);
    const chapterLabel = classItem ? classItem.chapterLabel : "";
    const guided = practice.guided || { title: "", intro: "", steps: [] };

    const steps = (guided.steps || []).map((step, index) => `<details class="step" ${index === 0 ? "open" : ""}>
      <summary><span class="step__num">${index + 1}</span>${step.title}</summary>
      <div class="step__body">
        <p>${renderFormulaText(step.prompt)}</p>
        <details class="step__hint"><summary>Ver pista</summary><p>${renderFormulaText(step.hint)}</p></details>
        <details class="step__hint"><summary>Ver resultado</summary><p>${renderFormulaText(step.answer)}</p></details>
      </div>
    </details>`).join("");

    const exercises = (practice.exercises || []).map((exercise) => `<article class="exercise-card">
      <div class="exercise-card__top"><span class="exercise-card__code">${exercise.code || ""}</span><span class="badge badge--soon">${practice.tp || "TP"}</span></div>
      <h4>${exercise.title}</h4>
      <p>${exercise.focus}</p>
      ${exercise.href ? fileAction(exercise.href, "Abrir planilla", "exercise-card__link", "external") : ""}
    </article>`).join("");

    const tips = (practice.tips || []).map((tip, index) => `<div class="tip-card"><strong>Consejo ${index + 1}</strong>${tip}</div>`).join("");
    const excelButton = practice.excel ? fileAction(practice.excel, "Abrir planilla", "btn btn--primary", "external") : "";
    const guideHref = practice.guide || "../Practica/2026 - Guía de Trabajos Prácticos.pdf";
    const guideButton = fileAction(guideHref, "Abrir guía", "btn btn--secondary", "book");
    const think = practice.think || "¿Qué decisión cambiarías si tuvieras que mejorar el resultado de la empresa? ¿Qué evidencia usarías?";

    return `<div class="practice-hero">
      <div>
        <span class="practice-hero__badge">${practice.tp || "Práctica"}${chapterLabel ? ` · ${chapterLabel}` : ""}</span>
        <h2>${practice.title || "Práctica de la clase"}</h2>
        <p>${practice.description || ""}</p>
      </div>
      <div class="practice-hero__actions">
        ${excelButton}
        ${guideButton}
      </div>
    </div>
    ${(practice.objectives || []).length ? `<section class="review-card mb-3">
      <h3>Qué vas a practicar</h3>
      <ul class="objective-list">${practice.objectives.map((objective) => `<li>${objective}</li>`).join("")}</ul>
    </section>` : ""}
    ${guided.title ? `<div class="tab-intro">
      <div><span class="eyebrow">Ejercicio guiado</span><h2>${guided.title}</h2></div>
      <p>${guided.intro || ""}</p>
    </div>` : ""}
    ${steps ? `<div class="steps">${steps}</div>` : ""}
    ${exercises ? `<div class="tab-intro">
      <div><span class="eyebrow">Los ejercicios</span><h2>Del ${practice.tp || "TP"}</h2></div>
      <p>Casos para aplicar las herramientas de la clase en situaciones de gestión.</p>
    </div>
    <div class="exercise-grid">${exercises}</div>` : ""}
    ${tips ? `<div class="tab-intro mt-3">
      <div><span class="eyebrow">Consejos</span><h2>Del TP a la planilla</h2></div>
    </div>
    <div class="tips-grid">${tips}</div>` : ""}
    ${canOpenLocalFiles() ? "" : `<div class="source-note"><strong>Archivos locales.</strong> Las planillas y la guía están en la carpeta del curso; en la versión publicada no se incluyen.</div>`}
    ${callout("note", "Para pensar", think)}`;
  }

  /* ----------------------------- Quiz ----------------------------- */
  function renderQuizTab(content) {
    const quizState = getQuizState(content.id);
    const questions = content.quiz.questions;
    const answers = quizState.answers;
    const answeredCount = Object.keys(answers).length;
    const correctCount = questions.reduce((total, question, index) => total + (answers[index] === question.correct ? 1 : 0), 0);
    const best = quizState.best;

    const questionsHTML = questions.map((question, index) => {
      const selected = answers[index];
      const answered = selected !== undefined;
      const isCorrect = answered && selected === question.correct;
      const options = question.options.map((option, optionIndex) => {
        let cls = "";
        if (answered) {
          if (optionIndex === question.correct) cls = "is-correct";
          else if (optionIndex === selected) cls = "is-wrong";
          else cls = "is-disabled";
        }
        return `<button class="quiz-option ${cls}" type="button" data-quiz-option="${optionIndex}" data-quiz-question="${index}" ${answered ? "disabled" : ""}>
          <span class="quiz-option__letter">${String.fromCharCode(65 + optionIndex)}</span>
          <span>${option}</span>
        </button>`;
      }).join("");
      const explanation = answered ? `<div class="quiz-explanation"><strong>${isCorrect ? "Correcto." : "Revisemos."}</strong> ${question.explanation}</div>` : "";
      return `<article class="quiz-question">
        <div class="quiz-question__top"><span class="quiz-question__num">${String(index + 1).padStart(2, "0")}</span><h3>${question.q}</h3></div>
        <div class="quiz-options">${options}</div>
        ${explanation}
      </article>`;
    }).join("");

    const openState = getOpenState(content.id);
    const openHTML = (content.quiz.open || []).map((question, index) => `<div class="open-card">
      <label for="open-${index}">${question}</label>
      <textarea id="open-${index}" data-open="${index}" placeholder="Escribí tu respuesta…">${escapeHTML(openState[index] || "")}</textarea>
      <div class="open-card__foot">
        <span>Se guarda en este navegador.</span>
        <button class="btn btn--ghost btn--sm" type="button" data-action="save-open" data-open-index="${index}">Guardar respuesta</button>
      </div>
    </div>`).join("");

    return `<div class="quiz-head">
      <div>
        <div class="quiz-score"><b>${correctCount}</b><span>de ${questions.length} correctas</span></div>
        <div class="small muted">${answeredCount} de ${questions.length} respondidas${best !== null ? ` · Mejor: ${best}/${questions.length}` : ""}</div>
      </div>
      <div class="quiz-head__actions"><button class="btn btn--ghost btn--sm" type="button" data-action="quiz-reset">Reintentar</button></div>
    </div>
    <div class="quiz-list">${questionsHTML}</div>
    <section class="open-questions">
      <div class="tab-intro">
        <div><span class="eyebrow">Para pensar</span><h2>Preguntas abiertas</h2></div>
        <p>No hay una única respuesta correcta. Escribí tu razonamiento y volvé a leerlo después de la práctica.</p>
      </div>
      <div class="open-grid">${openHTML}</div>
    </section>`;
  }

  function answerQuiz(content, questionIndex, optionIndex) {
    const quizState = getQuizState(content.id);
    if (quizState.answers[questionIndex] !== undefined) return;
    quizState.answers[questionIndex] = optionIndex;
    const questions = content.quiz.questions;
    const correctCount = questions.reduce((total, question, index) => total + (quizState.answers[index] === question.correct ? 1 : 0), 0);
    if (quizState.best === null || correctCount > quizState.best) quizState.best = correctCount;
    saveQuiz();
    refreshQuiz(content);
  }

  function refreshQuiz(content) {
    const root = $("#quizRoot");
    if (root) root.innerHTML = renderQuizTab(content);
  }

  function resetQuiz(content) {
    const quizState = getQuizState(content.id);
    quizState.answers = {};
    saveQuiz();
    refreshQuiz(content);
    showToast("Quiz reiniciado. El mejor resultado se conserva.");
  }

  function saveOpenAnswer(content, index) {
    const textarea = document.querySelector(`[data-open="${index}"]`);
    if (!textarea) return;
    const openState = getOpenState(content.id);
    openState[index] = textarea.value;
    saveOpen();
    showToast("Respuesta guardada en este navegador.");
  }

  /* ----------------------------- Review ----------------------------- */
  function renderReviewTab(content) {
    const flashState = getFlashState(content.id);
    const reviewData = content.review;
    const summary = reviewData.summary.map((item) => `<li>${item}</li>`).join("");
    const pitfalls = reviewData.pitfalls.map((item) => `<li>${item}</li>`).join("");
    const flashcards = reviewData.flashcards.map((card, index) => {
      const flipped = (flashState.flipped || []).includes(index);
      const known = flashState.known.includes(index);
      const review = flashState.review.includes(index);
      return `<div class="flashcard ${flipped ? "is-flipped" : ""}" data-fc-index="${index}">
        <button class="flashcard__inner" type="button" data-flashcard="${index}" aria-pressed="${flipped}">
          <span class="flashcard__face flashcard__front">
            <span>Flashcard ${String(index + 1).padStart(2, "0")}</span>
            <strong>${card.front}</strong>
            <span class="small muted">Clic para dar vuelta</span>
          </span>
          <span class="flashcard__face flashcard__back">
            <strong>${card.front}</strong>
            <span>${renderFormulaText(card.back)}</span>
          </span>
        </button>
        <div class="flashcard__actions">
          <button type="button" class="${known ? "is-known" : ""}" data-fc-mark="known" data-fc-index="${index}">La sabía</button>
          <button type="button" class="${review ? "is-review" : ""}" data-fc-mark="review" data-fc-index="${index}">A repasar</button>
        </div>
      </div>`;
    }).join("");
    const plan = reviewData.plan.map((item) => `<tr><td>${item.day}</td><td><strong>${item.title}</strong><span>${item.detail}</span></td></tr>`).join("");
    const session = reviewData.session.map((item) => `<div class="session-card"><b>${item.time}</b><strong>${item.title}</strong><span>${item.detail}</span></div>`).join("");

    return `<div class="review-summary">
      <h3>Resumen en una página</h3>
      <ol>${summary}</ol>
    </div>
    <div class="review-grid">
      <div class="review-card">
        <h3>Errores típicos</h3>
        <ul class="pitfall-list">${pitfalls}</ul>
      </div>
      <div class="review-card">
        <h3>Cómo usar este repaso</h3>
        <ul class="objective-list">
          <li>Leé el resumen y marcá lo que no te cierra.</li>
          <li>Volvé a la teoría solo en esas secciones.</li>
          <li>Hacé el quiz y después explicá la clase en voz alta.</li>
        </ul>
        <button class="btn btn--secondary btn--sm mt-2" type="button" data-action="print">${icon("print")} Imprimir repaso</button>
      </div>
    </div>
    <div class="flashcard-head">
      <h3>Flashcards</h3>
      <span class="flashcard-head__count"><span id="fc-known-count">${flashState.known.length}</span> sabidas · <span id="fc-review-count">${flashState.review.length}</span> a repasar</span>
    </div>
    <div class="flashcard-grid">${flashcards}</div>
    <div class="flashcard-head"><h3>Plan de 7 días</h3></div>
    <table class="plan-table">
      <thead><tr><th>Día</th><th>Qué hacer</th></tr></thead>
      <tbody>${plan}</tbody>
    </table>
    <div class="flashcard-head"><h3>Sesión de 90 minutos</h3></div>
    <div class="session-grid">${session}</div>
    <div class="exit-question">
      <span>Pregunta de salida</span>
      <p>${reviewData.exit}</p>
    </div>`;
  }

  function toggleFlashcard(content, index) {
    const card = document.querySelector(`.flashcard[data-fc-index="${index}"]`);
    if (!card) return;
    const isFlipped = card.classList.toggle("is-flipped");
    const button = card.querySelector("[data-flashcard]");
    if (button) button.setAttribute("aria-pressed", String(isFlipped));
    const flashState = getFlashState(content.id);
    const flipped = new Set(flashState.flipped || []);
    if (isFlipped) flipped.add(index);
    else flipped.delete(index);
    flashState.flipped = Array.from(flipped);
    saveFlashcards();
  }

  function markFlashcard(content, index, status) {
    const flashState = getFlashState(content.id);
    flashState.known = flashState.known.filter((item) => item !== index);
    flashState.review = flashState.review.filter((item) => item !== index);
    if (status === "known") flashState.known.push(index);
    if (status === "review") flashState.review.push(index);
    saveFlashcards();

    const card = document.querySelector(`.flashcard[data-fc-index="${index}"]`);
    if (card) {
      const knownButton = card.querySelector('[data-fc-mark="known"]');
      const reviewButton = card.querySelector('[data-fc-mark="review"]');
      if (knownButton) knownButton.classList.toggle("is-known", status === "known");
      if (reviewButton) reviewButton.classList.toggle("is-review", status === "review");
    }
    const knownCount = $("#fc-known-count");
    const reviewCount = $("#fc-review-count");
    if (knownCount) knownCount.textContent = flashState.known.length;
    if (reviewCount) reviewCount.textContent = flashState.review.length;
  }

  /* ----------------------------- Sources ----------------------------- */
  function renderFuentesTab(content) {
    return `<div class="tab-intro">
      <div><span class="eyebrow">Fuentes</span><h2>Las fuentes de la clase</h2></div>
      <p>El material de clase, la bibliografía de la cátedra y la práctica. Los libros no están en la carpeta: se citan para ampliar.</p>
    </div>
    <div class="source-list">${(content.sources || []).map(sourceCard).join("")}</div>
    <div class="source-note">
      <strong>Nota de disponibilidad.</strong> ${fileNote()} Los libros de la bibliografía no están incluidos como archivos; se citan para que puedas buscarlos en la biblioteca o en el material de la cátedra.
    </div>
    <a class="btn btn--secondary" href="#/fuentes" data-nav="#/fuentes">Ver la biblioteca completa ${icon("arrowRight")}</a>`;
  }

  function sourceCard(source) {
    const priorityClass = source.priority === "Núcleo" ? "badge--nucleo" : source.priority === "Contexto" ? "badge--contexto" : source.priority === "Caso" ? "badge--caso" : "badge--ampliacion";
    const link = source.available && source.href
      ? fileAction(source.href, "Abrir archivo", "source-card__link", "external")
      : `<span class="source-card__unavailable">No disponible<br>en la carpeta</span>`;
    return `<article class="source-card">
      <div class="source-card__main">
        <div class="source-card__top">
          <span class="badge">${source.typeLabel}</span>
          <span class="badge ${priorityClass}">${source.priority}</span>
        </div>
        <div class="source-card__citation">${source.citation}</div>
        <div class="source-card__detail">${source.detail}</div>
        <div class="source-card__contributes">${source.contributes}</div>
      </div>
      <div class="source-card__side">${link}</div>
    </article>`;
  }

  function renderSourcesPage() {
    const filters = [
      { id: "all", label: "Todas" },
      { id: "material", label: "Material de clase" },
      { id: "bibliography", label: "Bibliografía" },
      { id: "practice", label: "Práctica" },
      { id: "case", label: "Casos" }
    ];

    const groups = DATA.classes.map((classItem) => {
      const content = getContent(classItem.id);
      const sourceList = content && content.sources ? content.sources : classItem.sources || [];
      const sources = sourceList.filter((source) => state.sourceFilter === "all" || source.type === state.sourceFilter);
      if (!sources.length) return "";
      return `<details class="source-group" ${classItem.id === "08" ? "open" : ""}>
        <summary>
          <span class="source-group__num">Clase ${classItem.number}</span>
          <span class="source-group__title">${classItem.title}</span>
          <span class="source-group__count">${sources.length} ${sources.length === 1 ? "fuente" : "fuentes"}</span>
        </summary>
        <div class="source-group__body">${sources.map(sourceCard).join("")}</div>
      </details>`;
    }).join("");

    return `<header class="page-head">
      <span class="eyebrow">Biblioteca</span>
      <h1>Las fuentes de la materia</h1>
      <p class="lead">Material de clase, bibliografía y práctica, ordenados por clase. La bibliografía se cita completa para que puedas ampliar; los archivos disponibles están enlazados.</p>
    </header>
    <div class="filter-bar">
      ${filters.map((filter) => `<button class="filter-chip ${state.sourceFilter === filter.id ? "is-active" : ""}" type="button" data-source-filter="${filter.id}">${filter.label}</button>`).join("")}
    </div>
    <div class="source-list">${groups || `<div class="search-empty">No hay fuentes para este filtro.</div>`}</div>
    <div class="source-note">
      <strong>Una aclaración sobre los links.</strong> ${fileNote()} Los libros de la bibliografía no están incluidos: se citan para ampliar y no se enlazan para no prometer archivos que no existen.
    </div>`;
  }

  function refreshSourcesPage() {
    const view = $("#view");
    if (view) view.innerHTML = renderSourcesPage();
  }

  /* ----------------------------- Practice page ----------------------------- */
  function renderPracticePage() {
    const guide = DEMO.practice.guide || "../Practica/2026 - Guía de Trabajos Prácticos.pdf";
    const cards = DATA.practiceGuide.map((tp) => `<article class="tp-card ${tp.highlight ? "is-highlight" : ""}">
      <div class="tp-card__top">
        <span class="tp-card__code">${tp.code} · Cap. ${tp.chapter}</span>
        ${tp.highlight ? '<span class="badge badge--preview">Clase 08</span>' : '<span class="badge badge--soon">TP</span>'}
      </div>
      <h3>${tp.title}</h3>
      <p>${tp.focus}</p>
      <div class="tp-card__actions">
        ${tp.file ? fileAction(tp.file, tp.fileLabel || "Abrir archivo", "tp-card__link", "external") : ""}
        ${fileAction(tp.guide, "Guía", "tp-card__link", "book")}
      </div>
    </article>`).join("");

    return `<header class="page-head">
      <span class="eyebrow">Práctica</span>
      <h1>Guía de trabajos prácticos</h1>
      <p class="lead">Once trabajos para llevar la teoría a la planilla. Cada uno tiene su planilla y la guía completa de la cátedra.</p>
      <div class="page-head__meta"><span>TP3 a TP13</span><span>Planillas Excel</span><span>Guía 2026</span></div>
      <div class="mt-2">${fileAction(guide, "Abrir guía completa", "btn btn--primary", "external")}</div>
    </header>
    <div class="practice-page-grid">${cards}</div>
    ${canOpenLocalFiles() ? "" : `<div class="source-note"><strong>Archivos locales.</strong> Las planillas y la guía están en la carpeta del curso; en la versión publicada no se incluyen.</div>`}`;
  }

  /* ----------------------------- Soon / preview ----------------------------- */
  function renderSoon(classItem) {
    const status = statusOf(classItem);
    const sources = classItem.sources.map((source) => `<li>${source.citation}</li>`).join("");
    return `<section class="soon-page">
      <div class="soon-panel">
        <div class="soon-panel__icon">${icon("clock")}</div>
        <span class="badge ${status.cls}">${status.label}</span>
        <h1>${classItem.title}</h1>
        <p>${classItem.question}</p>
        <div class="soon-panel__meta">
          <span>Clase ${classItem.number}</span>
          <span>${classItem.chapterLabel}</span>
          <span>${classItem.date}</span>
          <span>${classItem.duration} min</span>
        </div>
        <div class="soon-panel__actions">
          <a class="btn btn--primary" href="#/clase/08/teoria" data-nav="#/clase/08/teoria">Ver la clase de muestra ${icon("arrowRight")}</a>
          <a class="btn btn--secondary" href="#/mapa" data-nav="#/mapa">Volver al mapa</a>
        </div>
        <div class="soon-panel__sources">
          <h3>Bibliografía principal</h3>
          <ul>${sources}</ul>
        </div>
      </div>
    </section>`;
  }

  function renderPreview(classItem) {
    const preview = classItem.preview;
    return `<section class="class-hero">
      <div>
        <span class="eyebrow">CLASE 09 · CAPÍTULO 7</span>
        <h1>${classItem.title}</h1>
        <p class="class-hero__question">${classItem.question}</p>
        <p class="lead">${preview.lead}</p>
        <div class="class-hero__meta">
          <span class="badge badge--preview">Vista previa</span>
          <span>A confirmar</span>
          <span>${classItem.sourcesCount} fuentes</span>
        </div>
      </div>
      <aside class="class-figure">
        <div class="class-figure__top">
          <span class="class-figure__num">07</span>
          <span class="class-figure__label">Capítulo<br>Punto de equilibrio</span>
        </div>
        <div class="class-figure__bars">
          <div class="mini-bars">
            <div class="mini-bars__row"><span>PE</span><i><b style="width:34%"></b></i><em>20 u</em></div>
            <div class="mini-bars__row"><span>MS</span><i><b class="is-amber" style="width:60%"></b></i><em>60%</em></div>
          </div>
        </div>
        <div class="class-figure__foot"><span>Vista previa</span><span>Sin contenido completo</span></div>
      </aside>
    </section>
    <div class="preview-panel">
      <span class="badge badge--preview">Vista previa de la clase</span>
      <h2>Qué vas a encontrar</h2>
      <p>${preview.lead}</p>
      <div class="preview-points">${preview.points.map((point) => `<div>${point}</div>`).join("")}</div>
      <div class="preview-formula">${renderFormulaText(preview.formula)}<small>${preview.formulaNote}</small></div>
      ${previewChartCard("break-even")}
      <div class="source-note">
        <strong>Esta clase se publica en la próxima etapa.</strong> La vista previa muestra el tipo de contenido y el gráfico, pero todavía no tiene teoría, práctica ni autoevaluación completas.
      </div>
      <a class="btn btn--primary" href="#/clase/08/teoria" data-nav="#/clase/08/teoria">Ver la clase de muestra ${icon("arrowRight")}</a>
    </div>`;
  }

  function previewChartCard(chartId) {
    if (chartId === "break-even") {
      return `<div class="chart-card">
        <div class="chart-card__head"><h4>Punto de equilibrio</h4><span>Ejemplo de la cátedra</span></div>
        ${CHARTS.breakEven()}
        <p class="chart-card__note">Con precio 2, costo variable 1 y costos fijos 20, el punto de equilibrio es 20 unidades. El margen de seguridad es 60%.</p>
      </div>`;
    }
    return "";
  }

  /* ----------------------------- Search ----------------------------- */
  function buildSearchIndex() {
    state.searchIndex = [];
    DATA.classes.forEach((classItem) => {
      const content = getContent(classItem.id);
      state.searchIndex.push({
        type: "Clase",
        title: `Clase ${classItem.number} · ${classItem.title}`,
        subtitle: classItem.question,
        href: `#/clase/${classItem.id}/teoria`,
        scroll: null
      });
      if (!content) return;
      const sections = content.theory ? content.theory.sections : [];
      sections.forEach((section) => {
        state.searchIndex.push({
          type: "Sección",
          title: section.title,
          subtitle: `Clase ${classItem.number} · ${section.label}`,
          href: `#/clase/${classItem.id}/teoria`,
          scroll: `s-${section.id}`
        });
      });
      (content.formulas || []).forEach((formula) => {
        state.searchIndex.push({
          type: "Fórmula",
          title: formula.name,
          subtitle: `Clase ${classItem.number} · ${formulaPlainText(formula.expression)}`,
          href: `#/clase/${classItem.id}/formulario`,
          scroll: null
        });
      });
      (content.tools || []).forEach((tool) => {
        state.searchIndex.push({
          type: "Herramienta",
          title: tool.name,
          subtitle: `Clase ${classItem.number} · ${tool.description || ""}`,
          href: `#/clase/${classItem.id}/formulario`,
          scroll: null
        });
      });
      (content.sources || []).forEach((source) => {
        state.searchIndex.push({
          type: "Fuente",
          title: source.citation,
          subtitle: `Clase ${classItem.number} · ${classItem.title}`,
          href: `#/clase/${classItem.id}/fuentes`,
          scroll: null
        });
      });
    });
  }

  function openSearch() {
    closeMenu();
    const overlay = $("#searchOverlay");
    overlay.hidden = false;
    syncBodyLock();
    const input = $("#searchInput");
    input.value = "";
    renderSearchResults("");
    window.setTimeout(() => input.focus(), 0);
  }

  function closeSearch() {
    const overlay = $("#searchOverlay");
    overlay.hidden = true;
    syncBodyLock();
  }

  function renderSearchResults(query) {
    const normalized = normalize(query.trim());
    const typeRank = { "Sección": 0, "Fórmula": 1, "Herramienta": 2, "Fuente": 3, "Clase": 4 };
    let results = state.searchIndex;

    if (normalized) {
      results = results.filter((item) => matchesQuery(`${item.title} ${item.subtitle}`, normalized));
    } else {
      results = state.searchIndex.filter((item) => item.type === "Sección" || item.type === "Fórmula" || item.type === "Herramienta");
    }

    results = results.slice().sort((a, b) => (typeRank[a.type] ?? 9) - (typeRank[b.type] ?? 9));
    if (!normalized) results = results.slice(0, 8);

    const groups = {};
    results.forEach((item) => {
      if (!groups[item.type]) groups[item.type] = [];
      groups[item.type].push(item);
    });

    let html = "";
    Object.entries(groups).forEach(([type, items]) => {
      html += `<div class="search-group"><div class="search-group__label">${type}</div>${items.map((item) => {
        const index = results.indexOf(item);
        return `<button class="search-result" type="button" data-search-href="${item.href}" data-search-scroll="${item.scroll || ""}" data-search-index="${index}">
          <span><strong>${item.title}</strong><span>${item.subtitle}</span></span>
          <em>${type}</em>
        </button>`;
      }).join("")}</div>`;
    });

    if (!results.length) {
      html = `<div class="search-empty">No encontramos resultados. Probá con “RAT”, “RPN”, “palanca” o “RENDA”.</div>`;
    }

    $("#searchResults").innerHTML = html;
    state.searchResults = results;
    state.searchActive = results.length ? 0 : -1;
    updateSearchActive();
  }

  function moveSearch(direction) {
    if (!state.searchResults.length) return;
    state.searchActive = (state.searchActive + direction + state.searchResults.length) % state.searchResults.length;
    updateSearchActive();
  }

  function updateSearchActive() {
    $$(".search-result").forEach((result) => {
      const active = Number(result.dataset.searchIndex) === state.searchActive;
      result.classList.toggle("is-active", active);
      if (active) result.scrollIntoView({ block: "nearest" });
    });
  }

  function activateSearchResult() {
    const item = state.searchResults[state.searchActive];
    if (!item) return;
    closeSearch();
    go(item.href, item.scroll);
  }

  function syncBodyLock() {
    const searchOpen = !$("#searchOverlay").hidden;
    document.body.classList.toggle("is-locked", state.sidebarOpen || searchOpen);
  }

  /* ----------------------------- Menu / focus ----------------------------- */
  function openMenu() {
    state.sidebarOpen = true;
    const sidebar = $("#sidebar");
    const scrim = $("#sidebarScrim");
    const button = $(".menu-btn");
    if (sidebar) sidebar.classList.add("is-open");
    if (scrim) scrim.classList.add("is-open");
    if (button) button.setAttribute("aria-expanded", "true");
    syncBodyLock();
  }

  function closeMenu() {
    state.sidebarOpen = false;
    const sidebar = $("#sidebar");
    const scrim = $("#sidebarScrim");
    const button = $(".menu-btn");
    if (sidebar) sidebar.classList.remove("is-open");
    if (scrim) scrim.classList.remove("is-open");
    if (button) button.setAttribute("aria-expanded", "false");
    syncBodyLock();
  }

  function toggleFocus() {
    state.focus = !state.focus;
    document.body.classList.toggle("focus-mode", state.focus);
    if (state.focus) {
      closeMenu();
      closeSearch();
    }
    showToast(state.focus ? "Modo concentración activado" : "Modo concentración desactivado");
  }

  function togglePart(partId) {
    const index = state.collapsedParts.indexOf(partId);
    if (index >= 0) state.collapsedParts.splice(index, 1);
    else state.collapsedParts.push(partId);
    const part = document.querySelector(`.side-part[data-part="${partId}"]`);
    const button = part ? part.querySelector(".side-part__head") : null;
    if (part) part.classList.toggle("is-collapsed");
    if (button) button.setAttribute("aria-expanded", String(!part.classList.contains("is-collapsed")));
  }

  /* ----------------------------- Progress ----------------------------- */
  function toggleSection(key) {
    state.progress[key] = !state.progress[key];
    saveProgress();
    updateProgressDOM();
    showToast(state.progress[key] ? "Sección marcada como estudiada." : "Sección marcada como pendiente.");
  }

  function updateProgressDOM() {
    const route = parseRoute();
    const activeContent = route.name === "clase" ? getContent(route.classId) : null;
    const activeProgress = activeContent ? classProgress(activeContent) : null;
    const courseProg = courseProgress();
    const featuredContent = getContent(FEATURED_ID);
    const featuredProgress = featuredContent ? classProgress(featuredContent) : null;
    const sideProgress = activeProgress || courseProg;

    const sideBar = $(".sidebar__progress .progress-bar > span");
    if (sideBar) sideBar.style.width = `${sideProgress.pct}%`;
    const sideStrong = $(".sidebar__progress .progress-label strong");
    if (sideStrong) {
      sideStrong.textContent = activeContent
        ? `Clase ${CLASS_MAP.get(activeContent.id)?.number || activeContent.id} de 11`
        : `${courseProg.done} de ${courseProg.total} clases`;
    }
    const sideMeta = $(".sidebar__progress .progress-meta");
    if (sideMeta) {
      sideMeta.textContent = activeContent
        ? `${activeProgress.done} de ${activeProgress.total} secciones de esta clase`
        : `${courseProg.done} de ${courseProg.total} clases completas`;
    }

    if (featuredProgress) {
      const heroRing = $(".hero-feature__progress .progress-ring");
      if (heroRing) heroRing.outerHTML = CHARTS.progressRing(featuredProgress.pct, 64, 5);
      const heroText = $(".hero-feature__progress-text");
      if (heroText) {
        heroText.innerHTML = `<strong>${featuredProgress.done} de ${featuredProgress.total} secciones</strong><span>${featuredProgress.done === 0 ? "Todavía no empezaste" : featuredProgress.pct === 100 ? "Clase completa" : "En curso"}</span>`;
      }
    }

    if (activeProgress) {
      const railRing = $(".rail-progress .progress-ring");
      if (railRing) railRing.outerHTML = CHARTS.progressRing(activeProgress.pct, 54, 4);
      const railText = $(".rail-progress__text");
      if (railText) {
        railText.innerHTML = `<strong>${activeProgress.done} de ${activeProgress.total}</strong><span>${activeProgress.done === 0 ? "Sin empezar" : activeProgress.done === activeProgress.total ? "Clase completa" : "En curso"}</span>`;
      }
      const railCount = $(".rail-count");
      if (railCount) railCount.textContent = `${activeProgress.done}/${activeProgress.total}`;
      const classCount = $(".class-progress-count");
      if (classCount) classCount.textContent = `${activeProgress.done}/${activeProgress.total} secciones`;
    }

    $$("[data-progress]").forEach((button) => {
      const key = button.dataset.progress;
      const done = isSectionDone(key);
      if (button.classList.contains("rail-item__check")) {
        button.innerHTML = done ? icon("check") : "";
        button.setAttribute("aria-label", done ? "Marcar como no estudiada" : "Marcar como estudiada");
        const item = button.closest(".rail-item");
        if (item) item.classList.toggle("is-done", done);
      } else {
        button.classList.toggle("is-done", done);
        button.textContent = done ? "Estudiada ✓" : "Marcar como estudiada";
      }
    });
  }

  /* ----------------------------- Toast / dialog ----------------------------- */
  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2800);
  }

  function openMockupDialog() {
    const dialog = $("#mockupDialog");
    if (dialog && typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      showToast("Versión de estudio AEFE.");
    }
  }

  function closeMockupDialog() {
    const dialog = $("#mockupDialog");
    if (dialog && dialog.open) dialog.close();
  }

  /* ----------------------------- Scroll top ----------------------------- */
  function updateScrollTop() {
    const button = $("#scrollTop");
    if (!button) return;
    button.classList.toggle("is-visible", window.scrollY > 600);
  }

  function updateSearchShortcutHint() {
    const hint = $(".search-trigger kbd");
    if (!hint) return;
    const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
    hint.textContent = isMac ? "⌘ K" : "Ctrl K";
  }

  /* ----------------------------- Events ----------------------------- */
  function handleAction(element) {
    const action = element.dataset.action;
    if (action === "theme") toggleTheme();
    else if (action === "menu") openMenu();
    else if (action === "close-menu") closeMenu();
    else if (action === "search") openSearch();
    else if (action === "focus") toggleFocus();
    else if (action === "mockup") openMockupDialog();
    else if (action === "close-dialog") closeMockupDialog();
    else if (action === "toast") showToast(element.dataset.message || "Disponible en la versión final.");
    else if (action === "scroll-top") window.scrollTo({ top: 0, behavior: "smooth" });
    else if (action === "toggle-part") togglePart(element.dataset.part);
    else if (action === "account") {
      const menu = $("#accountMenu");
      if (menu) {
        const willOpen = menu.hidden;
        menu.hidden = !willOpen;
        const button = $("#accountBtn");
        if (button) button.setAttribute("aria-expanded", String(willOpen));
      }
    } else if (action === "signout") {
      if (window.confirm("¿Cerrar sesión en este dispositivo?")) {
        if (window.fukuro && typeof window.fukuro.signOut === "function") window.fukuro.signOut();
      }
    } else if (action === "quiz-reset") {
      const content = getActiveContent();
      if (content) resetQuiz(content);
    } else if (action === "save-open") {
      const content = getActiveContent();
      if (content) saveOpenAnswer(content, Number(element.dataset.openIndex));
    }
    else if (action === "print") window.print();
  }

  document.addEventListener("click", (event) => {
    const accountMenu = $("#accountMenu");
    if (accountMenu && !accountMenu.hidden && !event.target.closest(".account-wrap")) {
      accountMenu.hidden = true;
      const accountButton = $("#accountBtn");
      if (accountButton) accountButton.setAttribute("aria-expanded", "false");
    }

    const nav = event.target.closest("[data-nav]");
    if (nav) {
      event.preventDefault();
      go(nav.dataset.nav, nav.dataset.scroll || null);
      return;
    }

    const action = event.target.closest("[data-action]");
    if (action) {
      event.preventDefault();
      handleAction(action);
      return;
    }

    const progress = event.target.closest("[data-progress]");
    if (progress) {
      event.preventDefault();
      toggleSection(progress.dataset.progress);
      return;
    }

    const quizOption = event.target.closest("[data-quiz-option]");
    if (quizOption) {
      event.preventDefault();
      const content = getActiveContent();
      if (content) answerQuiz(content, Number(quizOption.dataset.quizQuestion), Number(quizOption.dataset.quizOption));
      return;
    }

    const flashcard = event.target.closest("[data-flashcard]");
    if (flashcard) {
      event.preventDefault();
      const content = getActiveContent();
      if (content) toggleFlashcard(content, Number(flashcard.dataset.flashcard));
      return;
    }

    const flashcardMark = event.target.closest("[data-fc-mark]");
    if (flashcardMark) {
      event.preventDefault();
      const content = getActiveContent();
      if (content) markFlashcard(content, Number(flashcardMark.dataset.fcIndex), flashcardMark.dataset.fcMark);
      return;
    }

    const preset = event.target.closest("[data-preset]");
    if (preset) {
      event.preventDefault();
      applyLabPreset(preset.dataset.preset);
      return;
    }

    const filter = event.target.closest("[data-source-filter]");
    if (filter) {
      event.preventDefault();
      state.sourceFilter = filter.dataset.sourceFilter;
      refreshSourcesPage();
      return;
    }

    const searchResult = event.target.closest("[data-search-href]");
    if (searchResult) {
      event.preventDefault();
      closeSearch();
      go(searchResult.dataset.searchHref, searchResult.dataset.searchScroll || null);
      return;
    }
  });

  document.addEventListener("input", (event) => {
    if (event.target.matches("[data-lab]")) updateLab();
  });

  document.addEventListener("keydown", (event) => {
    const isSearchShortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
    if (isSearchShortcut) {
      event.preventDefault();
      if ($("#searchOverlay").hidden) openSearch();
      else closeSearch();
      return;
    }

    if (event.key === "Escape") {
      if (!$("#searchOverlay").hidden) {
        closeSearch();
        return;
      }
      if (state.focus) {
        toggleFocus();
        return;
      }
      if (state.sidebarOpen) closeMenu();
    }

    if (!$("#searchOverlay").hidden) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        moveSearch(1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        moveSearch(-1);
      } else if (event.key === "Enter") {
        event.preventDefault();
        activateSearchResult();
      }
    }
  });

  $("#searchInput").addEventListener("input", (event) => {
    renderSearchResults(event.target.value);
  });

  $("#searchOverlay").addEventListener("click", (event) => {
    if (event.target.id === "searchOverlay") closeSearch();
  });

  $("#mockupDialog").addEventListener("click", (event) => {
    if (event.target.id === "mockupDialog") closeMockupDialog();
  });

  window.addEventListener("hashchange", () => {
    render();
    scrollPending();
  });

  window.addEventListener("scroll", updateScrollTop, { passive: true });

  /* ----------------------------- Boot ----------------------------- */
  function boot() {
    state.theme = document.documentElement.dataset.theme || "light";
    buildSearchIndex();
    if (!window.location.hash) {
      window.history.replaceState(null, "", "#/inicio");
    }
    render();
    scrollPending();
    hydrateRemoteState();
  }

  boot();
})();
