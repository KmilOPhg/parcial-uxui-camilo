<div align="center">

# Informe Técnico

## MedConnect
### Plataforma de Teleconsulta Médica Accesible

<br>

| | |
|:---|:---|
| **Asignatura** | UX/UI |
| **Proyecto** | Prototipo interactivo MedConnect |
| **Fecha** | Mayo 2026 |
| **Tipo de entrega** | Prototipo de interfaz + informe técnico |

</div>

---

## Resumen ejecutivo

MedConnect es un prototipo de interfaz para telemedicina orientado a personas con distintos niveles de alfabetización digital. El trabajo prioriza **claridad del contenido**, **accesibilidad** y **microcopias empáticas** en cuatro flujos críticos: registro, agendamiento, videollamada e historial médico.

> **Alcance del prototipo:** interfaz funcional con persistencia en el navegador (`localStorage`). No incluye backend clínico ni videollamada real (WebRTC).

**Stack técnico:** React · TypeScript · Zustand · React Router · Tailwind CSS · Shadcn UI · Sonner

---

## Índice

1. [Introducción](#1-introducción)
2. [Estado del arte](#2-estado-del-arte)
3. [Proceso de diseño centrado en el usuario](#3-proceso-de-diseño-centrado-en-el-usuario)
4. [Análisis del UX Writing](#4-análisis-del-ux-writing)
5. [Conclusiones y recomendaciones](#5-conclusiones-y-recomendaciones)
6. [Referencias](#referencias)

---

## 1. Introducción

### 1.1 Contexto

La telemedicina crece en Latinoamérica, pero muchas plataformas asumen que el usuario domina términos médicos y navegación digital compleja. MedConnect propone un recorrido guiado, con lenguaje cotidiano y retroalimentación clara en cada paso.

### 1.2 Objetivo del proyecto

Demostrar cómo el diseño de contenido y la accesibilidad reducen errores en tareas sensibles:

| Flujo | Objetivo de UX |
|:------|:---------------|
| Registro | Completar perfil sin abandono |
| Agendar cita | Elegir fecha y hora sin equivocaciones |
| Videollamada | Reducir ansiedad antes de la consulta |
| Historial | Consultar y organizar documentos con claridad |

### 1.3 Implementación técnica (resumen)

El prototipo fue desarrollado con React y TypeScript. El estado global usa **Zustand** con persistencia en `localStorage`, lo que permite demostrar el flujo completo en clase sin servidor. La videollamada es **solo interfaz**: botones y textos simulan la experiencia real.

---

## 2. Estado del arte

### 2.1 Aplicaciones de referencia

| Plataforma | Fortalezas | Debilidades detectadas |
|:-----------|:-------------|:-----------------------|
| **Doctoralia** | Amplia oferta de especialistas, reseñas de pacientes | Terminología médica en filtros; flujo largo en móvil |
| **Teladoc** | Consulta 24/7, aplicación madura | Interfaz densa para usuarios poco familiarizados |
| **Docplanner (Latam)** | Recordatorios por SMS y correo | Mensajes de error poco empáticos en formularios |
| **Citas EPS Colombia** | Integración con aseguradoras | Lenguaje administrativo; poca guía paso a paso |

### 2.2 Hallazgos del benchmark

| # | Hallazgo | Impacto en el usuario |
|:-:|:---------|:----------------------|
| 1 | **Sobrecarga cognitiva** en pantalla inicial | Abandono antes de agendar |
| 2 | **Jerga médica** (triage, CUPS, subespecialidades) | Confusión y errores de selección |
| 3 | **Errores punitivos** (“Campo inválido”) | Frustración; no se sabe cómo corregir |
| 4 | **Videollamada sin guía** previa | Ansiedad al entrar a la sala virtual |

### 2.3 Propuesta diferencial de MedConnect

```text
Inicio  →  Registro  →  Agendar cita  →  Videollamada  →  Historial médico
   │           │              │                │                  │
 Bienvenida  Perfil único   Resumen previo   Consejos         Documentos
 clara       sin jerga      a confirmar      empáticos        organizados
```

---

## 3. Proceso de diseño centrado en el usuario

### 3.1 Usuarios objetivo (personas)

| Persona | Necesidad principal | Cómo responde MedConnect |
|:--------|:--------------------|:-------------------------|
| Adulto mayor | Interfaz simple y legible | Botones grandes, textos claros, onboarding |
| Cuidador familiar | Agendar por otra persona | Formularios con etiquetas descriptivas |
| Usuario rural | Conexión intermitente | Mensajes de reconexión; datos locales |

### 3.2 Flujo del prototipo

Cada pantalla indica el **número de paso** en el encabezado (ej. “Paso 3: elige cuándo quieres hablar con un profesional”).

### 3.3 Decisiones de diseño

| Decisión | Justificación |
|:---------|:--------------|
| Paleta **teal** sobre fondo claro | Asociación con salud y calma; buen contraste en textos principales |
| Botones **≥ 44 px** de alto | Área táctil accesible en móvil |
| **Resumen** antes de confirmar cita | Reduce errores de fecha y hora |
| **Onboarding** de 4 pasos | Menor abandono en primer uso |
| Videollamada **solo UI** | Evalúa microcopias, no infraestructura |
| **Persistencia local** | Demostración repetible sin backend |

### 3.4 Accesibilidad aplicada

- Enlace *“Saltar al contenido principal”* para lectores de pantalla.
- `aria-label` en iconos sin texto visible.
- Mensajes de error con `role="alert"`.
- Lenguaje claro: se evitan siglas sin explicar.
- Estados de **foco visible** en todos los controles interactivos.

---

## 4. Análisis del UX Writing

### 4.1 Principios adoptados

| Principio | Aplicación en MedConnect |
|:----------|:-------------------------|
| **Empatía** | Los errores explican qué falta y por qué importa |
| **Acción clara** | Botones con verbos: “Guardar mi perfil”, “Entrar a la consulta” |
| **Sin jerga** | “Consulta en línea” en lugar de “sesión WebRTC” |
| **Anticipación** | Consejos en videollamada antes de iniciar |

### 4.2 Ejemplos de microcopias

| Contexto | Texto en la interfaz | Intención |
|:---------|:---------------------|:----------|
| Error de correo | *“Revisa tu correo electrónico. Debe incluir el símbolo @.”* | Indicar solución concreta |
| Confirmación de cita | *“¡Tu cita quedó agendada! Te esperamos el [fecha] a las [hora].”* | Refuerzo positivo + recordatorio |
| Sala de espera | *“Tu profesional se conectará en breve. Respira tranquilo, ya casi comienza.”* | Reducir ansiedad |
| Carga de documentos | *“En la versión real, aquí elegirías un archivo…”* | Transparencia en prototipo |

### 4.3 Onboarding

Tutorial inicial en **cuatro pantallas**: bienvenida → perfil → agendamiento → consulta en línea. El usuario puede **omitirlo**, respetando la autonomía de quien ya conoce apps similares.

### 4.4 Formularios

- Etiquetas en forma de pregunta: *“¿Qué tipo de consulta necesitas?”*
- Placeholders con ejemplos reales (no genéricos).
- Texto de ayuda bajo campos complejos (motivo de la consulta).

---

## 5. Conclusiones y recomendaciones

### 5.1 Conclusiones

1. Un prototipo de telemedicina puede evaluarse en UX/UI **sin backend** si el foco está en claridad, flujo y redacción.
2. La persistencia en `localStorage` permite recorridos repetibles durante la presentación oral.
3. El UX Writing empático reduce fricción en formularios y en la pantalla de videollamada — la más estresante para usuarios con baja alfabetización digital.

### 5.2 Recomendaciones futuras

| Prioridad | Recomendación |
|:----------|:--------------|
| Alta | Pruebas con 5–8 usuarios reales (tareas cronometradas) |
| Alta | Modo alto contraste y tamaño de fuente configurable |
| Media | Integración con API de citas y WebRTC |
| Media | Recordatorios por SMS/WhatsApp con lenguaje simple |
| Baja | Versión para cuidadores con perfiles dependientes |

---

## Referencias

1. Nielsen Norman Group — *Plain Language in UX*
2. W3C — *Web Content Accessibility Guidelines (WCAG) 2.2*
3. Análisis comparativo de interfaces: Doctoralia, Teladoc, Docplanner (2025–2026)

---

<div align="center">

*Documento elaborado como parte del parcial de UX/UI — Proyecto MedConnect.*

</div>
