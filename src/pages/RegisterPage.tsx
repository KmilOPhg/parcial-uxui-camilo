import { RegistrationForm } from '@/components/registration/RegistrationForm'

export function RegisterPage() {
  return (
    <div className="mx-auto max-w-xl space-y-4">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Crear tu perfil</h1>
        <p className="mt-1 text-slate-600">
          Paso 2 del recorrido: cuéntanos quién eres para personalizar tu experiencia.
        </p>
      </header>
      <RegistrationForm />
    </div>
  )
}
