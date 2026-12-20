import type {
  ActivityItem,
  AdultTrainingItem,
  AnnouncementItem,
  DueItem,
  FieldLibraryItem,
  JournalEntry,
  MajorEventInfo,
  MajorEventUserState,
  MedicalAccessTrace,
  MedicalRecordState,
  OrganizationMetric,
  PassportEntry,
  PatrolProposal,
  ProgressionItem,
  UnitInfo,
} from './agsch-domain'

export const FALLBACK_ORGANIZATIONS: OrganizationMetric[] = [
  {
    id: 1,
    slug: 'agsch-nacional',
    name: 'Asociación de Guías y Scouts de Chile',
    level: 'nacional',
    region_cl: 'Metropolitana',
    commune_cl: 'Providencia',
    active_members_count: 54200,
    adults_certified_pct: 86.5,
  },
  {
    id: 2,
    slug: 'zona-santiago-oriente',
    name: 'Zona Santiago Oriente',
    level: 'zona',
    region_cl: 'Metropolitana',
    commune_cl: 'Ñuñoa',
    active_members_count: 4820,
    adults_certified_pct: 89.2,
  },
  {
    id: 3,
    slug: 'distrito-cordillera',
    name: 'Distrito Cordillera',
    level: 'distrito',
    region_cl: 'Metropolitana',
    commune_cl: 'La Reina',
    active_members_count: 980,
    adults_certified_pct: 91.0,
  },
  {
    id: 4,
    slug: 'grupo-arrayan',
    name: 'Grupo Arrayán',
    level: 'grupo',
    region_cl: 'Metropolitana',
    commune_cl: 'La Reina',
    active_members_count: 124,
    adults_certified_pct: 94.4,
  },
]

export const FALLBACK_UNITS: UnitInfo[] = [
  { id: 1, name: 'Bandada Quillay', branch: 'golondrinas', meeting_schedule: 'Sábados 10:00 a 12:30', meeting_location: 'Sede Grupo Arrayán · Patio Norte' },
  { id: 2, name: 'Manada Peumayén', branch: 'lobatos', meeting_schedule: 'Sábados 10:00 a 12:30', meeting_location: 'Sede Grupo Arrayán · Prado Central' },
  { id: 3, name: 'Compañía Cóndor', branch: 'guias', meeting_schedule: 'Sábados 10:00 a 13:00', meeting_location: 'Sede Grupo Arrayán · Salón Cordillera' },
  { id: 4, name: 'Tropa Araucaria', branch: 'scouts', meeting_schedule: 'Sábados 10:00 a 13:00', meeting_location: 'Sede Grupo Arrayán · Bosquecillo' },
  { id: 5, name: 'Avanzada Fitz Roy', branch: 'pioneros', meeting_schedule: 'Sábados 14:30 a 17:30', meeting_location: 'Sede Grupo Arrayán · Taller Pioneros' },
  { id: 6, name: 'Clan Antares', branch: 'caminantes', meeting_schedule: 'Sábados 15:00 a 18:00', meeting_location: 'Sede Grupo Arrayán · Espacio Clan' },
]

export const FALLBACK_ACTIVITIES: ActivityItem[] = [
  {
    id: 1,
    title: 'Campamento de verano',
    scope: 'grupo',
    branch: null,
    starts_at: '2027-01-09T11:00:00Z',
    ends_at: '2027-01-11T21:00:00Z',
    location: 'Valle del Elqui, Coquimbo',
    description:
      'Salida el sábado a las 08:00 desde la sede (presentación 07:40). Regreso el lunes a las 18:00. Traslado en bus y alimentación incluidos. Aporte de ejemplo de $25.000. Responde antes del 3 de enero.',
    cost_clp: 25000,
    rsvp_deadline: '2027-01-03T23:59:00Z',
    is_camp: true,
    is_featured: true,
    gear_template: [
      'Saco de dormir y aislante',
      'Linterna frontal y pilas de repuesto',
      'Botella reutilizable (1L)',
      'Sombrero y protector solar FPS 50+',
      'Parka y ropa de recambio',
      'Plato, taza y cubiertos reutilizables',
    ],
  },
  {
    id: 2,
    title: 'Taller de orientación y cartografía',
    scope: 'unidad',
    branch: 'guias',
    starts_at: '2027-01-16T13:00:00Z',
    ends_at: '2027-01-16T16:00:00Z',
    location: 'Sede del grupo · La Reina',
    description:
      'Trae una brújula si tienes. Practicaremos lectura de cartas topográficas IGM y trazado de rutas en patrullas. Actividad sin costo.',
    cost_clp: 0,
    rsvp_deadline: '2027-01-14T23:00:00Z',
    is_camp: false,
    is_featured: false,
    gear_template: ['Brújula (opcional)', 'Cuaderno de bitácora y lápiz', 'Botella con agua', 'Pañolin y uniforme de unidad'],
  },
  {
    id: 3,
    title: 'Jornada de servicio y sendero',
    scope: 'distrito',
    branch: null,
    starts_at: '2027-01-23T12:00:00Z',
    ends_at: '2027-01-23T15:30:00Z',
    location: 'Parque Mahuida · La Reina',
    description:
      'Recuperaremos y señalizaremos el sendero interpretativo junto a otros grupos del Distrito Cordillera. Trae guantes de trabajo y agua. Actividad sin costo.',
    cost_clp: 0,
    rsvp_deadline: '2027-01-20T23:00:00Z',
    is_camp: false,
    is_featured: false,
    gear_template: ['Guantes de trabajo', 'Botella de agua', 'Zapatillas de trekking', 'Bloqueador solar y gorro'],
  },
]

