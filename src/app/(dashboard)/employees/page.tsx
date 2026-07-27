import { getEmployees, getCatalogs } from "./actions";
import { getTags } from "../settings/tags/actions";
import EmployeesList from "./employees-list";
import { Users } from "lucide-react";

export const metadata = {
  title: "Empleados — Aguilar SG-SST",
};

export default async function EmployeesPage() {
  const { data: employees, error } = await getEmployees();
  const catalogs = await getCatalogs();
  const { data: tags } = await getTags();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <Users className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-medium">Gestión de Empleados</h3>
          <p className="text-sm text-muted-foreground">
            Administra el expediente laboral y perfil sociodemográfico de los trabajadores.
          </p>
        </div>
      </div>

      {error ? (
        <div className="rounded-xl border border-destructive/20 bg-destructive/10 p-6 text-destructive">
          Error al cargar los empleados: {error}
        </div>
      ) : (
        <div className="w-full">
          <EmployeesList 
            initialEmployees={employees || []} 
            catalogs={catalogs}
            tags={tags || []}
          />
        </div>
      )}
    </div>
  );
}
