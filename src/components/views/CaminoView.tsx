'use client'

import { useState } from 'react'
import {
  Award,
  BarChart3,
  Building2,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Compass,
  CreditCard,
  Eye,
  FileCheck2,
  Footprints,
  GraduationCap,
  HeartPulse,
  History,
  Lock,
  Mountain,
  NotebookPen,
  Plus,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Tent,
} from 'lucide-react'
import { useScoutApp } from '../ScoutAppProvider'
import {
  AUTH_LABELS,
  BRANCH_THEMES,
  SCOPE_LABELS,
  type PassportEntry,
  type ProgressionItem,
  formatCLP,
  formatChileDate,
} from '@/lib/agsch-domain'
import { UNIT_ROSTER_DEMO } from '@/lib/demo-seed'

export function CaminoView() {
  const {
    role,
    branch,
    activities,
    organizations,
    permitByActivity,
    attendanceByActivity,
    progression,
    advanceProgression,
    addProgressionChallenge,
    journal,
    addJournalEntry,
    passport,
    addPassportEntry,
    medical,
    medicalLogs,
    updateMedical,
    logMedicalAccess,
    dues,
    markDuePaid,
    training,
    setSelectedActivityId,
    setOpenModal,
  } = useScoutApp()

  const branchTheme = BRANCH_THEMES[branch]

  // Youth sub-navigation
  const [youthSection, setYouthSection] = useState<'progresion' | 'bitacora' | 'pasaporte'>('progresion')
  const [challengeTitle, setChallengeTitle] = useState('')
  const [challengeArea, setChallengeArea] = useState<ProgressionItem['area']>('creatividad')
  const [challengeDesc, setChallengeDesc] = useState('')
  const [showNewChallenge, setShowNewChallenge] = useState(false)

  // Journal form
  const [journalTitle, setJournalTitle] = useState('')
  const [journalText, setJournalText] = useState('')
  const [shareJournal, setShareJournal] = useState(false)

  // Passport form
  const [showNewPassport, setShowNewPassport] = useState(false)
  const [ppType, setPpType] = useState<PassportEntry['entry_type']>('campamento')
  const [ppTitle, setPpTitle] = useState('')
  const [ppLoc, setPpLoc] = useState('')
  const [ppDate, setPpDate] = useState('2026-12-20')
  const [ppNights, setPpNights] = useState('2')
  const [ppKm, setPpKm] = useState('10')
  const [ppHours, setPpHours] = useState('0')
  const [ppNotes, setPpNotes] = useState('')

  // Family medical editor
  const [medAllergies, setMedAllergies] = useState(medical.allergies)
  const [medMeds, setMedMeds] = useState(medical.medications)
  const [medDiet, setMedDiet] = useState(medical.dietary_notes)
  const [medContact, setMedContact] = useState(medical.emergency_contact_phone)

  // Leader restricted emergency unlock
  const [medicalUnlocked, setMedicalUnlocked] = useState(false)
  const [accessReason, setAccessReason] = useState('Revisión preventiva antes de salida a terreno')

  const totalNights = passport.reduce((sum, p) => sum + p.nights_camped, 0)
  const totalKm = passport.reduce((sum, p) => sum + p.kilometers_hiked, 0)
  const totalServiceHours = passport.reduce((sum, p) => sum + p.service_hours, 0)
  const totalCamps = passport.filter((p) => p.entry_type === 'campamento' || p.entry_type === 'evento_nacional').length

  const handleAddChallenge = (e: React.FormEvent) => {
    e.preventDefault()
    if (!challengeTitle.trim()) return
    addProgressionChallenge(
      challengeTitle.trim(),
      challengeArea,
      challengeDesc.trim() || 'Desafío personal registrado desde Mi Grupo.'
    )
    setChallengeTitle('')
    setChallengeDesc('')
    setShowNewChallenge(false)
  }

  const handleAddJournal = (e: React.FormEvent) => {
    e.preventDefault()
    if (!journalTitle.trim() || !journalText.trim()) return
    addJournalEntry(journalTitle.trim(), journalText.trim(), shareJournal)
    setJournalTitle('')
    setJournalText('')
    setShareJournal(false)
  }

  const handleAddPassport = (e: React.FormEvent) => {
    e.preventDefault()
    if (!ppTitle.trim()) return
    addPassportEntry({
      entry_type: ppType,
      title: ppTitle.trim(),
      location: ppLoc.trim() || 'Chile',
      event_date: ppDate,
      nights_camped: Number(ppNights) || 0,
      kilometers_hiked: Number(ppKm) || 0,
      service_hours: Number(ppHours) || 0,
      notes: ppNotes.trim(),
    })
    setPpTitle('')
    setPpLoc('')
    setPpNotes('')
    setShowNewPassport(false)
  }

  // ==================== 1. JOVEN ====================
  if (role === 'joven') {
    return (
      <div className="mx-auto w-full min-w-0 max-w-[940px] space-y-5 sm:space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-[24px] font-black tracking-[-0.03em] text-[#001558] sm:text-[32px]">
              Mi camino · {branchTheme.label}
            </h1>
            <p className="text-xs font-semibold text-[#536382] sm:text-sm">
              Progresión personal, bitácora privada y tu Pasaporte de Aventuras en la AGSCh
            </p>
          </div>
          <span
            className="rounded-xl px-3.5 py-2 text-xs font-black"
            style={{ backgroundColor: branchTheme.soft, color: branchTheme.ink }}
          >
            {branchTheme.sampleUnit} · {branchTheme.motto}
          </span>
        </div>

        {/* Sub-navigation pills */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {(
            [
              ['progresion', 'Progresión y desafíos', Sparkles],
              ['bitacora', 'Bitácora privada', NotebookPen],
              ['pasaporte', 'Pasaporte de aventuras', Compass],
            ] as const
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => setYouthSection(id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold transition sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm ${
                youthSection === id
                  ? 'bg-[#001558] text-white'
                  : 'border border-[#E2E7F1] bg-white text-[#001558] hover:bg-[#EAF0FF]'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* SUBTAB A: PROGRESIÓN */}
        {youthSection === 'progresion' ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-black text-[#001558]">Desafíos, especialidades e insignias</h2>
              <button
                type="button"
                onClick={() => setShowNewChallenge((v) => !v)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#FEB135] px-3.5 py-2 text-xs font-black text-[#001558]"
              >
                <Plus className="h-4 w-4" /> Nuevo desafío
              </button>
            </div>

            {showNewChallenge ? (
              <form onSubmit={handleAddChallenge} className="agsch-card space-y-3 p-4 sm:p-5">
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={challengeTitle}
                    onChange={(e) => setChallengeTitle(e.target.value)}
                    placeholder="Ej. Aprender a cocinar pan cazador"
                    className="rounded-xl border border-[#CBD5E8] px-3.5 py-2.5 text-sm font-bold text-[#001558]"
                  />
                  <select
                    value={challengeArea}
                    onChange={(e) => setChallengeArea(e.target.value as ProgressionItem['area'])}
                    className="rounded-xl border border-[#CBD5E8] bg-white px-3.5 py-2.5 text-sm font-bold text-[#001558]"
                  >
                    <option value="creatividad">Creatividad</option>
                    <option value="corporalidad">Corporalidad</option>
                    <option value="caracter">Carácter</option>
                    <option value="afectividad">Afectividad</option>
                    <option value="sociabilidad">Sociabilidad</option>
                    <option value="espiritualidad">Espiritualidad</option>
                    <option value="especialidad">Especialidad</option>
                  </select>
                </div>
                <textarea
                  rows={2}
                  value={challengeDesc}
                  onChange={(e) => setChallengeDesc(e.target.value)}
                  placeholder="¿Cómo sabrás que lograste este desafío?"
                  className="w-full rounded-xl border border-[#CBD5E8] p-3 text-sm text-[#001558]"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-[#001558] px-4 py-2.5 text-xs font-extrabold text-white"
                >
                  Guardar desafío
                </button>
              </form>
            ) : null}

            <div className="grid gap-4 md:grid-cols-2">
              {progression.map((item) => (
                <article key={item.id} className="agsch-card flex min-w-0 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className="rounded-lg px-2.5 py-0.5 text-[11px] font-black uppercase"
                        style={{ backgroundColor: branchTheme.soft, color: branchTheme.ink }}
                      >
                        {item.item_type} · {item.area}
                      </span>
                      <span
                        className={`rounded-lg px-2.5 py-0.5 text-[11px] font-black ${
                          item.status === 'logrado'
                            ? 'bg-[#D9F5EB] text-[#126356]'
                            : 'bg-[#FFF3D6] text-[#92400E]'
                        }`}
                      >
                        {item.status === 'logrado' ? 'Logrado' : `${item.progress_pct}%`}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-[16px] font-black text-[#001558]">{item.title}</h3>
                    <p className="mt-1 text-xs font-semibold leading-relaxed text-[#536382]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4">
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E5EBF6]">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${item.progress_pct}%`,
                          backgroundColor: item.status === 'logrado' ? '#126356' : '#FEB135',
                        }}
                      />
                    </div>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-[#536382]">
                        Conversa tu avance en el próximo consejo
                      </span>
                      {item.progress_pct < 100 ? (
                        <button
                          type="button"
                          onClick={() => advanceProgression(item.id, item.progress_pct + 20)}
                          className="shrink-0 rounded-lg bg-[#EDF2FB] px-3 py-1.5 text-xs font-extrabold text-[#001558] transition hover:bg-[#DCE6FA]"
                        >
                          +20% avance
                        </button>
                      ) : (
                        <span className="inline-flex shrink-0 items-center gap-1 text-xs font-black text-[#126356]">
                          <Award className="h-4 w-4" /> Completado
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {/* SUBTAB B: BITÁCORA PRIVADA */}
        {youthSection === 'bitacora' ? (
          <div className="grid gap-5 sm:gap-6 lg:grid-cols-[1fr_1.15fr]">
            <form onSubmit={handleAddJournal} className="agsch-card min-w-0 space-y-3 p-4 sm:p-6">
              <h2 className="text-lg font-black text-[#001558]">Registrar reflexión personal</h2>
              <p className="text-xs font-semibold text-[#536382]">
                ¿Qué hiciste, qué aprendiste y qué probarías de otra manera? Tu bitácora es privada por defecto.
              </p>
              <input
                type="text"
                required
                value={journalTitle}
                onChange={(e) => setJournalTitle(e.target.value)}
                placeholder="Ej. Taller de orientación con mi patrulla"
                className="w-full rounded-xl border border-[#CBD5E8] px-3.5 py-2.5 text-sm font-bold text-[#001558]"
              />
              <textarea
                rows={4}
                required
                value={journalText}
                onChange={(e) => setJournalText(e.target.value)}
                placeholder="Escribe tus aprendizajes..."
                className="w-full rounded-xl border border-[#CBD5E8] p-3 text-sm text-[#001558]"
              />
              <label className="flex cursor-pointer items-center gap-2 text-xs font-bold text-[#536382]">
                <input
                  type="checkbox"
                  checked={shareJournal}
                  onChange={(e) => setShareJournal(e.target.checked)}
                  className="h-4 w-4 shrink-0 accent-[#001558]"
                />
                Compartir esta reflexión con mi guiadora / dirigente
              </label>
              <button
                type="submit"
                className="w-full rounded-xl bg-[#FEB135] px-4 py-3 text-sm font-black text-[#001558] transition hover:brightness-95"
              >
                Guardar en mi bitácora
              </button>
            </form>

            <div className="min-w-0 space-y-3">
              {journal.map((entry) => (
                <article key={entry.id} className="agsch-card p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                    <span className="text-[#536382]">{formatChileDate(entry.created_at).full}</span>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-0.5 font-extrabold ${
                        entry.shared_with_leader
                          ? 'bg-[#D9F5EB] text-[#126356]'
                          : 'bg-[#EEF2FB] text-[#001558]'
                      }`}
                    >
                      <Lock className="h-3 w-3" />
                      {entry.shared_with_leader ? 'Compartida con guiadora' : 'Privada'}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-black text-[#001558]">{entry.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#536382]">{entry.reflection}</p>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {/* SUBTAB C: PASAPORTE DE AVENTURAS */}
        {youthSection === 'pasaporte' ? (
          <div className="space-y-5">
            {/* Hero Stats Card */}
            <div className="rounded-[24px] border-b-[8px] border-[#FEB135] bg-[#001558] p-4 text-white sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="text-[11px] font-black tracking-[0.14em] text-[#FFBF55] sm:tracking-[0.16em]">
                    PASAPORTE DE AVENTURAS · HISTORIA ASOCIATIVA
                  </span>
                  <h2 className="mt-1 text-xl font-black sm:text-2xl">Mi trayectoria en Guías y Scouts de Chile</h2>
                  <p className="text-xs font-semibold text-white/80 sm:text-sm">
                    Miembro desde 2022 (5 años de pertenencia) · Grupo Arrayán
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowNewPassport((v) => !v)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#FEB135] px-4 py-2.5 text-xs font-black text-[#001558]"
                >
                  <Plus className="h-4 w-4" /> Registrar aventura / servicio
                </button>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:grid-cols-4">
                {[
                  { label: 'Noches acampadas', value: `${totalNights}`, icon: Tent },
                  { label: 'Kilómetros recorridos', value: `${totalKm.toFixed(1)} km`, icon: Footprints },
                  { label: 'Horas de servicio', value: `${totalServiceHours} h`, icon: Sparkles },
                  { label: 'Campamentos y eventos', value: `${totalCamps}`, icon: Mountain },
                ].map(({ label, value, icon: Icon }) => (
                  <div key={label} className="rounded-2xl bg-white/10 p-3.5 sm:p-4">
                    <Icon className="h-5 w-5 text-[#FEB135]" />
                    <p className="mt-2 text-xl font-black sm:text-2xl">{value}</p>
                    <p className="text-xs font-semibold text-white/75">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {showNewPassport ? (
              <form onSubmit={handleAddPassport} className="agsch-card space-y-3 p-4 sm:p-5">
                <h3 className="text-base font-black text-[#001558]">Agregar hito al Pasaporte</h3>
                <div className="grid gap-3 sm:grid-cols-3">
                  <select
                    value={ppType}
                    onChange={(e) => setPpType(e.target.value as PassportEntry['entry_type'])}
                    className="rounded-xl border border-[#CBD5E8] bg-white px-3 py-2 text-sm font-bold text-[#001558]"
                  >
                    <option value="campamento">Campamento</option>
                    <option value="travesia">Travesía / Caminata</option>
                    <option value="servicio">Experiencia de servicio</option>
                    <option value="promesa">Promesa</option>
                    <option value="evento_nacional">Evento nacional</option>
                    <option value="evento_internacional">Evento internacional</option>
                  </select>
                  <input
                    type="text"
                    required
                    value={ppTitle}
                    onChange={(e) => setPpTitle(e.target.value)}
                    placeholder="Nombre del hito"
                    className="rounded-xl border border-[#CBD5E8] px-3 py-2 text-sm font-bold text-[#001558]"
                  />
                  <input
                    type="text"
                    value={ppLoc}
                    onChange={(e) => setPpLoc(e.target.value)}
                    placeholder="Lugar (ej. Parque Conguillío)"
                    className="rounded-xl border border-[#CBD5E8] px-3 py-2 text-sm text-[#001558]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div>
                    <label className="text-[11px] font-extrabold text-[#536382]">Fecha</label>
                    <input type="date" value={ppDate} onChange={(e) => setPpDate(e.target.value)} className="w-full rounded-xl border border-[#CBD5E8] px-3 py-2 text-xs font-bold" />
                  </div>
                  <div>
                    <label className="text-[11px] font-extrabold text-[#536382]">Noches</label>
                    <input type="number" min={0} value={ppNights} onChange={(e) => setPpNights(e.target.value)} className="w-full rounded-xl border border-[#CBD5E8] px-3 py-2 text-xs font-bold" />
                  </div>
                  <div>
                    <label className="text-[11px] font-extrabold text-[#536382]">Kilómetros</label>
                    <input type="number" min={0} step="0.5" value={ppKm} onChange={(e) => setPpKm(e.target.value)} className="w-full rounded-xl border border-[#CBD5E8] px-3 py-2 text-xs font-bold" />
                  </div>
                  <div>
                    <label className="text-[11px] font-extrabold text-[#536382]">Horas servicio</label>
                    <input type="number" min={0} step="0.5" value={ppHours} onChange={(e) => setPpHours(e.target.value)} className="w-full rounded-xl border border-[#CBD5E8] px-3 py-2 text-xs font-bold" />
                  </div>
                </div>
                <textarea
                  rows={2}
                  value={ppNotes}
                  onChange={(e) => setPpNotes(e.target.value)}
                  placeholder="Recuerdo o aprendizaje destacado..."
                  className="w-full rounded-xl border border-[#CBD5E8] p-3 text-sm text-[#001558]"
                />
                <button type="submit" className="rounded-xl bg-[#001558] px-4 py-2.5 text-xs font-extrabold text-white">
                  Sellar en mi Pasaporte
                </button>
              </form>
            ) : null}

            {/* Timeline */}
            <article className="agsch-card p-4 sm:p-6">
              <h3 className="mb-4 text-lg font-black text-[#001558]">Sellos e hitos de mi historia</h3>
              <div className="space-y-4 border-l-2 border-[#DCE5F7] pl-4 sm:pl-5">
                {passport.map((entry) => (
                  <div key={entry.id} className="relative rounded-2xl border border-[#E2E7F1] bg-[#F8FAFF] p-3.5 sm:p-4">
                    <span className="absolute -left-[25px] top-5 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#FEB135] sm:-left-[29px]" />
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
                      <span className="rounded-lg bg-[#EAF0FF] px-2.5 py-0.5 uppercase text-[#001558]">
                        {entry.entry_type.replace('_', ' ')}
                      </span>
                      <span className="text-[#536382]">{entry.event_date} · {entry.location}</span>
                    </div>
                    <h4 className="mt-2 text-base font-black text-[#001558]">{entry.title}</h4>
                    {entry.notes ? (
                      <p className="mt-1 text-xs font-semibold leading-relaxed text-[#536382]">{entry.notes}</p>
                    ) : null}
                    <div className="mt-2.5 flex flex-wrap gap-2 text-[11px] font-extrabold text-[#001558]">
                      {entry.nights_camped > 0 ? <span className="rounded-lg border border-[#E2E7F1] bg-white px-2.5 py-1">{entry.nights_camped} noches</span> : null}
                      {entry.kilometers_hiked > 0 ? <span className="rounded-lg border border-[#E2E7F1] bg-white px-2.5 py-1">{entry.kilometers_hiked} km</span> : null}
                      {entry.service_hours > 0 ? <span className="rounded-lg border border-[#E2E7F1] bg-white px-2.5 py-1">{entry.service_hours} h servicio</span> : null}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </div>
        ) : null}
      </div>
    )
  }

  // ==================== 2. FAMILIA ====================
  if (role === 'familia') {
    return (
      <div className="mx-auto w-full min-w-0 max-w-[940px] space-y-5 sm:space-y-6">
        <div>
          <h1 className="text-[24px] font-black tracking-[-0.03em] text-[#001558] sm:text-[32px]">
            Permisos, salud y cuotas · Familia de Antonia
          </h1>
          <p className="text-xs font-semibold text-[#536382] sm:text-sm">
            Autorizaciones digitales, antecedentes médicos actualizados, seguros y estado de aportes
          </p>
        </div>

        {/* Authorizations */}
        <article className="agsch-card p-4 sm:p-6">
          <h2 className="mb-2 flex items-center gap-2 text-lg font-black text-[#001558] sm:text-xl">
            <ShieldCheck className="h-5 w-5 shrink-0" /> Autorizaciones digitales de salidas
          </h2>
          <div>
            {activities.map((ev) => {
              const st = permitByActivity[ev.id] ?? 'pendiente'
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => {
                    setSelectedActivityId(ev.id)
                    setOpenModal('activity')
                  }}
                  className="agsch-row"
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      st === 'autorizada'
                        ? 'bg-[#D9F5EB] text-[#126356]'
                        : 'bg-[#FFF3D6] text-[#92400E]'
                    }`}
                  >
                    <FileCheck2 className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[15px] font-extrabold text-[#001558]">{ev.title}</p>
                    <p className="text-xs font-semibold text-[#536382]">
                      {formatChileDate(ev.starts_at).full} · {ev.location} · Estado:{' '}
                      <strong className="text-[#001558]">{AUTH_LABELS[st]}</strong>
                    </p>
                  </div>
                  <ChevronRight className="h-5 w-5 shrink-0 text-[#536382]" />
                </button>
              )
            })}
          </div>
        </article>

        <div className="grid gap-5 sm:gap-6 lg:grid-cols-2">
          {/* Medical Form */}
          <article className="agsch-card min-w-0 p-4 sm:p-6">
            <h2 className="flex items-center gap-2 text-lg font-black text-[#001558] sm:text-xl">
              <HeartPulse className="h-5 w-5 shrink-0 text-red-600" /> Antecedentes médicos de Antonia
            </h2>
            <p className="mt-1 text-xs font-semibold text-[#536382]">
              Grupo sanguíneo: <strong>{medical.blood_type}</strong> · {medical.health_insurance}
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                updateMedical({
                  allergies: medAllergies,
                  medications: medMeds,
                  dietary_notes: medDiet,
                  emergency_contact_phone: medContact,
                })
              }}
              className="mt-4 space-y-3"
            >
              <div>
                <label className="mb-1 block text-xs font-extrabold text-[#001558]">Alergias</label>
                <input
                  type="text"
                  value={medAllergies}
                  onChange={(e) => setMedAllergies(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E8] px-3 py-2 text-sm text-[#001558]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-extrabold text-[#001558]">Medicamentos autorizados</label>
                <input
                  type="text"
                  value={medMeds}
                  onChange={(e) => setMedMeds(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E8] px-3 py-2 text-sm text-[#001558]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-extrabold text-[#001558]">Alimentación / dieta</label>
                <input
                  type="text"
                  value={medDiet}
                  onChange={(e) => setMedDiet(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E8] px-3 py-2 text-sm text-[#001558]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-extrabold text-[#001558]">Teléfono de emergencia</label>
                <input
                  type="text"
                  value={medContact}
                  onChange={(e) => setMedContact(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E8] px-3 py-2 text-sm font-bold text-[#001558]"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-[#FEB135] px-4 py-3 text-sm font-black text-[#001558] transition hover:brightness-95"
              >
                Guardar ficha médica actualizada
              </button>
            </form>

            {/* Access Audit Trail visible to parents */}
            <div className="mt-5 rounded-2xl bg-[#F4F6FB] p-4">
              <p className="flex items-center gap-1.5 text-xs font-black text-[#001558]">
                <History className="h-4 w-4 shrink-0" /> Trazabilidad de accesos ({medicalLogs.length})
              </p>
              <div className="mt-2 space-y-2">
                {medicalLogs.slice(0, 3).map((l) => (
                  <div key={l.id} className="text-xs font-semibold text-[#536382]">
                    <strong className="text-[#001558]">{l.leader_name}</strong> · {l.reason}
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* Dues & Insurance */}
          <div className="min-w-0 space-y-5 sm:space-y-6">
            <article className="agsch-card p-4 sm:p-6">
              <h2 className="mb-3 flex items-center gap-2 text-lg font-black text-[#001558] sm:text-xl">
                <CreditCard className="h-5 w-5 shrink-0" /> Estado de cuotas y aportes
              </h2>
              <div className="space-y-3">
                {dues.map((due) => (
                  <div
                    key={due.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E2E7F1] p-3.5 sm:p-4"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-black text-[#001558]">{due.concept}</p>
                      <p className="text-xs font-semibold text-[#536382]">
                        {due.period_label} · Vence {due.due_date} · <strong>{formatCLP(due.amount_clp)}</strong>
                      </p>
                    </div>
                    {due.status === 'pagada' ? (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#D9F5EB] px-3 py-1.5 text-xs font-black text-[#126356]">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Al día
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => markDuePaid(due.id)}
                        className="shrink-0 rounded-xl bg-[#FEB135] px-3.5 py-2 text-xs font-black text-[#001558] transition hover:brightness-95"
                      >
                        Registrar pago
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </article>

            <article className="agsch-card p-4 sm:p-6">
              <h3 className="text-base font-black text-[#001558]">Seguros y procedimientos AGSCh</h3>
              <p className="mt-1.5 text-xs font-semibold leading-relaxed text-[#536382]">
                Con el Registro Institucional 2027 vigente, tu hija/o cuenta con cobertura del Seguro de Accidentes Personales en actividades oficiales y campamentos autorizados. En caso de emergencia en terreno, el protocolo institucional activa derivación prioritaria y notificación inmediata al apoderado.
              </p>
            </article>
          </div>
        </div>
      </div>
    )
  }

  // ==================== 3. DIRIGENTE ====================
  if (role === 'dirigente') {
    return (
      <div className="mx-auto w-full min-w-0 max-w-[940px] space-y-5 sm:space-y-6">
        <div>
          <h1 className="text-[24px] font-black tracking-[-0.03em] text-[#001558] sm:text-[32px]">
            Gestión de unidad y formación · Diego Rojas
          </h1>
          <p className="text-xs font-semibold text-[#536382] sm:text-sm">
            Asistencia en terreno, progresión individual, fichas de emergencia con auditoría y certificados adultos
          </p>
        </div>

        {/* Attendance by Activity */}
        <article className="agsch-card p-4 sm:p-6">
          <h2 className="mb-2 flex items-center gap-2 text-lg font-black text-[#001558] sm:text-xl">
            <ClipboardCheck className="h-5 w-5 shrink-0" /> Control de asistencia y autorizaciones
          </h2>
          <div>
            {activities.map((ev) => {
              const present = UNIT_ROSTER_DEMO.filter(
                (m) => attendanceByActivity[ev.id]?.[m.id]
              ).length
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => {
                    setSelectedActivityId(ev.id)
                    setOpenModal('activity')
                  }}
                  className="agsch-row"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D9F5EB] text-sm font-black text-[#126356]">
                    {present}/{UNIT_ROSTER_DEMO.length}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[15px] font-extrabold text-[#001558]">{ev.title}</p>
                    <p className="text-xs font-semibold text-[#536382]">
                      {SCOPE_LABELS[ev.scope]} · {formatChileDate(ev.starts_at).full} · Toca para pasar lista
                    </p>
                  </div>
                  <ChevronRight className="h-5 w-5 shrink-0 text-[#536382]" />
                </button>
              )
            })}
          </div>
        </article>

        <div className="grid gap-5 sm:gap-6 lg:grid-cols-2">
          {/* Restricted Medical Access with Mandatory Audit Logging */}
          <article className="agsch-card min-w-0 p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-base font-black text-[#001558] sm:text-lg">
                <ShieldAlert className="h-5 w-5 shrink-0 text-amber-600" /> Fichas de emergencia (acceso restringido)
              </h2>
              <Lock className="h-4 w-4 shrink-0 text-[#536382]" />
            </div>
            <p className="mt-1 text-xs font-semibold text-[#536382]">
              Cada consulta queda registrada con fecha, dirigente y motivo para protección de datos sensibles.
            </p>

            {!medicalUnlocked ? (
              <div className="mt-4 space-y-3 rounded-2xl bg-[#F4F6FB] p-4">
                <label className="block text-xs font-extrabold text-[#001558]">
                  Motivo de consulta (se notifica en auditoría)
                </label>
                <input
                  type="text"
                  value={accessReason}
                  onChange={(e) => setAccessReason(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E8] bg-white px-3 py-2 text-xs font-bold text-[#001558]"
                />
                <button
                  type="button"
                  onClick={() => {
                    logMedicalAccess(accessReason || 'Consulta operativa de campamento')
                    setMedicalUnlocked(true)
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#001558] px-4 py-3 text-xs font-black text-white"
                >
                  <Eye className="h-4 w-4 shrink-0" /> Desbloquear ficha de Antonia (con trazabilidad)
                </button>
              </div>
            ) : (
              <div className="mt-4 space-y-2 rounded-2xl border border-[#C7EFE1] bg-[#EDFBF5] p-4 text-xs text-[#126356]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <strong className="text-sm text-[#001558]">{medical.memberName} · {medical.blood_type}</strong>
                  <button
                    type="button"
                    onClick={() => setMedicalUnlocked(false)}
                    className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-black text-[#001558]"
                  >
                    Ocultar
                  </button>
                </div>
                <p><strong>Alergias:</strong> {medical.allergies}</p>
                <p><strong>Medicamentos:</strong> {medical.medications}</p>
                <p><strong>Dieta:</strong> {medical.dietary_notes}</p>
                <p><strong>Contacto emergencia:</strong> {medical.emergency_contact_name} ({medical.emergency_contact_phone})</p>
              </div>
            )}

            <div className="mt-4 space-y-1.5 text-[11px] font-semibold text-[#536382]">
              <p className="font-black text-[#001558]">Últimos accesos auditados:</p>
              {medicalLogs.slice(0, 3).map((l) => (
                <p key={l.id}>• {l.leader_name}: {l.reason}</p>
              ))}
            </div>
          </article>

          {/* Adult Training & Certificates */}
          <article className="agsch-card min-w-0 p-4 sm:p-6">
            <h2 className="flex items-center gap-2 text-base font-black text-[#001558] sm:text-lg">
              <GraduationCap className="h-5 w-5 shrink-0" /> Formación adulta y certificados
            </h2>
            <p className="mt-1 text-xs font-semibold text-[#536382]">
              Historial de cursos oficiales AGSCh y certificaciones verificables.
            </p>
            <div className="mt-4 space-y-3">
              {training.map((t) => (
                <div key={t.id} className="rounded-2xl border border-[#E2E7F1] p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-black text-[#001558]">{t.course_name}</span>
                    <span
                      className={`shrink-0 rounded-lg px-2 py-0.5 text-[11px] font-black ${
                        t.status === 'vigente' || t.status === 'completado'
                          ? 'bg-[#D9F5EB] text-[#126356]'
                          : 'bg-[#FFF3D6] text-[#92400E]'
                      }`}
                    >
                      {t.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[#536382]">
                    Certificado: <strong>{t.certificate_code}</strong>
                    {t.expires_at ? ` · Vigente hasta ${t.expires_at}` : ''}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    )
  }

  // ==================== 4. RESPONSABLE (GRUPO / DISTRITO / ZONA) ====================
  const groupOrg = organizations.find((o) => o.level === 'grupo') ?? organizations[organizations.length - 1]
  return (
    <div className="mx-auto w-full min-w-0 max-w-[960px] space-y-5 sm:space-y-6">
      <div>
        <h1 className="text-[24px] font-black tracking-[-0.03em] text-[#001558] sm:text-[32px]">
          Indicadores institucionales · Responsable
        </h1>
        <p className="text-xs font-semibold text-[#536382] sm:text-sm">
          Membresía, registro institucional, equipos adultos, formación y participación territorial
        </p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {[
          { label: 'Membresía Grupo Arrayán', val: `${groupOrg?.active_members_count ?? 124}`, sub: '+8% vs 2026' },
          { label: 'Adultos con Safe from Harm', val: `${groupOrg?.adults_certified_pct ?? 94.4}%`, sub: '17 de 18 acreditados' },
          { label: 'Asistencia promedio mensual', val: '87%', sub: '6 unidades activas' },
          { label: 'Registro institucional 2027', val: '96%', sub: '119 registros vigentes' },
        ].map((kpi) => (
          <div key={kpi.label} className="agsch-card min-w-0 p-4 sm:p-5">
            <p className="text-xs font-extrabold text-[#536382]">{kpi.label}</p>
            <p className="mt-2 text-2xl font-black text-[#001558] sm:text-3xl">{kpi.val}</p>
            <p className="mt-1 text-xs font-bold text-[#126356]">{kpi.sub}</p>
          </div>
        ))}
      </div>

      {/* Organizational Hierarchy from Supabase Postgres */}
      <article className="agsch-card p-4 sm:p-6">
        <h2 className="mb-3 flex items-center gap-2 text-lg font-black text-[#001558] sm:text-xl">
          <Building2 className="h-5 w-5 shrink-0" /> Estructura territorial conectada (PostgreSQL)
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          {organizations.map((org) => (
            <div key={org.id} className="min-w-0 rounded-2xl border border-[#E2E7F1] bg-[#F8FAFF] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-lg bg-[#EAF0FF] px-2.5 py-0.5 text-[11px] font-black uppercase text-[#001558]">
                  {org.level}
                </span>
                <span className="text-xs font-bold text-[#536382]">
                  {org.commune_cl}, {org.region_cl}
                </span>
              </div>
              <h3 className="mt-2 text-base font-black text-[#001558]">{org.name}</h3>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                <span className="text-[#536382]">
                  Miembros activos: <strong className="text-[#001558]">{org.active_members_count.toLocaleString('es-CL')}</strong>
                </span>
                <span className="text-[#126356]">
                  Formación adulta: <strong>{org.adults_certified_pct}%</strong>
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E5EBF6]">
                <div
                  className="h-full rounded-full bg-[#FEB135]"
                  style={{ width: `${Math.min(100, org.adults_certified_pct)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </article>

      {/* Safeguarding Audit & Adult Team Compliance */}
      <article className="agsch-card p-4 sm:p-6">
        <h2 className="mb-2 flex items-center gap-2 text-lg font-black text-[#001558]">
          <BarChart3 className="h-5 w-5 shrink-0" /> Trazabilidad y cumplimiento de protección
        </h2>
        <p className="text-xs font-semibold text-[#536382]">
          Auditoría en tiempo real de accesos a fichas médicas y vigencia del equipo adulto del Grupo Arrayán.
        </p>
        <div className="mt-4 space-y-2">
          {medicalLogs.map((l) => (
            <div key={l.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E2E7F1] px-4 py-3 text-xs">
              <span className="font-extrabold text-[#001558]">{l.leader_name}</span>
              <span className="font-semibold text-[#536382]">{l.reason}</span>
              <span className="font-bold text-[#126356]">{formatChileDate(l.accessed_at).full}</span>
            </div>
          ))}
        </div>
      </article>
    </div>
  )
}
