import { MedicalHistoryPanel } from '@/components/history/MedicalHistoryPanel'
import { Button } from '@/components/ui/button'
import { useMedConnectStore } from '@/store/useMedConnectStore'
import { toast } from 'sonner'

export function HistoryPage() {
  const reiniciarDemo = useMedConnectStore((s) => s.reiniciarDemo)

  const manejarReinicio = () => {
    reiniciarDemo()
    toast.info('Datos de demostración reiniciados', {
      description: 'Puedes volver a recorrer el flujo desde el inicio.',
    })
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Historial médico</h1>
          <p className="mt-1 text-slate-600">
            Paso 5: consulta tus visitas anteriores y guarda documentos importantes.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={manejarReinicio}>
          Reiniciar demostración
        </Button>
      </header>
      <MedicalHistoryPanel />
    </div>
  )
}
