import type { Lang, ServiceId } from "@/lib/prospect";

/*
 * Every word on the page, in English and Spanish. This is sample copy for a generic US home
 * contractor: the promises in it (free written estimates, a final walkthrough) are typical of the
 * trade and must be confirmed with each client, as README.md lists. There are no prices, ratings,
 * reviews or years in business, and nothing claims a license or insurance unless the link carries
 * a license number.
 */

type ServiceCopy = {
  name: string;
  /** Lower-case form for lists inside a sentence. */
  inList: string;
  detail: string;
  alt: string;
};

const en = {
  pageTitle: (place: string | null) => (place ? `Home contractor in ${place}` : "Home contractor"),
  banner: (name: string | null) =>
    name
      ? `Demo by Sarmad Rehan. A sample website made for ${name}, not their live site.`
      : "Demo by Sarmad Rehan. A sample website for a home contractor, not a real company.",
  skip: "Skip to content",
  yourArea: "your area",
  license: (value: string) => `License: ${value}`,
  nav: {
    label: "Main menu",
    open: "Open menu",
    close: "Close menu",
    top: "Back to top",
    language: "Language",
    services: "Services",
    process: "How it works",
    area: "Service area",
    faq: "Questions",
  },
  actions: {
    estimate: "Get a free estimate",
    estimateShort: "Free estimate",
    call: "Call",
    text: "Text",
    email: "Email",
    close: "Close",
  },
  hero: {
    title: "Measured twice. Built right.",
    allServices: "Remodeling, repairs and additions",
    more: "more",
    photoAlt: "A hand measuring wooden boards with a yellow tape measure",
    intro: (what: string, where: string) =>
      `${what} in ${where}. Tell us about the job and get a free written estimate before any work starts.`,
  },
  slider: {
    label: "Compare the kitchen before and after remodeling",
    value: (percent: number) => `${percent}% remodeled`,
    before: "Before",
    after: "After",
    hint: "Pull the tape to remodel the kitchen.",
    note: "Illustration: your project photos go here.",
    beforeAlt: "Drawing of a dated kitchen with oak cabinets, a crooked door and a checkered vinyl floor",
    afterAlt: "Drawing of the same kitchen remodeled with dark cabinets, a tile backsplash, new lighting and a wood floor",
  },
  services: {
    title: "What we build and fix",
    intro: "Choose a job to start your estimate. You can add more than one.",
    ask: "Estimate this job",
    items: {
      kitchen: {
        name: "Kitchens",
        inList: "kitchens",
        detail: "Cabinets, countertops, backsplash, lighting and new layouts.",
        alt: "A bright kitchen with a large marble island",
      },
      bath: {
        name: "Bathrooms",
        inList: "bathrooms",
        detail: "Walk-in showers, tub conversions, tile, vanities and powder rooms.",
        alt: "A dark stone bathroom with a double vanity and a walk-in shower",
      },
      flooring: {
        name: "Floors and stairs",
        inList: "floors",
        detail: "Hardwood, tile, vinyl plank, and stairs changed from carpet to wood.",
        alt: "An empty room with a herringbone wood floor and a fireplace",
      },
      outdoor: {
        name: "Patios and pergolas",
        inList: "patios",
        detail: "Concrete, covered patios, pergolas, decks and outdoor kitchens.",
        alt: "A wooden pergola over a brick patio with a bench and a grill",
      },
      roofing: {
        name: "Roofing",
        inList: "roofing",
        detail: "Leak repairs, full replacements and storm damage.",
        alt: "Roofers in safety harnesses working on a shingle roof",
      },
      additions: {
        name: "Additions and framing",
        inList: "additions",
        detail: "Extra rooms, garage conversions and structural framing.",
        alt: "A builder in a hard hat standing on a house frame",
      },
      electrical: {
        name: "Electrical",
        inList: "electrical work",
        detail: "Panel upgrades, new circuits, and recessed or under-cabinet lighting.",
        alt: "An electrician in a hard hat and gloves working on a wall-mounted box",
      },
      painting: {
        name: "Drywall and paint",
        inList: "painting",
        detail: "Drywall repair, texture, trim, and interior or exterior paint.",
        alt: "A paint roller resting in a tray of white paint",
      },
      commercial: {
        name: "Commercial spaces",
        inList: "commercial renovations",
        detail: "Build-outs and renovations for offices, shops and restaurants.",
        alt: "A large room with arched windows and a ladder, partway through renovation",
      },
    } satisfies Record<ServiceId, ServiceCopy>,
  },
  process: {
    title: "From first visit to final walkthrough",
    steps: [
      { title: "We walk the job", body: "We visit, measure and listen to what you want. The estimate is free." },
      { title: "You get it in writing", body: "The scope, price and schedule are on paper before any work starts." },
      { title: "We build it", body: "You know who will be on site and what happens next at every stage." },
      { title: "We check it together", body: "We walk through the finished work with you and fix what's on the list." },
    ],
  },
  form: {
    title: "Tell us about the job",
    intro: "A few details help us plan the first visit. The estimate is free.",
    photos: "Have photos of the space? Text them to us:",
    work: "What do you need done?",
    workHint: "Choose one or more.",
    workError: "Choose at least one job so we know what to estimate.",
    property: "Where is the job?",
    properties: { house: "House", apartment: "Apartment or condo", business: "Business" },
    timing: "When would you like to start?",
    timings: { soon: "As soon as possible", months: "In 1 to 3 months", planning: "Just planning" },
    zip: "ZIP code",
    zipTitle: "Enter a 5-digit ZIP code",
    name: "Your name",
    phone: "Phone number",
    phoneTitle: "Enter a phone number with its area code",
    notes: "About the job (optional)",
    notesPlaceholder: "Room sizes, what's there now, what you'd like instead",
    demoNote: "This is a demo form, so nothing is sent.",
  },
  dialog: {
    title: "Nothing was sent",
    body: (name: string) => `This is a demo. On a live site, ${name} would receive:`,
    reach: "Contact details on this page:",
  },
  area: {
    title: (city: string | null) => (city ? `Working across ${city}` : "Working close to home"),
    body: (place: string | null) =>
      place
        ? `We take on jobs in ${place} and nearby. Not sure we reach you? Put your ZIP code in the estimate form.`
        : "We take on jobs across the local area. Not sure we reach you? Put your ZIP code in the estimate form.",
    list: "Areas we serve",
    map: (place: string) => `Map of ${place}`,
  },
  faq: {
    title: "Before you hire a contractor",
    items: [
      {
        q: "How much will my project cost?",
        a: "It depends on the size, the materials and the condition of the space. After a visit, you get a written price for your job.",
      },
      {
        q: "Will I need a permit?",
        a: "Some jobs need one, and the rules differ by city. Before work starts, we check what yours needs and agree who will apply for it.",
      },
      {
        q: "Who buys the materials?",
        a: "Either of us can. The written estimate shows which materials are included and which ones you'll buy.",
      },
      {
        q: "Can I stay home during the work?",
        a: "Often, yes. Before we start, we go over the dust, the noise, and any time without water or power.",
      },
    ],
    proofQuestion: "Can I see proof of license and insurance?",
    proofAnswer: (license: string | null) =>
      license
        ? `Our license is ${license}. Ask us for current proof of insurance before you sign.`
        : "License rules depend on your state and the type of work. Before you sign, ask us for proof of insurance and any license your job requires.",
  },
  contact: {
    title: "Ready when you are",
    body: (name: string) => `Tell ${name} what you want to change, and start with a free estimate.`,
  },
  footer: {
    label: "Footer menu",
    photos: "Photos are stock images from Unsplash and don't show this company's work.",
  },
};

