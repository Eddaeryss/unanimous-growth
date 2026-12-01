/**
 * services.ts — Fuente única de información de los servicios.
 * La usan: las páginas /servicios/[slug], los datos estructurados para Google,
 * el sitemap y el llms.txt. Si cambias un precio aquí, cambia en todos lados.
 */

export const SITE = 'https://www.ungrowth.org';
export const WHATSAPP = '528449102095';
export const EMAIL = 'Unanimousgrowth@gmail.com';
export const BUSINESS_ID = `${SITE}/#negocio`;

export interface Feature { name: string; price: string; min?: number; max?: number; }
export interface Faq { q: string; a: string; }
export interface Benefit { title: string; text: string; }

export interface Service {
    slug: string;
    key: 'web' | 'ia' | 'marketing' | 'ads' | 'branding' | 'cobros';
    number: string;
    pill: string;
    name: string;            // nombre corto del servicio
    h1: string;              // título principal de su página
    h1Highlight: string;     // parte del h1 que lleva degradado
    seoTitle: string;
    seoDescription: string;
    summary: string;         // una línea (tarjetas, llms.txt)
    intro: string;
    details: string[];
    benefits: Benefit[];
    features: Feature[];
    note?: string;
    waMessage: string;
    faqs: Faq[];
    isNew?: boolean;
}