export const FALLBACK_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 1,
    scope: 'grupo',
    category: 'urgente',
    title: 'Cambió la hora de salida al Valle del Elqui',
    body: 'El bus saldrá de la sede a las 08:00 del sábado 9 de enero. Nos reuniremos a las 07:40 para cargar mochilas y revisar autorizaciones digitales.',
    published_at: '2026-12-19T21:30:00Z',
  },
  {
    id: 2,
    scope: 'unidad',
    category: 'consejo',
    title: 'Consejo de patrulla · Propuestas febrero',
    body: 'Envía desde Mi Grupo tu propuesta de actividad para el ciclo de programa de febrero antes del próximo sábado.',
    published_at: '2026-12-17T17:00:00Z',
  },
]

export const FALLBACK_LIBRARY: FieldLibraryItem[] = [
  {
    id: 1,
    slug: 'leer-el-terreno',
    category: 'tecnica',
    branch_target: 'guias,scouts',
    title: 'Leer el terreno y la carta topográfica',
    subtitle: 'Orientación · 20 min',
    duration_minutes: 20,
    content:
      'En la sede o terreno, dibujen un plano del patio y elijan tres referencias visibles. Intercambien planos entre patrullas e intenten identificar los puntos usando rumbo magnético y paso talonado.',
    tags: ['orientacion', 'brujula', 'mapas'],
    offline_ready: true,
  },
]

export const FALLBACK_MAJOR_EVENT: MajorEventInfo = {
  id: 1,
  slug: 'jamboree-polonia-2027',
  name: '26° Jamboree Scout Mundial · Polonia 2027',
  subtitle: 'Bravely · Contingente de la Asociación de Guías y Scouts de Chile',
  country: 'Polonia',
  city: 'Gdańsk (Isla Sobieszewo)',
  starts_on: '2027-07-30',
  ends_on: '2027-08-08',
  delegation_name: 'Contingente Chileno AGSCh · Tropa Cordillera Sur',
  total_fee_clp: 3450000,
  itinerary: [
    { date: '27 Jul 2027', title: 'Despegue Santiago (SCL) → Varsovia', detail: 'Encuentro en Terminal Internacional 4 horas antes con uniforme oficial del contingente.' },
    { date: '28-29 Jul 2027', title: 'Pre-Tour cultural en Varsovia y Gdańsk', detail: 'Recorrido histórico, integración de patrullas y acreditación previa.' },
    { date: '30 Jul 2027', title: 'Ceremonia de Apertura en Isla Sobieszewo', detail: 'Armado de subcampo y bienvenida a más de 40.000 jóvenes del mundo.' },
    { date: '01-07 Ago 2027', title: 'Módulos de programa, Día Cultural y Servicio', detail: 'Navegación en el Báltico, Aldea Global de Desarrollo y Muestra Chilena.' },
    { date: '08 Ago 2027', title: 'Ceremonia de Clausura y retorno', detail: 'Entrega de certificado oficial de participación y regreso a Chile.' },
  ],
  required_documents: [
    { key: 'pasaporte', label: 'Pasaporte vigente (mín. feb 2028)', required: true },
    { key: 'autorizacion_notarial', label: 'Autorización notarial de salida del país', required: true },
    { key: 'ficha_medica_intl', label: 'Ficha médica internacional visada', required: true },
    { key: 'seguro_viaje', label: 'Certificado de seguro médico internacional', required: true },
    { key: 'curso_safe', label: 'Certificado Safe from Harm (WOSM)', required: true },
  ],
}

