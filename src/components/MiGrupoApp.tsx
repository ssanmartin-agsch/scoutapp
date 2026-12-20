'use client'

import { Database, ShieldCheck } from 'lucide-react'
import { AppHeader } from './AppHeader'
import { GlobalModals } from './GlobalModals'
import { ScoutAppProvider, useScoutApp } from './ScoutAppProvider'
import { HomeView } from './views/HomeView'
import { AgendaView } from './views/AgendaView'
import { GroupView } from './views/GroupView'
import { CaminoView } from './views/CaminoView'
import { ExploreView } from './views/ExploreView'

function MiGrupoShell() {
  const { activeTab, dbConnected, setOpenModal, toastMessage } = useScoutApp()

  return (
    <div className="flex min-h-dvh flex-col">
      <AppHeader />

      <main className="mx-auto w-[min(1180px,94%)] flex-1 py-6 pb-28 lg:py-8 lg:pb-14">
        {activeTab === 'inicio' ? <HomeView /> : null}
        {activeTab === 'agenda' ? <AgendaView /> : null}
        {activeTab === 'grupo' ? <GroupView /> : null}
        {activeTab === 'camino' ? <CaminoView /> : null}
        {activeTab === 'explorar' ? <ExploreView /> : null}
      </main>

      <footer className="mx-auto mb-20 flex w-[min(1180px,94%)] flex-wrap items-center justify-between gap-3 border-t border-[#E2E7F1] py-6 text-xs font-bold text-[#536382] lg:mb-4">
        <span className="inline-flex items-center gap-2">
          <Database className="h-3.5 w-3.5 text-[#126356]" />
          Mi Grupo · AGSCh · {dbConnected ? 'Conectado a Supabase PostgreSQL 17' : 'Modo caché offline'}
        </span>
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => setOpenModal('safeguarding')}
            className="inline-flex items-center gap-1.5 font-extrabold text-[#126356] hover:underline"
          >
            <ShieldCheck className="h-4 w-4" /> Protección y buen trato
          </button>
          <button
            type="button"
            onClick={() => setOpenModal('credential')}
            className="font-extrabold text-[#254BAF] hover:underline"
          >
            Credencial digital
          </button>
          <button
            type="button"
            onClick={() => setOpenModal('auth')}
            className="font-extrabold text-[#254BAF] hover:underline"
          >
            Cuenta Supabase
          </button>
        </div>
      </footer>

      <GlobalModals />

      {/* Subtle Toast Notification */}
      {toastMessage ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-2xl bg-[#001558] px-5 py-3 text-sm font-extrabold text-white shadow-xl lg:bottom-6"
        >
          {toastMessage}
        </div>
      ) : null}
    </div>
  )
}

export function MiGrupoApp() {
  return (
    <ScoutAppProvider>
      <MiGrupoShell />
    </ScoutAppProvider>
  )
}
