import { Outlet } from 'react-router-dom'
import { Toaster } from 'sonner'
import { AppHeader } from '@/components/layout/AppHeader'
import { OnboardingTutorial } from '@/components/onboarding/OnboardingTutorial'

export function AppLayout() {
  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-teal-600 focus:px-4 focus:py-2 focus:text-white"
      >
        Saltar al contenido principal
      </a>
      <AppHeader />
      <main id="contenido-principal" className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500">
        <p>MedConnect — Prototipo de teleconsulta accesible</p>
        <p className="mt-1">Tus datos se guardan solo en este dispositivo (demostración).</p>
      </footer>
      <OnboardingTutorial />
      <Toaster position="top-center" richColors closeButton duration={5000} />
    </div>
  )
}
