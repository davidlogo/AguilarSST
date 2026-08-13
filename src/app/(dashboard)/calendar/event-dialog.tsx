"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  calendarEventSchema,
  type CalendarEventFormValues,
  type CalendarEvent,
  eventTypes,
  eventTypeLabels,
  recurrenceOptions,
  recurrenceLabels,
} from "./schema";
import ConfirmSaveDialog from "./confirm-save-dialog";
import ResponsibleAutocomplete from "./responsible-autocomplete";
import EmployeeMultiAutocomplete from "./employee-multi-autocomplete";
import TagMultiAutocomplete from "./tag-multi-autocomplete";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, X, Calendar as CalendarIcon, Clock, Users, Tag as TagIcon } from "lucide-react";

interface EventDialogProps {
  isOpen: boolean;
  onClose: () => void;
  eventToEdit?: CalendarEvent | null;
  selectedDate?: string;
  onSave: (data: CalendarEventFormValues, shouldNotify: boolean) => Promise<{ success?: boolean; message?: string }>;
  catalogs: {
    employees: { id: string; first_name: string; last_name: string; email?: string }[];
    tags: { id: string; name: string; color?: string }[];
    users: { id: string; email: string }[];
  };
}

export default function EventDialog({
  isOpen,
  onClose,
  eventToEdit,
  selectedDate,
  onSave,
  catalogs,
}: EventDialogProps) {
  const [isPending, setIsPending] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pendingFormData, setPendingFormData] = useState<CalendarEventFormValues | null>(null);

  const todayStr = new Date().toISOString().split("T")[0];

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CalendarEventFormValues>({
    resolver: zodResolver(calendarEventSchema),
    defaultValues: {
      id: "",
      title: "",
      description: "",
      event_type: "training",
      responsible_id: "",
      start_date: selectedDate || todayStr,
      start_time: "08:00",
      end_date: selectedDate || todayStr,
      end_time: "09:00",
      is_all_day: false,
      location: "",
      recurrence: "none",
      employee_ids: [],
      tag_ids: [],
    },
  });

  useEffect(() => {
    if (eventToEdit) {
      const startDateTime = new Date(eventToEdit.start_date);
      const endDateTime = new Date(eventToEdit.end_date);

      const sDate = startDateTime.toISOString().split("T")[0];
      const sTime = startDateTime.toTimeString().substring(0, 5);
      const eDate = endDateTime.toISOString().split("T")[0];
      const eTime = endDateTime.toTimeString().substring(0, 5);

      reset({
        id: eventToEdit.id,
        title: eventToEdit.title,
        description: eventToEdit.description || "",
        event_type: eventToEdit.event_type || "training",
        responsible_id: eventToEdit.responsible_id || "",
        start_date: sDate,
        start_time: sTime,
        end_date: eDate,
        end_time: eTime,
        is_all_day: eventToEdit.is_all_day || false,
        location: eventToEdit.location || "",
        recurrence: eventToEdit.recurrence || "none",
        employee_ids: eventToEdit.calendar_event_employees?.map((e) => e.employee_id) || [],
        tag_ids: eventToEdit.calendar_event_tags?.map((t) => t.tag_id) || [],
      });
    } else {
      reset({
        id: "",
        title: "",
        description: "",
        event_type: "training",
        responsible_id: "",
        start_date: selectedDate || todayStr,
        start_time: "08:00",
        end_date: selectedDate || todayStr,
        end_time: "09:00",
        is_all_day: false,
        location: "",
        recurrence: "none",
        employee_ids: [],
        tag_ids: [],
      });
    }
  }, [eventToEdit, selectedDate, reset, todayStr]);

  if (!isOpen) return null;

  const onPreSubmit = (data: CalendarEventFormValues) => {
    setPendingFormData(data);
    setShowConfirmModal(true);
  };

  const handleFinalConfirm = async (shouldNotify: boolean) => {
    if (!pendingFormData) return;
    setIsPending(true);

    try {
      const result = await onSave(pendingFormData, shouldNotify);
      setIsPending(false);

      if (result && result.success) {
        setShowConfirmModal(false);
        onClose();
        reset();
      } else {
        alert(result?.message || "Error al guardar la actividad en la base de datos.");
      }
    } catch (err: any) {
      console.error("Error al guardar actividad:", err);
      alert("Error al guardar la actividad: " + (err?.message || ""));
      setIsPending(false);
    }
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 sm:p-6">
        <div className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-xl border bg-card text-card-foreground shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">

          {/* Header */}
          <div className="flex items-center justify-between border-b px-6 py-4 bg-muted/20">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <CalendarIcon className="h-5 w-5 text-primary" />
              <span>{eventToEdit ? "Editar Actividad" : "Crear Actividad"}</span>
            </h2>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onPreSubmit)} className="flex flex-col flex-1 overflow-hidden">
            <div className="p-6 overflow-y-auto flex-1 space-y-4">

              {/* Título */}
              <div className="space-y-2">
                <Label htmlFor="title">Nombre de la actividad <span className="text-destructive">*</span></Label>
                <Input id="title" placeholder="Ej: Capacitación Uso de EPP" {...register("title")} />
                {errors.title && <p className="text-xs text-destructive">{errors.title.message}</p>}
              </div>

              {/* Grid Tipo y Responsable Autocompletable */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="event_type">Tipo de actividad <span className="text-destructive">*</span></Label>
                  <select
                    id="event_type"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    {...register("event_type")}
                  >
                    {eventTypes.map((type) => (
                      <option key={type} value={type}>
                        {eventTypeLabels[type]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label>Responsable</Label>
                  <ResponsibleAutocomplete
                    employees={catalogs.employees}
                    value={watch("responsible_id")}
                    onChange={(id) => setValue("responsible_id", id, { shouldValidate: true })}
                    error={errors.responsible_id?.message}
                  />
                </div>
              </div>

              {/* Fechas y Horas */}
              <div className="rounded-lg border p-4 bg-muted/20 space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-xs font-semibold tracking-wider text-muted-foreground flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-primary" /> Programación
                  </Label>
                  <label className="flex items-center gap-2 text-xs cursor-pointer font-medium">
                    <input type="checkbox" {...register("is_all_day")} className="rounded text-primary focus:ring-primary" />
                    <span>Todo el día</span>
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label htmlFor="start_date" className="text-xs">Fecha de Inicio <span className="text-destructive">*</span></Label>
                    <Input type="date" id="start_date" {...register("start_date")} />
                    {errors.start_date && <p className="text-xs text-destructive">{errors.start_date.message}</p>}
                  </div>

                  {!watch("is_all_day") && (
                    <div className="space-y-1">
                      <Label htmlFor="start_time" className="text-xs">Hora de Inicio</Label>
                      <Input type="time" id="start_time" {...register("start_time")} />
                    </div>
                  )}

                  <div className="space-y-1">
                    <Label htmlFor="end_date" className="text-xs">Fecha de terminación <span className="text-destructive">*</span></Label>
                    <Input type="date" id="end_date" {...register("end_date")} />
                    {errors.end_date && <p className="text-xs text-destructive">{errors.end_date.message}</p>}
                  </div>

                  {!watch("is_all_day") && (
                    <div className="space-y-1">
                      <Label htmlFor="end_time" className="text-xs">Hora de terminación</Label>
                      <Input type="time" id="end_time" {...register("end_time")} />
                    </div>
                  )}
                </div>
              </div>

              {/* Frecuencia y Ubicación */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="recurrence">Frecuencia</Label>
                  <select
                    id="recurrence"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    {...register("recurrence")}
                  >
                    {recurrenceOptions.map((rec) => (
                      <option key={rec} value={rec}>
                        {recurrenceLabels[rec]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Ubicación / Enlace</Label>
                  <Input id="location" placeholder="Ej: Auditorio Principal o Google Meet" {...register("location")} />
                </div>
              </div>

              {/* Descripción */}
              <div className="space-y-2">
                <Label htmlFor="description">Descripción u Objetivos</Label>
                <textarea
                  id="description"
                  rows={2}
                  className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  placeholder="Detalles sobre el contenido o requerimientos de la actividad..."
                  {...register("description")}
                />
              </div>

              {/* Asignación por Etiquetas Autocompletable */}
              <div className="space-y-2">
                <Label className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-muted-foreground">
                  <TagIcon className="h-3.5 w-3.5 text-indigo-500" />
                  <span>Asignar por etiquetas (Ej: RRHH, Operaciones)</span>
                </Label>
                <TagMultiAutocomplete
                  tags={catalogs.tags}
                  selectedIds={watch("tag_ids") || []}
                  onChange={(ids) => setValue("tag_ids", ids, { shouldValidate: true })}
                />
              </div>

              {/* Asignación Directa de Empleados Autocompletable */}
              <div className="space-y-2">
                <Label className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-muted-foreground">
                  <Users className="h-3.5 w-3.5 text-blue-500" />
                  <span>Asignar empleados específicos</span>
                </Label>
                <EmployeeMultiAutocomplete
                  employees={catalogs.employees}
                  selectedIds={watch("employee_ids") || []}
                  onChange={(ids) => setValue("employee_ids", ids, { shouldValidate: true })}
                />
              </div>

            </div>

            {/* Footer */}
            <div className="flex justify-between items-center px-6 py-4 border-t bg-muted/20">
              <div className="text-xs text-muted-foreground">
                <span className="text-destructive">*</span> Campos obligatorios.
              </div>
              <div className="flex gap-3">
                <Button type="button" variant="outline" onClick={onClose} disabled={isPending}>
                  Cancelar
                </Button>
                <Button type="submit" disabled={isPending} className="bg-primary hover:bg-primary/90">
                  {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Guardar Actividad...
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Modal de confirmación con toggle "Notificar" */}
      <ConfirmSaveDialog
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        eventData={pendingFormData}
        onConfirm={handleFinalConfirm}
        isPending={isPending}
        employees={catalogs.employees}
        tags={catalogs.tags}
      />
    </>
  );
}
