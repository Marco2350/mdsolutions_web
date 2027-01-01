// Generador de páginas de MD Solutions (opcional, sin dependencias).
// Uso:  node tools/build.mjs
// Escribe las 5 páginas en español (raíz) y sus versiones en inglés (en/).
// Los textos en inglés están en tools/en.mjs.
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { translate } from './en.mjs';

const out = join(dirname(fileURLToPath(import.meta.url)), '..');

const P = {
  code: '<path d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"/>',
  server: '<path d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 003 3h7.5a3 3 0 003-3m-13.5 0V9a3 3 0 013-3h7.5a3 3 0 013 3v5.25m-4.5-8.25h.008v.008H15V6zm-7.5 0h.008v.008H7.5V6z"/>',
  cam: '<path d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z"/>',
  tool: '<path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 5-7"/>',
  arrow: '<path d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"/>',
  bolt: '<path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
  scale: '<path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="9"/>',
  users: '<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
  pulse: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  lock: '<rect x="2" y="9" width="20" height="12" rx="2"/><path d="M7 9V6a5 5 0 0110 0v3"/><circle cx="12" cy="15" r="2"/>',
  cart: '<path d="M3 3h2l2.4 12.2a2 2 0 002 1.8h8.9a2 2 0 002-1.6L22 7H6"/><circle cx="10" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/>',
  cloud: '<path d="M17.5 19a4.5 4.5 0 100-9h-1.1A7 7 0 104 14.9"/><path d="M12 12v9m0-9l-3 3m3-3l3 3"/>',
  star: '<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0012 3z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  eye: '<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',
  heart: '<path d="M20.8 5.6a5.5 5.5 0 00-7.8 0L12 6.7l-1-1.1a5.5 5.5 0 00-7.8 7.8l1 1.1L12 22l7.8-7.5 1-1.1a5.5 5.5 0 000-7.8z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 6L2 7"/>',
  phone: '<path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z"/>',
  pin: '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>',
  check: '<path d="M5 12l5 5L20 7"/>',
};
const icon = (n, sw = 1.7) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const arrow = icon('arrow', 2);

const NAV = [
  ['index.html', 'Inicio'],
  ['servicios.html', 'Servicios'],
  ['nosotros.html', 'Nosotros'],
  ['proyectos.html', 'Proyectos'],
  ['contacto.html', 'Contacto'],
];

const viz = `<div class="viz" aria-hidden="true">
              <span class="viz__bar"></span><span class="viz__bar"></span><span class="viz__bar"></span><span class="viz__bar"></span><span class="viz__bar"></span><span class="viz__bar"></span>
              <svg class="viz__line" viewBox="0 0 100 40" preserveAspectRatio="none"><polyline points="0,34 18,26 36,29 54,16 72,20 100,4"/></svg>
              <div class="viz__chip viz__chip--1">Dashboard ejecutivo</div>
              <div class="viz__chip viz__chip--2">IA · Predicción</div>
            </div>`;

const page = (cfg) => cfg;
const render = ({ file, title, desc, body, lead, cta = ['contacto.html', 'Escríbenos'] }, lang) => `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <meta name="description" content="${desc}" />
  <meta name="theme-color" content="#F5F5F7" />

  <link rel="alternate" hreflang="es" href="${lang === 'en' ? '../' : ''}${file}" />
  <link rel="alternate" hreflang="en" href="${lang === 'en' ? '' : 'en/'}${file}" />

  <link rel="icon" type="image/svg+xml" href="assets/images/favicon.svg" />

  <!-- Tipografía: Outfit -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />

  <link rel="stylesheet" href="assets/css/style.css" />
  <link rel="stylesheet" href="assets/css/responsive.css" />
  <noscript><style>.reveal { opacity: 1; transform: none; }</style></noscript>
</head>
<body>

  <!-- Navegación flotante -->
  <nav class="dock" aria-label="Navegación principal">
${NAV.map(([href, label]) => `    <a href="${href}"${href === file ? ' aria-current="page"' : ''}>${label}</a>`).join('\n')}
  </nav>

  <div class="page">

    <header class="topbar">
      <div class="container topbar__inner">
        <a href="index.html" class="logo" aria-label="MD Solutions — Inicio">
          <img src="assets/images/logo-azul.png" alt="MD Solutions" width="132" height="132" />
        </a>
        <div class="topbar__actions">
          <div class="lang" role="group" aria-label="Idioma">
            ${lang === 'es'
              ? `<span class="lang__opt is-active" aria-current="true">ES</span><a class="lang__opt" href="en/${file}" lang="en" hreflang="en" aria-label="English version">EN</a>`
              : `<a class="lang__opt" href="../${file}" lang="es" hreflang="es" aria-label="Versión en español">ES</a><span class="lang__opt is-active" aria-current="true">EN</span>`}
          </div>
          <a href="https://wa.me/50487961319" target="_blank" rel="noopener" class="topbar__link">WhatsApp ${arrow}</a>
        </div>
      </div>
    </header>

    <main>
${body}
    </main>

  </div>

  <!-- Footer: queda fijo detrás y se revela al final del scroll -->
  <footer class="footer">
    <div class="container footer__main">
      <p class="footer__lead">${lead}</p>
      <h2 class="footer__title">Trabajemos juntos</h2>
      <a href="${cta[0]}" class="footer__cta"${cta[0].startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${cta[1]}</a>
    </div>
    <div class="container footer__bottom">
      <div>
        <span><a href="mailto:info@mddesarrolloshn.com">info@mddesarrolloshn.com</a></span>
        <small>&copy; <span id="footer-year">2026</span> MD Solutions · San Pedro Sula, Honduras</small>
      </div>
      <div>
        <span class="footer__links">
          <a href="https://www.instagram.com/md_solutions.hn" target="_blank" rel="noopener">Instagram</a>
          <a href="https://wa.me/50487961319" target="_blank" rel="noopener">WhatsApp</a>
        </span>
        <small>Tecnología que impulsa tu negocio.</small>
      </div>
    </div>
  </footer>

  <script src="assets/js/app.js"></script>
</body>
</html>
`;

