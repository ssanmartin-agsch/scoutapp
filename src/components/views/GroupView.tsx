'use client'

import { useState } from 'react'
import {
  Flag,
  Lock,
  Megaphone,
  Send,
  ShieldCheck,
  ThumbsUp,
  Users,
} from 'lucide-react'
import { useScoutApp } from '../ScoutAppProvider'
import {
  BRANCH_THEMES,
  SCOPE_LABELS,
  type BranchKey,
  formatChileDate,
} from '@/lib/agsch-domain'

export function GroupView() {
  const {
    branch,
    setBranch,
    units,
    announcements,
    proposals,
    addProposal,
    voteProposal,
    setOpenModal,
  } = useScoutApp()

  const [proposalTitle, setProposalTitle] = useState('')
  const [proposalBody, setProposalBody] = useState('')
  const branchTheme = BRANCH_THEMES[branch]

  const currentUnit = units.find((u) => u.branch === branch) ?? units[2]

  const handleSubmitProposal = (e: React.FormEvent) => {
    e.preventDefault()
    if (!proposalTitle.trim() || !proposalBody.trim()) return
    addProposal(proposalTitle.trim(), proposalBody.trim())
    setProposalTitle('')
    setProposalBody('')
  }

  return (
    <div className="mx-auto w-full min-w-0 max-w-[940px] space-y-5 sm:space-y-6">
      <div>
        <h1 className="text-[24px] font-black tracking-[-0.03em] text-[#001558] sm:text-[32px]">
          Mi grupo · Grupo Arrayán
        </h1>
        <p className="text-xs font-semibold text-[#536382] sm:text-sm">
          Distrito Cordillera · Zona Santiago Oriente · Región Metropolitana
        </p>
      </div>

      {/* Active Unit & Branch Personalization Card */}
      <article className="agsch-card p-4 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <span
              className="inline-block rounded-xl px-3 py-1 text-xs font-black"
              style={{ backgroundColor: branchTheme.soft, color: branchTheme.ink }}
            >
              Rama {branchTheme.label} · {branchTheme.ages} · «{branchTheme.motto}»
            </span>
            <h2 className="mt-2.5 text-xl font-black text-[#001558] sm:text-2xl">
              {currentUnit?.name ?? branchTheme.sampleUnit}
            </h2>
            <p className="mt-1 text-xs font-semibold text-[#536382] sm:text-sm">
              {branchTheme.sampleTeam} · {currentUnit?.meeting_schedule ?? 'Sábados 10:00 a 13:00'} ·{' '}
              {currentUnit?.meeting_location ?? 'Sede Grupo Arrayán'}
            </p>
          </div>
        </div>

        {/* All 6 Branches of Grupo Arrayán */}
        <div className="mt-5">
          <p className="mb-2.5 text-xs font-black uppercase tracking-wider text-[#536382]">
            Unidades del grupo (toca para previsualizar identidad por rama)
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {(Object.keys(BRANCH_THEMES) as BranchKey[]).map((key) => {
              const b = BRANCH_THEMES[key]
              const u = units.find((item) => item.branch === key)
              const active = key === branch
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setBranch(key)}
                  className={`min-w-0 rounded-2xl border p-3.5 text-left transition ${
                    active
                      ? 'border-[#001558] bg-[#F8FAFF] ring-2 ring-[#001558]/15'
                      : 'border-[#E2E7F1] bg-white hover:bg-[#F8FAFF]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="rounded-lg px-2 py-0.5 text-[11px] font-black"
                      style={{ backgroundColor: b.soft, color: b.ink }}
                    >
                      {b.label}
                    </span>
                    <span className="text-[11px] font-bold text-[#536382]">{b.ages}</span>
                  </div>
                  <p className="mt-2 text-sm font-black text-[#001558]">
                    {u?.name ?? b.sampleUnit}
                  </p>
                  <p className="text-xs font-semibold text-[#536382]">
                    {u?.meeting_schedule ?? 'Sábados en sede'}
                  </p>
                </button>
              )
            })}
          </div>
        </div>
      </article>

      <div className="grid gap-5 sm:gap-6 lg:grid-cols-2">
        {/* Adult Leadership Team + Safe Messaging Policy */}
        <article className="agsch-card flex min-w-0 flex-col justify-between p-4 sm:p-6">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-black text-[#001558] sm:text-xl">
              <Users className="h-5 w-5 shrink-0" /> Equipo de unidad
            </h2>
            <p className="mt-1 text-xs font-semibold text-[#536382] sm:text-sm">
              Guiadoras y dirigentes acreditados con curso de Protección vigente.
            </p>

            <div className="mt-4 space-y-3">
              {[
                { name: 'Camila Valdés', role: 'Responsable de Grupo · IM Avanzado', hours: 'Atención familias sábados 12:30–13:00' },
                { name: 'Diego Rojas', role: `Dirigente ${currentUnit?.name ?? 'Compañía'} · Nivel Medio`, hours: 'Canal oficial compartido de unidad' },
                { name: 'Sofía Contreras', role: 'Subguiadora de unidad · Primeros Auxilios', hours: 'Coordinación de progresión y salidas' },
              ].map((leader) => (
                <div key={leader.name} className="rounded-2xl border border-[#E2E7F1] bg-[#F8FAFF] p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <p className="text-sm font-black text-[#001558]">{leader.name}</p>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#D9F5EB] px-2 py-0.5 text-[11px] font-extrabold text-[#126356]">
                      <ShieldCheck className="h-3 w-3" /> Safe from Harm
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-bold text-[#536382]">{leader.role}</p>
                  <p className="mt-1 text-xs font-semibold text-[#536382]">{leader.hours}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-[#DCE5F7] bg-[#F0F5FF] p-4">
            <p className="flex items-center gap-2 text-xs font-black text-[#001558]">
              <Lock className="h-4 w-4 shrink-0" /> Comunicación segura (sin chat privado adulto–menor)
            </p>
            <p className="mt-1 text-xs font-semibold text-[#536382]">
              Las consultas al equipo adulto llegan siempre al buzón compartido de la unidad con copia visible para las familias. Si necesitas apoyo confidencial, usa el{' '}
              <button
                type="button"
                onClick={() => setOpenModal('safeguarding')}
                className="font-black text-[#126356] underline"
              >
                canal directo de Protección y Buen Trato
              </button>
              .
            </p>
          </div>
        </article>

        {/* Patrol Council / Youth Participation */}
        <article className="agsch-card min-w-0 p-4 sm:p-6">
          <h2 className="flex items-center gap-2 text-lg font-black text-[#001558] sm:text-xl">
            <Flag className="h-5 w-5 shrink-0" /> Consejo de {branchTheme.teamLabel.toLowerCase()}
          </h2>
          <p className="mt-1 text-xs font-semibold text-[#536382] sm:text-sm">
            Participación juvenil: propón y vota actividades para el próximo ciclo de programa.
          </p>

          <form onSubmit={handleSubmitProposal} className="mt-4 space-y-2.5 rounded-2xl bg-[#F4F6FB] p-3.5 sm:p-4">
            <input
              type="text"
              value={proposalTitle}
              onChange={(e) => setProposalTitle(e.target.value)}
              placeholder="Título de tu propuesta (ej. Bicicletada al cerro)"
              required
              className="w-full rounded-xl border border-[#CBD5E8] bg-white px-3.5 py-2 text-sm font-bold text-[#001558] focus:border-[#001558] focus:outline-none"
            />
            <textarea
              rows={2}
              value={proposalBody}
              onChange={(e) => setProposalBody(e.target.value)}
              placeholder="¿Por qué sería genial para nuestra unidad?"
              required
              className="w-full rounded-xl border border-[#CBD5E8] bg-white p-3 text-sm text-[#001558] focus:border-[#001558] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#FEB135] px-4 py-2.5 text-xs font-black text-[#001558] transition hover:brightness-95"
            >
              <Send className="h-3.5 w-3.5" /> Proponer al consejo
            </button>
          </form>

          <div className="mt-4 space-y-3">
            {proposals.map((p) => (
              <div key={p.id} className="rounded-2xl border border-[#E2E7F1] p-3.5 sm:p-4">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="text-xs font-extrabold text-[#536382]">
                    {p.patrol_name} · {p.author_name}
                  </span>
                  <span
                    className={`shrink-0 rounded-lg px-2 py-0.5 text-[11px] font-black ${
                      p.status === 'aprobada'
                        ? 'bg-[#D9F5EB] text-[#126356]'
                        : 'bg-[#FFF3D6] text-[#92400E]'
                    }`}
                  >
                    {p.status === 'aprobada' ? 'Aprobada' : 'En revisión'}
                  </span>
                </div>
                <h3 className="mt-1 text-[15px] font-black text-[#001558]">{p.title}</h3>
                <p className="mt-1 text-xs font-semibold leading-relaxed text-[#536382]">
                  {p.proposal}
                </p>
                <button
                  type="button"
                  onClick={() => voteProposal(p.id)}
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-[#EDF2FB] px-3 py-1.5 text-xs font-extrabold text-[#001558] transition hover:bg-[#DCE6FA]"
                >
                  <ThumbsUp className="h-3.5 w-3.5" /> Apoyar ({p.votes})
                </button>
              </div>
            ))}
          </div>
        </article>
      </div>

      {/* Official Group & Institutional Announcements */}
      <article className="agsch-card p-4 sm:p-6">
        <h2 className="mb-3 flex items-center gap-2 text-lg font-black text-[#001558] sm:text-xl">
          <Megaphone className="h-5 w-5 shrink-0" /> Comunicaciones oficiales y circulares
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          {announcements.map((a) => (
            <div key={a.id} className="min-w-0 rounded-2xl border border-[#E2E7F1] bg-[#F8FAFF] p-3.5 sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs font-extrabold">
                <span className="rounded-lg bg-[#FFF3D6] px-2.5 py-0.5 text-[#001558]">
                  {SCOPE_LABELS[a.scope]}
                </span>
                <span className="text-[#536382]">{formatChileDate(a.published_at).full}</span>
              </div>
              <h3 className="mt-2 text-[15px] font-black text-[#001558]">{a.title}</h3>
              <p className="mt-1 text-xs font-semibold leading-relaxed text-[#536382]">{a.body}</p>
            </div>
          ))}
        </div>
      </article>
    </div>
  )
}
