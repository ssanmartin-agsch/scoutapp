export type MemberRole = 'joven' | 'familia' | 'dirigente' | 'responsable'

export type BranchKey =
  | 'golondrinas'
  | 'lobatos'
  | 'guias'
  | 'scouts'
  | 'pioneros'
  | 'caminantes'

export type NavTab = 'inicio' | 'agenda' | 'grupo' | 'camino' | 'explorar'

export interface BranchTheme {
  key: BranchKey
  label: string
  unitLabel: string
  teamLabel: string
  ages: string
  motto: string
  accent: string
  soft: string
  ink: string
  badgeBg: string
  sampleUnit: string
  sampleTeam: string
}

export const BRANCH_THEMES: Record<BranchKey, BranchTheme> = {
  golondrinas: {
    key: 'golondrinas',
    label: 'Golondrinas',
    unitLabel: 'Bandada',
    teamLabel: 'Ronda',
    ages: '7 a 11 años',
    motto: 'Siempre Mejor',
    accent: '#0284C7',
    soft: '#E0F2FE',
    ink: '#0369A1',
    badgeBg: '#BAE6FD',
    sampleUnit: 'Bandada Quillay',
    sampleTeam: 'Ronda Copihue',
  },
  lobatos: {
    key: 'lobatos',
    label: 'Lobatos',
    unitLabel: 'Manada',
    teamLabel: 'Seisena',
    ages: '7 a 11 años',
    motto: 'Siempre Mejor',
    accent: '#D97706',
    soft: '#FEF3C7',
    ink: '#92400E',
    badgeBg: '#FDE68A',
    sampleUnit: 'Manada Peumayén',
    sampleTeam: 'Seisena Parda',
  },
  guias: {
    key: 'guias',
    label: 'Guías',
    unitLabel: 'Compañía',
    teamLabel: 'Patrulla',
    ages: '11 a 15 años',
    motto: 'Siempre Listas',
    accent: '#0F766E',
    soft: '#E6F7F4',
    ink: '#115E59',
    badgeBg: '#CCFBF1',
    sampleUnit: 'Compañía Cóndor',
    sampleTeam: 'Patrulla Cóndor',
  },
  scouts: {
    key: 'scouts',
    label: 'Scouts',
    unitLabel: 'Tropa',
    teamLabel: 'Patrulla',
    ages: '11 a 15 años',
    motto: 'Siempre Listos',
    accent: '#15803D',
    soft: '#DCFCE7',
    ink: '#166534',
    badgeBg: '#BBF7D0',
    sampleUnit: 'Tropa Araucaria',
    sampleTeam: 'Patrulla Puma',
  },
  pioneros: {
    key: 'pioneros',
    label: 'Pioneros',
    unitLabel: 'Avanzada',
    teamLabel: 'Comunidad',
    ages: '15 a 17 años',
    motto: 'Siempre Adelante',
    accent: '#B91C1C',
    soft: '#FEE2E2',
    ink: '#991B1B',
    badgeBg: '#FECACA',
    sampleUnit: 'Avanzada Fitz Roy',
    sampleTeam: 'Comunidad Alerce',
  },
  caminantes: {
    key: 'caminantes',
    label: 'Caminantes',
    unitLabel: 'Clan',
    teamLabel: 'Equipo',
    ages: '17 a 21 años',
    motto: 'Servir',
    accent: '#1D4ED8',
    soft: '#DBEAFE',
    ink: '#1E40AF',
    badgeBg: '#BFDBFE',
    sampleUnit: 'Clan Antares',
    sampleTeam: 'Equipo Travesía',
  },
}

export interface RoleMeta {
  key: MemberRole
  label: string
  personaName: string
  personaShort: string
  subtitle: string
  memberCode: string
  caminoLabel: string
  caminoHint: string
  roleBadge: string
}

export const ROLE_META: Record<MemberRole, RoleMeta> = {
  joven: {
    key: 'joven',
    label: 'Joven',
    personaName: 'Antonia González',
    personaShort: 'Antonia',
    subtitle: 'Grupo Arrayán · Compañía Cóndor',
    memberCode: 'AGSCH-2027-4812',
    caminoLabel: 'Mi camino',
    caminoHint: 'Progresión, bitácora y pasaporte',
    roleBadge: 'Guía · Patrulla Cóndor',
  },
  familia: {
    key: 'familia',
    label: 'Familia',
    personaName: 'Paula Morales',
    personaShort: 'Paula',
    subtitle: 'Grupo Arrayán · Apoderada de Antonia',
    memberCode: 'AGSCH-FAM-2027-4812',
    caminoLabel: 'Permisos',
    caminoHint: 'Autorizaciones, ficha médica y cuotas',
    roleBadge: 'Apoderada registrada',
  },
  dirigente: {
    key: 'dirigente',
    label: 'Dirigente',
    personaName: 'Diego Rojas',
    personaShort: 'Diego',
    subtitle: 'Grupo Arrayán · Equipo de Compañía',
    memberCode: 'AGSCH-DIR-2027-0934',
    caminoLabel: 'Gestión',
    caminoHint: 'Asistencia, progresión y formación',
    roleBadge: 'Dirigente · Nivel Medio',
  },
  responsable: {
    key: 'responsable',
    label: 'Responsable',
    personaName: 'Camila Valdés',
    personaShort: 'Camila',
    subtitle: 'Grupo Arrayán · Distrito Cordillera',
    memberCode: 'AGSCH-RES-2027-0215',
    caminoLabel: 'Indicadores',
    caminoHint: 'Membresía, equipos y registro',
    roleBadge: 'Responsable de Grupo y Distrito',
  },
}

