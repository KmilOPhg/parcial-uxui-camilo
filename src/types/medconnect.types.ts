export type Usuario = {
  nombreCompleto: string
  documento: string
  telefono: string
  correo: string
  fechaNacimiento: string
}

export type Cita = {
  id: string
  especialidad: string
  medico: string
  fecha: string
  hora: string
  motivo: string
  estado: 'programada' | 'completada' | 'cancelada'
}

export type DocumentoMedico = {
  id: string
  nombre: string
  tipo: string
  fechaCarga: string
  notas: string
}

export type RegistroHistorial = {
  id: string
  fecha: string
  titulo: string
  resumen: string
  especialidad: string
}
