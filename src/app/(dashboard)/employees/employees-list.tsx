"use client";

import { useState, useMemo } from "react";
import { type Employee } from "./schema";
import { deleteEmployee } from "./actions";
import { type Tag } from "../settings/tags/schema";
import EmployeeDialog from "./employee-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Users as UsersIcon, Pencil, Trash2, Loader2, Search } from "lucide-react";

interface EmployeesListProps {
  initialEmployees: Employee[];
  catalogs: {
    eps: { id: string; name: string }[];
    arl: { id: string; name: string }[];
    afp: { id: string; name: string }[];
    ccf: { id: string; name: string }[];
    jobs: { id: string; title: string }[];
  };
  tags: Tag[];
}

export default function EmployeesList({ initialEmployees, catalogs, tags }: EmployeesListProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [employeeToEdit, setEmployeeToEdit] = useState<Employee | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const openNewEmployee = () => {
    setEmployeeToEdit(null);
    setIsDialogOpen(true);
  };

  const openEditEmployee = (employee: Employee) => {
    setEmployeeToEdit(employee);
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("¿Estás seguro de eliminar este empleado?")) return;

    setDeletingId(id);
    await deleteEmployee(id);
    setDeletingId(null);
  };

  const filteredEmployees = useMemo(() => {
    if (!searchQuery) return initialEmployees;
    const lowerQuery = searchQuery.toLowerCase();
    return initialEmployees.filter((emp) => {
      const fullName = `${emp.first_name} ${emp.last_name}`.toLowerCase();
      const document = emp.document_number.toLowerCase();
      const empTags = emp.employee_tags?.map(t => {
        const tagDetails = tags.find(globalTag => globalTag.id === t.tag_id);
        return tagDetails?.name.toLowerCase() || "";
      }).join(" ") || "";
      
      return fullName.includes(lowerQuery) || document.includes(lowerQuery) || empTags.includes(lowerQuery);
    });
  }, [initialEmployees, searchQuery]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por nombre o documento..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button onClick={openNewEmployee} className="w-full sm:w-auto">
          <Plus className="h-4 w-4 mr-2" />
          Registrar Empleado
        </Button>
      </div>

      <div className="rounded-xl border bg-card text-card-foreground shadow-sm overflow-hidden">
        {initialEmployees.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-center">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <UsersIcon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-medium">No hay empleados registrados</h3>
            <p className="text-sm text-muted-foreground mt-1 max-w-sm">
              Comienza registrando tu primer empleado para estructurar el expediente laboral.
            </p>
            <Button onClick={openNewEmployee} variant="outline" className="mt-6">
              <Plus className="h-4 w-4 mr-2" />
              Registrar mi primer empleado
            </Button>
          </div>
        ) : filteredEmployees.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">
            No se encontraron resultados para la búsqueda.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b">
                <tr>
                  <th className="px-6 py-4 font-medium">Nombre completo</th>
                  <th className="px-6 py-4 font-medium">Documento</th>
                  <th className="px-6 py-4 font-medium">Cargo</th>
                  <th className="px-6 py-4 font-medium">Etiquetas</th>
                  <th className="px-6 py-4 font-medium">Estado</th>
                  <th className="px-6 py-4 font-medium text-right">Opciones</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredEmployees.map((emp) => (
                  <tr key={emp.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-medium">{emp.first_name} {emp.last_name}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-muted-foreground">{emp.document_type}</span> {emp.document_number}
                    </td>
                    <td className="px-6 py-4">
                      {emp.job_positions?.title || <span className="text-muted-foreground italic">Sin cargo</span>}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {emp.employee_tags?.map(et => {
                          const tag = et.tags;
                          if (!tag) return null;
                          return (
                            <span
                              key={tag.id}
                              className="inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-medium text-white shadow-sm"
                              style={{ backgroundColor: tag.color || '#3b82f6' }}
                              title={tag.name}
                            >
                              {tag.name}
                            </span>
                          );
                        })}
                        {(!emp.employee_tags || emp.employee_tags.length === 0) && (
                          <span className="text-xs text-muted-foreground">-</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${emp.status === 'active' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
                        }`}>
                        {emp.status === 'active' ? 'Activo' : 'Retirado'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0"
                          onClick={() => openEditEmployee(emp)}
                        >
                          <Pencil className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                          onClick={() => handleDelete(emp.id)}
                          disabled={deletingId === emp.id}
                        >
                          {deletingId === emp.id ? (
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

      <EmployeeDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        employeeToEdit={employeeToEdit}
        catalogs={catalogs}
        tags={tags}
      />
    </div>
  );
}