/* ============================== DATOS ============================== */

const SERVICES = [
  {
    id: 'software', tag: ['Software', ''], icon: 'code', title: 'Desarrollo de Software',
    subtitle: 'Aplicaciones que resuelven problemas reales',
    short: 'Aplicaciones web, móviles, ERP, CRM y e-commerce a la medida de tu operación.',
    desc: 'Construimos soluciones digitales a medida: aplicaciones web, sistemas de gestión (ERP/CRM), APIs y aplicaciones móviles. Usamos tecnologías modernas con foco en escalabilidad y mantenibilidad.',
    features: ['Aplicaciones web progresivas (PWA)', 'Sistemas ERP y CRM personalizados', 'APIs RESTful y GraphQL', 'Aplicaciones móviles (iOS / Android)', 'E-commerce a medida', 'Integración con sistemas existentes', 'Automatización de procesos internos'],
    stack: ['React', 'Node.js', 'Python', 'PHP', 'PostgreSQL', 'Docker'],
    img: ['desarrollo-software.webp', 'Equipo desarrollando software', 1600, 1200],
  },
  {
    id: 'infraestructura', tag: ['Infraestructura', 'sky'], icon: 'server', title: 'Infraestructura IT',
    subtitle: 'La base sólida de tu operación digital',
    short: 'Redes corporativas, servidores, respaldos y migración a la nube con seguridad.',
    desc: 'Diseñamos y gestionamos la infraestructura tecnológica de tu empresa: redes corporativas, servidores, almacenamiento y migración a la nube. Todo con altos estándares de seguridad y disponibilidad.',
    features: ['Diseño e implementación de redes LAN/WAN', 'Configuración de firewalls y VPN', 'Servidores físicos y virtualizados (VMware, Hyper-V)', 'Migración a la nube (AWS, Azure, GCP)', 'Backup y recuperación ante desastres', 'Monitoreo de red 24/7', 'Active Directory y gestión de usuarios'],
    stack: ['Cisco', 'AWS', 'Azure', 'VMware', 'Linux', 'Windows Server'],
    img: ['infraestructura-it.jpg', 'Infraestructura de servidores y redes', 600, 400],
  },
  {
    id: 'camaras', tag: ['Seguridad', 'violet'], icon: 'cam', title: 'Cámaras de Seguridad',
    subtitle: 'Vigilancia inteligente, paz mental total',
    short: 'Sistemas de videovigilancia IP y CCTV de alta definición con monitoreo remoto.',
    desc: 'Instalamos sistemas de videovigilancia IP y analógico de alta definición para hogares, oficinas, industrias y espacios comerciales. Configuramos acceso remoto para monitoreo desde cualquier dispositivo.',
    features: ['Cámaras IP de alta resolución (4K/8MP)', 'Grabadoras NVR y DVR con almacenamiento NAS', 'Acceso remoto desde smartphone / PC', 'Cámaras PTZ con seguimiento automático', 'Análisis de video inteligente (IA)', 'Control de acceso y alarmas integradas', 'Mantenimiento preventivo y correctivo'],
    stack: ['Hikvision', 'Dahua', 'Ubiquiti', 'Axis', 'Genetec'],
    img: ['camaras-seguridad.jpg', 'Instalación de cámaras de seguridad', 900, 490],
  },
  {
    id: 'soporte', tag: ['Soporte', 'emerald'], icon: 'tool', title: 'Soporte Técnico',
    subtitle: 'Tu equipo técnico externo de confianza',
    short: 'Helpdesk especializado, mantenimiento preventivo y administración de sistemas.',
    desc: 'Ofrecemos soporte técnico especializado en modalidad remota y presencial. Planes de mantenimiento preventivo, helpdesk y administración de infraestructura para que tu empresa opere sin interrupciones.',
    features: ['Helpdesk remoto con tiempo de respuesta garantizado', 'Visitas técnicas programadas y de emergencia', 'Mantenimiento preventivo de equipos', 'Administración de servidores y redes', 'Gestión de licencias y actualizaciones', 'Capacitación a usuarios finales', 'Informes mensuales de estado'],
    stack: ['TeamViewer', 'AnyDesk', 'Jira Service', 'Zabbix', 'GLPI'],
    img: ['soporte-tecnico.jpg', 'Técnico brindando soporte', 1000, 750],
  },
  {
    id: 'datos', tag: ['Datos e IA', 'amber'], icon: 'chart', title: 'Ciencia de Datos e IA',
    subtitle: 'Decisiones inteligentes impulsadas por tus datos',
    short: 'Dashboards, análisis predictivo e inteligencia artificial para decidir con datos.',
    desc: 'Convertimos los datos dispersos de tu empresa en información accionable: dashboards ejecutivos, análisis predictivo y automatización con inteligencia artificial, para que decidas con evidencia y no con intuición.',
    features: ['Dashboards ejecutivos e inteligencia de negocios (BI)', 'Integración y limpieza de datos (ETL) de múltiples fuentes', 'Modelos predictivos de ventas y demanda', 'Segmentación y análisis de clientes', 'Chatbots y asistentes con IA para atención al cliente', 'Automatización inteligente de reportes', 'Data warehouse y gobierno de datos'],
    stack: ['Python', 'Power BI', 'SQL', 'Pandas', 'TensorFlow', 'OpenAI'],
    img: null,
  },
];

