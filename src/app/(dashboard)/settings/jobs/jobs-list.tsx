"use client";

import { useState, useMemo } from "react";
import { type JobPosition } from "./schema";
import { deleteJob } from "./actions";
import JobDialog from "./job-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, BriefcaseBusiness, Pencil, Trash2, Loader2, Search, Link as LinkIcon } from "lucide-react";

interface JobsListProps {
  initialJobs: JobPosition[];
}

export default function JobsList({ initialJobs }: JobsListProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [jobToEdit, setJobToEdit] = useState<JobPosition | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const openNewJob = () => {
    setJobToEdit(null);
    setIsDialogOpen(true);
  };

  const openEditJob = (job: JobPosition) => {
    setJobToEdit(job);
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("¿Estás seguro de eliminar este cargo?")) return;

    setDeletingId(id);
    const result = await deleteJob(id);
    setDeletingId(null);
    if (!result.success) {
      alert(result.message);
    }
  };

  const filteredJobs = useMemo(() => {
    if (!searchQuery) return initialJobs;
    const lowerQuery = searchQuery.toLowerCase();
    return initialJobs.filter((job) => 
      job.title.toLowerCase().includes(lowerQuery)
    );
  }, [initialJobs, searchQuery]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Buscar cargo..." 
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button onClick={openNewJob} className="w-full sm:w-auto">
          <Plus className="h-4 w-4 mr-2" />
          Crear Cargo
        </Button>
      </div>

      <div className="rounded-xl border bg-card text-card-foreground shadow-sm overflow-hidden">
        {initialJobs.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-center">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <BriefcaseBusiness className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-medium">No hay cargos registrados</h3>
            <p className="text-sm text-muted-foreground mt-1 max-w-sm">
              Comienza creando los cargos de tu empresa para asignarlos luego a los empleados.
            </p>
            <Button onClick={openNewJob} variant="outline" className="mt-6">
              <Plus className="h-4 w-4 mr-2" />
              Crear mi primer cargo
            </Button>
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">
            No se encontraron cargos para tu búsqueda.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b">
                <tr>
                  <th className="px-6 py-4 font-medium">Título del Cargo</th>
                  <th className="px-6 py-4 font-medium">Nivel de Riesgo</th>
                  <th className="px-6 py-4 font-medium">Documentación</th>
                  <th className="px-6 py-4 font-medium text-right">Opciones</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredJobs.map((job) => (
                  <tr key={job.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4 font-medium">
                      {job.title}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        job.risk_level >= 4 ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' :
                        job.risk_level === 3 ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                        'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                      }`}>
                        Nivel {job.risk_level}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1 text-xs">
                        {job.functions_manual_url ? (
                          <a href={job.functions_manual_url} target="_blank" rel="noreferrer" className="flex items-center text-primary hover:underline">
                            <LinkIcon className="h-3 w-3 mr-1" /> Manual de Funciones
                          </a>
                        ) : <span className="text-muted-foreground">Sin manual</span>}
                        
                        {job.induction_material_url ? (
                          <a href={job.induction_material_url} target="_blank" rel="noreferrer" className="flex items-center text-primary hover:underline">
                            <LinkIcon className="h-3 w-3 mr-1" /> Material Inducción
                          </a>
                        ) : <span className="text-muted-foreground">Sin material de inducción</span>}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-8 w-8 p-0"
                          onClick={() => openEditJob(job)}
                        >
                          <Pencil className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                          onClick={() => handleDelete(job.id)}
                          disabled={deletingId === job.id}
                        >
                          {deletingId === job.id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Trash2 className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <JobDialog 
        isOpen={isDialogOpen} 
        onClose={() => setIsDialogOpen(false)} 
        jobToEdit={jobToEdit}
      />
    </div>
  );
}
