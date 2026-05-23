import { Link } from 'react-router-dom'
import { Calendar, Video } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useMedConnectStore } from '@/store/useMedConnectStore'

const estadoEtiqueta = {
  programada: { texto: 'Programada', variant: 'secondary' as const },
  completada: { texto: 'Completada', variant: 'success' as const },
  cancelada: { texto: 'Cancelada', variant: 'destructive' as const },
}

export function AppointmentList() {
  const citas = useMedConnectStore((s) => s.citas)
  const cancelarCita = useMedConnectStore((s) => s.cancelarCita)
  const establecerCitaActiva = useMedConnectStore((s) => s.establecerCitaActiva)

  if (citas.length === 0) return null

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Calendar className="h-5 w-5 text-teal-600" aria-hidden="true" />
          Tus citas guardadas
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {citas.map((cita) => {
          const estado = estadoEtiqueta[cita.estado]
          return (
            <article
              key={cita.id}
              className="flex flex-col gap-3 rounded-lg border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold text-slate-900">{cita.especialidad}</h3>
                  <Badge variant={estado.variant}>{estado.texto}</Badge>
                </div>
                <p className="text-sm text-slate-600">
                  {cita.fecha} · {cita.hora} · {cita.medico}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {cita.estado === 'programada' && (
                  <>
                    <Button
                      size="sm"
                      onClick={() => {
                        establecerCitaActiva(cita.id)
                      }}
                      asChild
                    >
                      <Link to="/videollamada">
                        <Video className="h-4 w-4" aria-hidden="true" />
                        Entrar a consulta
                      </Link>
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => cancelarCita(cita.id)}>
                      Cancelar cita
                    </Button>
                  </>
                )}
              </div>
            </article>
          )
        })}
      </CardContent>
    </Card>
  )
}