const tagCls = (c) => `tag${c ? ` tag--${c}` : ''}`;
const media = (s, eager) => s.img
  ? `<img src="assets/images/${s.img[0]}" alt="${s.img[1]}" width="${s.img[2]}" height="${s.img[3]}"${eager ? '' : ' loading="lazy"'} />`
  : viz;

const PROJECTS = [
  { cat: 'Sistemas de control', color: '', icon: 'scale', word: 'WCS', tag: 'Control de producción', title: 'Sistema de control de producción — WCS',
    text: 'Plataforma a medida para planificar, registrar y dar seguimiento a la producción en planta, con la información de cada etapa en un solo lugar.',
    foot: 'Cliente · WCS' },
  { cat: 'E-commerce', color: 'rose', icon: 'cart', word: 'Lirios', tag: 'E-commerce', title: 'Tienda en línea — Lirios Floristería',
    text: 'Sitio web con catálogo de arreglos, carrito de compras y atención por WhatsApp, más un panel de administración para gestionar productos y contenido.',
    foot: `<a href="https://liriosfloristeria.com" target="_blank" rel="noopener" class="link-arrow">liriosfloristeria.com ${arrow}</a>` },
  { cat: 'ERP', color: 'violet', icon: 'server', word: 'ERP', tag: 'ERP', title: 'ERP empresarial — FPTRAX',
    text: 'Sistema ERP que centraliza los procesos del negocio en una sola plataforma, para operar y decidir con información unificada.',
    foot: 'Cliente · FPTRAX' },
  { cat: 'Sistemas de control', color: 'emerald', icon: 'pin', word: 'COH', tag: 'Control agroforestal', title: 'Sistema de control agroforestal — Fundación COH',
    text: 'Sistema para registrar y dar seguimiento a la gestión agroforestal de la fundación, con datos organizados para su control y consulta.',
    foot: 'Cliente · Fundación COH' },
  { cat: 'E-commerce', color: 'amber', icon: 'cart', word: 'Cologne', tag: 'E-commerce', title: 'Tienda en línea — Cologne',
    text: 'Plataforma de comercio electrónico con catálogo de productos y proceso de compra en línea.',
    foot: 'Cliente · Cologne' },
  { cat: 'Sistemas de control', color: 'sky', icon: 'pulse', word: 'IMLAB', tag: 'Insumos médicos', title: 'Sistema de control de insumos médicos — IMLAB',
    text: 'Sistema para controlar el inventario y el movimiento de insumos médicos, con trazabilidad de entradas y salidas.',
    foot: 'Cliente · IMLAB' },
];

const projectCard = (p, i) => `          <article class="project project-item reveal" data-category="${p.cat}"${i % 3 ? ` data-delay="${i % 3}"` : ''}>
            <div class="project__media${p.color ? ` project__media--${p.color}` : ''}" aria-hidden="true">
              <span class="project__word">${p.word}</span>
              <span class="project__icon">${icon(p.icon, 1.5)}</span>
            </div>
            <div class="tags"><span class="${tagCls(p.color)}">${p.tag}</span></div>
            <h3>${p.title}</h3>
            <p>${p.text}</p>
            <div class="project__foot">${p.foot}</div>
          </article>`;

const pageHero = (label, title, lead, extra = '') => `      <section class="page-hero">
        <div class="container">
          <span class="status status--accent reveal">${label}</span>
          <h1 class="page-hero__title reveal" data-delay="1">${title}</h1>
          <p class="page-hero__lead reveal" data-delay="2">${lead}</p>${extra}
        </div>
      </section>`;

/* ============================== INICIO ============================== */

const REASONS = [
  ['bolt', 'Desarrollo ágil', 'Entregas iterativas con reportes de avance: resultados visibles desde las primeras semanas.'],
  ['clock', 'Cumplimiento de plazos', 'Respetamos los tiempos acordados porque en tecnología los retrasos cuestan dinero.'],
  ['code', 'Código limpio', 'Software mantenible y documentado, pensado para crecer contigo sin deuda técnica.'],
  ['scale', 'Soluciones escalables', 'Arquitecturas preparadas para acompañar el crecimiento de tu empresa, no para limitarlo.'],
  ['users', 'Soporte personalizado', 'Canal directo con nuestro equipo y respuesta a incidencias críticas en menos de 2 horas.'],
  ['shield', 'Sistemas seguros', 'Seguridad desde el diseño: cifrado, respaldos automáticos y buenas prácticas en cada capa.'],
];

