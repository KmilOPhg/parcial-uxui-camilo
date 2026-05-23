import { writeFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  ShadingType,
  Header,
  Footer,
  PageNumber,
  PageBreak,
  convertInchesToTwip,
} from 'docx'

const __dirname = dirname(fileURLToPath(import.meta.url))
const salida = join(__dirname, '..', 'informe-tecnico.docx')

// Colores MedConnect (teal)
const COLOR_PRIMARIO = '0D9488'
const COLOR_PRIMARIO_CLARO = 'F0FDFA'
const COLOR_TEXTO = '1E293B'
const COLOR_TEXTO_SUAVE = '64748B'
const COLOR_BORDE = 'E2E8F0'

const sinBordes = {
  top: { style: BorderStyle.NONE, size: 0 },
  bottom: { style: BorderStyle.NONE, size: 0 },
  left: { style: BorderStyle.NONE, size: 0 },
  right: { style: BorderStyle.NONE, size: 0 },
}

const bordesTabla = {
  top: { style: BorderStyle.SINGLE, size: 1, color: COLOR_BORDE },
  bottom: { style: BorderStyle.SINGLE, size: 1, color: COLOR_BORDE },
  left: { style: BorderStyle.SINGLE, size: 1, color: COLOR_BORDE },
  right: { style: BorderStyle.SINGLE, size: 1, color: COLOR_BORDE },
}

const texto = (t, opts = {}) =>
  new TextRun({
    text: t,
    font: 'Calibri',
    size: opts.size ?? 22,
    bold: opts.bold,
    italics: opts.italics,
    color: opts.color ?? COLOR_TEXTO,
  })

const parrafo = (contenido, opts = {}) =>
  new Paragraph({
    alignment: opts.centrado ? AlignmentType.CENTER : opts.justificado ? AlignmentType.JUSTIFIED : undefined,
    spacing: { before: opts.before ?? 0, after: opts.after ?? 160, line: 276 },
    children: Array.isArray(contenido) ? contenido : [texto(contenido, opts)],
  })

const tituloSeccion = (numero, titulo) =>
  new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 360, after: 200 },
    border: {
      bottom: { style: BorderStyle.SINGLE, size: 6, color: COLOR_PRIMARIO, space: 4 },
    },
    children: [
      new TextRun({
        text: `${numero}. ${titulo}`,
        font: 'Calibri',
        size: 28,
        bold: true,
        color: COLOR_PRIMARIO,
      }),
    ],
  })

const subtitulo = (titulo) =>
  new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 240, after: 120 },
    children: [texto(titulo, { size: 24, bold: true, color: COLOR_TEXTO })],
  })

const celda = (contenido, opts = {}) =>
  new TableCell({
    borders: bordesTabla,
    shading: opts.encabezado
      ? { fill: COLOR_PRIMARIO, type: ShadingType.CLEAR }
      : opts.alterno
        ? { fill: COLOR_PRIMARIO_CLARO, type: ShadingType.CLEAR }
        : undefined,
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children: [
      new Paragraph({
        children: [
          new TextRun({
            text: contenido,
            font: 'Calibri',
            size: 20,
            bold: opts.encabezado,
            color: opts.encabezado ? 'FFFFFF' : COLOR_TEXTO,
          }),
        ],
      }),
    ],
  })

const tabla = (encabezados, filas) =>
  new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: encabezados.map((h) => celda(h, { encabezado: true })),
      }),
      ...filas.map(
        (fila, i) =>
          new TableRow({
            children: fila.map((c) => celda(c, { alterno: i % 2 === 1 })),
          }),
      ),
    ],
  })

const lista = (items) =>
  items.map(
    (item) =>
      new Paragraph({
        spacing: { after: 80 },
        bullet: { level: 0 },
        children: [texto(item)],
      }),
  )

const cajaResumen = (textoResumen) =>
  new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders: {
              top: { style: BorderStyle.SINGLE, size: 8, color: COLOR_PRIMARIO },
              bottom: { style: BorderStyle.SINGLE, size: 1, color: COLOR_BORDE },
              left: { style: BorderStyle.SINGLE, size: 8, color: COLOR_PRIMARIO },
              right: { style: BorderStyle.SINGLE, size: 1, color: COLOR_BORDE },
            },
            shading: { fill: COLOR_PRIMARIO_CLARO, type: ShadingType.CLEAR },
            margins: { top: 160, bottom: 160, left: 200, right: 200 },
            children: [
              new Paragraph({
                children: [texto('Resumen ejecutivo', { bold: true, size: 24, color: COLOR_PRIMARIO })],
              }),
              new Paragraph({
                spacing: { before: 120 },
                children: [texto(textoResumen, { size: 22 })],
              }),
            ],
          }),
        ],
      }),
    ],
  })