export type Copy = typeof en;

const es: Copy = {
  pageTitle: (place) => (place ? `Contratista de casas en ${place}` : "Contratista de casas"),
  banner: (name) =>
    name
      ? `Demo de Sarmad Rehan. Sitio web de muestra creado para ${name}; no es su sitio oficial.`
      : "Demo de Sarmad Rehan. Sitio web de muestra para un contratista; no es una empresa real.",
  skip: "Ir al contenido",
  yourArea: "tu zona",
  license: (value) => `Licencia: ${value}`,
  nav: {
    label: "Menú principal",
    open: "Abrir menú",
    close: "Cerrar menú",
    top: "Volver arriba",
    language: "Idioma",
    services: "Servicios",
    process: "Cómo trabajamos",
    area: "Zona de servicio",
    faq: "Preguntas",
  },
  actions: {
    estimate: "Pide un estimado gratis",
    estimateShort: "Estimado gratis",
    call: "Llamar",
    text: "Mensaje",
    email: "Correo",
    close: "Cerrar",
  },
  hero: {
    title: "Bien medido. Bien hecho.",
    allServices: "Remodelación, reparaciones y ampliaciones",
    more: "más",
    photoAlt: "Una mano mide tablas de madera con una cinta métrica amarilla",
    intro: (what, where) =>
      `${what} en ${where}. Cuéntanos qué necesitas y recibe un estimado gratis por escrito antes de empezar la obra.`,
  },
  slider: {
    label: "Compara la cocina antes y después de la remodelación",
    value: (percent) => `${percent}% remodelada`,
    before: "Antes",
    after: "Después",
    hint: "Jala la cinta métrica para remodelar la cocina.",
    note: "Ilustración: aquí van las fotos de tus proyectos.",
    beforeAlt: "Dibujo de una cocina antigua con gabinetes de roble, una puerta chueca y piso de vinilo a cuadros",
    afterAlt: "Dibujo de la misma cocina remodelada con gabinetes oscuros, azulejos, luces nuevas y piso de madera",
  },
  services: {
    title: "Lo que construimos y reparamos",
    intro: "Elige un trabajo para empezar tu estimado. Puedes agregar más de uno.",
    ask: "Pedir estimado",
    items: {
      kitchen: {
        name: "Cocinas",
        inList: "cocinas",
        detail: "Gabinetes, cubiertas, azulejos, iluminación y cambios de distribución.",
        alt: "Una cocina luminosa con una isla grande de mármol",
      },
      bath: {
        name: "Baños",
        inList: "baños",
        detail: "Regaderas a nivel de piso, cambio de tina a regadera, azulejos, lavabos y medios baños.",
        alt: "Un baño de piedra oscura con lavabo doble y regadera abierta",
      },
      flooring: {
        name: "Pisos y escaleras",
        inList: "pisos",
        detail: "Madera, azulejo, vinilo, y escaleras que cambian de alfombra a madera.",
        alt: "Una sala vacía con piso de madera en espiga y chimenea",
      },
      outdoor: {
        name: "Patios y pérgolas",
        inList: "patios",
        detail: "Concreto, patios techados, pérgolas, terrazas y cocinas al aire libre.",
        alt: "Una pérgola de madera sobre un patio de ladrillo con una banca y un asador",
      },
      roofing: {
        name: "Techos",
        inList: "techos",
        detail: "Reparación de goteras, techos nuevos y daños por tormenta.",
        alt: "Techadores con arneses de seguridad trabajando en un techo de tejas",
      },
      additions: {
        name: "Ampliaciones y estructura",
        inList: "ampliaciones",
        detail: "Cuartos nuevos, conversión de garajes y estructura de madera.",
        alt: "Un trabajador con casco sobre la estructura de una casa",
      },
      electrical: {
        name: "Electricidad",
        inList: "trabajos eléctricos",
        detail: "Paneles eléctricos, circuitos nuevos, y luces empotradas o bajo los gabinetes.",
        alt: "Un electricista con casco y guantes trabajando en una caja en la pared",
      },
      painting: {
        name: "Drywall y pintura",
        inList: "pintura",
        detail: "Reparación de drywall, textura, molduras, y pintura interior o exterior.",
        alt: "Un rodillo en una bandeja de pintura blanca",
      },
      commercial: {
        name: "Locales comerciales",
        inList: "renovación de locales",
        detail: "Adaptación y renovación de oficinas, tiendas y restaurantes.",
        alt: "Un salón grande en renovación, con ventanas en arco y una escalera",
      },
    },
  },
  process: {
    title: "De la primera visita a la revisión final",
    steps: [
      { title: "Vemos el trabajo", body: "Visitamos, medimos y escuchamos lo que quieres. El estimado es gratis." },
      { title: "Lo recibes por escrito", body: "El trabajo, el precio y las fechas quedan por escrito antes de empezar." },
      { title: "Construimos", body: "Sabes quién estará en la obra y qué sigue en cada etapa." },
      { title: "Lo revisamos juntos", body: "Recorremos contigo el trabajo terminado y corregimos lo que quede en la lista." },
    ],
  },
  form: {
    title: "Cuéntanos qué necesitas",
    intro: "Unos cuantos datos nos ayudan a planear la primera visita. El estimado es gratis.",
    photos: "¿Tienes fotos del espacio? Mándalas por mensaje:",
    work: "¿Qué trabajo necesitas?",
    workHint: "Elige uno o más.",
    workError: "Elige al menos un trabajo para saber qué debemos estimar.",
    property: "¿Dónde es el trabajo?",
    properties: { house: "Casa", apartment: "Apartamento o condominio", business: "Negocio" },
    timing: "¿Cuándo quieres empezar?",
    timings: { soon: "Lo antes posible", months: "En 1 a 3 meses", planning: "Solo estoy planeando" },
    zip: "Código postal",
    zipTitle: "Escribe un código postal de 5 dígitos",
    name: "Tu nombre",
    phone: "Número de teléfono",
    phoneTitle: "Escribe un número de teléfono con código de área",
    notes: "Sobre el trabajo (opcional)",
    notesPlaceholder: "Medidas, qué hay ahora y qué te gustaría cambiar",
    demoNote: "Este es un formulario de muestra: no se envía nada.",
  },
  dialog: {
    title: "No se envió nada",
    body: (name) => `Esta es una demo. En el sitio real, ${name} recibiría:`,
    reach: "Datos de contacto en esta página:",
  },
  area: {
    title: (city) => (city ? `Trabajamos en todo ${city}` : "Trabajamos cerca de ti"),
    body: (place) =>
      place
        ? `Hacemos trabajos en ${place} y sus alrededores. ¿No sabes si llegamos a tu zona? Escribe tu código postal en el formulario.`
        : "Hacemos trabajos en toda la zona. ¿No sabes si llegamos a la tuya? Escribe tu código postal en el formulario.",
    list: "Zonas donde trabajamos",
    map: (place) => `Mapa de ${place}`,
  },
  faq: {
    title: "Antes de contratar",
    items: [
      {
        q: "¿Cuánto costará mi proyecto?",
        a: "Depende del tamaño, los materiales y el estado del espacio. Después de la visita recibes por escrito el precio de tu proyecto.",
      },
      {
        q: "¿Necesito un permiso?",
        a: "Algunos trabajos lo necesitan y las reglas cambian según la ciudad. Antes de empezar, revisamos qué necesita el tuyo y acordamos quién lo tramita.",
      },
      {
        q: "¿Quién compra los materiales?",
        a: "Podemos comprarlos nosotros o puedes comprarlos tú. El estimado por escrito indica cuáles están incluidos y cuáles compras tú.",
      },
      {
        q: "¿Puedo quedarme en casa durante la obra?",
        a: "Muchas veces sí. Antes de empezar hablamos del polvo, el ruido y los momentos sin agua o electricidad.",
      },
    ],
    proofQuestion: "¿Puedo ver comprobantes de licencia y seguro?",
    proofAnswer: (license) =>
      license
        ? `Nuestra licencia es ${license}. Antes de firmar, pídenos un comprobante de seguro vigente.`
        : "Las reglas de licencia dependen del estado y del tipo de trabajo. Antes de firmar, pídenos el comprobante de seguro y cualquier licencia que tu trabajo requiera.",
  },
  contact: {
    title: "Empezamos cuando quieras",
    body: (name) => `Cuéntale a ${name} qué quieres cambiar y empieza con un estimado gratis.`,
  },
  footer: {
    label: "Menú del pie de página",
    photos: "Las fotos son imágenes de archivo de Unsplash y no muestran trabajos de esta empresa.",
  },
};

export const copy: Record<Lang, Copy> = { en, es };