const index = page({
  file: 'index.html',
  title: 'MD Solutions — Tecnología que impulsa tu negocio',
  desc: 'MD Solutions es una empresa de tecnología especializada en desarrollo de software, infraestructura IT, cámaras de seguridad, soporte técnico y ciencia de datos e IA para empresas en Centroamérica.',
  lead: '¿Listo para empezar? La consulta inicial es gratuita y sin compromiso.',
  body: `
      <!-- ================= HERO ================= -->
      <section class="hero" id="inicio">
        <div class="container">
          <span class="status reveal">Disponibles para nuevos proyectos</span>

          <div class="hero__mark reveal" data-delay="1" aria-hidden="true">
            <div class="hero__tile">
              <span class="logo"><img src="assets/images/logo-azul.png" alt="" width="196" height="196" /></span>
            </div>
            <div class="hero__bubble">
              <strong>¡Hola! 👋</strong>
              <span>Desliza para ver lo que hacemos</span>
            </div>
          </div>

          <h1 class="hero__title reveal" data-delay="2">
            Tecnología que<br />
            <span class="rotator" id="hero-rotator">
              <span class="rotator__word is-active">impulsa tu negocio</span>
              <span class="rotator__word" aria-hidden="true">acelera tu crecimiento</span>
              <span class="rotator__word" aria-hidden="true">protege tu empresa</span>
              <span class="rotator__word" aria-hidden="true">automatiza tus procesos</span>
            </span>
          </h1>

          <p class="hero__subtitle reveal" data-delay="3">
            Creamos sistemas modernos, escalables y a la medida que ayudan a las empresas
            a automatizar procesos, mejorar su productividad y acelerar su crecimiento.
          </p>

          <div class="hero__actions reveal" data-delay="4">
            <a href="contacto.html" class="btn">Inicia tu proyecto</a>
            <a href="proyectos.html" class="link-arrow">Ver portafolio ${arrow}</a>
          </div>
        </div>
      </section>

      <!-- ================= SERVICIOS (tarjetas apiladas) ================= -->
      <section id="servicios">
        <div class="container">
          <div class="label-row">Servicios</div>
          <div class="section__head reveal">
            <h2 class="section__title">Cinco pilares, <span class="accent">un solo socio</span> tecnológico</h2>
            <p class="section__lead">Cubrimos el espectro tecnológico completo de tu empresa con especialistas en cada área.</p>
          </div>

          <div class="stack">
${SERVICES.map((s) => `            <article class="stack-card">
              <a href="servicios.html#${s.id}" class="stack-card__media" aria-label="${s.title}: ver servicio">
                ${media(s)}
              </a>
              <div class="stack-card__body">
                <div class="tags"><span class="${tagCls(s.tag[1])}">${s.tag[0]}</span></div>
                <h3>${s.title}</h3>
                <p>${s.short}</p>
                <div class="stack-card__foot">
                  <span>${s.stack.slice(0, 4).join(' · ')}</span>
                  <a href="servicios.html#${s.id}" class="link-arrow">Ver servicio ${arrow}</a>
                </div>
              </div>
            </article>`).join('\n')}
          </div>
        </div>
      </section>

      <!-- ================= POR QUÉ MD SOLUTIONS (bento) ================= -->
      <section class="section" id="por-que">
        <div class="container">
          <div class="label-row">Por qué MD Solutions</div>

          <div class="bento">
            <div class="card intro col-4 reveal">
              <div class="intro__top">
                <span class="intro__avatar"><span class="logo"><img src="assets/images/logo-azul.png" alt="" width="70" height="70" loading="lazy" /></span></span>
                <span class="pill-status">Consulta gratuita</span>
              </div>
              <p>Somos MD Solutions, un equipo de especialistas que desde 2019 acompaña a empresas de Centroamérica con software a medida, infraestructura, seguridad y soporte. Un socio tecnológico que habla tu idioma.</p>
            </div>

            <div class="card col-5 reveal" data-delay="1">
              <div class="card__label">Tecnologías que dominamos</div>
              <div class="skills">
                <span class="skill">React</span>
                <span class="skill">Node.js</span>
                <span class="skill">AWS</span>
                <span class="skill">Hikvision</span>
                <span class="skill">Power BI</span>
                <span class="skill">Python</span>
                <span class="skill">Cisco</span>
                <span class="skill">PostgreSQL</span>
              </div>
            </div>

            <div class="card map-card col-3 reveal" data-delay="2">
              <div class="map" role="img" aria-label="Ubicación: San Pedro Sula, Cortés, Honduras">
                <span class="map__pin"></span>
                <span class="map__caption">San Pedro Sula, Honduras</span>
              </div>
            </div>

            <a href="contacto.html" class="card card--dark promo col-3 reveal">
              ${icon('arrow', 2).replace('<svg', '<svg width="26" height="26"')}
              <div>
                <strong>Primera consulta sin costo</strong>
                <span>Respuesta en menos de 24 horas</span>
              </div>
            </a>

            <div class="card col-9 reveal" data-delay="1">
              <div class="card__label">Razones para confiar en nosotros</div>
              <div class="reasons">
${REASONS.map(([ic, t, d]) => `                <div class="reason">
                  <h3>${icon(ic, 2)}${t}</h3>
                  <p>${d}</p>
                </div>`).join('\n')}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ================= PROYECTOS DESTACADOS ================= -->
      <section class="section" id="proyectos">
        <div class="container">
          <div class="label-row">Portafolio</div>
          <div class="section__head reveal">
            <h2 class="section__title">Proyectos que <span class="accent">hablan</span> por sí solos</h2>
            <p class="section__lead">Historias reales de colaboración, desafíos superados y resultados medibles.</p>
          </div>

          <div class="projects">
${PROJECTS.slice(0, 3).map(projectCard).join('\n')}
          </div>

          <div class="section__foot reveal">
            <a href="proyectos.html" class="btn">Ver todos los proyectos ${arrow}</a>
          </div>
        </div>
      </section>`,
});

