// Estado actual para Segmento 3 (Grupo u Organización)
let actividadGrupoActual = {
  nombre: "Ruta Murales de Barranco",
  precioTotal: 450,
  capacidadMax: 25,
  lugar: "Sede Barranco - Punto de encuentro Plaza"
};

// 1. Navegación entre los 3 segmentos unidos
function cambiarSegmento(segmento) {
  document.querySelectorAll(".segment-view").forEach(sec => sec.classList.remove("active"));
  document.querySelectorAll(".seg-btn").forEach(btn => btn.classList.remove("active"));

  document.getElementById(`seg-${segmento}`).classList.add("active");
  document.querySelector(`.seg-btn[data-seg="${segmento}"]`).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function irAHistorial() {
  cambiarSegmento("participante");
  setTimeout(() => {
    document.getElementById("historial").scrollIntoView({ behavior: "smooth" });
  }, 100);
}

// 2. Filtros del Segmento 1 (Persona Participante)
function filtrarActividades() {
  const texto = document.getElementById("busqueda-texto").value.toLowerCase();
  const sede = document.getElementById("filtro-sede").value;
  const cat = document.getElementById("filtro-categoria").value;

  const tarjetas = document.querySelectorAll("#lista-actividades .card");
  tarjetas.forEach(card => {
    const cardTexto = card.getAttribute("data-texto");
    const cardSede = card.getAttribute("data-sede");
    const cardCat = card.getAttribute("data-cat");

    const coincideTexto = cardTexto.includes(texto);
    const coincideSede = sede === "todas" || cardSede === sede;
    const coincideCat = cat === "todas" || cardCat === cat;

    card.style.display = (coincideTexto && coincideSede && coincideCat) ? "flex" : "none";
  });
}

function inscribirActividad(nombre) {
  alert(`¡Inscripción confirmada en "${nombre}"! Se ha guardado la ruta de acceso en tu perfil.`);
}

// 3. Gestión de Salones y Accesibilidad del Segmento 2 (Admin. Sede)
function filtrarSalones(nombreSalon, boton) {
  document.querySelectorAll("#seg-admin .pill-btn").forEach(b => b.classList.remove("active"));
  boton.classList.add("active");

  document.querySelectorAll(".salon-card").forEach(card => {
    if (nombreSalon === "todos" || card.getAttribute("data-nombre") === nombreSalon) {
      card.style.display = "flex";
    } else {
      card.style.display = "none";
    }
  });
}

function buscarSalonTexto() {
  const q = document.getElementById("buscar-salon").value.toLowerCase();
  document.querySelectorAll(".salon-card").forEach(card => {
    const info = card.getAttribute("data-info");
    card.style.display = info.includes(q) ? "flex" : "none";
  });
}

function cambiarAccesibilidad(idSalon, nivel) {
  const estadoEl = document.getElementById(`estado-acc-${idSalon}`);
  estadoEl.className = "acc-status";

  if (nivel === "full") {
    estadoEl.classList.add("status-full");
    estadoEl.textContent = "♿ Totalmente Accesible (Rampa + Baño adaptado + Señalética Braille)";
  } else if (nivel === "partial") {
    estadoEl.classList.add("status-partial");
    estadoEl.textContent = "⚠️ Accesibilidad Parcial (Acceso asistido / plataforma)";
  } else {
    estadoEl.classList.add("status-maint");
    estadoEl.textContent = "🚧 En Mantenimiento de Acceso (Temporalmente no apto silla de ruedas)";
  }
}

// 4. Cálculo Per Cápita y Capacidad del Segmento 3 (Grupo / Organización)
function seleccionarActividadGrupo(nombre, precio, capMax, lugar, boton) {
  document.querySelectorAll("#seg-grupo .pill-btn").forEach(b => b.classList.remove("active"));
  boton.classList.add("active");

  actividadGrupoActual = { nombre, precioTotal: precio, capacidadMax: capMax, lugar };

  document.getElementById("grupo-act-titulo").textContent = nombre;
  document.getElementById("grupo-act-lugar").textContent = `📍 ${lugar}`;
  document.getElementById("precio-total-texto").textContent = `S/ ${precio.toFixed(2)}`;

  calcularPerCapita();
}

function calcularPerCapita() {
  const input = document.getElementById("num-participantes");
  let participantes = parseInt(input.value, 10);
  if (isNaN(participantes) || participantes < 1) participantes = 1;

  const perCapita = actividadGrupoActual.precioTotal / participantes;
  document.getElementById("cant-part-texto").textContent = `${participantes} personas`;
  document.getElementById("monto-per-capita").textContent = `S/ ${perCapita.toFixed(2)}`;

  const alerta = document.getElementById("mensaje-capacidad");
  const libres = actividadGrupoActual.capacidadMax - participantes;

  if (participantes <= actividadGrupoActual.capacidadMax) {
    alerta.className = "cap-alert cap-ok";
    alerta.textContent = `✔ ¡Sí se puede con ${participantes} participantes! Capacidad máxima: ${actividadGrupoActual.capacidadMax} personas (quedan ${libres} cupos).`;
  } else {
    alerta.className = "cap-alert cap-error";
    alerta.textContent = `✕ Excede la capacidad máxima de ${actividadGrupoActual.capacidadMax} personas. Reduce el grupo o divide en dos turnos.`;
  }
}

function compartirInvitacion() {
  const participantes = document.getElementById("num-participantes").value;
  const monto = document.getElementById("monto-per-capita").textContent;
  const enlace = `https://culturaamano.pe/invitacion?act=${encodeURIComponent(actividadGrupoActual.nombre)}&cuota=${encodeURIComponent(monto)}`;

  if (navigator.clipboard) {
    navigator.clipboard.writeText(enlace).catch(() => {});
  }

  const feedback = document.getElementById("share-feedback");
  feedback.textContent = `✅ Enlace copiado para enviar a los ${participantes} integrantes (${monto} c/u): ${enlace}`;
}

// 5. Modales (Video, Ayuda/Reglas, Ingreso)
function abrirVideo(titulo) {
  document.getElementById("video-titulo").textContent = titulo;
  abrirModal("modal-video");
}

function abrirModal(id) {
  document.getElementById(id).classList.add("open");
}

function cerrarModal(id) {
  document.getElementById(id).classList.remove("open");
}

function simularIngreso(e) {
  e.preventDefault();
  cerrarModal("modal-ingreso");
  alert("¡Bienvenido/a a Cultura a Mano! Tu historial y sedes frecuentes ya están sincronizados.");
}