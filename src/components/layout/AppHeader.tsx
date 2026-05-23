import { Link, useLocation } from 'react-router-dom'
import { HeartPulse, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useMedConnectStore } from '@/store/useMedConnectStore'

const enlaces = [
  { ruta: '/', etiqueta: 'Inicio' },
  { ruta: '/registro', etiqueta: 'Mi perfil' },
  { ruta: '/agendar', etiqueta: 'Agendar cita' },
  { ruta: '/videollamada', etiqueta: 'Consulta en línea' },
  { ruta: '/historial', etiqueta: 'Historial' },
]

export function AppHeader() {
  const ubicacion = useLocation()
  const usuario = useMedConnectStore((s) => s.usuario)

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-teal-700" aria-label="MedConnect, ir al inicio">
          <HeartPulse className="h-7 w-7" aria-hidden="true" />
          <span className="text-xl font-bold text-slate-900">MedConnect</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navegación principal">
          {enlaces.map((enlace) => (
            <Link
              key={enlace.ruta}
              to={enlace.ruta}
              className={cn(
                'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                ubicacion.pathname === enlace.ruta
                  ? 'bg-teal-50 text-teal-800'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900',
              )}
              aria-current={ubicacion.pathname === enlace.ruta ? 'page' : undefined}
            >
              {enlace.etiqueta}
            </Link>
          ))}
        </nav>

        <div className="hidden text-right text-sm md:block">
          {usuario ? (
            <p>
              <span className="text-slate-500">Hola, </span>
              <span className="font-medium text-slate-900">{usuario.nombreCompleto.split(' ')[0]}</span>
            </p>
          ) : (
            <p className="text-slate-500">Aún no has completado tu perfil</p>
          )}
        </div>

        <Button variant="outline" size="icon" className="md:hidden" aria-label="Abrir menú de navegación">
          <Menu className="h-5 w-5" aria-hidden="true" />
        </Button>
      </div>

      <nav className="flex gap-1 overflow-x-auto border-t border-slate-100 px-4 py-2 md:hidden" aria-label="Navegación móvil">
        {enlaces.map((enlace) => (
          <Link
            key={enlace.ruta}
            to={enlace.ruta}
            className={cn(
              'shrink-0 rounded-full px-3 py-1.5 text-xs font-medium',
              ubicacion.pathname === enlace.ruta ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-700',
            )}
          >
            {enlace.etiqueta}
          </Link>
        ))}
      </nav>
    </header>
  )
}
