// =====================================================
// ESTILIC - Shared Components & Mock Data
// Club Deportivo Estilic - Cinca Medio
// =====================================================

// ---- MOCK DATA ----
const MOCK_NOTICIAS = [
  {
    id: 1,
    titulo: "II Torneo de Ajedrez Comarca del Cinca Medio",
    extracto: "El próximo mes de febrero arranca la segunda edición de nuestro torneo escolar de ajedrez con etapas en Estiche, Albalate de Cinca y Monzón.",
    fecha: "28 de abril de 2026",
    autor: "Secretaría Estilic",
    area: "Ajedrez",
    areaSlug: "ajedrez",
    img: "img/ajedrez-2.jpg",
    destacada: true
  },
  {
    id: 2,
    titulo: "Andada Popular «Pasos Solidarios» — Una mañana de montaña y comunidad",
    extracto: "Gran éxito de participación en la primera andada popular del club con salidas desde Santalecina, Estiche y Pomar. ¡Nos juntamos a con longaniza!",
    fecha: "15 de marzo de 2026",
    autor: "Área de Montaña",
    area: "Montaña",
    areaSlug: "montana",
    img: "img/andada.jpg",
    destacada: true
  },
  {
    id: 3,
    titulo: "El pueblo de Estiche desde las tierras del Cinca",
    extracto: "Descubre los rincones más bellos del territorio que da nombre a nuestro club. Rutas, miradores y patrimonio natural en el corazón del Cinca Medio.",
    fecha: "2 de marzo de 2026",
    autor: "Redacción",
    area: "Estiche",
    areaSlug: "estiche",
    img: "img/ESTICHE-vistas.jpg",
    destacada: false
  },
  {
    id: 4,
    titulo: "Nueva temporada de escalada: rutas para todos los niveles",
    extracto: "Este otoño abrimos la inscripción para los grupos de escalada. Cursos para principiantes, perfeccionamiento y salidas en roca para federados.",
    fecha: "18 de febrero de 2026",
    autor: "Área de Escalada",
    area: "Escalada",
    areaSlug: "escalada",
    img: null,
    destacada: false
  },
  {
    id: 5,
    titulo: "Petanca primavera: liga local y torneo comarcal",
    extracto: "Arranca la liga local de petanca con doce equipos inscritos. Consulta el calendario y los resultados de la primera jornada.",
    fecha: "10 de febrero de 2026",
    autor: "Área de Petanca",
    area: "Petanca",
    areaSlug: "petanca",
    img: null,
    destacada: false
  },
  {
    id: 6,
    titulo: "Salida en bici por el Somontano — Ruta Otoño 2025",
    extracto: "Recordamos la gran ruta ciclista que realizamos este otoño por los caminos del Somontano. Galería de fotos y próximas salidas programadas.",
    fecha: "5 de enero de 2026",
    autor: "Área de Bicis",
    area: "Bicis",
    areaSlug: "bicis",
    img: null,
    destacada: false
  }
];

const MOCK_AREAS = [
  { slug: "estiche",  nombre: "Estiche",    color: "#5b7fa6", icono: "🏛️", descripcion: "El pueblo que da nombre a nuestro club y su historia." },
  { slug: "escalada", nombre: "Escalada",   color: "#7b5e3a", icono: "🧗", descripcion: "Cursos, salidas en roca y competiciones de escalada." },
  { slug: "petanca",  nombre: "Petanca",    color: "#2e7d32", icono: "🎯", descripcion: "Liga local, torneos comarcales y partidas amistosas." },
  { slug: "ajedrez",  nombre: "Ajedrez",    color: "#1a1a2e", icono: "♟️", descripcion: "Torneos escolares y campeonatos comarcales." },
  { slug: "montana",  nombre: "Montaña",    color: "#5d7a5d", icono: "⛰️", descripcion: "Andadas, senderismo y rutas por el Pirineo." },
  { slug: "bicis",    nombre: "Bicis",      color: "#c0621b", icono: "🚵", descripcion: "Salidas ciclistas por el Cinca Medio y Somontano." }
];

