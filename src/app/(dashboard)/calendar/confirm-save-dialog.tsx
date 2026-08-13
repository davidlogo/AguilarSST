"use client";

import { useState, useEffect } from "react";
import { type CalendarEventFormValues, eventTypeLabels } from "./schema";
import { previewNotificationRecipients } from "./actions";
import { Button } from "@/components/ui/button";
import { Loader2, Mail, BellRing, X, Calendar, Clock, MapPin, Users, Tag as TagIcon } from "lucide-react";

interface ConfirmSaveDialogProps {
  isOpen: boolean;
  onClose: () => void;
  eventData: CalendarEventFormValues | null;
  onConfirm: (shouldNotify: boolean) => void;
  isPending: boolean;
  employees: { id: string; first_name: string; last_name: string }[];
  tags: { id: string; name: string }[];
}

export default function ConfirmSaveDialog({
  isOpen,
  onClose,
  eventData,
  onConfirm,
  isPending,
  employees,
  tags,
}: ConfirmSaveDialogProps) {
  const [shouldNotify, setShouldNotify] = useState<boolean>(true);
  const [recipientsCount, setRecipientsCount] = useState<number | null>(null);
  const [isLoadingCount, setIsLoadingCount] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen && eventData) {
      setIsLoadingCount(true);
      previewNotificationRecipients(eventData.employee_ids || [], eventData.tag_ids || [])
        .then((res) => {
          setRecipientsCount(res.count);
        })
        .catch(() => setRecipientsCount(0))
        .finally(() => setIsLoadingCount(false));
    }
  }, [isOpen, eventData]);

  if (!isOpen || !eventData) return null;

  const directCount = eventData.employee_ids?.length || 0;
  const tagCount = eventData.tag_ids?.length || 0;

  const assignedTagNames = tags
    .filter((t) => eventData.tag_ids?.includes(t.id))
    .map((t) => t.name);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 sm:p-6">
      <div className="w-full max-w-md flex flex-col rounded-xl border bg-card text-card-foreground shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b px-6 py-4 bg-muted/20">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-primary/10 text-primary">
              <BellRing className="h-5 w-5" />
            </div>
            <h3 className="text-base font-semibold">Confirmar Guardado de Actividad</h3>
          </div>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full" onClick={onClose} disabled={isPending}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 text-sm">
          
          {/* Summary Card */}
          <div className="rounded-lg border bg-muted/30 p-3.5 space-y-2">
            <h4 className="font-semibold text-foreground text-sm flex items-center gap-1.5">
              <span>{eventData.title}</span>
            </h4>
            
            <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground pt-1">
              <div className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-primary" />
                <span>{eventData.start_date}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-primary" />
                <span>{eventData.is_all_day ? "Todo el día" : `${eventData.start_time || "08:00"} - ${eventData.end_time || "09:00"}`}</span>
              </div>
              {eventData.location && (
                <div className="flex items-center gap-1.5 col-span-2">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  <span>{eventData.location}</span>
                </div>
              )}
            </div>

            {/* Audience detail */}
            <div className="pt-2 border-t text-xs space-y-1">
              {directCount > 0 && (
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Users className="h-3.5 w-3.5 text-blue-500" />
                  <span>{directCount} empleado(s) asignado(s) directamente</span>
                </div>
              )}
              {tagCount > 0 && (
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <TagIcon className="h-3.5 w-3.5 text-indigo-500" />
                  <span>Etiquetas vinculadas: {assignedTagNames.join(", ")}</span>
                </div>
              )}
            </div>
          </div>

          {/* Toggle Notificación */}
          <div className="rounded-lg border p-4 bg-background space-y-3">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={shouldNotify}
                onChange={(e) => setShouldNotify(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
              />
              <div className="space-y-0.5">
                <span className="font-semibold text-sm flex items-center gap-1.5">
                  <Mail className="h-4 w-4 text-primary" />
                  Notificar a los involucrados por correo electrónico
                </span>
                <p className="text-xs text-muted-foreground">
                  Se enviará un aviso de convocatoria a todos los empleados asignados directamente y a quienes posean las etiquetas vinculadas.
                </p>
              </div>
            </label>

            {shouldNotify && (
              <div className="pl-7 pt-1 text-xs text-primary font-medium">
                {isLoadingCount ? (
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <Loader2 className="h-3 w-3 animate-spin" /> Calculando destinatarios...
                  </span>
                ) : (
                  <span>
                    ✓ Se notificarán aproximadamente <strong>{recipientsCount ?? 0} destinatario(s) único(s)</strong>.
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t bg-muted/20">
          <Button type="button" variant="outline" onClick={onClose} disabled={isPending}>
            Cancelar
          </Button>
          <Button
            type="button"
            onClick={() => onConfirm(shouldNotify)}
            disabled={isPending}
            className="bg-primary hover:bg-primary/90"
          >
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {shouldNotify ? "Guardar y Notificar" : "Guardar sin Notificar"}
          </Button>
        </div>

      </div>
    </div>
  );
}
