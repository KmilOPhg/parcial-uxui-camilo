import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Cita, DocumentoMedico, RegistroHistorial, Usuario } from '@/types/medconnect.types'

type MedConnectState = {
  onboardingCompletado: boolean
  usuarioRegistrado: boolean
  usuario: Usuario | null
  citas: Cita[]
  documentos: DocumentoMedico[]
  historial: RegistroHistorial[]
  citaActivaId: string | null
  completarOnboarding: () => void
  registrarUsuario: (usuario: Usuario) => void
  agregarCita: (cita: Omit<Cita, 'id' | 'estado'>) => void
  marcarCitaCompletada: (citaId: string) => void
  cancelarCita: (citaId: string) => void
  establecerCitaActiva: (citaId: string | null) => void
  agregarDocumento: (documento: Omit<DocumentoMedico, 'id' | 'fechaCarga'>) => void
  eliminarDocumento: (documentoId: string) => void
  reiniciarDemo: () => void
}

const historialInicial: RegistroHistorial[] = [
  {
    id: 'hist-1',
    fecha: '2025-11-12',
    titulo: 'Control de presión',
    resumen: 'Valores dentro del rango esperado. Se recomienda continuar con hábitos saludables.',
    especialidad: 'Medicina general',
  },
]

export const useMedConnectStore = create<MedConnectState>()(
  persist(
    (set, get) => ({
      onboardingCompletado: false,
      usuarioRegistrado: false,
      usuario: null,
      citas: [],
      documentos: [],
      historial: historialInicial,
      citaActivaId: null,

      completarOnboarding: () => set({ onboardingCompletado: true }),

      registrarUsuario: (usuario) =>
        set({
          usuario,
          usuarioRegistrado: true,
        }),

      agregarCita: (datosCita) => {
        const nuevaCita: Cita = {
          ...datosCita,
          id: `cita-${Date.now()}`,
          estado: 'programada',
        }
        set({ citas: [...get().citas, nuevaCita] })
      },

      marcarCitaCompletada: (citaId) => {
        const citas = get().citas.map((cita) =>
          cita.id === citaId ? { ...cita, estado: 'completada' as const } : cita,
        )
        const citaCompletada = get().citas.find((c) => c.id === citaId)
        if (citaCompletada) {
          const nuevoRegistro: RegistroHistorial = {
            id: `hist-${Date.now()}`,
            fecha: citaCompletada.fecha,
            titulo: `Consulta: ${citaCompletada.especialidad}`,
            resumen: citaCompletada.motivo,
            especialidad: citaCompletada.especialidad,
          }
          set({
            citas,
            historial: [nuevoRegistro, ...get().historial],
            citaActivaId: null,
          })
        } else {
          set({ citas })
        }
      },

      cancelarCita: (citaId) =>
        set({
          citas: get().citas.map((cita) =>
            cita.id === citaId ? { ...cita, estado: 'cancelada' as const } : cita,
          ),
        }),

      establecerCitaActiva: (citaId) => set({ citaActivaId: citaId }),

      agregarDocumento: (datosDocumento) => {
        const nuevoDocumento: DocumentoMedico = {
          ...datosDocumento,
          id: `doc-${Date.now()}`,
          fechaCarga: new Date().toISOString().split('T')[0],
        }
        set({ documentos: [...get().documentos, nuevoDocumento] })
      },

      eliminarDocumento: (documentoId) =>
        set({
          documentos: get().documentos.filter((doc) => doc.id !== documentoId),
        }),

      reiniciarDemo: () =>
        set({
          onboardingCompletado: false,
          usuarioRegistrado: false,
          usuario: null,
          citas: [],
          documentos: [],
          historial: historialInicial,
          citaActivaId: null,
        }),
    }),
    {
      name: 'medconnect-storage',
    },
  ),
)