/* ============================== SERVICIOS ============================== */

const STEPS = [
  ['Descubrimiento', 'Analizamos tu situación actual y tus objetivos de negocio.'],
  ['Planificación', 'Definimos alcance, tiempos y costos claros, sin sorpresas.'],
  ['Diseño UI', 'Prototipos visuales para validar la experiencia antes de programar.'],
  ['Desarrollo', 'Construcción con metodología ágil y reportes continuos.'],
  ['Pruebas', 'Control de calidad riguroso en escenarios reales.'],
  ['Despliegue', 'Puesta en producción sin interrumpir tu operación.'],
  ['Soporte', 'Capacitación, documentación y acompañamiento continuo.'],
];

const servicios = page({
  file: 'servicios.html',
  title: 'Servicios — MD Solutions',
  desc: 'Servicios tecnológicos de MD Solutions: desarrollo de software a medida, infraestructura IT, cámaras de seguridad, soporte técnico y ciencia de datos e inteligencia artificial.',
  lead: '¿No sabes qué servicio necesitas? Cuéntanos tu situación: la primera consulta no tiene costo.',
  body: `
${pageHero('Servicios', 'Soluciones para cada <span class="accent">necesidad</span> tecnológica',
    'Cinco áreas de especialidad, un mismo estándar de calidad. Explora cada servicio en detalle.', `
          <div class="chips reveal" data-delay="3">
${SERVICES.map((s) => `            <a href="#${s.id}" class="chip">${s.tag[0]}</a>`).join('\n')}
          </div>`)}

      <section class="section" id="detalle">
        <div class="container services">
${SERVICES.map((s, i) => `
          <!-- ${i + 1}. ${s.title} -->
          <article class="svc reveal" id="${s.id}">
            <div class="svc__text">
              <div class="tags"><span class="${tagCls(s.tag[1])}">${s.tag[0]}</span></div>
              <h2 class="svc__title">${s.title}</h2>
              <p class="svc__subtitle">${s.subtitle}</p>
              <p class="svc__desc">${s.desc}</p>
              <ul class="svc__features">
${s.features.map((f) => `                <li>${f}</li>`).join('\n')}
              </ul>
              <div class="svc__stack">${s.stack.map((t) => `<span>${t}</span>`).join('')}</div>
              <a href="contacto.html" class="btn btn--solid">Solicitar este servicio ${arrow}</a>
            </div>
            <div class="svc__media">
              ${media(s, i === 0)}
            </div>
          </article>`).join('\n')}
        </div>
      </section>

      <!-- Proceso de trabajo -->
      <section class="section" id="proceso">
        <div class="container">
          <div class="label-row">Nuestro proceso</div>
          <div class="section__head reveal">
            <h2 class="section__title">Simple, transparente y <span class="accent">eficiente</span></h2>
            <p class="section__lead">Desde la primera llamada hasta la entrega y soporte, acompañamos cada etapa de tu proyecto.</p>
          </div>

          <ol class="steps">
${STEPS.map(([t, d], i) => `            <li class="card step${i === 6 ? ' step--end' : ''} reveal"${i % 4 ? ` data-delay="${i % 4}"` : ''}><h3>${t}</h3><p>${d}</p></li>`).join('\n')}
          </ol>
        </div>
      </section>`,
});

/* ============================== NOSOTROS ============================== */

