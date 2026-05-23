import { useState } from 'react'
import { toast } from 'sonner'
import { FileUp, Trash2, FileText, ClipboardList } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useMedConnectStore } from '@/store/useMedConnectStore'

const tiposDocumento = ['Examen de laboratorio', 'Receta médica', 'Imagen diagnóstica', 'Otro documento']

export function MedicalHistoryPanel() {
  const historial = useMedConnectStore((s) => s.historial)
  const documentos = useMedConnectStore((s) => s.documentos)
  const agregarDocumento = useMedConnectStore((s) => s.agregarDocumento)
  const eliminarDocumento = useMedConnectStore((s) => s.eliminarDocumento)

  const [nombreDoc, setNombreDoc] = useState('')
  const [tipoDoc, setTipoDoc] = useState('')
  const [notasDoc, setNotasDoc] = useState('')

  const manejarCarga = (evento: React.FormEvent) => {
    evento.preventDefault()
    if (!nombreDoc.trim() || !tipoDoc) {
      toast.error('Completa el nombre y el tipo de documento', {
        description: 'Así podremos organizar mejor tu historial.',
      })
      return
    }

    agregarDocumento({
      nombre: nombreDoc.trim(),
      tipo: tipoDoc,
      notas: notasDoc.trim(),
    })

    setNombreDoc('')
    setTipoDoc('')
    setNotasDoc('')

    toast.success('Documento guardado correctamente', {
      description: 'Lo encontrarás en tu lista de archivos subidos.',
    })
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5 text-teal-600" aria-hidden="true" />
            Historial de consultas
          </CardTitle>
          <CardDescription>
            Aquí verás un resumen de tus consultas pasadas, con palabras sencillas.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {historial.length === 0 ? (
            <p className="text-slate-600">Aún no tienes consultas registradas. Agenda tu primera cita para comenzar.</p>
          ) : (
            historial.map((registro) => (
              <article key={registro.id} className="rounded-lg border border-slate-200 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-semibold text-slate-900">{registro.titulo}</h3>
                  <Badge variant="outline">{registro.fecha}</Badge>
                </div>
                <p className="mt-1 text-sm text-teal-700">{registro.especialidad}</p>
                <p className="mt-2 text-slate-600">{registro.resumen}</p>
              </article>
            ))
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileUp className="h-5 w-5 text-teal-600" aria-hidden="true" />
            Subir documentos médicos
          </CardTitle>
          <CardDescription>
            Carga resultados de exámenes o recetas. En este prototipo solo guardamos el nombre del archivo (sin subir archivos reales).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={manejarCarga} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="nombreDocumento">Nombre del documento</Label>
              <Input
                id="nombreDocumento"
                value={nombreDoc}
                onChange={(e) => setNombreDoc(e.target.value)}
                placeholder="Ejemplo: Examen de sangre — marzo 2026"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tipoDocumento">Tipo de documento</Label>
              <Select value={tipoDoc} onValueChange={setTipoDoc}>
                <SelectTrigger id="tipoDocumento">
                  <SelectValue placeholder="¿Qué tipo de archivo es?" />
                </SelectTrigger>
                <SelectContent>
                  {tiposDocumento.map((tipo) => (
                    <SelectItem key={tipo} value={tipo}>
                      {tipo}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notasDocumento">Notas opcionales</Label>
              <Textarea
                id="notasDocumento"
                value={notasDoc}
                onChange={(e) => setNotasDoc(e.target.value)}
                placeholder="Ejemplo: Me lo entregaron en la clínica del barrio."
              />
            </div>

            <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
              <FileUp className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
              <p className="mt-2 text-sm text-slate-600">
                En la versión real, aquí elegirías un archivo de tu dispositivo. Por ahora, solo registramos el nombre.
              </p>
            </div>

            <Button type="submit">Guardar documento en mi historial</Button>
          </form>

          {documentos.length > 0 && (
            <ul className="mt-6 space-y-3" aria-label="Documentos guardados">
              {documentos.map((doc) => (
                <li
                  key={doc.id}
                  className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 p-3"
                >
                  <div className="flex gap-3">
                    <FileText className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-slate-900">{doc.nombre}</p>
                      <p className="text-sm text-slate-500">
                        {doc.tipo} · Cargado el {doc.fechaCarga}
                      </p>
                      {doc.notas && <p className="mt-1 text-sm text-slate-600">{doc.notas}</p>}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      eliminarDocumento(doc.id)
                      toast.info('Documento eliminado', {
                        description: 'Si fue un error, puedes volver a cargarlo.',
                      })
                    }}
                    aria-label={`Eliminar documento ${doc.nombre}`}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
