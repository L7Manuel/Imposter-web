export interface GameModeItem {
  number: string;
  title: string;
  summary: string;
  detail: string;
  spanTwo?: boolean;
}

export const GAME_MODES: GameModeItem[] = [
  {
    number: '01',
    title: 'Presencial Pass & Play',
    summary:
      'Pasa un solo teléfono en la mesa con configuración en 3 pasos: jugadores (Mezclar), reglas y categorías. Los agentes protegen el secreto mientras el impostor improvisa.',
    detail: '3–6 jugadores gratis · Hasta 15 en PRO · Sin internet',
    spanTwo: true,
  },
  {
    number: '02',
    title: 'Salas Online (4 letras y QR)',
    summary:
      'Crea una sala privada con código de 4 letras o QR para jugar por WhatsApp, Discord o Zoom con reloj y votación en vivo.',
    detail: 'Gratis y PRO · Votación simultánea',
  },
  {
    number: '03',
    title: 'Escáner Biométrico Despejado',
    summary:
      'Visor superior y sensor inferior para apoyar el pulgar sin tapar la palabra secreta. Incluye Modo Oscuro, Modo Claro y Rendimiento.',
    detail: 'Hold-to-Reveal · Cero miradas accidentales',
  },
  {
    number: '04',
    title: '12 Categorías y +610 Palabras',
    summary:
      'Catálogo curado con contador de palabras libres para evitar repeticiones: 3 categorías base gratis y 9 exclusivas PRO con Criollo VE y Fiesta +18.',
    detail: '150 palabras gratis · +410 PRO · 60 Fiesta +18 con PIN',
    spanTwo: true,
  },
];

export interface CategoryCatalog {
  freeTitle: string;
  freeDetail: string;
  freeList: string[];
  proTitle: string;
  proDetail: string;
  proList: string[];
}

export const CATEGORY_CATALOG: CategoryCatalog = {
  freeTitle: '3 Categorías Base (Gratis)',
  freeDetail: '150 palabras listas para jugar',
  freeList: ['Comida', 'Lugares', 'Animales'],
  proTitle: '9 Categorías Exclusivas (Party Pass PRO)',
  proDetail: '+410 palabras + 60 de Fiesta +18 con PIN de 4 dígitos',
  proList: [
    'Criollo VE',
    'Cine y Series',
    'Deportes',
    'Videojuegos y Geek',
    'Profesiones',
    'Objetos',
    'Música y Artistas',
    'Países y Maravillas',
    'Fiesta +18 (PIN parental)',
  ],
};

export interface SpecialRoleItem {
  name: string;
  tier: string;
  summary: string;
}

export const SPECIAL_ROLES: SpecialRoleItem[] = [
  {
    name: 'Pista Camaleón',
    tier: 'PRO',
    summary: 'Entrega al impostor una palabra señuelo de la misma categoría para camuflarse.',
  },
  {
    name: 'El Bufón',
    tier: 'PRO',
    summary: 'Conoce el secreto y gana en solitario si logra parecer sospechoso y ser votado.',
  },
  {
    name: 'Modo Cómplice / Caos',
    tier: 'Gratis y PRO',
    summary: 'Añade alianzas encubiertas o giros imprevistos que rompen las estrategias seguras.',
  },
  {
    name: 'Última Oportunidad',
    tier: 'Gratis y PRO',
    summary: 'Si descubren al impostor, elige entre 5 botones táctiles para robar la victoria.',
  },
  {
    name: 'Eventos Relámpago y Ruleta',
    tier: 'PRO',
    summary: 'Modificadores dinámicos de ronda y retos rápidos para subir la tensión de la mesa.',
  },
];

export interface RuleStep {
  step: string;
  title: string;
  description: string;
}

export const RULE_STEPS: RuleStep[] = [
  {
    step: '01',
    title: 'Configura en 3 pasos',
    description:
      'Agrega de 3 a 15 jugadores (botón Mezclar), define impostores, minutos y roles, y elige categoría.',
  },
  {
    step: '02',
    title: 'Escanea sin tapar',
    description:
      'Apoya el pulgar abajo: los agentes ven el secreto arriba y el impostor ve su Tarjeta Roja.',
  },
  {
    step: '03',
    title: 'Debate y expulsa',
    description:
      'Cada jugador da una pista breve antes de que acabe el reloj y el grupo vota en mesa u online.',
  },
  {
    step: '04',
    title: 'Última Oportunidad',
    description:
      'Si descubren al impostor, tiene 1 intento entre 5 palabras táctiles para robar la partida.',
  },
];

export interface UseCaseItem {
  number: string;
  title: string;
  description: string;
}