const TIMELINE = [
  ['2019', 'Fundación', 'Comenzamos con servicios de soporte técnico y redes para PyMEs.'],
  ['2020', 'Expansión IT', 'Incorporamos infraestructura cloud y migraciones a AWS/Azure.'],
  ['2021', 'Desarrollo de Software', 'Lanzamos nuestra división de desarrollo de software a medida.'],
  ['2022', 'Seguridad', 'Integramos instalación de cámaras y sistemas de videovigilancia.'],
  ['2024', 'Consolidación', 'Más de 50 proyectos entregados y un equipo de especialistas en crecimiento.'],
  ['2025', 'Sistemas a medida', 'Desarrollamos sistemas de control, ERP y tiendas en línea para clientes de distintos sectores.'],
  ['2026', 'Datos e IA', 'Sumamos ciencia de datos e inteligencia artificial a nuestros servicios.'],
  ['2027', 'Lo que viene', 'Seguimos creciendo junto a nuestros clientes, con nuevas soluciones y más alcance en la región.'],
];
const MVP = [
  ['target', 'Misión', 'Empoderar a las empresas con soluciones tecnológicas accesibles, confiables y escalables que mejoren su competitividad y eficiencia operativa.', ''],
  ['eye', 'Visión', 'Ser el socio tecnológico de referencia en Centroamérica, reconocidos por la calidad de nuestras soluciones y la confianza de nuestros clientes.', ' card--dark'],
  ['heart', 'Propósito', 'Que cada empresa, sin importar su tamaño, tenga acceso a la tecnología que necesita para crecer, con un equipo que la acompañe en cada paso.', ''],
];
const VALUES = [
  ['star', 'Calidad sin compromisos', 'Entregamos lo que prometemos, con estándares que superan las expectativas del cliente.'],
  ['bulb', 'Innovación continua', 'Adoptamos tecnologías emergentes para ofrecer siempre las mejores soluciones del mercado.'],
  ['users', 'Equipo comprometido', 'Cada miembro asume el proyecto del cliente como propio, con responsabilidad y dedicación.'],
  ['clock', 'Cumplimiento de plazos', 'Respetamos los tiempos acordados porque en tecnología los retrasos cuestan dinero.'],
];
const TEAM = [
  ['MS', 'Marcos Sorto', ['Máster en Ciencias de Datos'], '', 'Líder del equipo con amplia experiencia en gestión de proyectos tecnológicos y estrategia empresarial.'],
  ['DP', 'Ing. Douglas Palma', ['Especialista en CCTV y Seguridad'], 'violet', 'Experto en instalación y configuración de sistemas de videovigilancia IP, CCTV y control de acceso empresarial.'],
  ['MP', 'Ing. Marco Palma', ['Ingeniero de Sistemas'], 'sky', 'Especialista en infraestructura IT, desarrollo de software y soporte técnico especializado.'],
];

const nosotros = page({
  file: 'nosotros.html',
  title: 'Nosotros — MD Solutions',
  desc: 'Conoce a MD Solutions: nuestra historia desde 2019, misión, visión, valores y el equipo de especialistas detrás de cada proyecto tecnológico.',
  lead: '¿Te identificas con nuestra visión? Llevemos tu empresa al siguiente nivel tecnológico.',
  body: `
${pageHero('Sobre nosotros', 'Tecnología con propósito, <span class="accent">personas</span> detrás de cada bit',
    'MD Solutions nació de una convicción simple: las empresas merecen un socio tecnológico que hable su idioma, entienda sus retos y entregue resultados reales.')}

      <!-- Historia + línea de tiempo -->
      <section class="section" id="historia">
        <div class="container">
          <div class="label-row">Nuestra historia</div>
          <div class="bento">
            <div class="card col-12 story reveal">
              <div class="story__text">
                <h2 class="section__title story__title">De un equipo pequeño a un <span class="accent">socio integral</span></h2>
                <div class="story__body">
                  <p>Fundada en 2019, MD Solutions comenzó como un equipo pequeño con una visión grande: democratizar el acceso a tecnología de calidad para empresas en Centroamérica.</p>
                  <p>En nuestros primeros años nos enfocamos en soporte técnico y redes, pero pronto nuestros clientes nos pidieron más. Expandimos hacia el desarrollo de software a medida y sistemas de seguridad, convirtiéndonos en el socio tecnológico integral que somos hoy.</p>
                  <p>Hoy somos un equipo de especialistas con más de 50 proyectos entregados y clientes que llevan años confiando en nosotros.</p>
                </div>
              </div>
              <div class="story__media">
                <img src="assets/images/infraestructura-it.jpg" alt="Equipo de MD Solutions trabajando" width="600" height="400" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Línea de tiempo horizontal (se dibuja con el scroll) -->
      <section class="section" id="trayectoria">
        <div class="container">
          <div class="label-row">Línea de tiempo</div>
          <div class="card htl reveal" id="timeline">
            <div class="htl__head">
              <p class="htl__hint">Arrastra o usa las flechas para recorrer nuestra historia</p>
              <div class="htl__nav">
                <button type="button" class="htl__btn htl__btn--prev" data-dir="-1" aria-label="Años anteriores">${arrow}</button>
                <button type="button" class="htl__btn" data-dir="1" aria-label="Años siguientes">${arrow}</button>
              </div>
            </div>
            <div class="htl__scroller is-start" tabindex="0" role="group" aria-label="Línea de tiempo de MD Solutions">
              <div class="htl__inner">
                <div class="htl__line" aria-hidden="true"><span class="htl__fill"></span></div>
                <ol class="htl__items">
${TIMELINE.map(([y, t, d]) => `                  <li class="htl__item">
                    <div class="htl__body">
                      <span class="htl__year">${y}</span>
                      <h3>${t}</h3>
                      <p>${d}</p>
                    </div>
                    <span class="htl__dot" aria-hidden="true"></span>
                  </li>`).join('\n')}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Misión / Visión / Propósito -->
      <section class="section" id="mision">
        <div class="container">
          <div class="label-row">Lo que nos mueve</div>
          <div class="grid-3">
${MVP.map(([ic, t, d, cls], i) => `            <div class="card card--lift${cls} reveal"${i ? ` data-delay="${i}"` : ''}>
              <div class="icon-tile">${icon(ic)}</div>
              <h3>${t}</h3>
              <p>${d}</p>
            </div>`).join('\n')}
          </div>
        </div>
      </section>

      <!-- Valores -->
      <section class="section" id="valores">
        <div class="container">
          <div class="label-row">Nuestros valores</div>
          <div class="section__head reveal">
            <h2 class="section__title">Los principios que guían cada <span class="accent">línea de código</span></h2>
          </div>
          <div class="grid-4">
${VALUES.map(([ic, t, d], i) => `            <div class="card card--lift reveal"${i ? ` data-delay="${i}"` : ''}>
              <div class="icon-tile">${icon(ic)}</div>
              <h3>${t}</h3>
              <p>${d}</p>
            </div>`).join('\n')}
          </div>
        </div>
      </section>

      <!-- Equipo -->
      <section class="section" id="equipo">
        <div class="container">
          <div class="label-row">El equipo</div>
          <div class="section__head reveal">
            <h2 class="section__title">Las <span class="accent">personas</span> detrás de cada proyecto</h2>
            <p class="section__lead">Especialistas apasionados por la tecnología y comprometidos con el éxito de cada cliente.</p>
          </div>
          <div class="grid-3">
${TEAM.map(([ini, n, role, c, d], i) => `            <div class="card card--lift member reveal"${i ? ` data-delay="${i}"` : ''}>
              <span class="member__avatar" aria-hidden="true">${ini}</span>
              <h3>${n}</h3>
              <div class="tags">${role.map((r, k) => `<span class="${tagCls(k ? 'amber' : c)}">${r}</span>`).join('')}</div>
              <p>${d}</p>
            </div>`).join('\n')}
          </div>
        </div>
      </section>`,
});

