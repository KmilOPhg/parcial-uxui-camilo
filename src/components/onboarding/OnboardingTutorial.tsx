import { useState } from 'react'
import { Calendar, FileText, HeartPulse, Video } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { useMedConnectStore } from '@/store/useMedConnectStore'

const pasos = [
  {
    titulo: 'Bienvenido a MedConnect',
    descripcion:
      'Te acompañamos paso a paso para que puedas hablar con un profesional de salud desde tu casa, con palabras sencillas y sin complicaciones.',
    icono: HeartPulse,
  },
  {
    titulo: 'Completa tu perfil',
    descripcion:
      'Cuéntanos cómo contactarte. Usamos esta información solo para recordar tus citas y enviarte avisos claros.',
    icono: FileText,
  },
  {
    titulo: 'Elige día y hora',
    descripcion:
      'Selecciona la especialidad que necesitas y un horario que te quede cómodo. Siempre verás un resumen antes de confirmar.',
    icono: Calendar,
  },
  {
    titulo: 'Entra a tu consulta',
    descripcion:
      'Unos minutos antes, entra a la sala virtual. Verás instrucciones simples para activar cámara y micrófono cuando quieras.',
    icono: Video,
  },
]

export function OnboardingTutorial() {
  const onboardingCompletado = useMedConnectStore((s) => s.onboardingCompletado)
  const completarOnboarding = useMedConnectStore((s) => s.completarOnboarding)
  const [pasoActual, setPasoActual] = useState(0)

  const paso = pasos[pasoActual]
  const Icono = paso.icono
  const esUltimoPaso = pasoActual === pasos.length - 1

  const avanzar = () => {
    if (esUltimoPaso) {
      completarOnboarding()
      return
    }
    setPasoActual((prev) => prev + 1)
  }

  const omitir = () => {
    completarOnboarding()
  }

  return (
    <Dialog open={!onboardingCompletado}>
      <DialogContent className="sm:max-w-md" onPointerDownOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-700">
            <Icono className="h-7 w-7" aria-hidden="true" />
          </div>
          <DialogTitle>{paso.titulo}</DialogTitle>
          <DialogDescription className="text-base leading-relaxed">{paso.descripcion}</DialogDescription>
        </DialogHeader>

        <div className="flex items-center justify-center gap-2 py-2" role="tablist" aria-label={`Paso ${pasoActual + 1} de ${pasos.length}`}>
          {pasos.map((_, indice) => (
            <span
              key={indice}
              className={`h-2 w-2 rounded-full ${indice === pasoActual ? 'bg-teal-600' : 'bg-slate-200'}`}
              aria-hidden="true"
            />
          ))}
        </div>

        <p className="text-center text-sm text-slate-500">
          Paso {pasoActual + 1} de {pasos.length}
        </p>

        <div className="flex flex-col gap-2 sm:flex-row">
          <Button type="button" variant="outline" onClick={omitir} className="flex-1">
            Omitir tutorial
          </Button>
          <Button type="button" onClick={avanzar} className="flex-1">
            {esUltimoPaso ? 'Empezar a usar MedConnect' : 'Siguiente paso'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
