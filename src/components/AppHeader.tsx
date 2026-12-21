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
        <div className="mx-auto flex min-h-[64px] w-full max-w-[1200px] items-center justify-between gap-1.5 px-3 py-2 sm:min-h-[76px] sm:gap-2 sm:px-5">
          {/* Official AGSCh Horizontal Logo with crisp offline fallback */}
          <button
            type="button"
            onClick={() => setActiveTab('inicio')}
            className="flex min-w-0 shrink items-center gap-1.5 text-left sm:gap-2"
            aria-label="Ir al inicio de Mi Grupo AGSCh"
          >
            {!logoFailed ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src="https://kitdigital.agsch.org/images/Logo_horizontal__color.svg"
                alt="Guías y Scouts de Chile"
                className="h-[29px] w-auto max-w-[98px] object-contain sm:h-11 sm:max-w-[136px]"
                onError={() => setLogoFailed(true)}
              />
            ) : (
              <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#001558] text-xs font-black text-[#FEB135] sm:h-10 sm:w-10 sm:rounded-xl sm:text-sm">
                  GS
                </div>
                <div className="min-w-0 leading-tight">
                  <span className="block truncate text-xs font-black text-[#001558] sm:text-sm">Guías y Scouts</span>
                  <span className="hidden text-[11px] font-bold text-[#536382] sm:block">de Chile · Mi Grupo</span>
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
          <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
            {/* Camp Mode toggle */}
            <button
              type="button"
              onClick={toggleCampMode}
              title={campMode ? 'Modo Campamento activo (offline)' : 'Activar Modo Campamento offline'}
              aria-label={campMode ? 'Modo Campamento activo' : 'Activar Modo Campamento'}
              className={`hidden h-9 w-9 items-center justify-center rounded-xl transition sm:inline-flex sm:h-10 sm:w-10 ${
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
              className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-xl bg-[#EDFBF5] text-[#126356] transition hover:bg-[#D9F5EB] sm:h-10 sm:w-10"
            >
              <ShieldPlus className="h-[17px] w-[17px] sm:h-[19px] sm:w-[19px]" />
            </button>

            {/* Notifications */}
            <button
              type="button"
              onClick={() => {
                markNoticesSeen()
                setOpenModal('notices')
              }}
              aria-label="Avisos oficiales"
              className="relative flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-xl text-[#001558] transition hover:bg-[#EDF2FB] sm:h-10 sm:w-10"
            >
              <Bell className="h-[17px] w-[17px] sm:h-[19px] sm:w-[19px]" />
              {!seenNotices ? (
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full border-[1.5px] border-white bg-[#FEB135] sm:right-2 sm:top-2 sm:h-2.5 sm:w-2.5 sm:border-2" />
              ) : null}
            </button>

            {/* Role switcher without signing out */}
            <select
              aria-label="Cambiar perfil activo sin cerrar sesión"
              value={role}
              onChange={(e) => setRole(e.target.value as MemberRole)}
              className="h-[34px] w-[108px] cursor-pointer rounded-xl border border-[#DCE2EF] bg-[#F8FAFF] px-1.5 text-[11px] font-extrabold text-[#001558] focus:border-[#001558] focus:outline-none sm:h-10 sm:w-auto sm:max-w-[128px] sm:px-2.5 sm:text-[13px]"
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
              aria-label={user ? 'Cuenta Supabase' : 'Iniciar sesión con Supabase Auth'}
              className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl text-xs font-extrabold transition sm:h-10 sm:w-auto sm:px-3 ${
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
        className="pb-safe fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 gap-0.5 border-t border-[#DCE2EF] bg-white/95 px-1.5 pt-1.5 backdrop-blur-md lg:hidden"
        aria-label="Navegación móvil"
      >
        {navItems.map(({ id, label, Icon }) => {
          const active = activeTab === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 text-[11px] font-extrabold transition ${
                active
                  ? 'bg-[#EAF0FF] text-[#001558] shadow-[inset_0_-3px_0_#FEB135]'
                  : 'text-[#536382]'
              }`}
            >
              <Icon className="h-5 w-5 shrink-0" strokeWidth={2} />
              <span className="max-w-full truncate">{label}</span>
            </button>
          )
        })}
      </nav>
    </>
  )
}
