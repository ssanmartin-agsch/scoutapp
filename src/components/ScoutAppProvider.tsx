'use client'

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { User } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/client'
import {
  BRANCH_THEMES,
  ROLE_META,
  type ActivityItem,
  type AdultTrainingItem,
  type AnnouncementItem,
  type AuthStatus,
  type BranchKey,
  type DueItem,
  type FieldLibraryItem,
  type JournalEntry,
  type MajorEventInfo,
  type MajorEventUserState,
  type MedicalAccessTrace,
  type MedicalRecordState,
  type MemberRole,
  type NavTab,
  type OrganizationMetric,
  type PassportEntry,
  type PatrolProposal,
  type ProgressionItem,
  type RsvpStatus,
  type SafeguardingSubmission,
  type UnitInfo,
} from '@/lib/agsch-domain'
import {
  FALLBACK_ACTIVITIES,
  FALLBACK_ANNOUNCEMENTS,
  FALLBACK_LIBRARY,
  FALLBACK_MAJOR_EVENT,
  FALLBACK_ORGANIZATIONS,
  FALLBACK_UNITS,
  INITIAL_DUES,
  INITIAL_JAMBOREE_STATE,
  INITIAL_JOURNAL,
  INITIAL_MEDICAL,
  INITIAL_MEDICAL_LOGS,
  INITIAL_PASSPORT,
  INITIAL_PROGRESSION,
  INITIAL_PROPOSALS,
  INITIAL_TRAINING,
  UNIT_ROSTER_DEMO,
} from '@/lib/demo-seed'

const STORAGE_KEY = 'mi_grupo_agsch_state_v1'
const OFFLINE_CACHE_KEY = 'mi_grupo_agsch_camp_pack_v1'

interface PersistedState {
  role: MemberRole
  branch: BranchKey
  rsvpByActivity: Record<number, RsvpStatus>
  permitByActivity: Record<number, AuthStatus>
  attendanceByActivity: Record<number, Record<string, boolean>>
  gearPackedByActivity: Record<number, boolean[]>
  seenNotices: boolean
  progression: ProgressionItem[]
  journal: JournalEntry[]
  passport: PassportEntry[]
  proposals: PatrolProposal[]
  medical: MedicalRecordState
  medicalLogs: MedicalAccessTrace[]
  dues: DueItem[]
  training: AdultTrainingItem[]
  jamboree: MajorEventUserState
  safeguarding: SafeguardingSubmission[]
  campMode: boolean
  campPackSyncedAt: string | null
}

const DEFAULT_STATE: PersistedState = {
  role: 'joven',
  branch: 'guias',
  rsvpByActivity: {},
  permitByActivity: {},
  attendanceByActivity: {},
  gearPackedByActivity: {
    1: [true, true, false, false, false, false],
  },
  seenNotices: false,
  progression: INITIAL_PROGRESSION,
  journal: INITIAL_JOURNAL,
  passport: INITIAL_PASSPORT,
  proposals: INITIAL_PROPOSALS,
  medical: INITIAL_MEDICAL,
  medicalLogs: INITIAL_MEDICAL_LOGS,
  dues: INITIAL_DUES,
  training: INITIAL_TRAINING,
  jamboree: INITIAL_JAMBOREE_STATE,
  safeguarding: [],
  campMode: false,
  campPackSyncedAt: null,
}

export interface ScoutAppContextValue {
  // Navigation & Profile
  activeTab: NavTab
  setActiveTab: (tab: NavTab) => void
  role: MemberRole
  setRole: (role: MemberRole) => void
  branch: BranchKey
  setBranch: (branch: BranchKey) => void

  // Auth & Supabase status
  user: User | null
  userDisplayName: string
  dbConnected: boolean
  isOnline: boolean
  signInWithPassword: (email: string, password: string) => Promise<string | null>
  signUpWithPassword: (email: string, password: string, displayName: string) => Promise<string | null>
  signOut: () => Promise<void>

  // Catalog data (loaded from Supabase Postgres + cached for Camp Mode)
  organizations: OrganizationMetric[]
  units: UnitInfo[]
  activities: ActivityItem[]
  announcements: AnnouncementItem[]
  library: FieldLibraryItem[]
  majorEvent: MajorEventInfo

