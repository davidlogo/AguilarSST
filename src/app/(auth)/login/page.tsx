import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import LoginForm from "./login-form";

export const metadata: Metadata = {
  title: "Iniciar sesión — Aguilar SG-SST",
  description: "Accede a la plataforma de gestión SG-SST de tu empresa.",
};

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm space-y-8">
        {/* Logo / Branding */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center">
            <div className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg">
              <ShieldCheck className="size-6" />
            </div>
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Aguilar SG-SST</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Sistema de Gestión de Seguridad y Salud en el Trabajo
            </p>
          </div>
        </div>

        {/* Card */}
        <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 space-y-6">
          <div>
            <h2 className="text-lg font-semibold">Iniciar sesión</h2>
            <p className="text-sm text-muted-foreground">
              Ingresa tus credenciales para continuar
            </p>
          </div>

          <LoginForm />
        </div>

        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Aguilar Consultoría SG-SST. Todos los derechos reservados.
        </p>
      </div>
    </main>
  );
}
