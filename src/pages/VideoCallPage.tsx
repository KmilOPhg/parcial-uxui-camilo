import { VideoCallInterface } from '@/components/videocall/VideoCallInterface'

export function VideoCallPage() {
  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Consulta en línea</h1>
        <p className="mt-1 text-slate-600">
          Paso 4: entra a la sala virtual cuando sea la hora de tu cita.
        </p>
      </header>
      <VideoCallInterface />
    </div>
  )
}
