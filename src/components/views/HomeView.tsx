'use client'

import {
  ArrowRight,
  Backpack,
  BarChart3,
  BookOpen,
  CalendarDays,
  ChevronRight,
  ClipboardList,
  Compass,
  Globe2,
  IdCard,
  MapPin,
  Megaphone,
  NotebookPen,
  ShieldCheck,
  Tent,
  Users,
  WifiOff,
} from 'lucide-react'
import { ChileanCampScene } from '../ChileanCampScene'
import { useScoutApp } from '../ScoutAppProvider'
import {
  AUTH_LABELS,
  BRANCH_THEMES,
  ROLE_META,
  RSVP_LABELS,
  SCOPE_LABELS,
  type BranchKey,
  formatChileDate,
} from '@/lib/agsch-domain'

export function HomeView() {
  const {
    role,
    branch,
    setBranch,
    user,
    userDisplayName,
    activities,
    announcements,
    rsvpByActivity,
    permitByActivity,
    gearPackedByActivity,
    passport,
    campMode,
    setActiveTab,
    setOpenModal,
    setSelectedActivityId,
    markNoticesSeen,
  } = useScoutApp()

  const roleMeta = ROLE_META[role]
  const branchTheme = BRANCH_THEMES[branch]
  const featured = activities.find((a) => a.is_featured) ?? activities[0]
  const upcoming = activities.filter((a) => a.id !== featured?.id).slice(0, 3)

  const gearList = featured?.gear_template?.length
    ? featured.gear_template
    : Array(6).fill('')
  const packed = gearPackedByActivity[featured?.id ?? 1] ?? [true, true, false, false, false, false]
  const packedCount = packed.filter(Boolean).length

  const featuredRsvp = rsvpByActivity[featured?.id ?? 1] ?? 'sin_respuesta'
  const featuredPermit = permitByActivity[featured?.id ?? 1] ?? 'pendiente'
  const pendingPermits = activities.filter(
    (a) => (permitByActivity[a.id] ?? 'pendiente') === 'pendiente'
  ).length

  const totalNights = passport.reduce((acc, p) => acc + p.nights_camped, 0)
  const totalKm = passport.reduce((acc, p) => acc + p.kilometers_hiked, 0)

  const heroCta =
    role === 'joven'
      ? featuredRsvp !== 'sin_respuesta'
        ? `Ver mi respuesta (${RSVP_LABELS[featuredRsvp]})`
        : 'Confirmar asistencia'
      : role === 'familia'
      ? featuredPermit !== 'pendiente'
        ? `Revisar permiso (${AUTH_LABELS[featuredPermit]})`
        : 'Revisar y autorizar'
      : role === 'dirigente'
      ? 'Ver participantes y pasar lista'
      : 'Supervisar logística de grupo'

  const openActivity = (id: number) => {
    setSelectedActivityId(id)
    setOpenModal('activity')
  }

  return (
    <div className="space-y-6">
      {/* Greeting Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-[28px] font-black tracking-[-0.03em] text-[#001558] sm:text-[34px]">
              ¡Hola, {user ? userDisplayName : roleMeta.personaShort}!
            </h1>
            <span
              className="rounded-xl px-2.5 py-1 text-xs font-extrabold"
              style={{ backgroundColor: branchTheme.soft, color: branchTheme.ink }}
            >
              {branchTheme.sampleUnit} · {branchTheme.motto}
            </span>
          </div>
          <p className="mt-1 text-sm font-semibold text-[#536382]">
            Grupo Arrayán · {roleMeta.roleBadge} · Distrito Cordillera
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Personalizar rama"
            value={branch}
            onChange={(e) => setBranch(e.target.value as BranchKey)}
            className="hidden h-11 cursor-pointer rounded-xl border px-3 text-xs font-extrabold focus:outline-none md:block"
            style={{
              backgroundColor: branchTheme.soft,
              color: branchTheme.ink,
              borderColor: branchTheme.badgeBg,
            }}
          >
            {(Object.keys(BRANCH_THEMES) as BranchKey[]).map((b) => (
              <option key={b} value={b}>
                Rama: {BRANCH_THEMES[b].label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setOpenModal('credential')}
            className="inline-flex items-center gap-2 rounded-xl bg-[#EDF2FB] px-4 py-3 text-sm font-extrabold text-[#001558] transition hover:bg-[#DFE8F9]"
          >
            <IdCard className="h-[19px] w-[19px]" />
            <span>Credencial</span>
          </button>
        </div>
      </div>

      {/* Mobile Branch Switcher Pill Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 md:hidden">
        {(Object.keys(BRANCH_THEMES) as BranchKey[]).map((key) => {
          const b = BRANCH_THEMES[key]
          const active = key === branch
          return (
            <button
              key={key}
              type="button"
              onClick={() => setBranch(key)}
              className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
                active ? 'ring-2 ring-[#001558]' : 'opacity-80'
              }`}
              style={{ backgroundColor: b.soft, color: b.ink }}
            >
              {b.label}
            </button>
          )
        })}
      </div>

      {/* Camp Mode Banner when Active */}
      {campMode ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#001558] px-5 py-3.5 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEB135] text-[#001558]">
              <WifiOff className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-black">Modo Campamento activo</p>
              <p className="text-xs font-semibold text-white/80">
                Programa, asistencia, emergencia autorizada, mapas, técnicas y cancionero disponibles sin señal.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab('explorar')}
            className="rounded-xl bg-white/15 px-3.5 py-2 text-xs font-extrabold text-white transition hover:bg-white/25"
          >
            Abrir paquete offline →
          </button>
        </div>
      ) : null}

      {/* Main 2-Column Responsive Layout (matching Mi_Grupo_AGSCh.html 1.72fr : 1fr) */}
      <div className="grid gap-6 lg:grid-cols-[1.68fr_1fr]">
        {/* Left Column: Hero + Agenda */}
        <div className="space-y-6">
          {featured ? (
            <section className="agsch-hero p-6 sm:p-8">
              <ChileanCampScene className="pointer-events-none absolute right-[-44px] bottom-0 -z-20 h-[86%] sm:right-0 sm:h-full" />
              <div className="relative z-10 max-w-[380px]">
                <span className="text-[12px] font-black tracking-[0.14em] text-[#FFBF55]">
                  PRÓXIMA ACTIVIDAD · {SCOPE_LABELS[featured.scope].toUpperCase()}
                </span>
                <h2 className="mt-2.5 text-[28px] font-black leading-[1.1] tracking-[-0.02em] sm:text-[34px]">
                  {featured.title}
                </h2>
                <div className="mt-3.5 space-y-1.5 text-[15px] font-semibold text-white/95">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-[18px] w-[18px] text-[#FFBF55]" />
                    <span>9 al 11 de enero de 2027</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-[18px] w-[18px] text-[#FFBF55]" />
                    <span>{featured.location}</span>
                  </div>
                </div>

                {/* Live synced cross-profile status */}
                <div className="mt-4 flex flex-wrap gap-2 text-xs font-extrabold">
                  <span className="rounded-lg bg-white/15 px-2.5 py-1 backdrop-blur-xs">
                    Joven: {RSVP_LABELS[featuredRsvp]}
                  </span>
                  <span className="rounded-lg bg-white/15 px-2.5 py-1 backdrop-blur-xs">
                    Familia: {AUTH_LABELS[featuredPermit]}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => openActivity(featured.id)}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#FEB135] px-5 py-3.5 text-[15px] font-black text-[#001558] transition hover:brightness-95"
                >
                  <span>{heroCta}</span>
                  <ArrowRight className="h-[18px] w-[18px]" />
                </button>
              </div>
            </section>
          ) : null}

          {/* Upcoming Agenda */}
          <article className="agsch-card p-6">
            <div className="mb-2 flex items-center justify-between gap-2">
              <h2 className="text-[21px] font-black tracking-[-0.02em] text-[#001558]">
                En tu agenda
              </h2>
              <button
                type="button"
                onClick={() => setActiveTab('agenda')}
                className="text-sm font-extrabold text-[#254BAF] hover:underline"
              >
                Ver todo →
              </button>
            </div>
            <div>
              {upcoming.map((ev) => {
                const { day, month } = formatChileDate(ev.starts_at)
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => openActivity(ev.id)}
                    className="agsch-row"
                  >
                    <span className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-[14px] bg-[#EEF2FB] leading-none">
                      <span className="text-[19px] font-black text-[#001558]">{day}</span>
                      <span className="mt-0.5 text-[10px] font-black text-[#536382]">{month}</span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[15px] font-extrabold text-[#001558]">
                        {ev.title}
                      </span>
                      <span className="block truncate text-[13px] font-semibold text-[#536382]">
                        {SCOPE_LABELS[ev.scope]} · {ev.location}
                      </span>
                    </span>
                    <ChevronRight className="h-5 w-5 shrink-0 text-[#536382]" />
                  </button>
                )
              })}
            </div>
          </article>

          {/* Pasaporte / Jamboree Highlight Strip */}
          <div className="grid gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setActiveTab('camino')}
              className="agsch-card flex items-center gap-3.5 p-5 text-left transition hover:border-[#001558]/30"
            >
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                style={{ backgroundColor: branchTheme.soft, color: branchTheme.ink }}
              >
                <Compass className="h-6 w-6" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-black text-[#001558]">Pasaporte de aventuras</p>
                <p className="text-xs font-semibold text-[#536382]">
                  {totalNights} noches acampadas · {totalKm.toFixed(0)} km recorridos
                </p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-[#536382]" />
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('explorar')}
              className="agsch-card flex items-center gap-3.5 p-5 text-left transition hover:border-[#001558]/30"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0CD] text-[#001558]">
                <Globe2 className="h-6 w-6" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-black text-[#001558]">Jamboree Polonia 2027</p>
                <p className="text-xs font-semibold text-[#536382]">
                  Contingente Chileno · Acreditación QR y cuotas
                </p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-[#536382]" />
            </button>
          </div>
        </div>

        {/* Right Column: Quick Shortcuts + Official Notices */}
        <div className="space-y-6">
          <article className="agsch-card p-6">
            <h2 className="mb-2 text-[21px] font-black tracking-[-0.02em] text-[#001558]">
              Accesos rápidos
            </h2>
            <div>
              <button
                type="button"
                onClick={() => setOpenModal('gear')}
                className="agsch-row"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[#FFF0CD] text-[#001558]">
                  <Backpack className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-extrabold text-[#001558]">Mi mochila</span>
                  <span className="block text-[13px] font-semibold text-[#536382]">
                    {packedCount} de {gearList.length} elementos listos
                  </span>
                </span>
                <ChevronRight className="h-5 w-5 shrink-0 text-[#536382]" />
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('camino')}
                className="agsch-row"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[#D9F5EB] text-[#126356]">
                  {role === 'joven' ? (
                    <NotebookPen className="h-5 w-5" />
                  ) : role === 'familia' ? (
                    <ShieldCheck className="h-5 w-5" />
                  ) : role === 'dirigente' ? (
                    <ClipboardList className="h-5 w-5" />
                  ) : (
                    <BarChart3 className="h-5 w-5" />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-extrabold text-[#001558]">
                    {role === 'joven'
                      ? 'Mi camino y bitácora'
                      : role === 'familia'
                      ? 'Autorizaciones y salud'
                      : role === 'dirigente'
                      ? 'Asistencia y fichas'
                      : 'Panel de membresía'}
                  </span>
                  <span className="block text-[13px] font-semibold text-[#536382]">
                    {role === 'familia'
                      ? `${pendingPermits} permiso(s) por responder`
                      : roleMeta.caminoHint}
                  </span>
                </span>
                <ChevronRight className="h-5 w-5 shrink-0 text-[#536382]" />
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('explorar')}
                className="agsch-row"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[#F0E7FF] text-[#604398]">
                  <BookOpen className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-extrabold text-[#001558]">
                    Cancionero y técnicas
                  </span>
                  <span className="block text-[13px] font-semibold text-[#536382]">
                    Biblioteca de campo lista para salidas
                  </span>
                </span>
                <ChevronRight className="h-5 w-5 shrink-0 text-[#536382]" />
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('explorar')}
                className="agsch-row"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[#EAF0FF] text-[#001558]">
                  <Tent className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-extrabold text-[#001558]">
                    Modo campamento
                  </span>
                  <span className="block text-[13px] font-semibold text-[#536382]">
                    {campMode ? 'Activado · Datos sin conexión' : 'Descargar recursos offline'}
                  </span>
                </span>
                <ChevronRight className="h-5 w-5 shrink-0 text-[#536382]" />
              </button>
            </div>
          </article>

          <article className="agsch-card p-6">
            <div className="mb-2 flex items-center justify-between">
              <h2 className="text-[21px] font-black tracking-[-0.02em] text-[#001558]">
                Avisos oficiales
              </h2>
              <button
                type="button"
                onClick={() => {
                  markNoticesSeen()
                  setOpenModal('notices')
                }}
                className="text-sm font-extrabold text-[#254BAF] hover:underline"
              >
                Todos →
              </button>
            </div>
            <div>
              {announcements.slice(0, 3).map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    markNoticesSeen()
                    setOpenModal('notices')
                  }}
                  className="agsch-row"
                >
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] ${
                      idx === 0
                        ? 'bg-[#FFF0CD] text-[#001558]'
                        : 'bg-[#EAF0FF] text-[#001558]'
                    }`}
                  >
                    {idx === 0 ? <Megaphone className="h-5 w-5" /> : <Users className="h-5 w-5" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] font-extrabold text-[#001558]">
                      {item.title}
                    </span>
                    <span className="block text-[13px] font-semibold text-[#536382]">
                      {SCOPE_LABELS[item.scope]} · {formatChileDate(item.published_at).day}{' '}
                      {formatChileDate(item.published_at).month.toLowerCase()}
                    </span>
                  </span>
                  <ChevronRight className="h-5 w-5 shrink-0 text-[#536382]" />
                </button>
              ))}
            </div>
          </article>
        </div>
      </div>
    </div>
  )
}
