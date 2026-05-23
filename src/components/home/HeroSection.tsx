import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Clock, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useMedConnectStore } from '@/store/useMedConnectStore'

const beneficios = [
  {
    icono: MessageCircle,
    titulo: 'Palabras que entiendes',
    texto: 'Sin términos difíciles. Cada pantalla te explica qué hacer a continuación.',
  },
  {
    icono: Clock,
    titulo: 'Citas cuando puedas',
    texto: 'Elige el día y la hora que mejor se adapten a tu rutina diaria.',
  },
  {
    icono: Shield,
    titulo: 'Tus datos protegidos',
    texto: 'En esta demostración, la información queda guardada solo en tu navegador.',
  },
]

export function HeroSection() {
  const usuarioRegistrado = useMedConnectStore((s) => s.usuarioRegistrado)
  const citas = useMedConnectStore((s) => s.citas)
  const proximaCita = citas.find((c) => c.estado === 'programada')

  return (
    <section className="space-y-10">
      <div className="rounded-2xl bg-gradient-to-br from-teal-600 to-teal-800 px-6 py-12 text-white shadow-lg md:px-12">
        <p className="mb-2 text-sm font-medium uppercase tracking-wide text-teal-100">
          Teleconsulta médica accesible
        </p>
        <h1 className="max-w-2xl text-3xl font-bold leading-tight md:text-4xl">
          Habla con un profesional de salud desde casa, sin complicaciones
        </h1>
        <p className="mt-4 max-w-xl text-lg text-teal-50">
          MedConnect te guía paso a paso: crea tu perfil, agenda tu cita y entra a la consulta en línea con
          instrucciones claras.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {!usuarioRegistrado ? (
            <Button asChild size="lg" variant="secondary" className="bg-white text-teal-800 hover:bg-teal-50">
              <Link to="/registro">
                Crear mi perfil
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          ) : (
            <Button asChild size="lg" variant="secondary" className="bg-white text-teal-800 hover:bg-teal-50">
              <Link to="/agendar">
                Agendar una cita
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          )}
          <Button asChild size="lg" variant="outline" className="border-white/40 bg-transparent text-white hover:bg-white/10">
            <Link to="/historial">Ver mi historial</Link>
          </Button>
        </div>
      </div>

      {proximaCita && (
        <Card className="border-teal-200 bg-teal-50/50">
          <CardContent className="flex flex-col gap-2 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-teal-800">Tu próxima cita</p>
              <p className="text-lg font-semibold text-slate-900">
                {proximaCita.especialidad} — {proximaCita.fecha} a las {proximaCita.hora}
              </p>
              <p className="text-slate-600">Con {proximaCita.medico}</p>
            </div>
            <Button asChild>
              <Link to="/videollamada">Ir a la consulta en línea</Link>
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        {beneficios.map((item) => {
          const Icono = item.icono
          return (
            <Card key={item.titulo}>
              <CardContent className="space-y-3 p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                  <Icono className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-lg font-semibold">{item.titulo}</h2>
                <p className="text-slate-600">{item.texto}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