/* ============================== PROYECTOS ============================== */

const proyectos = page({
  file: 'proyectos.html',
  title: 'Proyectos — MD Solutions',
  desc: 'Portafolio de MD Solutions: sistemas de control, ERP y tiendas en línea desarrollados a medida para nuestros clientes.',
  lead: '¿Tu proyecto podría ser el siguiente? Cuéntanos tu idea y hagámosla realidad.',
  body: `
${pageHero('Portafolio', 'Proyectos que <span class="accent">hablan</span> por sí solos',
    'Cada proyecto es una historia de colaboración, desafíos superados y resultados medibles para nuestros clientes.')}

      <section class="section section--tight" id="listado">
        <div class="container">
          <div class="chips filters reveal" role="group" aria-label="Filtrar proyectos por categoría">
            <button class="chip filter-btn is-active" data-filter="Todos" aria-pressed="true">Todos</button>
            <button class="chip filter-btn" data-filter="Sistemas de control" aria-pressed="false">Sistemas de control</button>
            <button class="chip filter-btn" data-filter="E-commerce" aria-pressed="false">E-commerce</button>
            <button class="chip filter-btn" data-filter="ERP" aria-pressed="false">ERP</button>
          </div>

          <div class="projects" id="projects-grid">
${PROJECTS.map(projectCard).join('\n')}
          </div>

          <p id="no-results" class="no-results" hidden>No hay proyectos en esta categoría aún. ¡El próximo podría ser el tuyo!</p>
        </div>
      </section>`,
});

/* ============================== CONTACTO ============================== */

const FAQ = [
  ['¿La primera consulta tiene algún costo?', 'No. La consulta inicial es 100% gratuita y sin compromiso. Analizamos tu situación, te damos una recomendación honesta y respondemos en menos de 24 horas.'],
  ['¿Cuánto cuesta desarrollar un software a medida?', 'Depende del alcance del proyecto. Después del diagnóstico inicial preparamos una propuesta detallada con alcance, tiempos y costos claros, sin sorpresas ni cobros ocultos.'],
  ['¿Cuánto tiempo toma completar un proyecto?', 'Un sitio web corporativo puede tomar de 2 a 4 semanas; un sistema de gestión completo, de 2 a 4 meses. En la propuesta recibirás un cronograma con hitos verificables.'],
  ['¿Ofrecen soporte después de la entrega?', 'Sí. Todos los proyectos incluyen capacitación, documentación y un período de garantía. Además ofrecemos planes de soporte continuo con tiempos de respuesta garantizados.'],
  ['¿Trabajan con empresas fuera de San Pedro Sula?', 'Sí. Atendemos clientes en toda Centroamérica. El desarrollo de software y el soporte remoto no tienen fronteras, y para instalaciones físicas coordinamos visitas técnicas.'],
  ['¿Pueden integrarse con los sistemas que ya uso?', 'Por supuesto. Integramos con contabilidad, facturación, pasarelas de pago, WhatsApp y prácticamente cualquier sistema que exponga una API o base de datos.'],
];

