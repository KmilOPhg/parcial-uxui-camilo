import { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  PhoneOff,
  MessageSquare,
  Settings,
  User,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useMedConnectStore } from '@/store/useMedConnectStore'

export function VideoCallInterface() {
  const citas = useMedConnectStore((s) => s.citas)
  const citaActivaId = useMedConnectStore((s) => s.citaActivaId)
  const marcarCitaCompletada = useMedConnectStore((s) => s.marcarCitaCompletada)
  const establecerCitaActiva = useMedConnectStore((s) => s.establecerCitaActiva)

  const [camaraActiva, setCamaraActiva] = useState(true)
  const [microfonoActivo, setMicrofonoActivo] = useState(true)
  const [enLlamada, setEnLlamada] = useState(false)

  const citaProgramada = citas.find((c) => c.estado === 'programada')
  const citaActiva = citas.find((c) => c.id === citaActivaId) ?? citaProgramada

  const iniciarConsulta = () => {
    if (!citaActiva) {
      toast.error('No tienes una cita programada', {
        description: 'Primero agenda una cita para poder entrar a la sala virtual.',
      })
      return
    }
    establecerCitaActiva(citaActiva.id)
    setEnLlamada(true)
    toast.success('Estás en la sala de espera', {
      description: 'Tu profesional se conectará en breve. Respira tranquilo, ya casi comienza.',
    })
  }

  const finalizarConsulta = () => {
    if (citaActiva) {
      marcarCitaCompletada(citaActiva.id)
      toast.success('Consulta finalizada', {
        description: 'Tu resumen quedó guardado en el historial médico. ¡Gracias por confiar en MedConnect!',
      })
    }
    setEnLlamada(false)
  }

  if (!citaActiva && citas.filter((c) => c.estado === 'programada').length === 0) {
    return (
      <Card>
        <CardContent className="space-y-4 p-8 text-center">
          <p className="text-lg text-slate-700">
            Aún no tienes una cita para entrar a la consulta en línea.
          </p>
          <p className="text-slate-500">Agenda primero y vuelve aquí unos minutos antes de tu hora.</p>
          <Button asChild>
            <Link to="/agendar">Agendar mi cita</Link>
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden">
        <CardHeader className="border-b border-slate-100 bg-slate-50">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle>Sala de consulta en línea</CardTitle>
              <CardDescription>
                Esta es una vista de demostración. Los botones simulan una videollamada real.
              </CardDescription>
            </div>
            {enLlamada ? (
              <Badge variant="success">Conectado — en consulta</Badge>
            ) : (
              <Badge variant="warning">Esperando para iniciar</Badge>
            )}
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="relative aspect-video bg-slate-900">
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              {enLlamada ? (
                <>
                  <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-teal-600/30">
                    <User className="h-12 w-12" aria-hidden="true" />
                  </div>
                  <p className="text-lg font-medium">{citaActiva?.medico ?? 'Profesional de salud'}</p>
                  <p className="mt-1 text-sm text-slate-300">Te está escuchando con atención</p>
                </>
              ) : (
                <>
                  <Video className="mb-3 h-12 w-12 text-slate-400" aria-hidden="true" />
                  <p className="text-lg font-medium">Tu cámara aparecerá aquí</p>
                  <p className="mt-1 max-w-sm px-4 text-center text-sm text-slate-400">
                    Cuando pulses &quot;Entrar a la consulta&quot;, verás la vista de la videollamada.
                  </p>
                </>
              )}
            </div>

            <div className="absolute bottom-4 left-4 rounded-lg bg-black/60 px-3 py-2 text-sm text-white">
              <p className="font-medium">{citaActiva?.especialidad}</p>
              <p>
                {citaActiva?.fecha} · {citaActiva?.hora}
              </p>
            </div>

            <div className="absolute right-4 top-4 h-28 w-40 rounded-lg border-2 border-white/30 bg-slate-800 flex items-center justify-center">
              <span className="text-xs text-slate-400">Tu imagen</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 border-t border-slate-100 bg-white p-4">
            <Button
              variant={microfonoActivo ? 'secondary' : 'destructive'}
              size="icon"
              onClick={() => setMicrofonoActivo(!microfonoActivo)}
              aria-label={microfonoActivo ? 'Silenciar micrófono' : 'Activar micrófono'}
              aria-pressed={microfonoActivo}
            >
              {microfonoActivo ? <Mic aria-hidden="true" /> : <MicOff aria-hidden="true" />}
            </Button>
            <Button
              variant={camaraActiva ? 'secondary' : 'destructive'}
              size="icon"
              onClick={() => setCamaraActiva(!camaraActiva)}
              aria-label={camaraActiva ? 'Apagar cámara' : 'Encender cámara'}
              aria-pressed={camaraActiva}
            >
              {camaraActiva ? <Video aria-hidden="true" /> : <VideoOff aria-hidden="true" />}
            </Button>
            <Button variant="outline" size="icon" aria-label="Abrir chat de mensajes (demostración)">
              <MessageSquare aria-hidden="true" />
            </Button>
            <Button variant="outline" size="icon" aria-label="Ajustes de audio y video (demostración)">
              <Settings aria-hidden="true" />
            </Button>
            {enLlamada ? (
              <Button variant="destructive" onClick={finalizarConsulta} className="gap-2">
                <PhoneOff className="h-4 w-4" aria-hidden="true" />
                Terminar consulta
              </Button>
            ) : (
              <Button onClick={iniciarConsulta} className="gap-2">
                <Video className="h-4 w-4" aria-hidden="true" />
                Entrar a la consulta
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <Card className="border-teal-200 bg-teal-50/40">
        <CardContent className="space-y-2 p-6">
          <h2 className="font-semibold text-teal-900">Consejos antes y durante tu consulta</h2>
          <ul className="list-inside list-disc space-y-1 text-sm text-teal-800">
            <li>Busca un lugar tranquilo y con buena luz.</li>
            <li>Ten a mano tu documento de identidad por si te lo piden.</li>
            <li>Si se corta la conexión, no te preocupes: puedes volver a entrar con el mismo botón.</li>
            <li>Escribe tus dudas en un papel para no olvidarlas.</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