  // Operational state (Stages 1–4 + Differentiators)
  rsvpByActivity: Record<number, RsvpStatus>
  permitByActivity: Record<number, AuthStatus>
  attendanceByActivity: Record<number, Record<string, boolean>>
  gearPackedByActivity: Record<number, boolean[]>
  seenNotices: boolean
  markNoticesSeen: () => void
  setRsvp: (activityId: number, status: RsvpStatus) => void
  setPermit: (activityId: number, status: AuthStatus) => void
  toggleAttendance: (activityId: number, memberKey: string) => void
  toggleGearItem: (activityId: number, index: number, total: number) => void
  createActivity: (payload: {
    title: string
    scope: ActivityItem['scope']
    location: string
    starts_at: string
    cost_clp: number
    description: string
    is_camp: boolean
  }) => Promise<void>

  progression: ProgressionItem[]
  advanceProgression: (id: string, nextPct: number) => void
  addProgressionChallenge: (title: string, area: ProgressionItem['area'], description: string) => void

  journal: JournalEntry[]
  addJournalEntry: (title: string, reflection: string, sharedWithLeader: boolean) => void

  passport: PassportEntry[]
  addPassportEntry: (entry: Omit<PassportEntry, 'id'>) => void

  proposals: PatrolProposal[]
  addProposal: (title: string, proposal: string) => void
  voteProposal: (id: string) => void

  medical: MedicalRecordState
  medicalLogs: MedicalAccessTrace[]
  updateMedical: (next: Partial<MedicalRecordState>) => void
  logMedicalAccess: (reason: string) => void

  dues: DueItem[]
  markDuePaid: (id: string) => void

  training: AdultTrainingItem[]

  jamboree: MajorEventUserState
  toggleJamboreeDoc: (docKey: string) => void
  registerJamboreePayment: (amountClp: number) => void

  safeguarding: SafeguardingSubmission[]
  submitSafeguarding: (
    channel: SafeguardingSubmission['channel'],
    isAnonymous: boolean,
    summary: string
  ) => SafeguardingSubmission

  // Camp Mode (Offline PWA)
  campMode: boolean
  campPackSyncedAt: string | null
  toggleCampMode: () => void
  downloadCampPack: () => void

  // Global modals
  openModal: string | null
  setOpenModal: (modal: string | null) => void
  selectedActivityId: number | null
  setSelectedActivityId: (id: number | null) => void
  toastMessage: string | null
  showToast: (msg: string) => void
}

const ScoutAppContext = createContext<ScoutAppContextValue | null>(null)

