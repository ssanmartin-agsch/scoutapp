'use client'

import { useState } from 'react'
import {
  Backpack,
  CalendarDays,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Database,
  HeartHandshake,
  Lock,
  LogOut,
  MapPin,
  Megaphone,
  Phone,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  WifiOff,
} from 'lucide-react'
import { Modal } from './Modal'
import { QrCodeMatrix } from './QrCodeMatrix'
import { useScoutApp } from './ScoutAppProvider'
import {
  AUTH_LABELS,
  BRANCH_THEMES,
  ROLE_META,
  RSVP_LABELS,
  SCOPE_LABELS,
  formatCLP,
  formatChileDate,
} from '@/lib/agsch-domain'
import { UNIT_ROSTER_DEMO } from '@/lib/demo-seed'

export function GlobalModals() {
  const {
    openModal,
    setOpenModal,
    role,
    branch,
    user,
    userDisplayName,
    dbConnected,
    signInWithPassword,
    signUpWithPassword,
    signOut,
    activities,
    selectedActivityId,
    announcements,
    rsvpByActivity,
    permitByActivity,
    attendanceByActivity,
    gearPackedByActivity,
    setRsvp,
    setPermit,
    toggleAttendance,
    toggleGearItem,
    safeguarding,
    submitSafeguarding,
    campMode,
  } = useScoutApp()

  const close = () => setOpenModal(null)
  const roleMeta = ROLE_META[role]
  const branchTheme = BRANCH_THEMES[branch]

  // Auth form local state
  const [authTab, setAuthTab] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [authError, setAuthError] = useState<string | null>(null)
  const [authLoading, setAuthLoading] = useState(false)

  // Safeguarding form local state
  const [sgChannel, setSgChannel] = useState<'orientacion' | 'alerta_buen_trato' | 'emergencia'>('orientacion')
  const [sgAnonymous, setSgAnonymous] = useState(true)
  const [sgSummary, setSgSummary] = useState('')
  const [sgTicket, setSgTicket] = useState<string | null>(null)

  const activeActivity =
    activities.find((a) => a.id === selectedActivityId) ?? activities[0]

  const activeGearList = activeActivity?.gear_template?.length
    ? activeActivity.gear_template
    : [
        'Saco de dormir y aislante',
        'Linterna frontal y pilas',
        'Botella reutilizable',
        'Sombrero y protector solar',
        'Parka y ropa de recambio',
        'Plato, taza y cubiertos',
      ]
  const activeGearPacked =
    gearPackedByActivity[activeActivity?.id ?? 1] ??
    activeGearList.map((_, idx) => idx < 2)
  const packedCount = activeGearPacked.filter(Boolean).length

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setAuthError(null)
    setAuthLoading(true)
    try {
      const err =
        authTab === 'login'
          ? await signInWithPassword(email, password)
          : await signUpWithPassword(email, password, displayName || 'Miembro AGSCh')
      if (err) {
        setAuthError(err)
      } else {
        setEmail('')
        setPassword('')
        close()
      }
    } finally {
      setAuthLoading(false)
    }
  }

  const handleSafeguardingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!sgSummary.trim()) return
    const created = submitSafeguarding(sgChannel, sgAnonymous, sgSummary.trim())
    setSgTicket(created.ticket_code)
    setSgSummary('')
  }

  const tempQrToken = `${roleMeta.memberCode}|${branch.toUpperCase()}|${role.toUpperCase()}|VIGENTE-2027`

  return (
    <>
      {/* 1. CREDENCIAL DIGITAL */}
      <Modal
        open={openModal === 'credential'}
        onClose={close}
        title="Credencial digital AGSCh"
        subtitle="Acreditación oficial de membresía sin exponer tu RUT"
      >
        <div className="relative overflow-hidden rounded-[20px] border-b-[9px] border-[#FEB135] bg-[#001558] p-4 text-white sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <span className="inline-block text-[11px] font-black tracking-[0.14em] text-[#FFBF55] sm:tracking-[0.16em]">
                REGISTRO INSTITUCIONAL 2027 · VIGENTE
              </span>
              <h3 className="mt-2.5 text-xl font-black tracking-tight sm:mt-3 sm:text-2xl">
                {user ? userDisplayName : roleMeta.personaName}
              </h3>
              <p className="mt-1 text-sm font-semibold text-white/80">
                Grupo Arrayán · {branchTheme.sampleUnit}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded-lg bg-white/15 px-2.5 py-1 text-xs font-extrabold">
                  {roleMeta.label}
                </span>
                <span
                  className="rounded-lg px-2.5 py-1 text-xs font-extrabold"
                  style={{ backgroundColor: branchTheme.soft, color: branchTheme.ink }}
                >
                  Rama {branchTheme.label}
                </span>
                {campMode ? (
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#FEB135] px-2.5 py-1 text-xs font-black text-[#001558]">
                    <WifiOff className="h-3.5 w-3.5" /> Offline
                  </span>
                ) : null}
              </div>
            </div>
            <div className="shrink-0 self-center rounded-2xl bg-white p-2 sm:self-auto">
              <QrCodeMatrix value={tempQrToken} size={108} />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3 text-xs font-bold text-white/75">
            <span>Código: {roleMeta.memberCode}</span>
            <span>Distrito Cordillera · Zona Stgo. Oriente</span>
          </div>
        </div>

        <div className="mt-4 rounded-2xl bg-[#F4F6FB] p-4 text-sm text-[#536382]">
          <p className="font-bold text-[#001558]">Privacidad y validación</p>
          <p className="mt-1">
            Este código QR temporal valida tu vigencia en el Registro Institucional AGSCh para campamentos, convenios y eventos nacionales sin mostrar tu RUT ni datos médicos.
          </p>
        </div>

        <button
          type="button"
          onClick={close}
          className="mt-4 w-full rounded-xl bg-[#FEB135] px-5 py-3.5 font-extrabold text-[#001558] transition hover:brightness-95"
        >
          Cerrar credencial
        </button>
      </Modal>

      {/* 2. ACTIVIDAD: RSVP (JOVEN) + AUTORIZACIÓN (FAMILIA) + ASISTENCIA (DIRIGENTE) */}
      <Modal
        open={openModal === 'activity' && Boolean(activeActivity)}
        onClose={close}
        title={activeActivity?.title ?? 'Actividad'}
        subtitle={
          activeActivity
            ? `${SCOPE_LABELS[activeActivity.scope] ?? activeActivity.scope} · ${formatChileDate(activeActivity.starts_at).full}`
            : undefined
        }
        maxWidthClass="max-w-[560px]"
      >
        {activeActivity ? (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2 text-xs font-extrabold">
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#EAF0FF] px-3 py-1.5 text-[#001558]">
                <MapPin className="h-3.5 w-3.5" />
                {activeActivity.location}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#FFF3D6] px-3 py-1.5 text-[#001558]">
                <CalendarDays className="h-3.5 w-3.5" />
                {formatCLP(activeActivity.cost_clp)}
              </span>
            </div>

            <p className="text-[15px] leading-relaxed text-[#536382]">{activeActivity.description}</p>

            {/* Shared cross-role status card */}
            <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[#E2E7F1] bg-[#F8FAFF] p-3.5">
              <div>
                <span className="text-xs font-bold text-[#536382]">Respuesta de Antonia</span>
                <p className="mt-0.5 text-sm font-black text-[#001558]">
                  {RSVP_LABELS[rsvpByActivity[activeActivity.id] ?? 'sin_respuesta']}
                </p>
              </div>
              <div>
                <span className="text-xs font-bold text-[#536382]">Autorización familiar</span>
                <p className="mt-0.5 text-sm font-black text-[#001558]">
                  {AUTH_LABELS[permitByActivity[activeActivity.id] ?? 'pendiente']}
                </p>
              </div>
            </div>

            {role === 'joven' ? (
              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[#536382]">
                  Tu confirmación informa al equipo de unidad. Las salidas y campamentos requieren además la autorización digital de tu apoderado/a.
                </p>
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setRsvp(activeActivity.id, 'asistire')}
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-[#FEB135] px-2.5 py-2.5 text-xs font-extrabold text-[#001558] transition hover:brightness-95 sm:gap-2 sm:px-4 sm:py-3 sm:text-sm"
                  >
                    <Check className="h-4 w-4 shrink-0" /> Asistiré
                  </button>
                  <button
                    type="button"
                    onClick={() => setRsvp(activeActivity.id, 'no_asistire')}
                    className="rounded-xl bg-[#EDF2FB] px-2.5 py-2.5 text-xs font-extrabold text-[#001558] transition hover:bg-[#DFE8F9] sm:px-4 sm:py-3 sm:text-sm"
                  >
                    No asistiré
                  </button>
                </div>
              </div>
            ) : null}

            {role === 'familia' ? (
              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[#536382]">
                  Al autorizar digitalmente, el equipo de unidad recibe la confirmación trazable junto con la vigencia de la ficha médica de Antonia.
                </p>
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setPermit(activeActivity.id, 'autorizada')}
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-[#FEB135] px-2.5 py-2.5 text-xs font-extrabold text-[#001558] transition hover:brightness-95 sm:gap-2 sm:px-4 sm:py-3 sm:text-sm"
                  >
                    <ShieldCheck className="h-4 w-4 shrink-0" /> Autorizar salida
                  </button>
                  <button
                    type="button"
                    onClick={() => setPermit(activeActivity.id, 'no_autorizada')}
                    className="rounded-xl bg-[#EDF2FB] px-2.5 py-2.5 text-xs font-extrabold text-[#001558] transition hover:bg-[#DFE8F9] sm:px-4 sm:py-3 sm:text-sm"
                  >
                    No autorizar
                  </button>
                </div>
              </div>
            ) : null}

            {role === 'dirigente' || role === 'responsable' ? (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 text-base font-black text-[#001558]">
                    <ClipboardCheck className="h-4 w-4" /> Asistencia en terreno
                  </h3>
                  <span className="rounded-lg bg-[#D9F5EB] px-2.5 py-1 text-xs font-extrabold text-[#126356]">
                    {
                      UNIT_ROSTER_DEMO.filter(
                        (m) => attendanceByActivity[activeActivity.id]?.[m.id]
                      ).length
                    }{' '}
                    / {UNIT_ROSTER_DEMO.length} presentes
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#536382]">
                  Marca solo a quienes estén físicamente presentes. La confirmación previa y la autorización familiar se muestran por separado.
                </p>
                <div className="divide-y divide-[#E9ECF4] rounded-2xl border border-[#E2E7F1] px-3.5">
                  {UNIT_ROSTER_DEMO.map((person) => {
                    const checked = Boolean(attendanceByActivity[activeActivity.id]?.[person.id])
                    const personRsvp = person.isSelf
                      ? RSVP_LABELS[rsvpByActivity[activeActivity.id] ?? 'sin_respuesta']
                      : 'Asistiré'
                    const personAuth = person.isSelf
                      ? AUTH_LABELS[permitByActivity[activeActivity.id] ?? 'pendiente']
                      : 'Autorizada'
                    return (
                      <label
                        key={person.id}
                        className="flex cursor-pointer items-center gap-3 py-3"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleAttendance(activeActivity.id, person.id)}
                          className="h-5 w-5 accent-[#001558]"
                        />
                        <div className="flex-1">
                          <p className="text-sm font-extrabold text-[#001558]">{person.name}</p>
                          <p className="text-xs font-semibold text-[#536382]">
                            {person.patrol} · {personRsvp} · Permiso: {personAuth}
                          </p>
                        </div>
                      </label>
                    )
                  })}
                </div>
              </div>
            ) : null}

            {activeActivity.is_camp ? (
              <button
                type="button"
                onClick={() => setOpenModal('gear')}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#EDF2FB] px-4 py-3 text-sm font-extrabold text-[#001558] transition hover:bg-[#DFE8F9]"
              >
                <Backpack className="h-4 w-4" /> Revisar lista de mochila ({packedCount} de {activeGearList.length})
              </button>
            ) : null}
          </div>
        ) : null}
      </Modal>

      {/* 3. MI MOCHILA */}
      <Modal
        open={openModal === 'gear'}
        onClose={close}
        title="Mi mochila"
        subtitle={`${activeActivity?.title ?? 'Campamento de verano'} · ${packedCount} de ${activeGearList.length} listos`}
      >
        <div className="mb-4 h-2.5 w-full overflow-hidden rounded-full bg-[#E5EBF6]">
          <div
            className="h-full rounded-full bg-[#FEB135] transition-all duration-300"
            style={{ width: `${(packedCount / activeGearList.length) * 100}%` }}
          />
        </div>
        <div className="divide-y divide-[#E9ECF4]">
          {activeGearList.map((item, idx) => {
            const done = Boolean(activeGearPacked[idx])
            return (
              <label key={item} className="flex cursor-pointer items-center gap-3 py-3.5">
                <input
                  type="checkbox"
                  checked={done}
                  onChange={() => toggleGearItem(activeActivity?.id ?? 1, idx, activeGearList.length)}
                  className="h-5 w-5 accent-[#001558]"
                />
                <span className={`text-[15px] font-bold ${done ? 'text-[#536382] line-through' : 'text-[#001558]'}`}>
                  {item}
                </span>
              </label>
            )
          })}
        </div>
        <button
          type="button"
          onClick={close}
          className="mt-5 w-full rounded-xl bg-[#FEB135] px-5 py-3.5 font-extrabold text-[#001558] transition hover:brightness-95"
        >
          {packedCount === activeGearList.length ? '¡Mochila lista para salir!' : 'Guardar y volver'}
        </button>
      </Modal>

      {/* 4. AVISOS Y CIRCULARES */}
      <Modal
        open={openModal === 'notices'}
        onClose={close}
        title="Avisos y circulares oficiales"
        subtitle="Comunicaciones verificadas de unidad, grupo, distrito y nivel nacional"
        maxWidthClass="max-w-[560px]"
      >
        <div className="space-y-3">
          {announcements.map((a) => (
            <div key={a.id} className="rounded-2xl border border-[#E2E7F1] bg-[#F8FAFF] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFF3D6] px-2.5 py-1 text-xs font-extrabold text-[#001558]">
                  <Megaphone className="h-3.5 w-3.5" />
                  {SCOPE_LABELS[a.scope] ?? a.scope}
                </span>
                <span className="text-xs font-bold text-[#536382]">
                  {formatChileDate(a.published_at).full}
                </span>
              </div>
              <h3 className="mt-2 text-base font-black text-[#001558]">{a.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#536382]">{a.body}</p>
            </div>
          ))}
        </div>
      </Modal>

      {/* 5. PROTECCIÓN Y BUEN TRATO (INDEPENDIENTE DE LA JERARQUÍA DEL GRUPO) */}
      <Modal
        open={openModal === 'safeguarding'}
        onClose={() => {
          setSgTicket(null)
          close()
        }}
        title="Protección y buen trato"
        subtitle="Acceso directo e independiente de la estructura jerárquica del grupo"
        maxWidthClass="max-w-[580px]"
      >
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#C7EFE1] bg-[#EDFBF5] p-4">
            <div className="flex items-start gap-3">
              <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-[#126356]" />
              <div className="text-sm text-[#126356]">
                <p className="font-black">Tu bienestar es primero (Safe from Harm · AGSCh)</p>
                <p className="mt-1 font-semibold leading-relaxed">
                  Si algo te incomoda o preocupa —incluso si involucra a alguien del equipo de unidad o grupo— puedes escribir directamente a la Comisión Nacional de Protección sin pasar por tu grupo.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#E2E7F1] p-3.5">
              <p className="flex items-center gap-1.5 text-xs font-black text-[#001558]">
                <Lock className="h-3.5 w-3.5" /> Regla de mensajería segura
              </p>
              <p className="mt-1 text-xs font-semibold text-[#536382]">
                Mi Grupo bloquea los chats privados 1-a-1 entre adultos y menores. Toda comunicación ocurre en canales abiertos con trazabilidad y copia a familias.
              </p>
            </div>
            <div className="rounded-2xl border border-[#E2E7F1] p-3.5">
              <p className="flex items-center gap-1.5 text-xs font-black text-[#001558]">
                <Phone className="h-3.5 w-3.5" /> Líneas de ayuda en Chile
              </p>
              <p className="mt-1 text-xs font-semibold text-[#536382]">
                Fono Infancia: <strong>800 200 818</strong> · Emergencias: <strong>131 / 133</strong> · Salud Responde: <strong>600 360 7777</strong>.
              </p>
            </div>
          </div>

          {sgTicket ? (
            <div className="rounded-2xl bg-[#001558] p-5 text-white">
              <div className="flex items-center gap-2 text-[#FEB135]">
                <CheckCircle2 className="h-5 w-5" />
                <span className="text-sm font-black">Reporte confidencial recibido</span>
              </div>
              <p className="mt-2 text-sm text-white/85">
                Tu código de seguimiento es <strong>{sgTicket}</strong>. Este registro está protegido por políticas de seguridad a nivel de base de datos y no es visible para integrantes ni dirigentes del grupo.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSafeguardingSubmit} className="space-y-3 rounded-2xl border border-[#E2E7F1] p-4">
              <p className="text-sm font-black text-[#001558]">Canal confidencial institucional</p>
              <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                {(
                  [
                    ['orientacion', 'Orientación'],
                    ['alerta_buen_trato', 'Buen trato'],
                    ['emergencia', 'Urgencia'],
                  ] as const
                ).map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setSgChannel(val)}
                    className={`rounded-xl px-2 py-2 text-[11px] font-extrabold transition sm:px-3 sm:text-xs ${
                      sgChannel === val
                        ? 'bg-[#001558] text-white'
                        : 'bg-[#EDF2FB] text-[#001558] hover:bg-[#DCE6FA]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
              <textarea
                value={sgSummary}
                onChange={(e) => setSgSummary(e.target.value)}
                rows={3}
                required
                placeholder="Cuéntanos con calma qué ocurrió o en qué necesitas apoyo..."
                className="w-full rounded-xl border border-[#CBD5E8] p-3 text-sm text-[#001558] focus:border-[#001558] focus:outline-none"
              />
              <label className="flex cursor-pointer items-center gap-2.5 text-xs font-bold text-[#536382]">
                <input
                  type="checkbox"
                  checked={sgAnonymous}
                  onChange={(e) => setSgAnonymous(e.target.checked)}
                  className="h-4 w-4 accent-[#001558]"
                />
                Enviar de forma anónima (sin asociar mi identidad de cuenta)
              </label>
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FEB135] px-4 py-3 text-sm font-black text-[#001558] transition hover:brightness-95"
              >
                <ShieldAlert className="h-4 w-4" /> Enviar al canal confidencial
              </button>
            </form>
          )}

          {safeguarding.length > 0 ? (
            <div className="text-xs font-bold text-[#536382]">
              Solicitudes registradas en esta sesión: {safeguarding.map((s) => s.ticket_code).join(', ')}
            </div>
          ) : null}
        </div>
      </Modal>

      {/* 6. CUENTA SUPABASE AUTH / MODO DEMO */}
      <Modal
        open={openModal === 'auth'}
        onClose={close}
        title={user ? 'Tu cuenta AGSCh' : 'Iniciar sesión o crear cuenta'}
        subtitle="Conectado a Supabase Auth y PostgreSQL 17 con RLS"
      >
        <div className="mb-4 flex items-center justify-between rounded-2xl bg-[#F4F6FB] px-4 py-3 text-xs font-bold">
          <span className="flex items-center gap-2 text-[#001558]">
            <Database className="h-4 w-4 text-[#126356]" />
            Base de datos Supabase ({dbConnected ? 'Conectada' : 'Modo caché local'})
          </span>
          <span
            className={`rounded-lg px-2 py-0.5 font-extrabold ${
              dbConnected ? 'bg-[#D9F5EB] text-[#126356]' : 'bg-[#FFF3D6] text-[#92400E]'
            }`}
          >
            {dbConnected ? 'En línea' : 'Offline'}
          </span>
        </div>

        {user ? (
          <div className="space-y-4">
            <div className="rounded-2xl border border-[#E2E7F1] p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#001558] text-sm font-black text-[#FEB135]">
                  <UserCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-black text-[#001558]">{userDisplayName}</p>
                  <p className="text-xs font-semibold text-[#536382]">{user.email}</p>
                </div>
              </div>
              <p className="mt-3 text-xs font-semibold text-[#536382]">
                Tus confirmaciones, bitácora privada, mochila, ficha médica y Pasaporte de Aventuras se guardan en PostgreSQL bajo políticas RLS personales. Puedes seguir cambiando de perfil sin cerrar sesión.
              </p>
            </div>
            <button
              type="button"
              onClick={async () => {
                await signOut()
                close()
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#EDF2FB] px-4 py-3 font-extrabold text-[#001558] transition hover:bg-[#DCE6FA]"
            >
              <LogOut className="h-4 w-4" /> Cerrar sesión
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#EDF2FB] p-1">
              <button
                type="button"
                onClick={() => {
                  setAuthTab('login')
                  setAuthError(null)
                }}
                className={`rounded-lg py-2 text-sm font-extrabold transition ${
                  authTab === 'login' ? 'bg-white text-[#001558] shadow-xs' : 'text-[#536382]'
                }`}
              >
                Ingresar
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthTab('signup')
                  setAuthError(null)
                }}
                className={`rounded-lg py-2 text-sm font-extrabold transition ${
                  authTab === 'signup' ? 'bg-white text-[#001558] shadow-xs' : 'text-[#536382]'
                }`}
              >
                Crear cuenta
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-3">
              {authTab === 'signup' ? (
                <div>
                  <label className="mb-1 block text-xs font-extrabold text-[#001558]">
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    required
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Ej. Antonia González"
                    className="w-full rounded-xl border border-[#CBD5E8] px-3.5 py-2.5 text-sm text-[#001558] focus:border-[#001558] focus:outline-none"
                  />
                </div>
              ) : null}
              <div>
                <label className="mb-1 block text-xs font-extrabold text-[#001558]">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="miembro@guiasyscoutschile.cl"
                  className="w-full rounded-xl border border-[#CBD5E8] px-3.5 py-2.5 text-sm text-[#001558] focus:border-[#001558] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-extrabold text-[#001558]">
                  Contraseña
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mínimo 6 caracteres"
                  className="w-full rounded-xl border border-[#CBD5E8] px-3.5 py-2.5 text-sm text-[#001558] focus:border-[#001558] focus:outline-none"
                />
              </div>

              {authError ? (
                <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-bold text-red-700">
                  {authError}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full rounded-xl bg-[#FEB135] px-5 py-3 font-black text-[#001558] transition hover:brightness-95 disabled:opacity-60"
              >
                {authLoading
                  ? 'Procesando...'
                  : authTab === 'login'
                  ? 'Entrar con Supabase Auth'
                  : 'Crear mi cuenta Mi Grupo'}
              </button>
            </form>

            <p className="text-center text-xs font-semibold text-[#536382]">
              También puedes seguir explorando libremente en <strong>Modo Demo</strong> con los 4 perfiles y datos reales cargados desde Supabase.
            </p>
          </div>
        )}
      </Modal>
    </>
  )
}
