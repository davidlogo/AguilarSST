import { ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Dashboard — Aguilar SG-SST",
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Resumen general del Sistema de Gestión de Seguridad y Salud en el Trabajo.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Placeholder cards for metrics */}
        <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium">Empleados Activos</h3>
          </div>
          <div className="text-2xl font-bold">0</div>
        </div>
        
        <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium">Actividades Pendientes</h3>
          </div>
          <div className="text-2xl font-bold">0</div>
        </div>
        
        <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium">Hallazgos Abiertos</h3>
          </div>
          <div className="text-2xl font-bold">0</div>
        </div>
        
        <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium">Inspecciones del Mes</h3>
          </div>
          <div className="text-2xl font-bold">0</div>
        </div>
      </div>

      <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-12 text-center flex flex-col items-center justify-center space-y-3">
         <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <ShieldCheck className="size-6" />
         </div>
         <h3 className="text-lg font-semibold">¡Bienvenido a Aguilar SG-SST!</h3>
         <p className="text-sm text-muted-foreground max-w-sm mx-auto">
            Selecciona un módulo en el menú lateral para comenzar a gestionar el sistema de tu empresa.
         </p>
      </div>
    </div>
  );
}