export const INITIAL_PROGRESSION: ProgressionItem[] = [
  {
    id: 'prog-1',
    area: 'creatividad',
    item_type: 'desafio',
    title: 'Guiar a mi patrulla con mapa y brújula',
    description: 'Preparar el recorrido del primer tramo en el Valle del Elqui leyendo curvas de nivel y referencias naturales.',
    progress_pct: 65,
    status: 'en_curso',
  },
  {
    id: 'prog-2',
    area: 'sociabilidad',
    item_type: 'especialidad',
    title: 'Especialidad de Primeros Auxilios en Terreno',
    description: 'Armar botiquín de patrulla, protocolo PAS y vendajes básicos evaluados junto al equipo de unidad.',
    progress_pct: 80,
    status: 'en_curso',
  },
  {
    id: 'prog-3',
    area: 'caracter',
    item_type: 'etapa',
    title: 'Etapa de Progresión · Aventura',
    description: 'Evaluación semestral de objetivos personales junto a la patrulla y guiadora acompañante.',
    progress_pct: 100,
    status: 'logrado',
  },
  {
    id: 'prog-4',
    area: 'corporalidad',
    item_type: 'insignia',
    title: 'Insignia Vida al Aire Libre · Nivel 2',
    description: 'Cocina de campamento con bajo impacto, armado seguro de carpa y gestión responsable de residuos.',
    progress_pct: 45,
    status: 'en_curso',
  },
]

export const INITIAL_JOURNAL: JournalEntry[] = [
  {
    id: 'j-1',
    title: 'Caminata Quebrada de Macul',
    reflection: 'Aprendí a calcular los tiempos de caminata según el desnivel. Me gustaría practicar más cómo orientar el mapa sin mirar el celular.',
    created_at: '2026-11-28T19:00:00Z',
    shared_with_leader: false,
  },
  {
    id: 'j-2',
    title: 'Fogón de aniversario Grupo Arrayán',
    reflection: 'Nuestra patrulla preparó una dinámica nueva para las Golondrinas y resultó increíble. Me sentí más segura hablando frente al grupo.',
    created_at: '2026-10-18T21:00:00Z',
    shared_with_leader: true,
  },
]

export const INITIAL_PASSPORT: PassportEntry[] = [
  {
    id: 'p-1',
    entry_type: 'campamento',
    title: 'Campamento de Invierno · Cajón del Maipo',
    location: 'San Alfonso, Región Metropolitana',
    event_date: '2026-07-18',
    nights_camped: 3,
    kilometers_hiked: 14.5,
    service_hours: 2,
    notes: 'Primer campamento con nevazón leve. Armamos refugio de patrulla y cocina en altura.',
  },
  {
    id: 'p-2',
    entry_type: 'servicio',
    title: 'Reforestación nativa Parque Mahuida',
    location: 'La Reina, Santiago',
    event_date: '2026-05-09',
    nights_camped: 0,
    kilometers_hiked: 4.2,
    service_hours: 6,
    notes: 'Plantamos 45 quillayes y peumos junto a familias del Distrito Cordillera.',
  },
  {
    id: 'p-3',
    entry_type: 'evento_nacional',
    title: 'Moot y Jamboree Nacional · Picarquín',
    location: 'San Francisco de Mostazal, O’Higgins',
    event_date: '2025-01-22',
    nights_camped: 7,
    kilometers_hiked: 32.0,
    service_hours: 8,
    notes: 'Intercambio de pañolines con patrullas de Arica, Valdivia y Punta Arenas.',
  },
  {
    id: 'p-4',
    entry_type: 'promesa',
    title: 'Promesa de Guía · Compañía Cóndor',
    location: 'Cerro Pochoco · La Reina',
    event_date: '2024-04-13',
    nights_camped: 1,
    kilometers_hiked: 6.5,
    service_hours: 0,
    notes: 'Ceremonia al amanecer junto a toda la unidad y mi familia.',
  },
  {
    id: 'p-5',
    entry_type: 'cambio_unidad',
    title: 'Paso de Bandada Quillay a Compañía Cóndor',
    location: 'Sede Grupo Arrayán',
    event_date: '2023-11-25',
    nights_camped: 4,
    kilometers_hiked: 11.0,
    service_hours: 4,
    notes: 'Cierre de mi etapa en Golondrinas e inicio de aventuras en Compañía.',
  },
]

export const INITIAL_PROPOSALS: PatrolProposal[] = [
  {
    id: 'prop-1',
    patrol_name: 'Patrulla Cóndor',
    author_name: 'Antonia G.',
    title: 'Taller nocturno de astronomía en el Elqui',
    proposal: 'Aprovechar los cielos despejados del Valle del Elqui para aprender constelaciones australes y orientación nocturna sin apps.',
    votes: 9,
    status: 'aprobada',
  },
  {
    id: 'prop-2',
    patrol_name: 'Patrulla Albatros',
    author_name: 'Emilia S.',
    title: 'Cocina sin utensilios para la jornada de febrero',
    proposal: 'Preparar pan cazador y brochetas vegetales en patrullas aplicando técnica de fuego mínimo.',
    votes: 6,
    status: 'en_revision',
  },
]

