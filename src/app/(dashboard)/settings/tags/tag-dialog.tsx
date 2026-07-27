"use client";

import { useState, useTransition, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { tagSchema, type TagFormValues, type Tag } from "./schema";
import { saveTag } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, X } from "lucide-react";

interface TagDialogProps {
  isOpen: boolean;
  onClose: () => void;
  tagToEdit?: Tag | null;
}

export default function TagDialog({ isOpen, onClose, tagToEdit }: TagDialogProps) {
  const [isPending, startTransition] = useTransition();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<TagFormValues>({
    resolver: zodResolver(tagSchema),
    defaultValues: {
      id: "",
      name: "",
      color: "#3b82f6",
    },
  });

  // Actualizar el formulario si cambia el tag a editar
  useEffect(() => {
    if (tagToEdit) {
      reset({
        id: tagToEdit.id,
        name: tagToEdit.name,
        color: tagToEdit.color || "#f8eaeaff",
      });
    } else {
      reset({
        id: "",
        name: "",
        color: "#f8eaeaff",
      });
    }
  }, [tagToEdit, reset]);

  if (!isOpen) return null;

  const onSubmit = (data: TagFormValues) => {
    setServerError(null);
    startTransition(async () => {
      const formData = new FormData();
      if (data.id) formData.append("id", data.id);
      formData.append("name", data.name);
      formData.append("color", data.color || "#3b82f6");

      const result = await saveTag(undefined, formData);

      if (result.success) {
        onClose();
        reset();
      } else {
        setServerError(result.message || "Error al guardar");
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-xl border bg-card text-card-foreground shadow-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <h2 className="text-lg font-semibold">
            {tagToEdit ? "Editar Etiqueta" : "Nueva Etiqueta"}
          </h2>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre de la etiqueta</Label>
              <Input
                id="name"
                placeholder="Ej: Riesgo Alto, Brigadista, Capacitado"
                {...register("name")}
                autoFocus
              />
              {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="color">Color</Label>
              <div className="flex gap-3">
                <input
                  type="color"
                  id="color-picker"
                  className="h-10 w-12 rounded border bg-background cursor-pointer"
                  value={watch("color")}
                  onChange={(e) => setValue("color", e.target.value)}
                />
                <Input
                  type="text"
                  id="color"
                  className="flex-1 uppercase"
                  placeholder="#3b82f6"
                  {...register("color")}
                />
              </div>
              {errors.color && <p className="text-sm text-destructive">{errors.color.message}</p>}
              <p className="text-xs text-muted-foreground">
                El color ayudará a identificar visualmente la etiqueta.
              </p>
            </div>
          </div>

          {serverError && (
            <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive border border-destructive/20">
              {serverError}
            </div>
          )}

          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button type="button" variant="outline" onClick={onClose} disabled={isPending}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {tagToEdit ? "Guardar cambios" : "Crear etiqueta"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