const MOCK_ARTICULO = {
  id: 1,
  titulo: "II Torneo de Ajedrez Comarca del Cinca Medio",
  fecha: "28 de abril de 2026",
  autor: "Secretaría Estilic",
  area: "Ajedrez",
  areaSlug: "ajedrez",
  img: "img/ajedrez-2.jpg",
  contenido: [
    { tipo: "p", texto: "El Club Deportivo Estilic - Cinca Medio anuncia con orgullo la segunda edición del Torneo Escolar de Ajedrez de la Comarca del Cinca Medio, una iniciativa que reúne a jóvenes ajedrecistas de toda la comarca en un ambiente festivo y competitivo." },
    { tipo: "h2", texto: "Fechas y sedes" },
    { tipo: "p", texto: "El torneo constará de tres etapas distribuidas a lo largo del año, en distintos municipios de la comarca:" },
    { tipo: "lista", items: ["15 de febrero — Estiche", "22 de marzo — Albalate de Cinca", "25 de abril — Monzón"] },
    { tipo: "h2", texto: "Categorías y participantes" },
    { tipo: "p", texto: "Podrán participar todos los estudiantes de educación primaria y secundaria inscritos en centros de la comarca. Las categorías están divididas por edades: benjamín, alevín, infantil y cadete. Cada participante acumulará puntos a lo largo de las tres etapas para la clasificación final." },
    { tipo: "blockquote", texto: "El ajedrez enseña a los jóvenes a pensar, planificar y tomar decisiones. Es una herramienta educativa extraordinaria. — Comisión deportiva del club" },
    { tipo: "h2", texto: "Colaboradores" },
    { tipo: "p", texto: "El torneo cuenta con la colaboración de La Caixa, el Ayuntamiento de San Miguel de Cinca, el Ayuntamiento de Albalate de Cinca, el Ayuntamiento de Monzón, el Club Ajedrez Monzón y la Comarca del Cinca Medio. Gracias a todos ellos por hacer posible este evento." },
    { tipo: "p", texto: "La inscripción es gratuita y puede realizarse a través del correo electrónico del club o en el propio centro escolar. ¡Animamos a todos los estudiantes a participar!" }
  ]
};

// ---- DESIGN TOKENS ----
const COLORS = {
  verde: "#2e7d32",
  verdeLight: "#4caf50",
  verdeDark: "#1b5e20",
  tierra: "#8B5E3C",
  tierraLight: "#a67c5b",
  dark: "#1a1a1a",
  darkMid: "#2d2d2d",
  midGray: "#6b6b6b",
  lightGray: "#f4f4f2",
  border: "#e0e0e0",
  white: "#ffffff",
  blue: "#3a6fc4"
};

// ---- SHARED HTML GENERATORS ----

function getNavHTML(activeSlug = "") {
  const areas = MOCK_AREAS;
  return `
  <nav class="es-nav" id="esNav">
    <div class="es-nav__inner">
      <a href="index.html" class="es-nav__logo">
        <img src="img/logo_Estilic-2.jpg" alt="Club Estilic Cinca Medio" class="es-nav__logo-img">
      </a>
      <button class="es-nav__burger" id="navBurger" aria-label="Menú">
        <span></span><span></span><span></span>
      </button>
      <ul class="es-nav__links" id="navLinks">
        <li><a href="index.html" class="${activeSlug==='home'?'active':''}">Inicio</a></li>
        <li class="has-dropdown">
          <a href="#" class="${activeSlug==='areas'?'active':''}">Áreas ▾</a>
          <ul class="dropdown">
            ${areas.map(a=>`<li><a href="area.html?area=${a.slug}">${a.icono} ${a.nombre}</a></li>`).join('')}
          </ul>
        </li>
        <li><a href="noticias.html" class="${activeSlug==='noticias'?'active':''}">Noticias</a></li>
        <li><a href="index.html#quienes-somos" class="${activeSlug==='quienes'?'active':''}">Quiénes somos</a></li>
        <li><a href="index.html#contacto" class="${activeSlug==='contacto'?'active':''}">Contacto</a></li>
      </ul>
    </div>
  </nav>`;
}

function getFooterHTML() {
  return `
  <footer class="es-footer">
    <div class="es-footer__inner">
      <div class="es-footer__brand">
        <img src="img/logo_Estilic-2.jpg" alt="Club Estilic" class="es-footer__logo">
        <p>Club Deportivo Estilic<br>Cinca Medio, Huesca</p>
      </div>
      <div class="es-footer__links">
        <h4>Navegación</h4>
        <ul>
          <li><a href="index.html">Inicio</a></li>
          <li><a href="noticias.html">Noticias</a></li>
          <li><a href="index.html#quienes-somos">Quiénes somos</a></li>
          <li><a href="index.html#contacto">Contacto</a></li>
        </ul>
      </div>
      <div class="es-footer__contact">
        <h4>Contacto</h4>
        <p>Estiche, San Miguel de Cinca<br>Huesca, Aragón</p>
        <p><a href="mailto:club@estilic.es">club@estilic.es</a></p>
        <div class="es-footer__social">
          <a href="#" aria-label="Facebook">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
          </a>
          <a href="#" aria-label="Instagram">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
          </a>
        </div>
      </div>
    </div>
    <div class="es-footer__bottom">
      <p>© 2026 Club Deportivo Estilic - Cinca Medio · <a href="#">Aviso legal</a> · <a href="#">Privacidad</a></p>
    </div>
  </footer>`;
}

function initNav() {
  const burger = document.getElementById('navBurger');
  const links = document.getElementById('navLinks');
  if (burger && links) {
    burger.addEventListener('click', () => {
      links.classList.toggle('open');
      burger.classList.toggle('active');
    });
  }
  // Sticky shadow
  const nav = document.getElementById('esNav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 10);
    });
  }
}

// Export to window
window.MOCK_NOTICIAS = MOCK_NOTICIAS;
window.MOCK_AREAS = MOCK_AREAS;
window.MOCK_ARTICULO = MOCK_ARTICULO;
window.COLORS = COLORS;
window.getNavHTML = getNavHTML;
window.getFooterHTML = getFooterHTML;
window.initNav = initNav;
