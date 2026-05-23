# MedConnect — Parcial UX/UI

Prototipo interactivo de teleconsulta médica accesible.

## Stack

- React + TypeScript + Vite
- Zustand (persistencia en `localStorage`)
- React Router DOM
- Tailwind CSS v4
- Componentes UI estilo Shadcn + Sonner

## Flujo

1. **Inicio** — Presentación y accesos rápidos
2. **Registro** — Perfil del paciente
3. **Agendar cita** — Especialidad, fecha y motivo
4. **Videollamada** — Interfaz simulada (sin WebRTC)
5. **Historial médico** — Consultas y documentos

## Comandos

```bash
npm install
npm run dev
npm run build
node scripts/generar-informe-word.mjs
```

## Informe técnico

- `informe-tecnico.md` — Versión Markdown
- `informe-tecnico.docx` — Generar con el script anterior

## Estructura

```
src/
  components/   # UI por dominio (home, registration, appointment, etc.)
  pages/        # Rutas
  store/        # Zustand + persist
  types/        # Tipos TypeScript
  lib/          # Utilidades
```

## Nota

Los datos se guardan solo en el navegador (`medconnect-storage`). Usa **Reiniciar demostración** en Historial para borrar todo.
