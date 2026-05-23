import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useMedConnectStore } from '@/store/useMedConnectStore'

const especialidades = [
  { valor: 'medicina-general', etiqueta: 'Medicina general', medico: 'Dra. Ana Ruiz' },
  { valor: 'pediatria', etiqueta: 'Pediatría', medico: 'Dr. Carlos Mejía' },
  { valor: 'psicologia', etiqueta: 'Psicología', medico: 'Lic. Laura Vargas' },
  { valor: 'nutricion', etiqueta: 'Nutrición', medico: 'Dra. Sofía Herrera' },
]

const horariosDisponibles = ['08:00', '09:30', '11:00', '14:00', '15:30', '17:00']

export function AppointmentForm() {
  const navigate = useNavigate()
  const agregarCita = useMedConnectStore((s) => s.agregarCita)
  const usuarioRegistrado = useMedConnectStore((s) => s.usuarioRegistrado)

  const [especialidad, setEspecialidad] = useState('')
  const [fecha, setFecha] = useState('')
  const [hora, setHora] = useState('')
  const [motivo, setMotivo] = useState('')
  const [errores, setErrores] = useState<{ especialidad?: string; fecha?: string; hora?: string; motivo?: string }>({})

  if (!usuarioRegistrado) {
    return (
      <Card>
        <CardContent className="space-y-4 p-8 text-center">
          <p className="text-lg text-slate-700">
            Antes de agendar, necesitamos conocerte un poco. Solo tomará unos minutos.
          </p>
          <Button asChild>
            <Link to="/registro">Completar mi perfil primero</Link>
          </Button>
        </CardContent>
      </Card>
    )
  }

  const especialidadSeleccionada = especialidades.find((e) => e.valor === especialidad)

  const validar = () => {
    const nuevosErrores: typeof errores = {}
    if (!especialidad) nuevosErrores.especialidad = 'Elige el tipo de consulta que necesitas.'
    if (!fecha) nuevosErrores.fecha = 'Selecciona el día de tu cita.'
    if (!hora) nuevosErrores.hora = 'Elige una hora disponible.'
    if (motivo.trim().length < 10) {
      nuevosErrores.motivo = 'Cuéntanos brevemente el motivo (mínimo 10 caracteres) para preparar tu consulta.'
    }
    setErrores(nuevosErrores)
    return Object.keys(nuevosErrores).length === 0
  }

  const manejarEnvio = (evento: React.FormEvent) => {
    evento.preventDefault()
    if (!validar() || !especialidadSeleccionada) {
      toast.error('Falta información en tu cita', {
        description: 'Revisa los campos señalados. Estamos aquí para ayudarte a completarlos.',
      })
      return
    }

    agregarCita({
      especialidad: especialidadSeleccionada.etiqueta,
      medico: especialidadSeleccionada.medico,
      fecha,
      hora,
      motivo: motivo.trim(),
    })

    toast.success('¡Tu cita quedó agendada!', {
      description: `Te esperamos el ${fecha} a las ${hora}. Recibirás un recordatorio en pantalla.`,
    })
    navigate('/videollamada')
  }

  const fechaMinima = new Date().toISOString().split('T')[0]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Agendar tu cita</CardTitle>
        <CardDescription>
          Elige especialidad, día y hora. Antes de confirmar verás un resumen claro de tu cita.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={manejarEnvio} className="space-y-5" noValidate>
          <div className="space-y-2">
            <Label htmlFor="especialidad">¿Qué tipo de consulta necesitas?</Label>
            <Select value={especialidad} onValueChange={setEspecialidad}>
              <SelectTrigger id="especialidad" aria-invalid={!!errores.especialidad}>
                <SelectValue placeholder="Selecciona una opción" />
              </SelectTrigger>
              <SelectContent>
                {especialidades.map((esp) => (
                  <SelectItem key={esp.valor} value={esp.valor}>
                    {esp.etiqueta} — {esp.medico}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errores.especialidad && (
              <p className="text-sm text-red-600" role="alert">
                {errores.especialidad}
              </p>
            )}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="fecha">Día de la cita</Label>
              <Input
                id="fecha"
                type="date"
                min={fechaMinima}
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
                aria-invalid={!!errores.fecha}
              />
              {errores.fecha && (
                <p className="text-sm text-red-600" role="alert">
                  {errores.fecha}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="hora">Hora disponible</Label>
              <Select value={hora} onValueChange={setHora}>
                <SelectTrigger id="hora" aria-invalid={!!errores.hora}>
                  <SelectValue placeholder="Elige una hora" />
                </SelectTrigger>
                <SelectContent>
                  {horariosDisponibles.map((h) => (
                    <SelectItem key={h} value={h}>
                      {h}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errores.hora && (
                <p className="text-sm text-red-600" role="alert">
                  {errores.hora}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="motivo">¿Por qué necesitas la consulta?</Label>
            <Textarea
              id="motivo"
              value={motivo}
              onChange={(e) => setMotivo(e.target.value)}
              placeholder="Ejemplo: Llevo varios días con dolor de cabeza y quiero orientación."
              aria-invalid={!!errores.motivo}
            />
            {errores.motivo && (
              <p className="text-sm text-red-600" role="alert">
                {errores.motivo}
              </p>
            )}
            <p className="text-sm text-slate-500">Escribe con tus palabras. No hace falta usar términos médicos.</p>
          </div>

          {especialidadSeleccionada && fecha && hora && (
            <div className="rounded-lg border border-teal-200 bg-teal-50 p-4" role="status">
              <p className="font-medium text-teal-900">Resumen de tu cita</p>
              <ul className="mt-2 space-y-1 text-sm text-teal-800">
                <li>Especialidad: {especialidadSeleccionada.etiqueta}</li>
                <li>Profesional: {especialidadSeleccionada.medico}</li>
                <li>Fecha: {fecha}</li>
                <li>Hora: {hora}</li>
              </ul>
            </div>
          )}

          <Button type="submit" className="w-full sm:w-auto">
            Confirmar y agendar cita
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
