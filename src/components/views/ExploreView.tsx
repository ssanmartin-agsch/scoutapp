'use client'

import { useState } from 'react'
import {
  BookOpen,
  CheckCircle2,
  Download,
  ExternalLink,
  Gift,
  Globe2,
  HeartHandshake,
  Map,
  Music,
  Plane,
  Search,
  ShieldCheck,
  Tent,
  Trees,
  Wifi,
  WifiOff,
} from 'lucide-react'
import { QrCodeMatrix } from '../QrCodeMatrix'
import { useScoutApp } from '../ScoutAppProvider'
import { formatCLP, formatChileDate } from '@/lib/agsch-domain'
import { UNIT_ROSTER_DEMO } from '@/lib/demo-seed'

type ExploreSection = 'biblioteca' | 'campamento' | 'jamboree' | 'institucional'

export function ExploreView() {
  const {
    library,
    majorEvent,
    jamboree,
    toggleJamboreeDoc,
    registerJamboreePayment,
    campMode,
    campPackSyncedAt,
    isOnline,
    toggleCampMode,
    downloadCampPack,
    activities,
    medical,
    setOpenModal,
  } = useScoutApp()

  const [section, setSection] = useState<ExploreSection>('biblioteca')
  const [catFilter, setCatFilter] = useState<string>('todas')
  const [query, setQuery] = useState('')
  const [expandedSlug, setExpandedSlug] = useState<string | null>('cancion-anochecer')

  const filteredLibrary = library.filter((item) => {
    if (catFilter !== 'todas' && item.category !== catFilter) return false
    if (!query.trim()) return true
    const q = query.toLowerCase()
    return (
      item.title.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q) ||
      item.content.toLowerCase().includes(q) ||
      item.tags.some((t) => t.toLowerCase().includes(q))
    )
  })

  const jamboreeProgress = Math.min(
    100,
    Math.round((jamboree.paid_clp / Math.max(1, majorEvent.total_fee_clp)) * 100)
  )
  const completedDocs = majorEvent.required_documents.filter(
    (d) => jamboree.docs_done[d.key]
  ).length

  return (
    <div className="mx-auto w-full min-w-0 max-w-[960px] space-y-5 sm:space-y-6">
      <div>
        <h1 className="text-[24px] font-black tracking-[-0.03em] text-[#001558] sm:text-[32px]">
          Explorar · Recursos y grandes eventos
        </h1>
        <p className="text-xs font-semibold text-[#536382] sm:text-sm">
          Biblioteca de campo, cancionero, Modo Campamento offline, Jamboree Polonia 2027 y beneficios AGSCh
        </p>
      </div>

      {/* Section Tabs */}
      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {(
          [
            ['biblioteca', 'Biblioteca', 'Biblioteca', BookOpen],
            ['campamento', 'Campamento', 'Modo campamento', Tent],
            ['jamboree', 'Polonia 2027', 'Polonia 2027', Globe2],
            ['institucional', 'Beneficios', 'Beneficios y apoyo', Gift],
          ] as const
        ).map(([id, mobileLabel, desktopLabel, Icon]) => (
          <button
            key={id}
            type="button"
            onClick={() => setSection(id)}
            className={`inline-flex min-w-0 items-center justify-center gap-1.5 rounded-xl px-2.5 py-2.5 text-xs font-extrabold transition sm:justify-start sm:gap-2 sm:px-4 sm:text-sm ${
              section === id
                ? 'bg-[#001558] text-white'
                : 'border border-[#E2E7F1] bg-white text-[#001558] hover:bg-[#EAF0FF]'
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span className="truncate sm:hidden">{mobileLabel}</span>
            <span className="hidden truncate sm:inline">{desktopLabel}</span>
          </button>
        ))}
      </div>

      {/* 1. BIBLIOTECA, BANCO DE ACTIVIDADES Y CANCIONERO */}
      {section === 'biblioteca' ? (
        <div className="space-y-4">
          <div className="agsch-card flex flex-wrap items-center gap-3 p-3.5 sm:p-4">
            <div className="relative w-full sm:min-w-[220px] sm:flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#536382]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar canciones, nudos, juegos o técnicas..."
                className="w-full rounded-xl border border-[#CBD5E8] bg-[#F8FAFF] py-2.5 pl-10 pr-4 text-sm font-semibold text-[#001558] focus:border-[#001558] focus:bg-white focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                ['todas', 'Todo'],
                ['cancionero', 'Cancionero'],
                ['tecnica', 'Técnicas'],
                ['juego', 'Juegos'],
                ['medioambiente', 'Medioambiente'],
                ['servicio', 'Servicio'],
              ].map(([key, lbl]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCatFilter(key)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-extrabold transition sm:py-2 ${
                    catFilter === key
                      ? 'bg-[#FEB135] text-[#001558]'
                      : 'bg-[#EDF2FB] text-[#001558] hover:bg-[#DCE6FA]'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {filteredLibrary
              .filter((i) => i.category !== 'beneficio')
              .map((item) => {
                const open = expandedSlug === item.slug
                const CatIcon =
                  item.category === 'cancionero'
                    ? Music
                    : item.category === 'medioambiente'
                    ? Trees
                    : item.category === 'servicio'
                    ? HeartHandshake
                    : BookOpen
                return (
                  <article key={item.id} className="agsch-card flex min-w-0 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#EAF0FF] px-2.5 py-1 text-[11px] font-black uppercase text-[#001558]">
                          <CatIcon className="h-3.5 w-3.5 shrink-0" />
                          {item.category}
                        </span>
                        {item.offline_ready ? (
                          <span className="rounded-lg bg-[#D9F5EB] px-2 py-0.5 text-[11px] font-extrabold text-[#126356]">
                            Disponible offline
                          </span>
                        ) : null}
                      </div>
                      <h3 className="mt-2.5 text-[16px] font-black text-[#001558] sm:text-[17px]">{item.title}</h3>
                      <p className="mt-0.5 text-xs font-bold text-[#536382]">{item.subtitle}</p>
                      <p
                        className={`mt-3 whitespace-pre-line text-sm leading-relaxed text-[#536382] ${
                          open ? '' : 'line-clamp-3'
                        }`}
                      >
                        {item.content}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#EBEEF7] pt-3">
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map((t) => (
                          <span key={t} className="rounded-md bg-[#F4F6FB] px-2 py-0.5 text-[11px] font-bold text-[#536382]">
                            #{t}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => setExpandedSlug(open ? null : item.slug)}
                        className="shrink-0 text-xs font-black text-[#254BAF] hover:underline"
                      >
                        {open ? 'Ver menos' : 'Abrir completo'}
                      </button>
                    </div>
                  </article>
                )
              })}
          </div>
        </div>
      ) : null}

      {/* 2. MODO CAMPAMENTO (OFFLINE PWA) */}
      {section === 'campamento' ? (
        <div className="space-y-5">
          <div className="rounded-[24px] border-b-[8px] border-[#FEB135] bg-[#001558] p-4 text-white sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0 max-w-[540px] flex-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-black tracking-[0.12em] text-[#FFBF55] sm:tracking-[0.15em]">
                  {isOnline ? <Wifi className="h-3.5 w-3.5 shrink-0" /> : <WifiOff className="h-3.5 w-3.5 shrink-0" />}
                  MODO CAMPAMENTO · TERRENO SIN SEÑAL
                </span>
                <h2 className="mt-2 text-xl font-black sm:text-2xl">
                  Todo tu campamento descargado en el dispositivo
                </h2>
                <p className="mt-1.5 text-xs font-semibold text-white/80 sm:text-sm">
                  Guarda previamente el programa de actividades, listado de participantes, asistencia, emergencia autorizada, mapas de orientación, cancionero, técnicas y lista de materiales.
                </p>
              </div>

              <div className="flex w-full flex-wrap gap-2 sm:w-auto">
                <button
                  type="button"
                  onClick={downloadCampPack}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#FEB135] px-4 py-3 text-xs font-black text-[#001558] transition hover:brightness-95 sm:flex-none sm:text-sm"
                >
                  <Download className="h-4 w-4 shrink-0" /> Descargar paquete offline
                </button>
                <button
                  type="button"
                  onClick={toggleCampMode}
                  className="flex-1 rounded-xl bg-white/15 px-4 py-3 text-xs font-extrabold text-white transition hover:bg-white/25 sm:flex-none sm:text-sm"
                >
                  {campMode ? 'Desactivar modo' : 'Activar modo'}
                </button>
              </div>
            </div>

            {campPackSyncedAt ? (
              <p className="mt-4 text-xs font-bold text-[#FFBF55]">
                Última sincronización local: {formatChileDate(campPackSyncedAt).full} · Service Worker PWA activo
              </p>
            ) : null}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <article className="agsch-card min-w-0 p-4 sm:p-5">
              <h3 className="flex items-center gap-2 text-base font-black text-[#001558]">
                <Tent className="h-5 w-5 shrink-0" /> Programa y participantes descargados
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#536382]">
                {activities[0]?.title ?? 'Campamento de verano'} · {UNIT_ROSTER_DEMO.length} participantes listos para pasar lista sin internet.
              </p>
              <div className="mt-3 space-y-1.5 text-xs font-bold text-[#001558]">
                {UNIT_ROSTER_DEMO.map((p) => (
                  <div key={p.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F4F6FB] px-3 py-2">
                    <span>{p.name}</span>
                    <span className="text-[#536382]">{p.patrol}</span>
                  </div>
                ))}
              </div>
            </article>

            <article className="agsch-card min-w-0 space-y-3 p-4 sm:p-5">
              <h3 className="flex items-center gap-2 text-base font-black text-[#001558]">
                <Map className="h-5 w-5 shrink-0" /> Recursos críticos en caché local
              </h3>
              {[
                { label: 'Emergencia protegida (contacto titular)', detail: `${medical.emergency_contact_name} · ${medical.emergency_contact_phone}` },
                { label: 'Cancionero offline', detail: `${library.filter((i) => i.category === 'cancionero').length} canciones guardadas` },
                { label: 'Técnicas de campismo y orientación', detail: `${library.filter((i) => i.category === 'tecnica').length} fichas prácticas` },
                { label: 'Lista de materiales y mochila', detail: `${activities[0]?.gear_template.length ?? 6} elementos verificables sin señal` },
              ].map((row) => (
                <div key={row.label} className="flex items-start gap-2.5 rounded-xl border border-[#E2E7F1] p-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#126356]" />
                  <div className="min-w-0">
                    <p className="text-xs font-black text-[#001558]">{row.label}</p>
                    <p className="break-words text-xs font-semibold text-[#536382]">{row.detail}</p>
                  </div>
                </div>
              ))}
            </article>
          </div>
        </div>
      ) : null}

      {/* 3. GRANDES EVENTOS: JAMBOREE MUNDIAL POLONIA 2027 */}
      {section === 'jamboree' ? (
        <div className="space-y-5">
          <div className="rounded-[24px] border-b-[8px] border-[#FEB135] bg-[#001558] p-4 text-white sm:p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 max-w-[540px] flex-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-black tracking-[0.12em] text-[#FFBF55] sm:tracking-[0.15em]">
                  <Plane className="h-3.5 w-3.5 shrink-0" /> GRANDES EVENTOS · {majorEvent.country.toUpperCase()}
                </span>
                <h2 className="mt-2 text-xl font-black sm:text-[28px]">{majorEvent.name}</h2>
                <p className="mt-1 text-xs font-semibold text-white/80 sm:text-sm">
                  {majorEvent.subtitle} · {majorEvent.city} · 30 jul al 8 ago 2027
                </p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs font-extrabold">
                  <span className="rounded-lg bg-white/15 px-3 py-1">{jamboree.patrol_delegation}</span>
                  <span className="rounded-lg bg-white/15 px-3 py-1">{jamboree.subcamp_name}</span>
                  <span className="rounded-lg bg-[#FEB135] px-3 py-1 uppercase text-[#001558]">
                    Estado: {jamboree.status}
                  </span>
                </div>
              </div>

              {/* Event Accreditation QR */}
              <div className="mx-auto flex shrink-0 flex-col items-center rounded-2xl bg-white p-3 text-[#001558] sm:mx-0">
                <QrCodeMatrix value={jamboree.qr_token} size={112} label="Acreditación QR Polonia 2027" />
                <span className="mt-2 text-[10px] font-black tracking-wider">{jamboree.qr_token}</span>
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:gap-6 lg:grid-cols-2">
            {/* Payments & Installments */}
            <article className="agsch-card min-w-0 p-4 sm:p-6">
              <h3 className="text-lg font-black text-[#001558]">Plan de pagos y cuotas</h3>
              <p className="mt-1 text-xs font-semibold text-[#536382]">
                Arancel contingente estimado: <strong>{formatCLP(majorEvent.total_fee_clp)}</strong>
              </p>

              <div className="mt-4 rounded-2xl bg-[#F4F6FB] p-4">
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold text-[#536382]">Abonado a la fecha</span>
                    <p className="text-2xl font-black text-[#001558]">{formatCLP(jamboree.paid_clp)}</p>
                  </div>
                  <span className="text-lg font-black text-[#126356]">{jamboreeProgress}%</span>
                </div>
                <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[#DCE4F5]">
                  <div
                    className="h-full rounded-full bg-[#FEB135] transition-all"
                    style={{ width: `${jamboreeProgress}%` }}
                  />
                </div>
                <p className="mt-2 text-xs font-semibold text-[#536382]">
                  Saldo pendiente: {formatCLP(Math.max(0, majorEvent.total_fee_clp - jamboree.paid_clp))}
                </p>
              </div>

              {jamboree.paid_clp < majorEvent.total_fee_clp ? (
                <button
                  type="button"
                  onClick={() => registerJamboreePayment(250000)}
                  className="mt-4 w-full rounded-xl bg-[#FEB135] px-4 py-3 text-sm font-black text-[#001558] transition hover:brightness-95"
                >
                  Simular abono de cuota ($250.000)
                </button>
              ) : (
                <p className="mt-4 rounded-xl bg-[#D9F5EB] p-3 text-center text-xs font-black text-[#126356]">
                  ¡Cuotas completadas! Acreditación lista para emisión de certificado.
                </p>
              )}
            </article>

            {/* Pending Documentation */}
            <article className="agsch-card min-w-0 p-4 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-black text-[#001558]">Documentación requerida</h3>
                <span className="shrink-0 rounded-lg bg-[#EAF0FF] px-2.5 py-1 text-xs font-black text-[#001558]">
                  {completedDocs} / {majorEvent.required_documents.length}
                </span>
              </div>
              <div className="mt-3 divide-y divide-[#EBEEF7]">
                {majorEvent.required_documents.map((doc) => {
                  const done = Boolean(jamboree.docs_done[doc.key])
                  return (
                    <label key={doc.key} className="flex cursor-pointer items-center gap-3 py-3">
                      <input
                        type="checkbox"
                        checked={done}
                        onChange={() => toggleJamboreeDoc(doc.key)}
                        className="h-5 w-5 shrink-0 accent-[#001558]"
                      />
                      <span className={`min-w-0 flex-1 text-sm font-bold ${done ? 'text-[#126356]' : 'text-[#001558]'}`}>
                        {doc.label}
                      </span>
                      <span className="shrink-0 text-[11px] font-extrabold text-[#536382]">
                        {done ? 'Cargado' : 'Pendiente'}
                      </span>
                    </label>
                  )
                })}
              </div>
            </article>
          </div>

          {/* Itinerary */}
          <article className="agsch-card p-4 sm:p-6">
            <h3 className="mb-4 text-lg font-black text-[#001558]">Itinerario y programa personalizado</h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {majorEvent.itinerary.map((step) => (
                <div key={step.date} className="min-w-0 rounded-2xl border border-[#E2E7F1] bg-[#F8FAFF] p-4">
                  <span className="text-xs font-black text-[#254BAF]">{step.date}</span>
                  <h4 className="mt-1 text-sm font-black text-[#001558]">{step.title}</h4>
                  <p className="mt-1 text-xs font-semibold leading-relaxed text-[#536382]">{step.detail}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      ) : null}

      {/* 4. BENEFICIOS, PROTECCIÓN Y RECURSOS INSTITUCIONALES */}
      {section === 'institucional' ? (
        <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
          <article className="agsch-card min-w-0 p-4 sm:p-6">
            <h2 className="mb-3 flex items-center gap-2 text-lg font-black text-[#001558] sm:text-xl">
              <Gift className="h-5 w-5 shrink-0" /> Beneficios y convenios vigentes
            </h2>
            <div className="space-y-3">
              {library
                .filter((i) => i.category === 'beneficio')
                .map((b) => (
                  <div key={b.id} className="rounded-2xl border border-[#E2E7F1] bg-[#F8FAFF] p-4">
                    <h3 className="text-base font-black text-[#001558]">{b.title}</h3>
                    <p className="text-xs font-bold text-[#254BAF]">{b.subtitle}</p>
                    <p className="mt-2 text-xs font-semibold leading-relaxed text-[#536382]">{b.content}</p>
                  </div>
                ))}
            </div>
            <button
              type="button"
              onClick={() => setOpenModal('credential')}
              className="mt-4 w-full rounded-xl bg-[#FEB135] px-4 py-3 text-sm font-black text-[#001558]"
            >
              Mostrar credencial digital para validar beneficio
            </button>
          </article>

          <div className="min-w-0 space-y-5 sm:space-y-6">
            <article className="agsch-card p-4 sm:p-6">
              <h2 className="flex items-center gap-2 text-lg font-black text-[#126356] sm:text-xl">
                <ShieldCheck className="h-5 w-5 shrink-0" /> Protección y buen trato
              </h2>
              <p className="mt-2 text-sm font-semibold leading-relaxed text-[#536382]">
                Acceso permanente e independiente de la estructura de tu grupo. Incluye canales oficiales de apoyo, trazabilidad de datos sensibles y restricción de mensajería privada adulto–menor.
              </p>
              <button
                type="button"
                onClick={() => setOpenModal('safeguarding')}
                className="mt-4 w-full rounded-xl bg-[#D9F5EB] px-4 py-3 text-sm font-black text-[#126356] transition hover:brightness-95"
              >
                Abrir canal confidencial de apoyo
              </button>
            </article>

            <article className="agsch-card p-4 sm:p-6">
              <h2 className="mb-3 text-lg font-black text-[#001558]">Sitios oficiales AGSCh</h2>
              <div className="space-y-2.5 text-sm font-extrabold text-[#254BAF]">
                <a
                  href="https://guiasyscoutsdechile.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 rounded-xl bg-[#F4F6FB] px-4 py-3 hover:bg-[#EAF0FF]"
                >
                  <span className="min-w-0">Asociación de Guías y Scouts de Chile</span>
                  <ExternalLink className="h-4 w-4 shrink-0" />
                </a>
                <a
                  href="https://normativa.guiasyscoutsdechile.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 rounded-xl bg-[#F4F6FB] px-4 py-3 hover:bg-[#EAF0FF]"
                >
                  <span className="min-w-0">Normativa institucional</span>
                  <ExternalLink className="h-4 w-4 shrink-0" />
                </a>
                <a
                  href="https://kitdigital.agsch.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 rounded-xl bg-[#F4F6FB] px-4 py-3 hover:bg-[#EAF0FF]"
                >
                  <span className="min-w-0">Kit Digital y Manual de Marca</span>
                  <ExternalLink className="h-4 w-4 shrink-0" />
                </a>
              </div>
            </article>
          </div>
        </div>
      ) : null}
    </div>
  )
}