export const GAME_USE_CASES: UseCaseItem[] = [
  {
    number: '01',
    title: 'Sobremesas y reuniones sin Wi-Fi',
    description:
      'Saca un solo Android, elige Pass & Play y en 30 segundos tienes a toda la mesa debatiendo.',
  },
  {
    number: '02',
    title: 'Llamadas de Discord, WhatsApp o Zoom',
    description:
      'Comparte el código de 4 letras o el QR para que cada quien escanee su rol desde casa.',
  },
  {
    number: '03',
    title: 'Previas y fiestas (+18 protegido)',
    description:
      'Activa Criollo VE, Pista Camaleón o Fiesta +18 con PIN parental cuando el grupo pide más intensidad.',
  },
];

export interface CleanExperiencePillar {
  number: string;
  title: string;
  description: string;
  tag: string;
}

export const CLEAN_EXPERIENCE_PILLARS: CleanExperiencePillar[] = [
  {
    number: '01',
    title: 'Sin interrupciones',
    description:
      'Cero ventanas emergentes ni anuncios de terceros cortando el ritmo cada dos minutos.',
    tag: 'Ritmo de partida intacto',
  },
  {
    number: '02',
    title: 'Beneficio PRO (Party Pass)',
    description:
      'Con Edición Fundador o Party Pass PRO juegas 100% libre de cualquier franja promocional.',
    tag: 'Franja de patrocinio oculta',
  },
  {
    number: '03',
    title: 'Franja de patrocinio sutil',
    description:
      'En acceso gratuito solo aparece una franja discreta para marcas aliadas o creadores asociados.',
    tag: 'Patrocinio interno curado',
  },
];

export interface PlatformDownload {
  id: 'android';
  label: string;
  packageName: string;
  version: string;
  size: string;
  requirement: string;
  ctaLabel: string;
  downloadUrl: string;
  notes: string[];
}

export const ANDROID_DOWNLOAD: PlatformDownload = {
  id: 'android',
  label: 'Android APK',
  packageName: 'Imposter-v2.1.0.apk',
  version: '2.1.0',
  size: '18.4 MB',
  requirement: 'Requiere Android 8.0 o superior · Prueba Gratuita VIP de 1 Ronda Completa incluida',
  ctaLabel: 'Descargar APK (Android)',
  downloadUrl:
    'https://drive.google.com/drive/folders/1gvy_BL53ifI5fwuIiDF1WJz-zmY8kOM1?usp=drive_link',
  notes: [
    '12 Categorías Oficiales y +610 palabras (incluye Criollo VE y Fiesta +18 con PIN).',
    'Salas Online de 4 letras + QR, Pista Camaleón, El Bufón y Última Oportunidad.',
    'Escáner Biométrico Despejado de 2 zonas con Modo Oscuro, Claro y Rendimiento.',
  ],
};

export interface InstallStep {
  step: string;
  title: string;
  description: string;
}

