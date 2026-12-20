'use client'

import { useState } from 'react'
import {
  BarChart3,
  Bell,
  CalendarDays,
  ClipboardList,
  Compass,
  Home,
  NotebookPen,
  ShieldCheck,
  ShieldPlus,
  Tent,
  UserCircle2,
  Users,
} from 'lucide-react'
import { useScoutApp } from './ScoutAppProvider'
import {
  ROLE_META,
  type MemberRole,
  type NavTab,
} from '@/lib/agsch-domain'

export function AppHeader() {
  const {
    activeTab,
    setActiveTab,
    role,
    setRole,
    user,
    seenNotices,
    markNoticesSeen,
    campMode,
    toggleCampMode,
    setOpenModal,
  } = useScoutApp()

  const [logoFailed, setLogoFailed] = useState(false)
  const roleMeta = ROLE_META[role]

  const caminoIcon =
    role === 'joven'
      ? NotebookPen
      : role === 'familia'
      ? ShieldCheck
      : role === 'dirigente'
      ? ClipboardList
      : BarChart3

  const navItems: { id: NavTab; label: string; Icon: typeof Home }[] = [
    { id: 'inicio', label: 'Inicio', Icon: Home },
    { id: 'agenda', label: 'Agenda', Icon: CalendarDays },
    { id: 'grupo', label: 'Mi grupo', Icon: Users },
    { id: 'camino', label: roleMeta.caminoLabel, Icon: caminoIcon },
    { id: 'explorar', label: 'Explorar', Icon: Compass },
  ]

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-[#E1E6F1] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex min-h-[76px] w-[min(1200px,95%)] items-center justify-between gap-2 py-2">
          {/* Official AGSCh Horizontal Logo with crisp offline fallback */}
          <button
            type="button"
            onClick={() => setActiveTab('inicio')}
            className="flex shrink-0 items-center gap-2 text-left"
            aria-label="Ir al inicio de Mi Grupo AGSCh"
          >
            {!logoFailed ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src="https://kitdigital.agsch.org/images/Logo_horizontal__color.svg"
                alt="Guías y Scouts de Chile"
                className="h-10 w-auto max-w-[136px] object-contain sm:h-11"
                onError={() => setLogoFailed(true)}
              />
            ) : (
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#001558] text-[#FEB135] font-black">
                  GS
                </div>
                <div className="leading-tight">
                  <span className="block text-sm font-black text-[#001558]">Guías y Scouts</span>
                  <span className="block text-[11px] font-bold text-[#536382]">de Chile · Mi Grupo</span>
                </div>
              </div>
            )}
          </button>

          {/* Desktop 5-button Navigation */}
          <nav className="hidden shrink-0 items-center gap-1 lg:flex" aria-label="Navegación principal">
            {navItems.map(({ id, label, Icon }) => {
              const active = activeTab === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`relative flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-2xl px-3 py-2.5 text-[14px] font-extrabold transition ${
                    active
                      ? 'bg-[#EAF0FF] text-[#001558] shadow-[inset_0_-3px_0_#FEB135]'
                      : 'text-[#001558]/80 hover:bg-[#F4F6FB] hover:text-[#001558]'
                  }`}
                >
                  <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={2} />
                  <span>{label}</span>
                </button>
              )
            })}
          </nav>

          {/* Right Action Controls: Camp Mode, Safeguarding, Bell, Multi-Role Switcher, Account */}
          <div className="flex shrink-0 items-center gap-1.5">
            {/* Camp Mode toggle */}
            <button
              type="button"
              onClick={toggleCampMode}
              title={campMode ? 'Modo Campamento activo (offline)' : 'Activar Modo Campamento offline'}
              aria-label={campMode ? 'Modo Campamento activo' : 'Activar Modo Campamento'}
              className={`hidden h-10 w-10 items-center justify-center rounded-xl transition sm:inline-flex ${
                campMode
                  ? 'bg-[#001558] text-[#FEB135]'
                  : 'bg-[#EDF2FB] text-[#001558] hover:bg-[#DCE6FA]'
              }`}
            >
              <Tent className="h-[18px] w-[18px]" />
            </button>

            {/* Permanent Safeguarding Shortcut */}
            <button
              type="button"
              onClick={() => setOpenModal('safeguarding')}
              title="Protección y buen trato (canal directo independiente)"
              aria-label="Protección y buen trato"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDFBF5] text-[#126356] transition hover:bg-[#D9F5EB]"
            >
              <ShieldPlus className="h-[19px] w-[19px]" />
            </button>

            {/* Notifications */}
            <button
              type="button"
              onClick={() => {
                markNoticesSeen()
                setOpenModal('notices')
              }}
              aria-label="Avisos oficiales"
              className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#001558] transition hover:bg-[#EDF2FB]"
            >
              <Bell className="h-[19px] w-[19px]" />
              {!seenNotices ? (
                <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#FEB135]" />
              ) : null}
            </button>

            {/* Role switcher without signing out */}
            <select
              aria-label="Cambiar perfil activo sin cerrar sesión"
              value={role}
              onChange={(e) => setRole(e.target.value as MemberRole)}
              className="h-10 max-w-[110px] cursor-pointer rounded-xl border border-[#DCE2EF] bg-[#F8FAFF] px-2 text-xs font-extrabold text-[#001558] focus:border-[#001558] focus:outline-none sm:max-w-[126px] sm:text-[13px]"
            >
              <option value="joven">Joven</option>
              <option value="familia">Familia</option>
              <option value="dirigente">Dirigente</option>
              <option value="responsable">Responsable</option>
            </select>

            {/* Account / Supabase Auth trigger */}
            <button
              type="button"
              onClick={() => setOpenModal('auth')}
              title={user ? `Conectado: ${user.email}` : 'Iniciar sesión con Supabase Auth'}
              className={`flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 text-xs font-extrabold transition ${
                user
                  ? 'bg-[#001558] text-white'
                  : 'bg-[#EDF2FB] text-[#001558] hover:bg-[#DCE6FA]'
              }`}
            >
              <UserCircle2 className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">{user ? 'Cuenta' : 'Entrar'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom 5-button Permanent Navigation */}
      <nav
        className="pb-safe fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-[#DCE2EF] bg-white/95 px-1 pt-2 backdrop-blur-md lg:hidden"
        aria-label="Navegación móvil"
      >
        {navItems.map(({ id, label, Icon }) => {
          const active = activeTab === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`flex min-w-[18%] flex-col items-center gap-1 rounded-xl px-2 py-1.5 text-[11px] font-extrabold transition ${
                active
                  ? 'bg-[#EAF0FF] text-[#001558] shadow-[inset_0_-3px_0_#FEB135]'
                  : 'text-[#536382]'
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={2} />
              <span className="truncate">{label}</span>
            </button>
          )
        })}
      </nav>
    </>
  )
}
