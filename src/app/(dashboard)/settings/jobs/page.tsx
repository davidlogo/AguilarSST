import { getJobs } from "./actions";
import JobsList from "./jobs-list";

export const metadata = {
  title: "Cargos — Aguilar SG-SST",
};

export default async function JobsPage() {
  const { data: jobs, error } = await getJobs();

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium">Gestión de Cargos</h3>
        <p className="text-sm text-muted-foreground">
          Define los cargos de la empresa, su nivel de riesgo y la documentación asociada.
        </p>
      </div>

      {error ? (
        <div className="rounded-xl border border-destructive/20 bg-destructive/10 p-6 text-destructive">
          Error al cargar los cargos: {error}
        </div>
      ) : (
        <div className="w-full">
          <JobsList initialJobs={jobs || []} />
        </div>
      )}
    </div>
  );
}
