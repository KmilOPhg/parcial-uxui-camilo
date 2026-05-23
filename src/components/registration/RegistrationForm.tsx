import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useMedConnectStore } from '@/store/useMedConnectStore'
import type { Usuario } from '@/types/medconnect.types'

export function RegistrationForm() {
  const navigate = useNavigate()
  const registrarUsuario = useMedConnectStore((s) => s.registrarUsuario)
  const usuarioExistente = useMedConnectStore((s) => s.usuario)

  const [formulario, setFormulario] = useState<Usuario>(
    usuarioExistente ?? {
      nombreCompleto: '',
      documento: '',
      telefono: '',
      correo: '',
      fechaNacimiento: '',
    },
  )
  const [errores, setErrores] = useState<Partial<Record<keyof Usuario, string>>>({})

  const validar = (): boolean => {
    const nuevosErrores: Partial<Record<keyof Usuario, string>> = {}

    if (!formulario.nombreCompleto.trim()) {
      nuevosErrores.nombreCompleto = 'Por favor escribe tu nombre completo. Lo usaremos para saludarte.'
    }
    if (!formulario.documento.trim()) {
      nuevosErrores.documento = 'Necesitamos tu número de documento para identificar tu historial.'
    }
    if (!formulario.telefono.trim() || formulario.telefono.length < 7) {
      nuevosErrores.telefono = 'Escribe un número de teléfono válido para contactarte si hace falta.'
    }
    if (!formulario.correo.includes('@')) {
      nuevosErrores.correo = 'Revisa tu correo electrónico. Debe incluir el símbolo @.'
    }
    if (!formulario.fechaNacimiento) {
      nuevosErrores.fechaNacimiento = 'Indica tu fecha de nacimiento para personalizar tu atención.'
    }

    setErrores(nuevosErrores)
    return Object.keys(nuevosErrores).length === 0
  }

  const manejarEnvio = (evento: React.FormEvent) => {
    evento.preventDefault()
    if (!validar()) {
      toast.error('Revisa los campos marcados', {
        description: 'Algunos datos necesitan corrección. Te indicamos cómo solucionarlo.',
      })
      return
    }

    registrarUsuario(formulario)
    toast.success('¡Perfil guardado con éxito!', {
      description: 'Ya puedes agendar tu primera cita cuando quieras.',
    })
    navigate('/agendar')
  }

  const actualizarCampo = (campo: keyof Usuario, valor: string) => {
    setFormulario((prev) => ({ ...prev, [campo]: valor }))
    if (errores[campo]) {
      setErrores((prev) => ({ ...prev, [campo]: undefined }))
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Tu perfil en MedConnect</CardTitle>
        <CardDescription>
          Completa estos datos una sola vez. Usamos lenguaje claro y solo pedimos lo necesario para tu consulta.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={manejarEnvio} className="space-y-5" noValidate>
          <div className="space-y-2">
            <Label htmlFor="nombreCompleto">Nombre completo</Label>
            <Input
              id="nombreCompleto"
              value={formulario.nombreCompleto}
              onChange={(e) => actualizarCampo('nombreCompleto', e.target.value)}
              placeholder="Ejemplo: María García López"
              aria-invalid={!!errores.nombreCompleto}
              aria-describedby={errores.nombreCompleto ? 'error-nombre' : undefined}
              autoComplete="name"
            />
            {errores.nombreCompleto && (
              <p id="error-nombre" className="text-sm text-red-600" role="alert">
                {errores.nombreCompleto}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="documento">Número de documento</Label>
            <Input
              id="documento"
              value={formulario.documento}
              onChange={(e) => actualizarCampo('documento', e.target.value)}
              placeholder="Sin puntos ni espacios"
              aria-invalid={!!errores.documento}
              aria-describedby={errores.documento ? 'error-documento' : undefined}
            />
            {errores.documento && (
              <p id="error-documento" className="text-sm text-red-600" role="alert">
                {errores.documento}
              </p>
            )}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="telefono">Teléfono de contacto</Label>
              <Input
                id="telefono"
                type="tel"
                value={formulario.telefono}
                onChange={(e) => actualizarCampo('telefono', e.target.value)}
                placeholder="Ejemplo: 300 123 4567"
                aria-invalid={!!errores.telefono}
                aria-describedby={errores.telefono ? 'error-telefono' : undefined}
                autoComplete="tel"
              />
              {errores.telefono && (
                <p id="error-telefono" className="text-sm text-red-600" role="alert">
                  {errores.telefono}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="fechaNacimiento">Fecha de nacimiento</Label>
              <Input
                id="fechaNacimiento"
                type="date"
                value={formulario.fechaNacimiento}
                onChange={(e) => actualizarCampo('fechaNacimiento', e.target.value)}
                aria-invalid={!!errores.fechaNacimiento}
                aria-describedby={errores.fechaNacimiento ? 'error-fecha' : undefined}
              />
              {errores.fechaNacimiento && (
                <p id="error-fecha" className="text-sm text-red-600" role="alert">
                  {errores.fechaNacimiento}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="correo">Correo electrónico</Label>
            <Input
              id="correo"
              type="email"
              value={formulario.correo}
              onChange={(e) => actualizarCampo('correo', e.target.value)}
              placeholder="tucorreo@ejemplo.com"
              aria-invalid={!!errores.correo}
              aria-describedby={errores.correo ? 'error-correo' : undefined}
              autoComplete="email"
            />
            {errores.correo && (
              <p id="error-correo" className="text-sm text-red-600" role="alert">
                {errores.correo}
              </p>
            )}
          </div>

          <Button type="submit" className="w-full sm:w-auto">
            Guardar mi perfil y continuar
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