const portada = [
  new Paragraph({ spacing: { before: 1200 } }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 120 },
    children: [
      new TextRun({
        text: 'INFORME TÉCNICO',
        font: 'Calibri',
        size: 22,
        color: COLOR_PRIMARIO,
        characterSpacing: 120,
      }),
    ],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 80 },
    children: [
      new TextRun({
        text: 'MedConnect',
        font: 'Calibri',
        size: 56,
        bold: true,
        color: COLOR_PRIMARIO,
      }),
    ],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 400 },
    children: [
      new TextRun({
        text: 'Plataforma de Teleconsulta Médica Accesible',
        font: 'Calibri',
        size: 26,
        color: COLOR_TEXTO_SUAVE,
      }),
    ],
  }),
  new Table({
    width: { size: 70, type: WidthType.PERCENTAGE },
    alignment: AlignmentType.CENTER,
    rows: [
      ['Asignatura', 'UX/UI'],
      ['Proyecto', 'Prototipo interactivo MedConnect'],
      ['Fecha', 'Mayo 2026'],
      ['Entrega', 'Prototipo de interfaz + informe técnico'],
    ].map(
      ([etiqueta, valor]) =>
        new TableRow({
          children: [
            new TableCell({
              borders: sinBordes,
              width: { size: 35, type: WidthType.PERCENTAGE },
              children: [parrafo(etiqueta, { bold: true, color: COLOR_PRIMARIO, after: 60 })],
            }),
            new TableCell({
              borders: sinBordes,
              children: [parrafo(valor, { after: 60 })],
            }),
          ],
        }),
    ),
  }),
  new Paragraph({ children: [new PageBreak()] }),
]

