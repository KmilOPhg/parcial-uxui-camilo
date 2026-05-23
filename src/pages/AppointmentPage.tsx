import { AppointmentForm } from '@/components/appointment/AppointmentForm'
import { AppointmentList } from '@/components/appointment/AppointmentList'

export function AppointmentPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Agendar cita</h1>
        <p className="mt-1 text-slate-600">
          Paso 3: elige cuándo quieres hablar con un profesional de salud.
        </p>
      </header>
      <AppointmentForm />
      <AppointmentList />
    </div>
  )
}
