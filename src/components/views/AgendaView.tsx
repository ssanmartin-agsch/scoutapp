'use client'

import { useState } from 'react'
import {
  CalendarDays,
  ChevronRight,
  MapPin,
  Plus,
  Tent,
  Users,
} from 'lucide-react'
import { useScoutApp } from '../ScoutAppProvider'
import {
  AUTH_LABELS,
  RSVP_LABELS,
  SCOPE_LABELS,
  type ActivityItem,
  formatCLP,
  formatChileDate,
} from '@/lib/agsch-domain'
import { UNIT_ROSTER_DEMO } from '@/lib/demo-seed'

const SCOPES: ('todos' | ActivityItem['scope'])[] = [
  'todos',
  'unidad',
  'grupo',
  'distrito',
  'zona',
  'nacional',
]

export function AgendaView() {
  const {
    role,
    activities,
    rsvpByActivity,
    permitByActivity,
    attendanceByActivity,
    setSelectedActivityId,
    setOpenModal,
    createActivity,
  } = useScoutApp()

  const [scopeFilter, setScopeFilter] = useState<'todos' | ActivityItem['scope']>('todos')
  const [showCreator, setShowCreator] = useState(false)

  // New activity form (Dirigente / Responsable)
  const [title, setTitle] = useState('')
  const [scope, setScope] = useState<ActivityItem['scope']>('unidad')
  const [location, setLocation] = useState('')
  const [dateStr, setDateStr] = useState('2027-02-14T10:00')
  const [cost, setCost] = useState('0')
  const [description, setDescription] = useState('')
  const [isCamp, setIsCamp] = useState(false)

  const filtered =
    scopeFilter === 'todos'
      ? activities
      : activities.filter((a) => a.scope === scopeFilter)

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !location.trim()) return
    await createActivity({
      title: title.trim(),
      scope,
      location: location.trim(),
      starts_at: dateStr,
      cost_clp: Number(cost) || 0,
      description: description.trim() || 'Actividad planificada desde Mi Grupo AGSCh.',
      is_camp: isCamp,
    })
    setTitle('')
    setLocation('')
    setDescription('')
    setCost('0')
    setIsCamp(false)
    setShowCreator(false)
  }

  return (
    <div className="mx-auto w-full min-w-0 max-w-[900px] space-y-5 sm:space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-[24px] font-black tracking-[-0.03em] text-[#001558] sm:text-[32px]">
            Agenda institucional
          </h1>
          <p className="text-xs font-semibold text-[#536382] sm:text-sm">
            Actividades de unidad, grupo, distrito, zona y eventos nacionales
          </p>
        </div>

        {role === 'dirigente' || role === 'responsable' ? (
          <button
            type="button"
            onClick={() => setShowCreator((v) => !v)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#FEB135] px-4 py-2.5 text-xs font-black text-[#001558] transition hover:brightness-95 sm:py-3 sm:text-sm"
          >
            <Plus className="h-4 w-4" />
            <span>{showCreator ? 'Cerrar formulario' : 'Planificar actividad'}</span>
          </button>
        ) : null}
      </div>

      {/* Leader Activity Planner */}
      {showCreator && (role === 'dirigente' || role === 'responsable') ? (
        <form onSubmit={handleCreate} className="agsch-card space-y-4 p-4 sm:p-6">
          <h2 className="text-lg font-black text-[#001558]">Nueva actividad en agenda</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-extrabold text-[#001558]">Título</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ej. Caminata Quebrada de Ramón"
                className="w-full rounded-xl border border-[#CBD5E8] px-3.5 py-2.5 text-sm text-[#001558] focus:border-[#001558] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-extrabold text-[#001558]">Ámbito</label>
              <select
                value={scope}
                onChange={(e) => setScope(e.target.value as ActivityItem['scope'])}
                className="w-full rounded-xl border border-[#CBD5E8] bg-white px-3.5 py-2.5 text-sm font-bold text-[#001558]"
              >
                <option value="unidad">Unidad</option>
                <option value="grupo">Grupo</option>
                <option value="distrito">Distrito</option>
                <option value="zona">Zona</option>
                <option value="nacional">Nacional</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-extrabold text-[#001558]">Lugar</label>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ej. Parque Aguas de Ramón, La Reina"
                className="w-full rounded-xl border border-[#CBD5E8] px-3.5 py-2.5 text-sm text-[#001558] focus:border-[#001558] focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-extrabold text-[#001558]">Fecha y hora</label>
                <input
                  type="datetime-local"
                  required
                  value={dateStr}
                  onChange={(e) => setDateStr(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E8] px-3 py-2.5 text-xs font-bold text-[#001558]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-extrabold text-[#001558]">Aporte (CLP)</label>
                <input
                  type="number"
                  min={0}
                  value={cost}
                  onChange={(e) => setCost(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E8] px-3 py-2.5 text-sm font-bold text-[#001558]"
                />
              </div>
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-extrabold text-[#001558]">
              Descripción e indicaciones para jóvenes y familias
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Hora de llegada, transporte, materiales..."
              className="w-full rounded-xl border border-[#CBD5E8] p-3 text-sm text-[#001558] focus:border-[#001558] focus:outline-none"
            />
          </div>
          <label className="flex cursor-pointer items-center gap-2 text-sm font-bold text-[#001558]">
            <input
              type="checkbox"
              checked={isCamp}
              onChange={(e) => setIsCamp(e.target.checked)}
              className="h-4 w-4 accent-[#001558]"
            />
            Es campamento o salida con pernoctación (habilita lista de mochila y paquete offline)
          </label>
          <button
            type="submit"
            className="rounded-xl bg-[#001558] px-5 py-3 text-sm font-extrabold text-white transition hover:brightness-110"
          >
            Publicar en agenda
          </button>
        </form>
      ) : null}

      {/* Scope Filter Chips */}
      <div className="flex flex-wrap gap-1.5 sm:gap-2">
        {SCOPES.map((sc) => {
          const active = scopeFilter === sc
          return (
            <button
              key={sc}
              type="button"
              onClick={() => setScopeFilter(sc)}
              className={`rounded-xl px-3 py-1.5 text-xs font-extrabold transition sm:px-4 sm:py-2 sm:text-sm ${
                active
                  ? 'bg-[#001558] text-white'
                  : 'border border-[#E2E7F1] bg-white text-[#001558] hover:bg-[#EAF0FF]'
              }`}
            >
              {sc === 'todos' ? 'Todos los ámbitos' : SCOPE_LABELS[sc]}
            </button>
          )
        })}
      </div>

      {/* Activity List */}
      <article className="agsch-card p-4 sm:p-6">
        <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <h2 className="text-lg font-black text-[#001558]">
            Temporada 2027 ({filtered.length})
          </h2>
          <span className="text-xs font-bold text-[#536382]">
            Toca una actividad para confirmar, autorizar o pasar lista
          </span>
        </div>

        {filtered.length === 0 ? (
          <p className="py-8 text-center text-sm font-semibold text-[#536382]">
            No hay actividades programadas para este ámbito todavía.
          </p>
        ) : (
          <div>
            {filtered.map((ev) => {
              const { day, month } = formatChileDate(ev.starts_at)
              const rsvp = rsvpByActivity[ev.id] ?? 'sin_respuesta'
              const permit = permitByActivity[ev.id] ?? 'pendiente'
              const presentCount = UNIT_ROSTER_DEMO.filter(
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
                  <span className="flex h-13 w-13 shrink-0 flex-col items-center justify-center rounded-[15px] bg-[#EEF2FB] leading-none">
                    <span className="text-[20px] font-black text-[#001558]">{day}</span>
                    <span className="mt-0.5 text-[10px] font-black text-[#536382]">{month}</span>
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[16px] font-extrabold text-[#001558]">{ev.title}</span>
                      {ev.is_camp ? (
                        <span className="inline-flex items-center gap-1 rounded-md bg-[#FFF3D6] px-2 py-0.5 text-[11px] font-black text-[#001558]">
                          <Tent className="h-3 w-3" /> Campamento
                        </span>
                      ) : null}
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#536382]">
                      <span>{SCOPE_LABELS[ev.scope]}</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" /> {ev.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <CalendarDays className="h-3.5 w-3.5" /> {formatCLP(ev.cost_clp)}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] font-extrabold">
                      {role === 'dirigente' || role === 'responsable' ? (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-[#D9F5EB] px-2 py-0.5 text-[#126356]">
                          <Users className="h-3 w-3" /> {presentCount}/{UNIT_ROSTER_DEMO.length} presentes
                        </span>
                      ) : null}
                      <span
                        className={`rounded-lg px-2 py-0.5 ${
                          rsvp === 'asistire'
                            ? 'bg-[#D9F5EB] text-[#126356]'
                            : 'bg-[#EEF2FB] text-[#536382]'
                        }`}
                      >
                        Joven: {RSVP_LABELS[rsvp]}
                      </span>
                      <span
                        className={`rounded-lg px-2 py-0.5 ${
                          permit === 'autorizada'
                            ? 'bg-[#D9F5EB] text-[#126356]'
                            : 'bg-[#FFF3D6] text-[#92400E]'
                        }`}
                      >
                        Permiso: {AUTH_LABELS[permit]}
                      </span>
                    </div>
                  </div>

                  <ChevronRight className="h-5 w-5 shrink-0 text-[#536382]" />
                </button>
              )
            })}
          </div>
        )}
      </article>
    </div>
  )
}