export const ANDROID_INSTALL_STEPS: InstallStep[] = [
  {
    step: '01',
    title: 'Permitir orígenes desconocidos',
    description:
      'Al abrir Imposter.apk verás el aviso estándar de seguridad de Android. Pulsa en Configuración o Ajustes.',
  },
  {
    step: '02',
    title: 'Autorizar navegador o Drive',
    description:
      'Activa "Permitir desde esta fuente" en Chrome, Google Drive o el gestor de archivos usado.',
  },
  {
    step: '03',
    title: 'Instalar y jugar',
    description:
      'Vuelve atrás y pulsa Instalar. La app queda lista al instante sin crear cuentas obligatorias.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const ANDROID_FAQ_ITEMS: FaqItem[] = [
  {
    id: 'lifetime',
    question: '¿Por qué un pago único de $9.80 USD en lugar de suscripción?',
    answer:
      'La Edición Fundador (#001 al #100) te da licencia vitalicia de Party Pass PRO con un solo pago: hasta 15 jugadores, las 12 categorías (+610 palabras), roles PRO y 0% patrocinio para siempre.',
  },
  {
    id: 'recovery',
    question: '¿Qué pasa si cambio de teléfono o reinstalo el APK? ¿Pierdo mi licencia?',
    answer:
      'No. A cada Miembro Fundador (#001 al #100) se le hace seguimiento directo para que conserve su acceso permanente aunque cambie de celular o reinstale la aplicación. Solo escribes al WhatsApp oficial del fundador con tu código de miembro.',
  },
  {
    id: 'friends',
    question: '¿Mis amigos también tienen que pagar para jugar?',
    answer:
      'No. El plan gratuito incluye Pass & Play (3 a 6 jugadores), Salas Online (4 letras y QR), 3 categorías base (150 palabras) y 1 Ronda VIP de prueba. Fundador además incluye 5 Pases Fiesta de 24h para regalar.',
  },
  {
    id: 'security',
    question: '¿Es seguro instalar el APK en Android?',
    answer:
      'Sí, el archivo está firmado digitalmente y libre de virus, rastreadores o publicidad intrusiva de terceros.',
  },
];

export const PAYMENT_METHODS = ['Pago Móvil', 'Binance'] as const;

export const OFFICIAL_CONTACTS = {
  founderName: 'Fundador de Imposter (Pase Fundador)',
  founderPhoneDisplay: '+58 424 112 0138',
  founderWhatsappUrl: 'https://wa.me/584241120138',
  marketingName: 'Especialista en Marketing (Publicidad y Alianzas)',
  marketingPhoneDisplay: '+58 424 313 0249',
  marketingWhatsappUrl: 'https://wa.me/584243130249',
};

export interface AdvertisingItem {
  number: string;
  title: string;
  description: string;
  detail: string;
  spanTwo?: boolean;
}

export const ADVERTISING_ADVANTAGES = [
  {
    title: 'Atención grupal compartida',
    description:
      'Cada partida reúne de 3 a 15 personas mirando, comentando y compartiendo el mismo entorno en mesa o por videollamada.',
  },
  {
    title: 'Cero rechazo publicitario',
    description:
      'Sin pop-ups invasivos ni cortes forzados: tu marca aparece de forma limpia y elegante dentro del flujo del juego.',
  },
  {
    title: 'Afinidad cultural y temática',
    description:
      'Audiencia joven y adulta conectada a categorías como Criollo VE, Videojuegos y Geek, Cine, Deportes y Fiesta +18.',
  },
];

export const ADVERTISING_FORMATS: AdvertisingItem[] = [
  {
    number: '01',
    title: 'Franja de Patrocinio Interno (House Ads)',
    description:
      'Presencia visual discreta y elegante dentro de la interfaz de las sesiones gratuitas de Imposter, respetando el diseño ciber-arcade sin interrumpir las rondas.',
    detail: 'Alta recordación visual · Integración nativa sin bloqueadores',
    spanTwo: true,
  },
  {
    number: '02',
    title: 'Categorías y Retos Patrocinados',
    description:
      'Asocia tu marca, producto o local a mazos temáticos, dinámicas de Ruleta de Retos o menciones especiales dentro de eventos de temporada.',
    detail: 'Ideal para lanzamientos, locales y consumo masivo',
  },
  {
    number: '03',
    title: 'Activaciones con Creadores y Comunidades',
    description:
      'Campañas conjuntas con streamers, torneos en Discord y dinámicas presenciales con Pases Fiesta de 24h personalizados para tu audiencia.',
    detail: 'Alcance orgánico en Discord, TikTok e Instagram',
  },
  {
    number: '04',
    title: 'Cobertura en la versión Android y próxima Web App',
    description:
      'Un mismo acuerdo puede abarcar visibilidad tanto en la app oficial de Android como en los próximos lanzamientos web y torneos oficiales.',
    detail: 'Reportes claros · Planes flexibles para marcas emergentes',
    spanTwo: true,
  },
];

export const ADVERTISING_FORMAT_OPTIONS = [
  'Franja de Patrocinio Interno',
  'Categoría o Reto Patrocinado',
  'Activación con Creadores / Evento',
] as const;

export const FOUNDER_STATS = {
  claimedSlots: 47,
  totalSlots: 100,
};

export interface TermsClause {
  number: string;
  title: string;
  body: string;
}

export const FOUNDER_TERMS_CLAUSES: TermsClause[] = [
  {
    number: '01',
    title: 'Acceso Vitalicio (Lifetime License)',
    body: 'La licencia de Fundador otorga acceso ilimitado a todas las funciones PRO actuales y futuras de Imposter en la plataforma web y PWA, sin pagos recurrentes ni suscripciones mensuales.',
  },
  {
    number: '02',
    title: 'Número Correlativo y Certificado',
    body: 'Cada miembro fundador recibe un número de registro único e intransferible (del #001 al #100 en su primera etapa) acompañado de una Carta de Membresía digital verificable.',
  },
  {
    number: '03',
    title: 'Pases de Invitado (Embajador)',
    body: 'Los 5 Pases Fiesta de 24 horas incluidos con la membresía son para uso personal del fundador, quien puede regalarlos o cederlos a amigos y familiares. Está prohibida la comercialización masiva o reventa automatizada de estos pases de cortesía.',
  },
  {
    number: '04',
    title: 'Beneficios de Comunidad (Rol VIP)',
    body: 'El acceso al canal exclusivo de Discord y los roles de comunidad están vinculados al cumplimiento de las normas de convivencia del servidor oficial de Imposter. El equipo se reserva el derecho de revocar privilegios de comunidad en caso de faltas graves o toxicidad.',
  },
  {
    number: '05',
    title: 'Naturaleza del Servicio',
    body: 'Imposter se provee "tal cual" y "según disponibilidad". El equipo se compromete a mantener los servidores de juego accesibles y funcionales para garantizar la continuidad de las partidas online y locales.',
  },
];