export const services: Service[] = [
    {
        slug: 'desarrollo-web',
        key: 'web',
        number: '01',
        pill: 'Desarrollo web',
        name: 'Desarrollo web profesional',
        h1: 'Páginas web profesionales',
        h1Highlight: 'para tu negocio',
        seoTitle: 'Páginas web profesionales en Saltillo | Unanimous Growth',
        seoDescription: 'Diseño y desarrollo de páginas web, landing pages y tiendas en línea en Saltillo. Sitios rápidos, adaptados a celular y optimizados para Google. Desde $2,000 MXN.',
        summary: 'Landing pages, sitios corporativos y tiendas en línea, rápidos y optimizados para Google.',
        intro: 'Vamos más allá de crear páginas web. Construimos herramientas a la medida, optimizadas para la conversión y diseñadas para reflejar la identidad premium de tu negocio. Cada sitio es una máquina de ventas que trabaja 24/7.',
        details: [
            'Diseñamos y programamos tu sitio pensando en que tus visitantes te contacten o compren. Cada página se adapta a celular, tablet y computadora, carga rápido y se optimiza para aparecer en Google.',
            'Puedes empezar con una landing page de una sola página y crecer a un sitio corporativo o a una tienda en línea cuando tu negocio lo necesite.',
        ],
        benefits: [
            { title: 'Diseño a la medida', text: 'Un sitio que refleja tu marca, no una plantilla genérica igual a la de tu competencia.' },
            { title: 'Listo para Google', text: 'Velocidad, estructura y textos pensados para que tus clientes te encuentren al buscar.' },
            { title: 'Hecho para vender', text: 'Botones directos a WhatsApp y llamadas a la acción claras en cada sección.' },
        ],
        features: [
            { name: 'Landing page (una página)', price: '$2,000–$2,500', min: 2000, max: 2500 },
            { name: 'Sitio web corporativo', price: '$3,500–$4,500', min: 3500, max: 4500 },
            { name: 'Tienda en línea (E-commerce)', price: '$8,000–$12,000', min: 8000, max: 12000 },
            { name: 'Optimización de velocidad y SEO', price: '$1,500–$2,500', min: 1500, max: 2500 },
        ],
        note: 'Hosting, dominio y mantenimiento trimestral +$1,000 · Ajustes desde $700 (pago único)',
        waMessage: 'Hola, me interesa cotizar una página web.',
        faqs: [
            { q: '¿Cuánto cuesta una página web?', a: 'Una landing page cuesta entre $2,000 y $2,500 MXN, un sitio corporativo entre $3,500 y $4,500 MXN y una tienda en línea entre $8,000 y $12,000 MXN. Hosting, dominio y mantenimiento trimestral tienen un costo adicional de $1,000 MXN.' },
            { q: '¿Mi página se verá bien en celular?', a: 'Sí. Todas nuestras páginas se diseñan para verse y funcionar bien en celular, tablet y computadora.' },
            { q: '¿Puedo hacer cambios después de que esté lista?', a: 'Sí. Los ajustes posteriores tienen un costo desde $700 MXN por pago único.' },
            { q: '¿Qué diferencia hay entre una landing page y un sitio corporativo?', a: 'Una landing page es una sola página enfocada en un objetivo, como que te escriban por WhatsApp. Un sitio corporativo tiene varias secciones o páginas: inicio, servicios, nosotros y contacto.' },
        ],
    },
    {
        slug: 'inteligencia-artificial',
        key: 'ia',
        number: '02',
        pill: 'Inteligencia artificial',
        name: 'Automatización e Inteligencia Artificial',
        h1: 'Chatbots e inteligencia artificial',
        h1Highlight: 'que atienden 24/7',
        seoTitle: 'Chatbot de WhatsApp e IA para negocios | Unanimous Growth',
        seoDescription: 'Chatbot de WhatsApp 24/7, asistente de ventas con CRM y recepcionista telefónica con inteligencia artificial para negocios en Saltillo. Desde $3,000 MXN.',
        summary: 'Chatbot de WhatsApp 24/7, asistente de ventas con CRM y recepcionista telefónica con IA.',
        intro: 'Eliminamos los cuellos de botella operativos integrando IA en tus procesos diarios. Reducimos el trabajo manual para que tu equipo se concentre en cerrar tratos y escalar la empresa.',
        details: [
            'Conectamos inteligencia artificial a los canales donde ya te escriben tus clientes. Un chatbot de WhatsApp responde dudas, comparte precios y agenda citas a cualquier hora.',
            'Para negocios con más volumen, el asistente con CRM da seguimiento a cada prospecto y la recepcionista telefónica con IA contesta llamadas las 24 horas.',
        ],
        benefits: [
            { title: 'Atención 24/7', text: 'Tus clientes reciben respuesta aunque sea domingo o de madrugada.' },
            { title: 'Menos trabajo manual', text: 'Las preguntas repetitivas se contestan solas y tu equipo se enfoca en vender.' },
            { title: 'Ningún prospecto se pierde', text: 'Cada conversación queda registrada para darle seguimiento.' },
        ],
        features: [
            { name: 'Chatbot WhatsApp 24/7', price: '$3,000 + $400/mes', min: 3000 },
            { name: 'Asistente / Cerrador Inteligente CRM', price: '$11,000 + $1,000/mes', min: 11000 },
            { name: 'Recepcionista Telefónica IA 24/7', price: '$15,000 + $4,000/mes', min: 15000 },
        ],
        note: 'Recepcionista incluye 500 min/mes · Minuto extra a $4 MXN',
        waMessage: 'Hola, me interesa implementar inteligencia artificial en mi negocio.',
        faqs: [
            { q: '¿Cuánto cuesta un chatbot de WhatsApp?', a: 'La instalación del chatbot de WhatsApp 24/7 cuesta $3,000 MXN más una mensualidad de $400 MXN.' },
            { q: '¿Qué hace el chatbot?', a: 'Se configura con la información de tu negocio, como precios, horarios y servicios, para responder dudas frecuentes y agendar citas a cualquier hora.' },
            { q: '¿Qué incluye la recepcionista telefónica con IA?', a: 'Contesta llamadas las 24 horas. Cuesta $15,000 MXN más $4,000 MXN al mes e incluye 500 minutos mensuales; cada minuto extra cuesta $4 MXN.' },
            { q: '¿Los servicios de IA tienen mensualidad?', a: 'Sí. Cada servicio tiene un costo de instalación y una mensualidad que cubre su funcionamiento.' },
        ],
    },
    {
        slug: 'marketing-digital',
        key: 'marketing',
        number: '03',
        pill: 'Marketing',
        name: 'Marketing Digital Estratégico',
        h1: 'Marketing digital y',
        h1Highlight: 'redes sociales',
        seoTitle: 'Marketing digital y manejo de redes sociales | Unanimous Growth',
        seoDescription: 'Gestión de redes sociales, estrategia de contenido, email marketing y análisis de métricas para posicionar tu marca. Planes desde $3,500 MXN al mes.',
        summary: 'Gestión de redes sociales, estrategia de contenido, email marketing y métricas.',
        intro: 'No publicamos por publicar. Desarrollamos planes de contenido y gestión estratégica enfocados en posicionar tu marca, crear autoridad en tu nicho y atraer a tu cliente ideal.',
        details: [
            'Definimos qué publicar, dónde y para quién. Cada pieza de contenido tiene un objetivo: atraer, generar confianza o convertir seguidores en clientes.',
            'Medimos los resultados para saber qué funciona y ajustar la estrategia con datos, no con suposiciones.',
        ],
        benefits: [
            { title: 'Estrategia, no ocurrencias', text: 'Un plan de contenido pensado para tu cliente ideal.' },
            { title: 'Autoridad en tu nicho', text: 'Contenido que demuestra que sabes de lo que hablas.' },
            { title: 'Decisiones con datos', text: 'Métricas claras para saber qué está funcionando.' },
        ],
        features: [
            { name: 'Gestión de redes sociales', price: '$3,500–$8,000/mes', min: 3500, max: 8000 },
            { name: 'Estrategia de contenido', price: '$2,000–$5,000 único', min: 2000, max: 5000 },
            { name: 'Email marketing & retención', price: 'Setup $2,500–$6,000', min: 2500, max: 6000 },
            { name: 'Análisis de métricas y crecimiento', price: '$1,000–$3,000/mes', min: 1000, max: 3000 },
        ],
        waMessage: 'Hola, quiero información sobre Marketing Digital.',
        faqs: [
            { q: '¿Cuánto cuesta el manejo de redes sociales?', a: 'La gestión de redes sociales cuesta entre $3,500 y $8,000 MXN al mes, según el alcance.' },
            { q: '¿Es pago único o mensual?', a: 'Depende del servicio: la gestión de redes y el análisis de métricas son mensuales; la estrategia de contenido es pago único y el email marketing tiene un costo de configuración.' },
            { q: '¿Qué es una estrategia de contenido?', a: 'Es el plan que define qué publicar, en qué redes y con qué objetivo, para atraer a tu cliente ideal en lugar de publicar al azar.' },
        ],
    },
    {
        slug: 'publicidad-digital',
        key: 'ads',
        number: '04',
        pill: 'Publicidad',
        name: 'Publicidad Digital (Ads)',
        h1: 'Publicidad en Meta Ads',
        h1Highlight: 'y Google Ads',
        seoTitle: 'Campañas de Facebook, Instagram y Google Ads | Unanimous Growth',
        seoDescription: 'Campañas de Meta Ads (Facebook e Instagram) y Google Ads, retargeting y embudos de venta automatizados enfocados en retorno de inversión. Desde $4,000 MXN al mes.',
        summary: 'Campañas de Meta Ads y Google Ads, retargeting y embudos de venta.',
        intro: 'Campañas publicitarias altamente segmentadas y optimizadas para el retorno de inversión (ROI). Hacemos que cada peso invertido se traduzca en prospectos calificados listos para comprar.',
        details: [
            'Creamos y administramos campañas en Facebook, Instagram y Google dirigidas a las personas con más probabilidad de comprarte.',
            'Con retargeting y embudos automatizados volvemos a impactar a quienes ya mostraron interés, para que no se queden a medio camino.',
        ],
        benefits: [
            { title: 'Segmentación precisa', text: 'Tus anuncios llegan a quien sí puede convertirse en cliente.' },
            { title: 'Enfoque en retorno', text: 'Optimizamos las campañas para que cada peso invertido rinda más.' },
            { title: 'Seguimiento automático', text: 'Retargeting y embudos para recuperar a los indecisos.' },
        ],
        features: [
            { name: 'Campañas Meta Ads (gestión)', price: '$4,000–$6,000/mes', min: 4000, max: 6000 },
            { name: 'Google Ads (búsqueda y display)', price: 'Setup $2,500–$5,000', min: 2500, max: 5000 },
            { name: 'Retargeting recuperación de carritos', price: '$1,500–$4,000', min: 1500, max: 4000 },
            { name: 'Embudos de venta automatizados', price: '$5,000–$15,000', min: 5000, max: 15000 },
        ],
        waMessage: 'Hola, me interesa lanzar campañas de Publicidad Digital (Ads).',
        faqs: [
            { q: '¿Cuánto cuesta la gestión de anuncios en Facebook e Instagram?', a: 'La gestión de campañas de Meta Ads cuesta entre $4,000 y $6,000 MXN al mes.' },
            { q: '¿Qué es el retargeting?', a: 'Es mostrar anuncios a personas que ya visitaron tu sitio o dejaron productos en el carrito, para invitarlas a regresar y completar la compra.' },
            { q: '¿Qué es un embudo de venta automatizado?', a: 'Es una secuencia de pasos, como anuncio, página, mensaje y seguimiento, que guía a un prospecto hasta la compra sin que tengas que hacerlo manualmente.' },
        ],
    },
    {
        slug: 'branding',
        key: 'branding',
        number: '05',
        pill: 'Branding',
        name: 'Branding e Identidad de Marca',
        h1: 'Branding e',
        h1Highlight: 'identidad de marca',
        seoTitle: 'Diseño de logotipo y branding | Unanimous Growth',
        seoDescription: 'Diseño de logotipo, manual de identidad corporativa, paleta de color, tipografía y papelería para que tu marca genere confianza. Desde $1,500 MXN.',
        summary: 'Logotipo, manual de identidad, paleta de color, tipografía y papelería.',
        intro: 'Una marca sólida genera confianza inmediata. Diseñamos identidades visuales que transmiten tu filosofía corporativa y te diferencian drásticamente de tu competencia.',
        details: [
            'Creamos el sistema visual de tu marca: logotipo, colores, tipografías y las reglas para usarlos de forma consistente en todos lados.',
            'Una identidad coherente hace que tu negocio se vea profesional y sea fácil de recordar, desde tu tarjeta de presentación hasta tus redes sociales.',
        ],
        benefits: [
            { title: 'Confianza inmediata', text: 'Una imagen profesional que transmite seriedad desde el primer vistazo.' },
            { title: 'Diferenciación', text: 'Una identidad propia que te separa de tu competencia.' },
            { title: 'Consistencia', text: 'Reglas claras para que tu marca se vea igual en todos lados.' },
        ],
        features: [
            { name: 'Branding Corporativo Básico', price: '$3,000–$5,000', min: 3000, max: 5000 },
            { name: 'Logotipo e imagotipo', price: '$3,000–$10,000', min: 3000, max: 10000 },
            { name: 'Manual de Identidad Corporativa', price: '$3,000–$8,000', min: 3000, max: 8000 },
            { name: 'Paleta de color y tipografía', price: '$1,500–$3,000', min: 1500, max: 3000 },
            { name: 'Papelería y aplicaciones digitales', price: '$1,500–$5,000', min: 1500, max: 5000 },
        ],
        waMessage: 'Hola, quiero cotizar un servicio de Branding e Identidad de Marca.',
        faqs: [
            { q: '¿Cuánto cuesta diseñar un logotipo?', a: 'El diseño de logotipo e imagotipo cuesta entre $3,000 y $10,000 MXN, según la complejidad.' },
            { q: '¿Qué es un manual de identidad corporativa?', a: 'Es un documento que define cómo usar tu logotipo, colores y tipografías para que tu marca se vea igual en todos tus materiales.' },
            { q: '¿Qué incluye el branding corporativo básico?', a: 'Es el punto de partida para darle una imagen profesional a tu negocio. Cuesta entre $3,000 y $5,000 MXN.' },
        ],
    },
    {
        slug: 'cobros-digitales',
        key: 'cobros',
        number: '06',
        pill: 'Nuevo servicio',
        name: 'Cobros Digitales y Control de Caja',
        h1: 'Cobros digitales y',
        h1Highlight: 'control de caja',
        seoTitle: 'Terminal de cobro, pagos con QR y control de caja | Unanimous Growth',
        seoDescription: 'Pasa del efectivo a los pagos digitales: terminal Mercado Pago o Clip, cobros con QR y link, y una app para registrar entradas y salidas de tu negocio.',
        summary: 'Alta de terminal, cobros con QR, link y transferencia, y app "Caja Digital" para entradas y salidas.',
        intro: 'México avanza hacia los pagos digitales y tus clientes cada vez traen menos efectivo. Te ayudamos a dar el salto sin complicarte: dejamos listo tu negocio para cobrar con tarjeta, QR o transferencia, y te damos una app sencilla para registrar lo que entra y lo que sale, igual de fácil que tu libreta de caja.',
        details: [
            'Es para negocios que se organizan perfecto con efectivo pero no saben cómo llevar el control cuando el dinero llega por terminal, QR o transferencia.',
            'Te ayudamos a dar de alta y configurar tu terminal, activar cobros con QR y links de pago, y te entregamos la app Caja Digital para registrar entradas, salidas y hacer tu corte de caja.',
        ],
        benefits: [
            { title: 'Cobra como prefieran tus clientes', text: 'Tarjeta, QR, link de pago o transferencia.' },
            { title: 'Control sin complicaciones', text: 'Registra entradas y salidas y haz tu corte en minutos.' },
            { title: 'Te enseñamos a usarlo', text: 'Capacitación incluida para ti y tu equipo.' },
        ],
        features: [
            { name: 'Alta y configuración de terminal (Mercado Pago, Clip, etc.)', price: '$800–$1,200', min: 800, max: 1200 },
            { name: 'Cobros con QR, link de pago y transferencia', price: '$1,000–$1,800', min: 1000, max: 1800 },
            { name: 'App "Caja Digital": entradas, salidas y corte de caja', price: '$3,500 + $350/mes', min: 3500 },
            { name: 'Capacitación para ti y tu equipo', price: 'Incluida' },
        ],
        note: 'El costo de la terminal y las comisiones por venta se pagan directo al proveedor de pagos.',
        waMessage: 'Hola, me interesa el servicio de Cobros Digitales y Control de Caja.',
        isNew: true,
        faqs: [
            { q: '¿Ustedes venden la terminal?', a: 'No. La terminal y las comisiones por venta se pagan directo al proveedor de pagos, como Mercado Pago o Clip. Nosotros te ayudamos a darla de alta, configurarla y aprender a usarla.' },
            { q: '¿Qué es la app Caja Digital?', a: 'Es una app sencilla para registrar el dinero que entra y sale de tu negocio y hacer tu corte de caja. Cuesta $3,500 MXN más $350 MXN al mes.' },
            { q: '¿Necesito saber de tecnología?', a: 'No. La capacitación para ti y tu equipo está incluida.' },
            { q: '¿Cuánto cuesta configurar una terminal de cobro?', a: 'El alta y configuración de la terminal cuesta entre $800 y $1,200 MXN, sin incluir el costo de la terminal.' },
        ],
    },
];