const contacto = page({
  file: 'contacto.html',
  title: 'Contacto — MD Solutions',
  desc: 'Contacta a MD Solutions en San Pedro Sula, Honduras. Primera consulta sin costo y respuesta en menos de 24 horas.',
  lead: '¿Prefieres una respuesta inmediata? Escríbenos directo por WhatsApp.',
  cta: ['https://wa.me/50487961319', 'WhatsApp'],
  body: `
${pageHero('Contacto', 'Hablemos sobre <span class="accent">tu proyecto</span>',
    'Primera consulta sin costo. Cuéntanos tu idea y te respondemos en menos de 24 horas.')}

      <!-- Información + formulario -->
      <section class="section section--tight" id="formulario">
        <div class="container contact">
          <div class="contact__side">
            <div class="card reveal">
              <div class="card__label">Información de contacto</div>
              <ul class="channels">
                <li>
                  <span class="icon-tile">${icon('mail')}</span>
                  <div><small>Correo electrónico</small><a href="mailto:info@mddesarrolloshn.com">info@mddesarrolloshn.com</a></div>
                </li>
                <li>
                  <span class="icon-tile">${icon('phone')}</span>
                  <div><small>Teléfono / WhatsApp</small><a href="https://wa.me/50487961319" target="_blank" rel="noopener">+504 8796-1319</a></div>
                </li>
                <li>
                  <span class="icon-tile">${icon('pin')}</span>
                  <div><small>Ubicación</small><p>San Pedro Sula, Cortés, Honduras</p></div>
                </li>
                <li>
                  <span class="icon-tile">${icon('clock')}</span>
                  <div><small>Horario de atención</small><p>Lun–Vie 8:00–18:00 · Sáb 9:00–13:00</p></div>
                </li>
              </ul>
            </div>

            <div class="card card--dark reveal" data-delay="1">
              <h3>¿Por qué contactarnos?</h3>
              <ul class="checklist">
                <li>${icon('check', 2.4)}Consulta inicial 100% gratuita</li>
                <li>${icon('check', 2.4)}Respuesta en menos de 24 horas</li>
                <li>${icon('check', 2.4)}Sin compromisos ni contratos iniciales</li>
                <li>${icon('check', 2.4)}Propuesta detallada y transparente</li>
              </ul>
            </div>
          </div>

          <div class="card reveal" data-delay="1">
            <form id="contact-form" class="form" novalidate>
              <h2 class="form__title">Envíanos un mensaje</h2>
              <p class="form__subtitle">Completa el formulario y te contactamos a la brevedad.</p>

              <div class="form__row">
                <div class="form__field">
                  <label for="f-name">Nombre completo <em>*</em></label>
                  <input id="f-name" name="name" type="text" required autocomplete="name" placeholder="Juan Pérez" />
                  <span class="form__error">Ingresa tu nombre.</span>
                </div>
                <div class="form__field">
                  <label for="f-email">Correo electrónico <em>*</em></label>
                  <input id="f-email" name="email" type="email" required autocomplete="email" placeholder="juan@empresa.com" />
                  <span class="form__error">Ingresa un correo válido.</span>
                </div>
              </div>

              <div class="form__row">
                <div class="form__field">
                  <label for="f-phone">Teléfono</label>
                  <input id="f-phone" name="phone" type="tel" autocomplete="tel" placeholder="+504 0000-0000" />
                </div>
                <div class="form__field">
                  <label for="f-company">Empresa</label>
                  <input id="f-company" name="company" type="text" autocomplete="organization" placeholder="Tu empresa S.A." />
                </div>
              </div>

              <div class="form__field">
                <label for="f-message">Mensaje <em>*</em></label>
                <textarea id="f-message" name="message" rows="5" required placeholder="Cuéntanos sobre tu proyecto o necesidad…"></textarea>
                <span class="form__error">Por favor escribe tu mensaje.</span>
              </div>

              <button type="submit" class="btn btn--solid form__submit" id="form-submit">
                <span id="form-submit-text">Enviar mensaje</span>
                ${arrow}
              </button>

              <p class="form__status form__status--success" id="form-success" role="status">¡Mensaje enviado! Nos pondremos en contacto contigo pronto.</p>
              <p class="form__status form__status--error" id="form-error" role="alert">Ocurrió un error al enviar. Intenta de nuevo o escríbenos por WhatsApp.</p>
            </form>
          </div>
        </div>
      </section>

      <!-- Preguntas frecuentes -->
      <section class="section" id="faq">
        <div class="container container--narrow">
          <div class="label-row">Preguntas frecuentes</div>
          <div class="section__head reveal">
            <h2 class="section__title">Resolvemos <span class="accent">tus dudas</span></h2>
          </div>

          <div class="accordion reveal">
${FAQ.map(([q, a], i) => `            <details class="accordion__item"${i === 0 ? ' open' : ''}>
              <summary>${q}</summary>
              <div class="accordion__content"><p>${a}</p></div>
            </details>`).join('\n')}
          </div>
        </div>
      </section>`,
});

mkdirSync(join(out, 'en'), { recursive: true });
const missing = new Set();
for (const cfg of [index, servicios, nosotros, proyectos, contacto]) {
  writeFileSync(join(out, cfg.file), render(cfg, 'es'));
  const en = translate(render(cfg, 'en'), missing)
    .replaceAll('"assets/', '"../assets/');
  writeFileSync(join(out, 'en', cfg.file), en);
  console.log('ok', cfg.file);
}
if (missing.size) console.log('\nSin traducir (' + missing.size + '):\n- ' + [...missing].join('\n- '));