export interface ActivityItem {
  id: number
  title: string
  scope: 'unidad' | 'grupo' | 'distrito' | 'zona' | 'nacional' | 'internacional'
  branch: BranchKey | null
  starts_at: string
  ends_at: string
  location: string
  description: string
  cost_clp: number
  rsvp_deadline: string | null
  is_camp: boolean
  is_featured: boolean
  gear_template: string[]
}

export interface AnnouncementItem {
  id: number
  scope: 'unidad' | 'grupo' | 'distrito' | 'zona' | 'nacional'
  category: 'aviso' | 'circular' | 'urgente' | 'consejo'
  title: string
  body: string
  published_at: string
}

export interface FieldLibraryItem {
  id: number
  slug: string
  category: 'tecnica' | 'juego' | 'cancionero' | 'medioambiente' | 'servicio' | 'beneficio'
  branch_target: string
  title: string
  subtitle: string
  duration_minutes: number | null
  content: string
  tags: string[]
  offline_ready: boolean
}

export interface MajorEventInfo {
  id: number
  slug: string
  name: string
  subtitle: string
  country: string
  city: string
  starts_on: string
  ends_on: string
  delegation_name: string
  total_fee_clp: number
  itinerary: { date: string; title: string; detail: string }[]
  required_documents: { key: string; label: string; required: boolean }[]
}

export interface OrganizationMetric {
  id: number
  slug: string
  name: string
  level: 'nacional' | 'zona' | 'distrito' | 'grupo'
  region_cl: string | null
  commune_cl: string | null
  active_members_count: number
  adults_certified_pct: number
}

export interface UnitInfo {
  id: number
  name: string
  branch: BranchKey
  meeting_schedule: string | null
  meeting_location: string | null
}

export interface ProgressionItem {
  id: string
  area: 'corporalidad' | 'creatividad' | 'caracter' | 'afectividad' | 'sociabilidad' | 'espiritualidad' | 'especialidad'
  item_type: 'desafio' | 'etapa' | 'especialidad' | 'insignia'
  title: string
  description: string
  progress_pct: number
  status: 'propuesto' | 'en_curso' | 'logrado'
}

export interface JournalEntry {
  id: string
  title: string
  reflection: string
  created_at: string
  shared_with_leader: boolean
}

export interface PassportEntry {
  id: string
  entry_type: 'promesa' | 'campamento' | 'travesia' | 'servicio' | 'evento_nacional' | 'evento_internacional' | 'insignia' | 'cambio_unidad'
  title: string
  location: string
  event_date: string
  nights_camped: number
  kilometers_hiked: number
  service_hours: number
  notes: string
}

export interface PatrolProposal {
  id: string
  patrol_name: string
  author_name: string
  title: string
  proposal: string
  votes: number
  status: 'en_revision' | 'aprobada' | 'planificada'
}

export interface MedicalRecordState {
  memberName: string
  blood_type: string
  allergies: string
  medications: string
  dietary_notes: string
  health_insurance: string
  emergency_contact_name: string
  emergency_contact_phone: string
  emergency_contact_relation: string
  updated_at: string
}

export interface MedicalAccessTrace {
  id: string
  leader_name: string
  reason: string
  accessed_at: string
}

export interface DueItem {
  id: string
  concept: string
  period_label: string
  amount_clp: number
  due_date: string
  status: 'pendiente' | 'pagada' | 'exenta'
}

export interface AdultTrainingItem {
  id: string
  course_name: string
  level: 'inicial' | 'medio' | 'avanzado' | 'especializacion' | 'proteccion'
  certificate_code: string
  status: 'pendiente' | 'en_curso' | 'completado' | 'vigente'
  completed_at: string | null
  expires_at: string | null
}

export interface MajorEventUserState {
  registered: boolean
  role_in_event: 'participante' | 'ist' | 'dirigente_tropa' | 'cmt'
  subcamp_name: string
  patrol_delegation: string
  paid_clp: number
  docs_done: Record<string, boolean>
  qr_token: string
  status: 'postulando' | 'inscrito' | 'acreditado'
}

export interface SafeguardingSubmission {
  id: string
  channel: 'orientacion' | 'alerta_buen_trato' | 'emergencia'
  is_anonymous: boolean
  summary: string
  created_at: string
  ticket_code: string
}

export type RsvpStatus = 'sin_respuesta' | 'asistire' | 'no_asistire'
export type AuthStatus = 'pendiente' | 'autorizada' | 'no_autorizada'

export const RSVP_LABELS: Record<RsvpStatus, string> = {
  sin_respuesta: 'Sin respuesta',
  asistire: 'Asistiré',
  no_asistire: 'No asistiré',
}

export const AUTH_LABELS: Record<AuthStatus, string> = {
  pendiente: 'Pendiente',
  autorizada: 'Autorizada',
  no_autorizada: 'No autorizada',
}

export const SCOPE_LABELS: Record<string, string> = {
  unidad: 'Unidad',
  grupo: 'Grupo',
  distrito: 'Distrito',
  zona: 'Zona',
  nacional: 'Nacional',
  internacional: 'Internacional',
}

export function formatCLP(amount: number): string {
  if (amount === 0) return 'Sin costo'
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatChileDate(iso: string): { day: string; month: string; full: string } {
  const date = new Date(iso)
  const day = String(date.getDate()).padStart(2, '0')
  const months = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC']
  const month = months[date.getMonth()] ?? 'ENE'
  const full = new Intl.DateTimeFormat('es-CL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
  return { day, month, full }
}