/** Preguntas frecuentes generales (Inicio). */
export const generalFaqs: Faq[] = [
    { q: '¿Qué servicios ofrece Unanimous Growth?', a: 'Desarrollo de páginas web, automatización con inteligencia artificial (chatbots de WhatsApp, asistentes con CRM y recepcionista telefónica), marketing digital, publicidad en Meta Ads y Google Ads, branding, y cobros digitales con control de caja.' },
    { q: '¿Dónde están ubicados?', a: 'Estamos en Saltillo, Coahuila, México.' },
    { q: '¿Cómo puedo pedir una cotización?', a: `Escríbenos por WhatsApp al +52 844 910 2095 o al correo ${EMAIL}.` },
    { q: '¿Tienen paquetes?', a: 'Sí: Salto Digital (desde $4,500 MXN de instalación), Piloto Automático ($4,900 MXN de instalación), Paquete Presencia ($2,500–$3,500 MXN), The Growth ($7,500–$11,500 MXN al mes), Unanimous Enterprise ($25,000–$35,000 MXN) y Ecosistema Personalizado con cotización a medida.' },
    { q: '¿Cuánto cuesta una página web?', a: 'Desde $2,000 MXN para una landing page. Un sitio corporativo cuesta entre $3,500 y $4,500 MXN y una tienda en línea entre $8,000 y $12,000 MXN.' },
];

export const waLink = (msg: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
export const serviceUrl = (s: Service) => `/servicios/${s.slug}`;
