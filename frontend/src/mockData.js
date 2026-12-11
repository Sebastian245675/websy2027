// Mock data for the software agency landing page
import { CONTACT } from './siteConfig';

export const portfolio = [
  {
    id: 'bicicletas-mx',
    title: "Voltium",
    description: "Sistema de gestión para las sucursales de Voltium en México, con la tienda online conectada al mismo sistema. Mostró qué sucursales perdían plata y el negocio pasó de pérdida a ganancia.",
    image: null,
    url: "",
    category: "Sistema de gestión + E-commerce · México",
    technologies: [],
    client: "Voltium",
    year: ""
  },
  {
    id: 'ascenta-contable',
    title: "Ascenta · Estudio contable",
    description: "Sitio para un estudio contable de Salta con secciones según la situación de cada cliente (monotributo, sociedades, ventas online, problemas con ARCA), simuladores gratis, guías y la consulta inicial por WhatsApp.",
    image: "/portfolio/ascenta-contable.webp", // captura real de la web publicada (2026-12-07)
    url: "https://ascentacontable.com/",
    category: "Sitio web · Estudio contable · Salta",
    technologies: [],
    client: "Ascenta",
    year: "2026"
  },
  {
    id: 'visfum-perfumeria',
    title: "VISFUM Perfumería",
    description: "Tienda online de perfumería, regalería y productos para el hogar. Reúne catálogo por categorías, búsqueda de productos, carrito y flujo de compra, además de registro e inicio de sesión para clientes. Desarrollada con React, Vite y Supabase, con diseño adaptable y metadatos para buscadores.",
    image: "/portfolio/visfum-perfumeria.webp", // captura real de la web publicada (2026-12-07)
    url: "https://visfum.com/",
    category: "E-commerce · Perfumería y regalería",
    technologies: ["React", "Vite", "Supabase", "E-commerce", "SEO on-page"],
    client: "VISFUM",
    year: "2026"
  },
  {
    id: 'jujuy-multiservicios',
    title: "Jujuy MultiServicios",
    description: "Sitio corporativo para una empresa de ingeniería y seguridad contra incendios que opera en Jujuy y el NOA. Presenta servicios de auditoría, ingeniería, montaje, mantenimiento NFPA y capacitación; organiza soluciones por sector y facilita consultas por WhatsApp y formulario. Desarrollado con React y CSS, con contenido servido por API, envío de solicitudes mediante API REST, metadatos SEO y datos estructurados locales.",
    image: "/portfolio/jujuy-multiservicios.webp", // captura real de la web publicada (2026-12-07)
    url: "https://jujuymultiservicios.com.ar/",
    category: "Sitio web corporativo · Seguridad industrial",
    technologies: ["React", "JavaScript", "CSS", "API REST", "SEO técnico"],
    client: "Jujuy MultiServicios",
    year: "2026"
  },
  {
    id: 'casamax-inmobiliaria',
    title: "CASAMAX Inmobiliaria",
    description: "Plataforma inmobiliaria para descubrir propiedades con filtros de operación y tipo, fichas de detalle y acceso a favoritos, alertas e historial. Incluye recorridos para tasar o publicar una propiedad y contacto directo con asesores. Interfaz desarrollada con React y Vite, adaptable a móviles y con contenidos en español e inglés.",
    image: "/portfolio/casamax-inmobiliaria.webp", // captura real de la web publicada (2026-12-07)
    url: "https://inmobiliariacasamax.com/",
    category: "Plataforma inmobiliaria",
    technologies: ["React", "Vite", "JavaScript", "Búsqueda y filtros", "SEO on-page"],
    client: "CASAMAX Inmobiliaria",
    year: "2026"
  },
  {
    id: 'demo-nordica-arquitectos',
    title: "Nórdica arquitectos — Demo Websy",
    description: "Demo de sitio web para estudio de arquitectura con identidad visual editorial, presentación de servicios integrales, galería de proyectos y contacto directo por WhatsApp. Implementación con HTML, CSS y JavaScript nativo, con contenido organizado en una configuración JavaScript editable.",
    image: "/portfolio/nordica-arquitectos-demo-websy.webp", // captura real de la web publicada (2026-12-07)
    url: "https://websyarg.com/",
    category: "Demo · Sitio web para arquitectura",
    technologies: ["HTML", "CSS", "JavaScript", "SEO on-page"],
    client: "Demo Websy",
    year: "2026"
  },
  {
    id: 'demo-forja-infoproductores',
    title: "Forja — Demo Websy para infoproductores",
    description: "Demo de landing de lanzamiento para un programa de entrenamiento online: hero con video de entrenamientos reales y escenas sincronizadas, método por fases, clases en video, coach, testimonios con resultados, precios con pago único o en cuotas, garantía y checkout de muestra. HTML estático, sin librerías.",
    image: "/portfolio/forja-demo-websy-para-infoproductores.webp", // captura real de la web publicada (2026-12-07)
    url: "https://www.websysrl.com/demos/infoproductores",
    category: "Demo · Landing para infoproductores",
    technologies: ["HTML", "CSS", "JavaScript", "Video"],
    client: "Demo Websy",
    year: "2026"
  },
  {
    id: 1,
    title: "M Logística y Distribución SRL",
    description: "Sitio web corporativo para empresa especializada en transporte premium de litio, hidróxido y carbonato para exportación. Diseño profesional y optimizado para SEO.",
    image: "/portfolio/m-logistica-y-distribucion-srl.webp", // captura real de la web publicada (2026-12-07)
    url: "https://mlogistica.grupoemesalta.com.ar/",
    category: "Sitio Web Corporativo",
    technologies: ["React", "Next.js", "Tailwind CSS", "SEO"],
    client: "M Logística y Distribución SRL",
    year: "2025"
  },
  {
    id: 2,
    title: "Covenant - Materiales Eléctricos",
    description: "E-commerce especializado en materiales eléctricos e iluminación profesional. Plataforma completa con catálogo de productos, cotizaciones y envíos a domicilio.",
    image: "/portfolio/covenant-materiales-electricos.webp", // captura real de la web publicada (2026-12-07)
    url: "https://covenant.adhoc.ar/",
    category: "E-commerce",
    technologies: ["Odoo", "Python", "PostgreSQL", "E-commerce"],
    client: "Covenant",
    year: "2025"
  },
  {
    id: 3,
    title: "Regala Algo SRL",
    description: "E-commerce de productos de alta calidad con panel administrativo completo. Plataforma integral para gestión de inventario, pedidos y análisis de ventas.",
    image: "/portfolio/regala-algo-srl.webp", // captura real de la web publicada (2026-12-07)
    url: "https://regalaalgosrl.com/",
    category: "E-commerce",
    technologies: ["React", "Node.js", "MongoDB", "Panel Admin"],
    client: "Regala Algo SRL",
    year: "2025"
  },
  {
    id: 4,
    title: "NUVO Perfumería",
    description: "Landing page elegante para perfumería de alta calidad con toque personal. Diseño sofisticado enfocado en la experiencia del cliente y personalización de fragancias.",
    image: "/Captura-de-pantalla-2025-09-13-195842.webp",
    url: "", // nuvo.website no responde (revisado 2026-10-07)
    category: "Landing Page",
    technologies: ["React", "CSS3", "JavaScript", "UX Design"],
    client: "NUVO Perfumería",
    year: "2025"
  },
  {
    id: 5,
    title: "Che Carreta Restaurante",
    description: "Landing demostrativa realizada en 2 días para destacar los mejores platos con sabor argentino servidos en Perú. Diseñada para captar reservas y mostrar la esencia del restaurante.",
    image: "/Captura%20de%20pantalla%202025-10-11%20150742.webp",
    url: "", // checarretaperu.com no responde (revisado 2026-10-07)
    category: "Landing Page",
    technologies: ["WordPress", "Elementor", "SEO Local", "UX"],
    client: "Che Carreta Restaurante",
    year: "2025"
  },
  {
    id: 6,
    title: "Animal Path - Veterinaria",
    description: "Sitio web profesional para clínica veterinaria desarrollado en WordPress. E-commerce completo de productos para mascotas con catálogo de collares, correas, pretales y ropa. Diseño moderno y funcional que permite a los clientes conocer los servicios, realizar compras online y acceder a información sobre el cuidado de sus mascotas.",
    image: "/portfolio/animal-path-veterinaria.webp", // captura real de la web publicada (2026-12-07)
    url: "https://www.animalpath.com.ar/",
    category: "E-commerce",
    technologies: ["WordPress", "Elementor", "Diseño Responsivo", "SEO", "E-commerce"],
    client: "Animal Path",
    year: "2025"
  },
  {
    id: 7,
    title: "Mueblería Oficial",
    description: "Sitio web para negocio de mueblería desarrollado en WordPress. Catálogo de productos con diseño atractivo que muestra las diferentes líneas de muebles disponibles, facilitando la visualización y selección de productos para los clientes.",
    image: "/portfolio/muebleria-oficial.webp", // captura real de la web publicada (2026-12-07)
    url: "https://muebleria-oficial.ola.click/products",
    category: "E-commerce",
    technologies: ["WordPress", "Elementor", "Diseño Responsivo", "SEO", "E-commerce"],
    client: "Mueblería Oficial",
    year: "2025"
  },
  {
    id: 8,
    title: "ABO Colombia",
    description: "Empresa dedicada a la fabricación de forros industriales tenía la necesidad de una web para ofrecer sus diferentes servicios y generar más ventas.",
    image: "/portfolio/abo-colombia.webp", // captura real de la web publicada (2026-12-07)
    url: "https://abocolombia.com/",
    category: "Desarrollo Web",
    technologies: ["HTML", "CSS", "JavaScript"],
    client: "ABO Colombia",
    year: "2025",
  },
  {
    id: 9,
    title: "STL Gold Landscaping",
    description: "Un cliente de estados unidos tenía la necesidad de ofertar sus servicios y contar con una automatización que le permita atender sus clientes de mejor manera.",
    image: "/portfolio/stl-gold-landscaping.webp", // captura real de la web publicada (2026-12-07)
    url: "https://stlgoldlandscaping.com/",
    category: "Desarrollo Web",
    technologies: ["HTML", "CSS", "JavaScript", "Firebase"],
    client: "STL Gold Landscaping",
    year: "2025",
  },
  {
    id: 10,
    title: "Koziura",
    description: "Sistema completo de gestión para granja desarrollado a la medida con numerosos módulos especializados. Incluye gestión de partos, registro de leche, control de movimientos, administración de proveedores y múltiples funcionalidades adicionales para la administración integral de una operación ganadera. Desarrollo de 2 meses.",
    image: "/koziura.webp",
    url: "",
    category: "Desarrollo Web",
    technologies: ["React", "Supabase"],
    client: "Koziura",
    year: "2025",
  },
  {
    id: 11,
    title: "Cuervo Tarot",
    description: "Landing page profesional para servicios de tarot y lectura de cartas. Diseño místico y envolvente desarrollado en React con experiencia de usuario optimizada para conversiones.",
    image: "/portfolio/cuervo-tarot.webp", // captura real de la web publicada (2026-12-07)
    url: "https://cuervotarot.com/",
    category: "Landing Page",
    technologies: ["React", "CSS3", "JavaScript", "UX Design"],
    client: "Cuervo Tarot",
    year: "2026"
  },
  {
    id: 14,
    title: "Estudio Ruarte",
    description: "Landing page profesional para firma de abogados. Diseño enfocado en la conversión y presentación de servicios legales.",
    image: "/portfolio/estudio-ruarte.webp", // captura real de la web publicada (2026-12-07)
    url: "https://ruarte-ruarte.com/",
    category: "Landing Page",
    technologies: ["React", "CSS3", "JavaScript", "SEO Local"],
    client: "Estudio Ruarte",
    year: "2026"
  },
  {
    id: 'hotel-palmalinda-demo',
    title: "Plantilla Web Hotel Boutique",
    description: "Demo de sitio web para hoteles campestres y hospedajes turísticos. Presenta habitaciones, tarifas y servicios, con un flujo de reservas directo por WhatsApp y estructura preparada para SEO local.",
    image: "/mv-portfolio/hotel-palmalinda.png",
    url: "", // la demo en Vercel devuelve 404 (revisado 2026-10-07)
    category: "Demo · Hotelería y turismo",
    technologies: ["React", "Next.js", "Tailwind CSS", "SEO Local", "WhatsApp Booking"],
    client: "Demo Websy",
    year: "2026"
  },
  {
    id: 'lm-asociados-abogados-penalistas',
    title: "LM & Asociados Abogados Penalistas",
    description: "Sitio web para una firma penal con sede en Bogotá y cobertura nacional. Presenta servicios de defensa penal y consultas urgentes, con contacto por WhatsApp y SEO local respaldado por datos estructurados.",
    image: "/portfolio/lm-asociados-abogados-penalistas.webp", // captura real de la web publicada (2026-12-07)
    url: "https://abogadopenalistacol.com/",
    category: "Servicios jurídicos · Derecho penal",
    technologies: ["React", "Next.js", "Tailwind CSS", "SEO Local", "Schema.org"],
    client: "LM & Asociados",
    year: "2026"
  },
  {
    id: 'r-repuestos-24-7',
    title: "R. Repuestos 24/7 — Marketplace de repuestos",
    description: "Marketplace de repuestos para carros en Colombia: búsqueda por marca, modelo y año, tiendas verificadas, pago protegido hasta la entrega y vendedores que cargan su inventario desde Excel.",
    image: "/portfolio/r-repuestos-24-7-marketplace-de-repuesto.webp", // captura real de la web publicada (2026-12-07)
    url: "https://24-7rrepuestos.com.co/",
    category: "E-commerce · Marketplace de repuestos",
    technologies: ["Expo", "React Native Web", "Marketplace", "PSE y Nequi", "SEO"],
    client: "R. Repuestos 24/7",
    year: "2026"
  }
];

