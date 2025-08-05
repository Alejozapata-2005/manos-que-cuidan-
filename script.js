// Simulación de la base de datos
let data = {
    solicitudes: [
        { id: 1, usuario: "Ana García", servicio: "Cuidado de adulto mayor", fecha: "2025-08-10T09:00", estado: "pendiente", descripcion: "Necesita ayuda con la movilidad y alimentación." },
        { id: 2, usuario: "Juan Pérez", servicio: "Asistencia post-operatoria", fecha: "2025-08-12T14:30", estado: "asignado", asistenteId: 101, descripcion: "Revisión de heridas y administración de medicación." },
        { id: 3, usuario: "Laura Gómez", servicio: "Apoyo en el hogar", fecha: "2025-08-15T11:00", estado: "completado", asistenteId: 102, descripcion: "Limpieza profunda de la casa y jardinería." }
    ],
    asistentes: [
        { id: 101, nombre: "María López", estado: "verificado", especialidad: "Cuidado de adultos" },
        { id: 102, nombre: "Carlos Ruiz", estado: "verificado", especialidad: "Limpieza y hogar" },
        { id: 103, nombre: "Sofía Vargas", estado: "pendiente", especialidad: "Cuidado de niños" }
    ]
};

// Referencias a elementos del DOM
const homeSection = document.getElementById('home-section');
const adminSection = document.getElementById('admin-section');
const navLinks = document.querySelectorAll('nav ul li a');
const tabButtons = document.querySelectorAll('.tab-button');
const tabPanels = document.querySelectorAll('.tab-panel');

// Elementos del dashboard
const pendingRequestsSpan = document.getElementById('pending-requests');
const pendingAssistantsSpan = document.getElementById('pending-assistants');
const totalAssistantsSpan = document.getElementById('total-assistants');

// Elementos del panel de solicitudes
const solicitudesList = document.getElementById('solicitudes-list');
const filtroSolicitudSelect = document.getElementById('filtro-solicitud');

// Elementos del panel de asistentes
const asistentesList = document.getElementById('asistentes-list');
const filtroAsistenteSelect = document.getElementById('filtro-asistente');

// --- Funciones de renderizado ---

function renderHomeStats() {
    const pendingRequests = data.solicitudes.filter(s => s.estado === 'pendiente').length;
    const pendingAssistants = data.asistentes.filter(a => a.estado === 'pendiente').length;
    
    pendingRequestsSpan.textContent = pendingRequests;
    pendingAssistantsSpan.textContent = pendingAssistants;
    totalAssistantsSpan.textContent = data.asistentes.length;
}

function renderSolicitudes() {
    const filtro = filtroSolicitudSelect.value;
    let solicitudesFiltradas = data.solicitudes;
    
    if (filtro !== 'all') {
        solicitudesFiltradas = data.solicitudes.filter(s => s.estado === filtro);
    }
    
    solicitudesList.innerHTML = '';
    if (solicitudesFiltradas.length > 0) {
        solicitudesFiltradas.forEach(s => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <h4>${s.servicio}</h4>
                <p><strong>Usuario:</strong> ${s.usuario}</p>
                <p><strong>Fecha:</strong> ${new Date(s.fecha).toLocaleString()}</p>
                <p><strong>Estado:</strong> <span class="tag status-${s.estado}">${s.estado}</span></p>
                <div class="card-actions">
                    ${s.estado === 'pendiente' ? `<button onclick="asignarSolicitud(${s.id})">Asignar</button>` : ''}
                </div>
            `;
            solicitudesList.appendChild(card);
        });
    } else {
        solicitudesList.innerHTML = `<p>No hay solicitudes ${filtro !== 'all' ? 'con el estado ' + filtro : ''}.</p>`;
    }
}

function renderAsistentes() {
    const filtro = filtroAsistenteSelect.value;
    let asistentesFiltrados = data.asistentes;
    
    if (filtro !== 'all') {
        asistentesFiltrados = data.asistentes.filter(a => a.estado === filtro);
    }

    asistentesList.innerHTML = '';
    if (asistentesFiltrados.length > 0) {
        asistentesFiltrados.forEach(a => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <h4>${a.nombre}</h4>
                <p><strong>Especialidad:</strong> ${a.especialidad}</p>
                <p><strong>Estado:</strong> <span class="tag status-${a.estado}">${a.estado}</span></p>
                <div class="card-actions">
                    ${a.estado === 'pendiente' ? `<button onclick="verificarAsistente(${a.id})">Verificar</button>` : ''}
                </div>
            `;
            asistentesList.appendChild(card);
        });
    } else {
        asistentesList.innerHTML = `<p>No hay asistentes ${filtro !== 'all' ? 'con el estado ' + filtro : ''}.</p>`;
    }
}

// --- Funciones de acción ---

function asignarSolicitud(id) {
    alert(`Asignando asistente para la solicitud #${id}. (Lógica de asignación aquí)`);
    // En un sistema real, aquí se abriría un modal para elegir al asistente
}

function verificarAsistente(id) {
    const asistente = data.asistentes.find(a => a.id === id);
    if (asistente) {
        asistente.estado = 'verificado';
        alert(`Asistente ${asistente.nombre} ha sido verificado.`);
        renderHomeStats();
        renderAsistentes();
    }
}

// --- Gestión de la interfaz ---

function showSection(sectionId) {
    document.querySelectorAll('section').forEach(sec => sec.classList.add('hidden'));
    document.getElementById(sectionId).classList.remove('hidden');
}

function setActiveLink(linkId) {
    navLinks.forEach(link => link.classList.remove('active-link'));
    document.getElementById(linkId).classList.add('active-link');
}

function showTabPanel(panelId) {
    tabPanels.forEach(panel => panel.classList.add('hidden'));
    document.getElementById(panelId).classList.remove('hidden');
}

function setActiveTab(buttonId) {
    tabButtons.forEach(btn => btn.classList.remove('active'));
    document.getElementById(buttonId).classList.add('active');
}

// --- Event Listeners ---

document.getElementById('nav-home').addEventListener('click', (e) => {
    e.preventDefault();
    showSection('home-section');
    setActiveLink('nav-home');
    renderHomeStats();
});

document.getElementById('nav-admin').addEventListener('click', (e) => {
    e.preventDefault();
    showSection('admin-section');
    setActiveLink('nav-admin');
    renderSolicitudes();
});

document.getElementById('tab-solicitudes').addEventListener('click', () => {
    showTabPanel('solicitudes-panel');
    setActiveTab('tab-solicitudes');
    renderSolicitudes();
});

document.getElementById('tab-asistentes').addEventListener('click', () => {
    showTabPanel('asistentes-panel');
    setActiveTab('tab-asistentes');
    renderAsistentes();
});

filtroSolicitudSelect.addEventListener('change', renderSolicitudes);
filtroAsistenteSelect.addEventListener('change', renderAsistentes);

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', () => {
    renderHomeStats();
    renderSolicitudes();
});