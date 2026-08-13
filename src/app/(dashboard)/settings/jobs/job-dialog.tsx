"use client";

import { useState, useTransition, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { jobSchema, type JobFormValues, type JobPosition } from "./schema";
import { saveJob } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, X } from "lucide-react";

interface JobDialogProps {
  isOpen: boolean;
  onClose: () => void;
  jobToEdit?: JobPosition | null;
}

export default function JobDialog({ isOpen, onClose, jobToEdit }: JobDialogProps) {
  const [isPending, startTransition] = useTransition();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<JobFormValues>({
    resolver: zodResolver(jobSchema),
    defaultValues: {
      id: "",
      title: "",
      description: "",
      risk_level: 1,
      functions_manual_url: "",
      induction_material_url: "",
      status: "active",
    },
  });

  useEffect(() => {
    if (jobToEdit) {
      reset({
        id: jobToEdit.id,
        title: jobToEdit.title,
        description: jobToEdit.description || "",
        risk_level: jobToEdit.risk_level,
        functions_manual_url: jobToEdit.functions_manual_url || "",
        induction_material_url: jobToEdit.induction_material_url || "",
        status: jobToEdit.status as any,
      });
    } else {
      reset();
    }
  }, [jobToEdit, reset]);

  if (!isOpen) return null;

  const onSubmit = (data: JobFormValues) => {
    setServerError(null);
    startTransition(async () => {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value.toString());
        }
      });

      const result = await saveJob(undefined, formData);

      if (result.success) {
        onClose();
        reset();
      } else {
        setServerError(result.message || "Error al guardar");
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 sm:p-6">
      <div className="w-full max-w-lg flex flex-col rounded-xl border bg-card text-card-foreground shadow-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between border-b px-6 py-4 bg-muted/20">
          <h2 className="text-lg font-semibold">
            {jobToEdit ? "Editar Cargo" : "Registrar Cargo"}
          </h2>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col">
          <div className="p-6 space-y-4">

            <div className="space-y-2">
              <Label htmlFor="title">Título del Cargo <span className="text-destructive">*</span></Label>
              <Input id="title" placeholder="Ej: Especialista SST" {...register("title")} />
              {errors.title && <p className="text-xs text-destructive">{errors.title.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Descripción</Label>
              <textarea
                id="description"
                className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="Breve descripción del cargo..."
                {...register("description")}
              />
              {errors.description && <p className="text-xs text-destructive">{errors.description.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="risk_level">Nivel de Riesgo (1 al 5) <span className="text-destructive">*</span></Label>
              <select
                id="risk_level"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                {...register("risk_level", { valueAsNumber: true })}
              >
                <option value="1">Riesgo I (Bajo)</option>
                <option value="2">Riesgo II</option>
                <option value="3">Riesgo III</option>
                <option value="4">Riesgo IV</option>
                <option value="5">Riesgo V (Alto)</option>
              </select>
              {errors.risk_level && <p className="text-xs text-destructive">{errors.risk_level.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="functions_manual_url">URL del Manual de Funciones</Label>
              <Input type="url" id="functions_manual_url" placeholder="https://..." {...register("functions_manual_url")} />
              {errors.functions_manual_url && <p className="text-xs text-destructive">{errors.functions_manual_url.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="induction_material_url">URL del Material de Inducción</Label>
              <Input type="url" id="induction_material_url" placeholder="https://..." {...register("induction_material_url")} />
              {errors.induction_material_url && <p className="text-xs text-destructive">{errors.induction_material_url.message}</p>}
            </div>

            {serverError && (
              <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive border border-destructive/20">
                {serverError}
              </div>
            )}
          </div>

          <div className="flex justify-between items-center px-6 py-4 border-t bg-muted/20">
            <div className="text-xs text-muted-foreground">
              <span className="text-destructive">*</span> Campos obligatorios
            </div>
            <div className="flex gap-3">
              <Button type="button" variant="outline" onClick={onClose} disabled={isPending}>
                Cancelar
              </Button>
              <Button type="submit" disabled={isPending}>
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Guardar
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