const doc = new Document({
  styles: {
    default: {
      document: {
        run: { font: 'Calibri', size: 22, color: COLOR_TEXTO },
      },
    },
  },
  sections: [
    {
      properties: {
        page: {
          margin: {
            top: convertInchesToTwip(1),
            bottom: convertInchesToTwip(1),
            left: convertInchesToTwip(1.1),
            right: convertInchesToTwip(1.1),
          },
        },
      },
      headers: {
        default: new Header({
          children: [
            new Paragraph({
              alignment: AlignmentType.RIGHT,
              children: [
                texto('MedConnect', { size: 18, color: COLOR_PRIMARIO, bold: true }),
                texto('  |  Informe técnico UX/UI', { size: 18, color: COLOR_TEXTO_SUAVE }),
              ],
            }),
          ],
        }),
      },
      footers: {
        default: new Footer({
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              children: [
                texto('Página ', { size: 18, color: COLOR_TEXTO_SUAVE }),
                new TextRun({
                  children: [PageNumber.CURRENT],
                  font: 'Calibri',
                  size: 18,
                  color: COLOR_TEXTO_SUAVE,
                }),
                texto(' de ', { size: 18, color: COLOR_TEXTO_SUAVE }),
                new TextRun({
                  children: [PageNumber.TOTAL_PAGES],
                  font: 'Calibri',
                  size: 18,
                  color: COLOR_TEXTO_SUAVE,
                }),
              ],
            }),
          ],
        }),
      },
      children: [
        ...portada,

        cajaResumen(
          'MedConnect es un prototipo de telemedicina centrado en claridad, accesibilidad y microcopias empáticas. El estado se guarda en localStorage; la videollamada es solo interfaz de demostración.',
        ),

        parrafo('', { after: 200 }),

        tituloSeccion(1, 'Introducción'),
        subtitulo('1.1 Contexto'),
        parrafo(
          'La telemedicina crece en Latinoamérica, pero muchas plataformas asumen dominio de términos médicos y navegación compleja. MedConnect propone un recorrido guiado con lenguaje cotidiano.',
          { justificado: true },
        ),
        subtitulo('1.2 Objetivo'),
        parrafo('Demostrar cómo el diseño de contenido reduce errores en flujos críticos:', { after: 120 }),
        tabla(
          ['Flujo', 'Objetivo de UX'],
          [
            ['Registro', 'Completar perfil sin abandono'],
            ['Agendar cita', 'Elegir fecha y hora sin equivocaciones'],
            ['Videollamada', 'Reducir ansiedad antes de la consulta'],
            ['Historial', 'Organizar documentos con claridad'],
          ],
        ),
        parrafo('', { after: 200 }),
        subtitulo('1.3 Stack técnico'),
        parrafo(
          'React, TypeScript, Zustand (localStorage), React Router, Tailwind CSS, Shadcn UI y Sonner para notificaciones.',
          { justificado: true },
        ),

        tituloSeccion(2, 'Estado del arte'),
        subtitulo('2.1 Aplicaciones de referencia'),
        tabla(
          ['Plataforma', 'Fortalezas', 'Debilidades'],
          [
            ['Doctoralia', 'Oferta amplia, reseñas', 'Jerga médica; flujo largo en móvil'],
            ['Teladoc', 'Consulta 24/7', 'Interfaz densa'],
            ['Docplanner', 'Recordatorios SMS/correo', 'Errores poco empáticos'],
            ['Citas EPS', 'Integración aseguradoras', 'Lenguaje administrativo'],
          ],
        ),
        parrafo('', { after: 200 }),
        subtitulo('2.2 Hallazgos del benchmark'),
        ...lista([
          'Sobrecarga cognitiva en pantallas iniciales.',
          'Jerga médica que confunde a usuarios nuevos.',
          'Mensajes de error sin indicar cómo corregir.',
          'Videollamadas sin instrucciones previas.',
        ]),
        parrafo(
          'MedConnect responde con un flujo lineal de cinco pasos y mensajes que orientan la corrección.',
          { justificado: true, before: 120 },
        ),

        tituloSeccion(3, 'Diseño centrado en el usuario'),
        subtitulo('3.1 Personas'),
        tabla(
          ['Persona', 'Necesidad', 'Respuesta de MedConnect'],
          [
            ['Adulto mayor', 'Interfaz simple', 'Botones grandes, onboarding'],
            ['Cuidador', 'Agendar por otro', 'Etiquetas descriptivas'],
            ['Zona rural', 'Conexión débil', 'Mensajes de reconexión'],
          ],
        ),
        parrafo('', { after: 200 }),
        subtitulo('3.2 Flujo'),
        parrafo('Inicio → Registro → Agendar cita → Videollamada → Historial médico', {
          centrado: true,
          bold: true,
          after: 200,
        }),
        subtitulo('3.3 Decisiones de diseño'),
        tabla(
          ['Decisión', 'Justificación'],
          [
            ['Paleta teal', 'Salud, calma y buen contraste'],
            ['Botones ≥ 44 px', 'Área táctil accesible'],
            ['Resumen previo', 'Menos errores al confirmar'],
            ['Onboarding 4 pasos', 'Menor abandono inicial'],
            ['Videollamada UI', 'Foco en microcopias'],
          ],
        ),
        parrafo('', { after: 200 }),
        subtitulo('3.4 Accesibilidad'),
        ...lista([
          'Enlace “Saltar al contenido principal”.',
          'aria-label en iconos.',
          'Errores con role="alert".',
          'Lenguaje claro y foco visible.',
        ]),

        tituloSeccion(4, 'Análisis del UX Writing'),
        subtitulo('4.1 Principios'),
        tabla(
          ['Principio', 'Aplicación'],
          [
            ['Empatía', 'Errores que explican qué falta'],
            ['Acción clara', 'Botones con verbos concretos'],
            ['Sin jerga', '“Consulta en línea” vs “WebRTC”'],
            ['Anticipación', 'Consejos antes de videollamada'],
          ],
        ),
        parrafo('', { after: 200 }),
        subtitulo('4.2 Ejemplos de microcopias'),
        tabla(
          ['Contexto', 'Texto', 'Intención'],
          [
            ['Error correo', 'Debe incluir el símbolo @', 'Indicar solución'],
            ['Cita agendada', 'Te esperamos el [fecha] a las [hora]', 'Refuerzo positivo'],
            ['Sala espera', 'Respira tranquilo, ya casi comienza', 'Reducir ansiedad'],
            ['Documentos', 'En la versión real elegirías archivo…', 'Transparencia'],
          ],
        ),

        tituloSeccion(5, 'Conclusiones y recomendaciones'),
        subtitulo('5.1 Conclusiones'),
        ...lista([
          'El prototipo es evaluable en UX/UI sin backend si el foco es claridad y redacción.',
          'localStorage permite demostraciones repetibles en clase.',
          'El UX Writing empático reduce fricción en videollamada y formularios.',
        ]),
        subtitulo('5.2 Recomendaciones'),
        tabla(
          ['Prioridad', 'Recomendación'],
          [
            ['Alta', 'Pruebas con 5–8 usuarios reales'],
            ['Alta', 'Modo alto contraste y fuente configurable'],
            ['Media', 'API de citas y WebRTC real'],
            ['Media', 'Recordatorios SMS/WhatsApp'],
            ['Baja', 'Versión para cuidadores'],
          ],
        ),

        parrafo('', { before: 400, after: 120 }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          border: { top: { style: BorderStyle.SINGLE, size: 1, color: COLOR_BORDE, space: 8 } },
          spacing: { before: 200 },
          children: [
            texto('Referencias: Nielsen Norman Group · WCAG 2.2 · Benchmark telemedicina 2025–2026', {
              size: 18,
              color: COLOR_TEXTO_SUAVE,
              italics: true,
            }),
          ],
        }),
        parrafo('Documento elaborado — Parcial UX/UI — Proyecto MedConnect', {
          centrado: true,
          size: 18,
          color: COLOR_TEXTO_SUAVE,
          italics: true,
          after: 0,
        }),
      ],
    },
  ],
})

const buffer = await Packer.toBuffer(doc)
writeFileSync(salida, buffer)
console.log('Informe Word generado:', salida)