export function ScoutAppProvider({ children }: { children: React.ReactNode }) {
  const supabase = useMemo(() => createClient(), [])

  const [activeTab, setActiveTab] = useState<NavTab>('inicio')
  const [state, setState] = useState<PersistedState>(DEFAULT_STATE)
  const [hydrated, setHydrated] = useState(false)

  const [user, setUser] = useState<User | null>(null)
  const [dbConnected, setDbConnected] = useState(false)
  const [isOnline, setIsOnline] = useState(true)

  const [organizations, setOrganizations] = useState<OrganizationMetric[]>(FALLBACK_ORGANIZATIONS)
  const [units, setUnits] = useState<UnitInfo[]>(FALLBACK_UNITS)
  const [activities, setActivities] = useState<ActivityItem[]>(FALLBACK_ACTIVITIES)
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>(FALLBACK_ANNOUNCEMENTS)
  const [library, setLibrary] = useState<FieldLibraryItem[]>(FALLBACK_LIBRARY)
  const [majorEvent, setMajorEvent] = useState<MajorEventInfo>(FALLBACK_MAJOR_EVENT)

  const [openModal, setOpenModal] = useState<string | null>(null)
  const [selectedActivityId, setSelectedActivityId] = useState<number | null>(null)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg)
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev))
    }, 3400)
  }, [])

  // Load persisted client state + register Service Worker + track online status
  useEffect(() => {
    let active = true
    queueMicrotask(() => {
      if (!active) return
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY)
        if (saved) {
          const parsed = JSON.parse(saved) as Partial<PersistedState>
          setState((prev) => ({ ...prev, ...parsed }))
        }
        const cachedPack = window.localStorage.getItem(OFFLINE_CACHE_KEY)
        if (cachedPack) {
          const pack = JSON.parse(cachedPack)
          if (Array.isArray(pack.activities) && pack.activities.length) setActivities(pack.activities)
          if (Array.isArray(pack.announcements) && pack.announcements.length) setAnnouncements(pack.announcements)
          if (Array.isArray(pack.library) && pack.library.length) setLibrary(pack.library)
          if (Array.isArray(pack.organizations) && pack.organizations.length) setOrganizations(pack.organizations)
          if (Array.isArray(pack.units) && pack.units.length) setUnits(pack.units)
          if (pack.majorEvent) setMajorEvent(pack.majorEvent)
        }
      } catch {
        // Ignore corrupt localStorage entries
      }
      setIsOnline(typeof navigator !== 'undefined' ? navigator.onLine : true)
      setHydrated(true)
    })

    const onOnline = () => setIsOnline(true)
    const onOffline = () => setIsOnline(false)
    window.addEventListener('online', onOnline)
    window.addEventListener('offline', onOffline)

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {})
    }

    return () => {
      active = false
      window.removeEventListener('online', onOnline)
      window.removeEventListener('offline', onOffline)
    }
  }, [])

  // Persist state locally whenever it changes
  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Storage quota fallback
    }
  }, [state, hydrated])

  // Apply branch CSS custom properties dynamically
  useEffect(() => {
    const theme = BRANCH_THEMES[state.branch]
    const root = document.documentElement
    root.style.setProperty('--branch-accent', theme.accent)
    root.style.setProperty('--branch-soft', theme.soft)
    root.style.setProperty('--branch-ink', theme.ink)
  }, [state.branch])

  // Load real catalog data from Supabase in parallel (eliminating waterfalls)
  const loadSupabaseCatalog = useCallback(async () => {
    try {
      const [orgsRes, unitsRes, actRes, annRes, libRes, evRes] = await Promise.all([
        supabase.from('organizations').select('*').order('id'),
        supabase.from('units').select('*').order('id'),
        supabase.from('activities').select('*').order('starts_at'),
        supabase.from('announcements').select('*').order('published_at', { ascending: false }),
        supabase.from('field_library_items').select('*').order('id'),
        supabase.from('major_events').select('*').eq('slug', 'jamboree-polonia-2027').maybeSingle(),
      ])

      let anyOk = false
      let nextOrgs = FALLBACK_ORGANIZATIONS
      let nextUnits = FALLBACK_UNITS
      let nextActivities = FALLBACK_ACTIVITIES
      let nextAnnouncements = FALLBACK_ANNOUNCEMENTS
      let nextLibrary = FALLBACK_LIBRARY
      let nextMajor = FALLBACK_MAJOR_EVENT

      if (!orgsRes.error && orgsRes.data && orgsRes.data.length > 0) {
        anyOk = true
        nextOrgs = orgsRes.data.map((o) => ({
          id: o.id,
          slug: o.slug,
          name: o.name,
          level: o.level as OrganizationMetric['level'],
          region_cl: o.region_cl,
          commune_cl: o.commune_cl,
          active_members_count: o.active_members_count,
          adults_certified_pct: Number(o.adults_certified_pct),
        }))
        setOrganizations(nextOrgs)
      }

      if (!unitsRes.error && unitsRes.data && unitsRes.data.length > 0) {
        anyOk = true
        nextUnits = unitsRes.data.map((u) => ({
          id: u.id,
          name: u.name,
          branch: u.branch as BranchKey,
          meeting_schedule: u.meeting_schedule,
          meeting_location: u.meeting_location,
        }))
        setUnits(nextUnits)
      }

      if (!actRes.error && actRes.data && actRes.data.length > 0) {
        anyOk = true
        nextActivities = actRes.data.map((a) => ({
          id: a.id,
          title: a.title,
          scope: a.scope as ActivityItem['scope'],
          branch: (a.branch as BranchKey | null) ?? null,
          starts_at: a.starts_at,
          ends_at: a.ends_at,
          location: a.location,
          description: a.description,
          cost_clp: Number(a.cost_clp),
          rsvp_deadline: a.rsvp_deadline,
          is_camp: a.is_camp,
          is_featured: a.is_featured,
          gear_template: Array.isArray(a.gear_template)
            ? a.gear_template.map(String)
            : [],
        }))
        setActivities(nextActivities)
      }

      if (!annRes.error && annRes.data && annRes.data.length > 0) {
        anyOk = true
        nextAnnouncements = annRes.data.map((n) => ({
          id: n.id,
          scope: n.scope as AnnouncementItem['scope'],
          category: n.category as AnnouncementItem['category'],
          title: n.title,
          body: n.body,
          published_at: n.published_at,
        }))
        setAnnouncements(nextAnnouncements)
      }

      if (!libRes.error && libRes.data && libRes.data.length > 0) {
        anyOk = true
        nextLibrary = libRes.data.map((l) => ({
          id: l.id,
          slug: l.slug,
          category: l.category as FieldLibraryItem['category'],
          branch_target: l.branch_target,
          title: l.title,
          subtitle: l.subtitle,
          duration_minutes: l.duration_minutes,
          content: l.content,
          tags: l.tags ?? [],
          offline_ready: l.offline_ready,
        }))
        setLibrary(nextLibrary)
      }

      if (!evRes.error && evRes.data) {
        anyOk = true
        nextMajor = {
          id: evRes.data.id,
          slug: evRes.data.slug,
          name: evRes.data.name,
          subtitle: evRes.data.subtitle,
          country: evRes.data.country,
          city: evRes.data.city,
          starts_on: evRes.data.starts_on,
          ends_on: evRes.data.ends_on,
          delegation_name: evRes.data.delegation_name,
          total_fee_clp: Number(evRes.data.total_fee_clp),
          itinerary: Array.isArray(evRes.data.itinerary)
            ? (evRes.data.itinerary as MajorEventInfo['itinerary'])
            : FALLBACK_MAJOR_EVENT.itinerary,
          required_documents: Array.isArray(evRes.data.required_documents)
            ? (evRes.data.required_documents as MajorEventInfo['required_documents'])
            : FALLBACK_MAJOR_EVENT.required_documents,
        }
        setMajorEvent(nextMajor)
      }

      setDbConnected(anyOk)

      if (anyOk) {
        try {
          window.localStorage.setItem(
            OFFLINE_CACHE_KEY,
            JSON.stringify({
              organizations: nextOrgs,
              units: nextUnits,
              activities: nextActivities,
              announcements: nextAnnouncements,
              library: nextLibrary,
              majorEvent: nextMajor,
              syncedAt: new Date().toISOString(),
            })
          )
        } catch {
          // ignore
        }
      }
    } catch {
      setDbConnected(false)
    }
  }, [supabase])

  // Load user-specific Supabase rows when signed in
  const loadAuthenticatedUserData = useCallback(
    async (authUser: User) => {
      const [partRes, journalRes, passportRes, progRes, medRes, propRes] = await Promise.all([
        supabase.from('activity_participations').select('*').eq('member_id', authUser.id),
        supabase.from('journal_entries').select('*').eq('user_id', authUser.id).order('created_at', { ascending: false }),
        supabase.from('adventure_passport_entries').select('*').eq('member_id', authUser.id).order('event_date', { ascending: false }),
        supabase.from('progression_items').select('*').eq('member_id', authUser.id).order('id'),
        supabase.from('medical_records').select('*').eq('member_id', authUser.id).maybeSingle(),
        supabase.from('patrol_proposals').select('*').order('created_at', { ascending: false }),
      ])

      setState((prev) => {
        const nextRsvp = { ...prev.rsvpByActivity }
        const nextPermit = { ...prev.permitByActivity }
        if (!partRes.error && partRes.data) {
          for (const row of partRes.data) {
            nextRsvp[row.activity_id] = row.rsvp_status as RsvpStatus
            nextPermit[row.activity_id] = row.guardian_auth_status as AuthStatus
          }
        }
        return {
          ...prev,
          rsvpByActivity: nextRsvp,
          permitByActivity: nextPermit,
          journal:
            !journalRes.error && journalRes.data && journalRes.data.length > 0
              ? journalRes.data.map((j) => ({
                  id: String(j.id),
                  title: j.title,
                  reflection: j.reflection,
                  created_at: j.created_at,
                  shared_with_leader: j.shared_with_leader,
                }))
              : prev.journal,
          passport:
            !passportRes.error && passportRes.data && passportRes.data.length > 0
              ? passportRes.data.map((p) => ({
                  id: String(p.id),
                  entry_type: p.entry_type as PassportEntry['entry_type'],
                  title: p.title,
                  location: p.location ?? '',
                  event_date: p.event_date,
                  nights_camped: p.nights_camped,
                  kilometers_hiked: Number(p.kilometers_hiked),
                  service_hours: Number(p.service_hours),
                  notes: p.notes ?? '',
                }))
              : prev.passport,
          progression:
            !progRes.error && progRes.data && progRes.data.length > 0
              ? progRes.data.map((p) => ({
                  id: String(p.id),
                  area: p.area as ProgressionItem['area'],
                  item_type: p.item_type as ProgressionItem['item_type'],
                  title: p.title,
                  description: p.description,
                  progress_pct: p.progress_pct,
                  status: p.status as ProgressionItem['status'],
                }))
              : prev.progression,
          medical:
            !medRes.error && medRes.data
              ? {
                  memberName: (authUser.user_metadata?.display_name as string) || prev.medical.memberName,
                  blood_type: medRes.data.blood_type ?? prev.medical.blood_type,
                  allergies: medRes.data.allergies,
                  medications: medRes.data.medications,
                  dietary_notes: medRes.data.dietary_notes,
                  health_insurance: medRes.data.health_insurance,
                  emergency_contact_name: medRes.data.emergency_contact_name,
                  emergency_contact_phone: medRes.data.emergency_contact_phone,
                  emergency_contact_relation: medRes.data.emergency_contact_relation,
                  updated_at: medRes.data.updated_at,
                }
              : prev.medical,
          proposals:
            !propRes.error && propRes.data && propRes.data.length > 0
              ? propRes.data.map((pr) => ({
                  id: String(pr.id),
                  patrol_name: pr.patrol_name,
                  author_name: 'Integrante de unidad',
                  title: pr.title,
                  proposal: pr.proposal,
                  votes: pr.votes_count,
                  status: pr.status as PatrolProposal['status'],
                }))
              : prev.proposals,
        }
      })
    },
    [supabase]
  )

  useEffect(() => {
    let active = true
    queueMicrotask(() => {
      if (active) void loadSupabaseCatalog()
    })

    supabase.auth.getUser().then(({ data }) => {
      if (!active) return
      setUser(data.user ?? null)
      if (data.user) {
        void loadAuthenticatedUserData(data.user)
      }
    })

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      const nextUser = session?.user ?? null
      setUser(nextUser)
      if (nextUser) {
        void loadAuthenticatedUserData(nextUser)
      }
    })

    return () => {
      active = false
      sub.subscription.unsubscribe()
    }
  }, [supabase, loadSupabaseCatalog, loadAuthenticatedUserData])

  // Auth actions
  const signInWithPassword = useCallback(
    async (email: string, password: string) => {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) return error.message
      showToast('Sesión iniciada con Supabase Auth')
      return null
    },
    [supabase, showToast]
  )

  const signUpWithPassword = useCallback(
    async (email: string, password: string, displayName: string) => {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { display_name: displayName },
        },
      })
      if (error) return error.message
      showToast('Cuenta creada en Mi Grupo · Revisa tu correo si requiere confirmación')
      return null
    },
    [supabase, showToast]
  )

  const signOut = useCallback(async () => {
    await supabase.auth.signOut()
    setUser(null)
    showToast('Sesión cerrada · Continúas en Modo Demo')
  }, [supabase, showToast])

  // Domain Mutations (Optimistic local + real Postgres write when signed in)
  const setRole = useCallback(
    (role: MemberRole) => {
      setState((prev) => ({ ...prev, role }))
      if (user) {
        supabase.from('profiles').update({ active_role: role, updated_at: new Date().toISOString() }).eq('id', user.id).then(() => {})
      }
      showToast(`Perfil activo: ${ROLE_META[role].label} (${ROLE_META[role].personaShort})`)
    },
    [user, supabase, showToast]
  )

  const setBranch = useCallback(
    (branch: BranchKey) => {
      setState((prev) => ({ ...prev, branch }))
      if (user) {
        supabase.from('profiles').update({ branch, updated_at: new Date().toISOString() }).eq('id', user.id).then(() => {})
      }
      showToast(`Rama visual: ${BRANCH_THEMES[branch].label} (${BRANCH_THEMES[branch].unitLabel})`)
    },
    [user, supabase, showToast]
  )

  const markNoticesSeen = useCallback(() => {
    setState((prev) => ({ ...prev, seenNotices: true }))
  }, [])

  const setRsvp = useCallback(
    (activityId: number, status: RsvpStatus) => {
      setState((prev) => ({
        ...prev,
        rsvpByActivity: { ...prev.rsvpByActivity, [activityId]: status },
      }))
      if (user) {
        supabase
          .from('activity_participations')
          .upsert(
            {
              activity_id: activityId,
              member_id: user.id,
              rsvp_status: status,
              rsvp_updated_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            },
            { onConflict: 'activity_id,member_id' }
          )
          .then(() => {})
      }
      showToast(status === 'asistire' ? 'Confirmación guardada: Asistiré' : 'Respuesta guardada: No asistiré')
    },
    [user, supabase, showToast]
  )

  const setPermit = useCallback(
    (activityId: number, status: AuthStatus) => {
      setState((prev) => ({
        ...prev,
        permitByActivity: { ...prev.permitByActivity, [activityId]: status },
      }))
      if (user) {
        supabase
          .from('activity_participations')
          .upsert(
            {
              activity_id: activityId,
              member_id: user.id,
              guardian_auth_status: status,
              guardian_authorized_by: user.id,
              guardian_authorized_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            },
            { onConflict: 'activity_id,member_id' }
          )
          .then(() => {})
      }
      showToast(status === 'autorizada' ? 'Autorización digital firmada' : 'Salida marcada como no autorizada')
    },
    [user, supabase, showToast]
  )

  const toggleAttendance = useCallback((activityId: number, memberKey: string) => {
    setState((prev) => {
      const current = prev.attendanceByActivity[activityId] ?? {}
      const nextVal = !current[memberKey]
      return {
        ...prev,
        attendanceByActivity: {
          ...prev.attendanceByActivity,
          [activityId]: { ...current, [memberKey]: nextVal },
        },
      }
    })
  }, [])

  const toggleGearItem = useCallback(
    (activityId: number, index: number, total: number) => {
      setState((prev) => {
        const list = [...(prev.gearPackedByActivity[activityId] ?? Array(total).fill(false))]
        while (list.length < total) list.push(false)
        list[index] = !list[index]
        if (user) {
          supabase
            .from('gear_checklists')
            .upsert(
              {
                activity_id: activityId,
                user_id: user.id,
                items: list,
                updated_at: new Date().toISOString(),
              },
              { onConflict: 'activity_id,user_id' }
            )
            .then(() => {})
        }
        return {
          ...prev,
          gearPackedByActivity: { ...prev.gearPackedByActivity, [activityId]: list },
        }
      })
    },
    [user, supabase]
  )

  const createActivity = useCallback(
    async (payload: {
      title: string
      scope: ActivityItem['scope']
      location: string
      starts_at: string
      cost_clp: number
      description: string
      is_camp: boolean
    }) => {
      const tempId = Math.max(100, ...activities.map((a) => a.id)) + 1
      const startsIso = new Date(payload.starts_at).toISOString()
      const endsIso = new Date(new Date(payload.starts_at).getTime() + (payload.is_camp ? 48 : 3) * 3600_000).toISOString()
      const newItem: ActivityItem = {
        id: tempId,
        title: payload.title,
        scope: payload.scope,
        branch: state.branch,
        starts_at: startsIso,
        ends_at: endsIso,
        location: payload.location,
        description: payload.description,
        cost_clp: payload.cost_clp,
        rsvp_deadline: startsIso,
        is_camp: payload.is_camp,
        is_featured: false,
        gear_template: payload.is_camp
          ? ['Saco de dormir', 'Linterna frontal', 'Botella reutilizable', 'Plato y cubiertos']
          : ['Pañolin institucional', 'Botella con agua', 'Cuaderno de bitácora'],
      }
      setActivities((prev) => [...prev, newItem].sort((a, b) => a.starts_at.localeCompare(b.starts_at)))

      if (user) {
        const orgId = organizations.find((o) => o.slug === 'grupo-arrayan')?.id ?? 4
        await supabase.from('activities').insert({
          organization_id: orgId,
          title: payload.title,
          scope: payload.scope,
          branch: state.branch,
          starts_at: startsIso,
          ends_at: endsIso,
          location: payload.location,
          description: payload.description,
          cost_clp: payload.cost_clp,
          is_camp: payload.is_camp,
          created_by: user.id,
        })
      }
      showToast('Actividad publicada en la agenda')
    },
    [activities, organizations, state.branch, supabase, user, showToast]
  )

  const advanceProgression = useCallback(
    (id: string, nextPct: number) => {
      const clamped = Math.max(0, Math.min(100, nextPct))
      const nextStatus: ProgressionItem['status'] =
        clamped >= 100 ? 'logrado' : clamped > 0 ? 'en_curso' : 'propuesto'
      setState((prev) => ({
        ...prev,
        progression: prev.progression.map((item) =>
          item.id === id ? { ...item, progress_pct: clamped, status: nextStatus } : item
        ),
      }))
      showToast(clamped >= 100 ? '¡Desafío marcado como logrado!' : `Progreso actualizado al ${clamped}%`)
    },
    [showToast]
  )

  const addProgressionChallenge = useCallback(
    (title: string, area: ProgressionItem['area'], description: string) => {
      const newItem: ProgressionItem = {
        id: `prog-${Date.now()}`,
        area,
        item_type: 'desafio',
        title,
        description,
        progress_pct: 15,
        status: 'en_curso',
      }
      setState((prev) => ({ ...prev, progression: [newItem, ...prev.progression] }))
      if (user) {
        supabase
          .from('progression_items')
          .insert({
            member_id: user.id,
            branch: state.branch,
            area,
            item_type: 'desafio',
            title,
            description,
            progress_pct: 15,
            status: 'en_curso',
          })
          .then(() => {})
      }
      showToast('Nuevo desafío agregado a tu camino')
    },
    [user, supabase, state.branch, showToast]
  )

  const addJournalEntry = useCallback(
    (title: string, reflection: string, sharedWithLeader: boolean) => {
      const entry: JournalEntry = {
        id: `j-${Date.now()}`,
        title,
        reflection,
        created_at: new Date().toISOString(),
        shared_with_leader: sharedWithLeader,
      }
      setState((prev) => ({ ...prev, journal: [entry, ...prev.journal] }))
      if (user) {
        supabase
          .from('journal_entries')
          .insert({
            user_id: user.id,
            title,
            reflection,
            shared_with_leader: sharedWithLeader,
          })
          .then(() => {})
      }
      showToast(sharedWithLeader ? 'Reflexión guardada y compartida con tu guiadora' : 'Reflexión privada guardada en tu bitácora')
    },
    [user, supabase, showToast]
  )

  const addPassportEntry = useCallback(
    (entry: Omit<PassportEntry, 'id'>) => {
      const created: PassportEntry = { ...entry, id: `p-${Date.now()}` }
      setState((prev) => ({ ...prev, passport: [created, ...prev.passport] }))
      if (user) {
        supabase
          .from('adventure_passport_entries')
          .insert({
            member_id: user.id,
            entry_type: entry.entry_type,
            title: entry.title,
            location: entry.location,
            event_date: entry.event_date,
            nights_camped: entry.nights_camped,
            kilometers_hiked: entry.kilometers_hiked,
            service_hours: entry.service_hours,
            notes: entry.notes,
          })
          .then(() => {})
      }
      showToast('Hito registrado en tu Pasaporte de Aventuras')
    },
    [user, supabase, showToast]
  )

  const addProposal = useCallback(
    (title: string, proposal: string) => {
      const theme = BRANCH_THEMES[state.branch]
      const next: PatrolProposal = {
        id: `prop-${Date.now()}`,
        patrol_name: theme.sampleTeam,
        author_name: ROLE_META[state.role].personaShort,
        title,
        proposal,
        votes: 1,
        status: 'en_revision',
      }
      setState((prev) => ({ ...prev, proposals: [next, ...prev.proposals] }))
      if (user) {
        const unitId = units.find((u) => u.branch === state.branch)?.id ?? units[0]?.id ?? 1
        supabase
          .from('patrol_proposals')
          .insert({
            unit_id: unitId,
            author_id: user.id,
            patrol_name: theme.sampleTeam,
            title,
            proposal,
          })
          .then(() => {})
      }
      showToast('Propuesta enviada al Consejo de Unidad')
    },
    [state.branch, state.role, units, user, supabase, showToast]
  )

  const voteProposal = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      proposals: prev.proposals.map((p) => (p.id === id ? { ...p, votes: p.votes + 1 } : p)),
    }))
  }, [])

  const updateMedical = useCallback(
    (next: Partial<MedicalRecordState>) => {
      const now = new Date().toISOString()
      setState((prev) => {
        const merged = { ...prev.medical, ...next, updated_at: now }
        if (user) {
          supabase
            .from('medical_records')
            .upsert(
              {
                member_id: user.id,
                blood_type: merged.blood_type,
                allergies: merged.allergies,
                medications: merged.medications,
                dietary_notes: merged.dietary_notes,
                health_insurance: merged.health_insurance,
                emergency_contact_name: merged.emergency_contact_name,
                emergency_contact_phone: merged.emergency_contact_phone,
                emergency_contact_relation: merged.emergency_contact_relation,
                updated_by: user.id,
                updated_at: now,
              },
              { onConflict: 'member_id' }
            )
            .then(() => {})
        }
        return { ...prev, medical: merged }
      })
      showToast('Antecedentes médicos actualizados y cifrados')
    },
    [user, supabase, showToast]
  )

  const logMedicalAccess = useCallback(
    (reason: string) => {
      const trace: MedicalAccessTrace = {
        id: `log-${Date.now()}`,
        leader_name: `${ROLE_META[state.role].personaName} (${ROLE_META[state.role].label})`,
        reason,
        accessed_at: new Date().toISOString(),
      }
      setState((prev) => ({ ...prev, medicalLogs: [trace, ...prev.medicalLogs] }))
      showToast('Acceso a ficha médica registrado en auditoría')
    },
    [state.role, showToast]
  )

  const markDuePaid = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        dues: prev.dues.map((d) => (d.id === id ? { ...d, status: 'pagada' } : d)),
      }))
      showToast('Pago registrado · Comprobante disponible')
    },
    [showToast]
  )

  const toggleJamboreeDoc = useCallback((docKey: string) => {
    setState((prev) => ({
      ...prev,
      jamboree: {
        ...prev.jamboree,
        docs_done: {
          ...prev.jamboree.docs_done,
          [docKey]: !prev.jamboree.docs_done[docKey],
        },
      },
    }))
  }, [])

  const registerJamboreePayment = useCallback(
    (amountClp: number) => {
      setState((prev) => {
        const nextPaid = Math.min(majorEvent.total_fee_clp, prev.jamboree.paid_clp + amountClp)
        return {
          ...prev,
          jamboree: {
            ...prev.jamboree,
            paid_clp: nextPaid,
            status: nextPaid >= majorEvent.total_fee_clp ? 'acreditado' : 'inscrito',
          },
        }
      })
      showToast('Abono al Contingente Polonia 2027 registrado')
    },
    [majorEvent.total_fee_clp, showToast]
  )

  const submitSafeguarding = useCallback(
    (channel: SafeguardingSubmission['channel'], isAnonymous: boolean, summary: string) => {
      const ticket: SafeguardingSubmission = {
        id: `sg-${Date.now()}`,
        channel,
        is_anonymous: isAnonymous,
        summary,
        created_at: new Date().toISOString(),
        ticket_code: `BT-2027-${Math.floor(1000 + Math.random() * 9000)}`,
      }
      setState((prev) => ({ ...prev, safeguarding: [ticket, ...prev.safeguarding] }))
      if (user) {
        supabase
          .from('safeguarding_reports')
          .insert({
            reporter_id: isAnonymous ? null : user.id,
            is_anonymous: isAnonymous,
            channel,
            summary,
          })
          .then(() => {})
      }
      showToast(`Solicitud confidencial recibida · Código ${ticket.ticket_code}`)
      return ticket
    },
    [user, supabase, showToast]
  )

  const toggleCampMode = useCallback(() => {
    setState((prev) => {
      const next = !prev.campMode
      showToast(
        next
          ? 'Modo Campamento activado · Recursos listos sin conexión'
          : 'Modo Campamento desactivado · Sincronización en línea activa'
      )
      return {
        ...prev,
        campMode: next,
        campPackSyncedAt: next ? new Date().toISOString() : prev.campPackSyncedAt,
      }
    })
  }, [showToast])

  const downloadCampPack = useCallback(() => {
    const now = new Date().toISOString()
    try {
      window.localStorage.setItem(
        OFFLINE_CACHE_KEY,
        JSON.stringify({
          organizations,
          units,
          activities,
          announcements,
          library,
          majorEvent,
          roster: UNIT_ROSTER_DEMO,
          syncedAt: now,
        })
      )
    } catch {
      // ignore
    }
    setState((prev) => ({ ...prev, campMode: true, campPackSyncedAt: now }))
    showToast('Paquete de campamento descargado (programa, lista, emergencia, cancionero y técnicas)')
  }, [organizations, units, activities, announcements, library, majorEvent, showToast])

  const userDisplayName =
    (user?.user_metadata?.display_name as string | undefined) ||
    (user?.email ? user.email.split('@')[0] : ROLE_META[state.role].personaShort)

  const value: ScoutAppContextValue = {
    activeTab,
    setActiveTab,
    role: state.role,
    setRole,
    branch: state.branch,
    setBranch,
    user,
    userDisplayName,
    dbConnected,
    isOnline,
    signInWithPassword,
    signUpWithPassword,
    signOut,
    organizations,
    units,
    activities,
    announcements,
    library,
    majorEvent,
    rsvpByActivity: state.rsvpByActivity,
    permitByActivity: state.permitByActivity,
    attendanceByActivity: state.attendanceByActivity,
    gearPackedByActivity: state.gearPackedByActivity,
    seenNotices: state.seenNotices,
    markNoticesSeen,
    setRsvp,
    setPermit,
    toggleAttendance,
    toggleGearItem,
    createActivity,
    progression: state.progression,
    advanceProgression,
    addProgressionChallenge,
    journal: state.journal,
    addJournalEntry,
    passport: state.passport,
    addPassportEntry,
    proposals: state.proposals,
    addProposal,
    voteProposal,
    medical: state.medical,
    medicalLogs: state.medicalLogs,
    updateMedical,
    logMedicalAccess,
    dues: state.dues,
    markDuePaid,
    training: state.training,
    jamboree: state.jamboree,
    toggleJamboreeDoc,
    registerJamboreePayment,
    safeguarding: state.safeguarding,
    submitSafeguarding,
    campMode: state.campMode,
    campPackSyncedAt: state.campPackSyncedAt,
    toggleCampMode,
    downloadCampPack,
    openModal,
    setOpenModal,
    selectedActivityId,
    setSelectedActivityId,
    toastMessage,
    showToast,
  }

  return <ScoutAppContext.Provider value={value}>{children}</ScoutAppContext.Provider>
}

export function useScoutApp() {
  const ctx = useContext(ScoutAppContext)
  if (!ctx) throw new Error('useScoutApp must be used inside ScoutAppProvider')
  return ctx
}