export const INITIAL_MEDICAL: MedicalRecordState = {
  memberName: 'Antonia González',
  blood_type: 'O+',
  allergies: 'Polen estacional (rinitis leve). Sin alergias alimentarias.',
  medications: 'Loratadina 10mg solo en caso de congestión (autorizado por apoderada).',
  dietary_notes: 'Alimentación general. Prefiere alternativas bajas en lactosa en desayunos.',
  health_insurance: 'FONASA Tramo B · Seguro Escolar + Seguro Accidentes AGSCh vigente',
  emergency_contact_name: 'Paula Morales',
  emergency_contact_phone: '+56 9 8412 3390',
  emergency_contact_relation: 'Madre / Apoderada titular',
  updated_at: '2026-12-10T15:20:00Z',
}

export const INITIAL_MEDICAL_LOGS: MedicalAccessTrace[] = [
  {
    id: 'log-1',
    leader_name: 'Diego Rojas (Dirigente Compañía)',
    reason: 'Revisión previa de menú y botiquín · Campamento de verano',
    accessed_at: '2026-12-18T19:42:00Z',
  },
]

export const INITIAL_DUES: DueItem[] = [
  {
    id: 'due-1',
    concept: 'Registro Institucional AGSCh 2027',
    period_label: 'Anual 2027',
    amount_clp: 18500,
    due_date: '2027-03-31',
    status: 'pagada',
  },
  {
    id: 'due-2',
    concept: 'Aporte Campamento de Verano · Valle del Elqui',
    period_label: 'Enero 2027',
    amount_clp: 25000,
    due_date: '2027-01-03',
    status: 'pendiente',
  },
  {
    id: 'due-3',
    concept: 'Cuota Mensual Grupo Arrayán',
    period_label: 'Diciembre 2026',
    amount_clp: 8000,
    due_date: '2026-12-15',
    status: 'pagada',
  },
]

export const INITIAL_TRAINING: AdultTrainingItem[] = [
  {
    id: 'tr-1',
    course_name: 'Protección de la Niñez y Juventud (Safe from Harm)',
    level: 'proteccion',
    certificate_code: 'AGSCH-SFH-2026-8841',
    status: 'vigente',
    completed_at: '2026-04-14',
    expires_at: '2028-04-14',
  },
  {
    id: 'tr-2',
    course_name: 'Curso Inicial · Método Guía y Scout',
    level: 'inicial',
    certificate_code: 'AGSCH-INI-2024-3190',
    status: 'completado',
    completed_at: '2024-08-22',
    expires_at: null,
  },
  {
    id: 'tr-3',
    course_name: 'Curso Medio Rama Guías (IM Nivel 1)',
    level: 'medio',
    certificate_code: 'AGSCH-MED-2025-1102',
    status: 'completado',
    completed_at: '2025-11-09',
    expires_at: null,
  },
  {
    id: 'tr-4',
    course_name: 'Curso Avanzado · Insignia de Madera',
    level: 'avanzado',
    certificate_code: 'EN-PROGRESO-2027',
    status: 'en_curso',
    completed_at: null,
    expires_at: null,
  },
]

export const INITIAL_JAMBOREE_STATE: MajorEventUserState = {
  registered: true,
  role_in_event: 'participante',
  subcamp_name: 'Subcampo Báltico · Sector Cordillera',
  patrol_delegation: 'Tropa Chile 04 · Patrulla Araucaria',
  paid_clp: 1850000,
  docs_done: {
    pasaporte: true,
    autorizacion_notarial: false,
    ficha_medica_intl: true,
    seguro_viaje: true,
    curso_safe: true,
  },
  qr_token: 'WSJ27-CL-AGSCH-4812-P04',
  status: 'inscrito',
}

export const UNIT_ROSTER_DEMO = [
  { id: 'antonia', name: 'Antonia González', patrol: 'Patrulla Cóndor', isSelf: true },
  { id: 'joaquin', name: 'Joaquín Morales', patrol: 'Patrulla Cóndor', isSelf: false },
  { id: 'emilia', name: 'Emilia Soto', patrol: 'Patrulla Albatros', isSelf: false },
  { id: 'tomas', name: 'Tomás Rivera', patrol: 'Patrulla Albatros', isSelf: false },
  { id: 'valentina', name: 'Valentina Paredes', patrol: 'Patrulla Cóndor', isSelf: false },
]