// Casos con resultados medibles: inicio (tarjetas) y /casos-de-exito (por portfolioId).
// Pendiente de confirmar con Agustín: período del resultado de STL Gold y resultado del caso México.
// Konnect se sacó del portafolio a pedido de Agustín (2026-11-07).
export const caseResults = [
  {
    id: 'stl-gold',
    portfolioId: 9,
    client: 'STL Gold Landscaping',
    rubro: 'Paisajismo · Estados Unidos',
    what: 'Web de servicios con automatización para responder consultas',
    metric: '+USD 5.000',
    metricLabel: 'de aumento en facturación neta',
    period: null, // ej. 'en 3 meses' (lo pasa Agustín)
    details: ['40 consultas calificadas por mes', '5 clientes cerrados por mes'],
    url: 'https://stlgoldlandscaping.com/'
  },
  {
    id: 'regala-algo',
    portfolioId: 3,
    client: 'Regala Algo',
    rubro: 'E-commerce de regalos',
    what: 'Tienda online con panel de stock, pedidos y ventas',
    metric: '≈ USD 2.000',
    metricLabel: 'por mes en ventas, en promedio',
    details: ['+3.000 productos activos en la tienda', 'Inversión inicial de USD 600'],
    url: 'https://regalaalgosrl.com/'
  },
  {
    id: 'bicicletas-mx',
    portfolioId: 'bicicletas-mx',
    client: 'Voltium',
    rubro: 'Sistema de gestión · México',
    what: 'Sistema de gestión para sucursales + tienda online',
    metric: 'De pérdida a ganancia',
    metricLabel: 'con el sistema de gestión',
    details: ['Mostró qué sucursales perdían plata: cerró las deficitarias y sostuvo las rentables', 'Proyecta más de USD 25.000 de ganancia en 2027'],
    url: null
  }
];

// Testimonios de clientes reales (los pasa Agustín). Se muestran junto a las reseñas de Google en el inicio.
// Formato: { name: 'Nombre Apellido', company: 'Empresa · Rubro', text: 'Testimonio textual' }
export const clientTestimonials = [];

// Datos de contacto que usa /contacto (la fuente es CONTACT en siteConfig.js)
export const companyInfo = {
  location: CONTACT.location,
  email: CONTACT.email,
  phone: CONTACT.phoneDisplay,
};
