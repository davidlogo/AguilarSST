"use client";

import { useState, useEffect, useTransition } from "react";
import { type CalendarEvent, eventTypeLabels, eventStatusLabels } from "./schema";
import { updateEventExecution, deleteCalendarEvent } from "./actions";
import { Button } from "@/components/ui/button";
import {
  X,
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Trash2,
  Loader2,
  Users,
  Tag as TagIcon,
  Check,
  Pencil,
} from "lucide-react";

interface EventDetailDialogProps {
  isOpen: boolean;
  onClose: () => void;
  event: CalendarEvent | null;
  onEdit: (event: CalendarEvent) => void;
  catalogs: {
    employees: { id: string; first_name: string; last_name: string; email?: string }[];
    tags: { id: string; name: string; color?: string }[];
  };
}

export default function EventDetailDialog({
  isOpen,
  onClose,
  event,
  onEdit,
  catalogs,
}: EventDetailDialogProps) {
  const [isPending, startTransition] = useTransition();
  const [attendance, setAttendance] = useState<Record<string, boolean>>({});
  const [attendanceNotes, setAttendanceNotes] = useState<Record<string, string>>({});

  useEffect(() => {
    if (event && event.calendar_event_attendance) {
      const initialAtt: Record<string, boolean> = {};
      const initialNotes: Record<string, string> = {};
      event.calendar_event_attendance.forEach((att) => {
        initialAtt[att.employee_id] = att.attended;
        if (att.notes) initialNotes[att.employee_id] = att.notes;
      });
      setAttendance(initialAtt);
      setAttendanceNotes(initialNotes);
    } else {
      setAttendance({});
      setAttendanceNotes({});
    }
  }, [event]);

  if (!isOpen || !event) return null;

  const handleStatusChange = (newStatus: "scheduled" | "completed" | "cancelled" | "overdue") => {
    startTransition(async () => {
      const attendanceList = Object.entries(attendance).map(([employee_id, attended]) => ({
        employee_id,
        attended,
        notes: attendanceNotes[employee_id] || "",
      }));

      await updateEventExecution(event.id, newStatus, attendanceList);
      onClose();
    });
  };

  const handleDelete = () => {
    if (!window.confirm("¿Estás seguro de eliminar esta actividad?")) return;
    startTransition(async () => {
      await deleteCalendarEvent(event.id);
      onClose();
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30"><CheckCircle2 className="h-3.5 w-3.5" /> Realizada</span>;
      case "cancelled":
        return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-500/15 text-gray-600 dark:text-gray-400 border border-gray-500/30"><XCircle className="h-3.5 w-3.5" /> Cancelada</span>;
      case "overdue":
        return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-destructive/15 text-destructive border border-destructive/30"><AlertTriangle className="h-3.5 w-3.5" /> Vencida</span>;
      default:
        return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30"><CalendarIcon className="h-3.5 w-3.5" /> Programada</span>;
    }
  };

  const startDateObj = new Date(event.start_date);
  const endDateObj = new Date(event.end_date);

  const dateFormatted = startDateObj.toLocaleDateString("es-CO", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const timeFormatted = event.is_all_day
    ? "Todo el día"
    : `${startDateObj.toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" })} - ${endDateObj.toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" })}`;

  const directEmployees = event.calendar_event_employees || [];
  const assignedTags = event.calendar_event_tags || [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 sm:p-6">
      <div className="w-full max-w-xl max-h-[90vh] flex flex-col rounded-xl border bg-card text-card-foreground shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">

        {/* Header */}
        <div className="flex items-center justify-between border-b px-6 py-4 bg-muted/20">
          <div className="flex items-center gap-3">
            {getStatusBadge(event.status)}
            <span className="text-xs text-muted-foreground uppercase font-medium">
              {eventTypeLabels[event.event_type]}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="h-8 gap-1.5 text-xs"
              onClick={() => {
                onClose();
                onEdit(event);
              }}
            >
              <Pencil className="h-3.5 w-3.5" /> Editar
            </Button>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5 text-sm">

          <div>
            <h2 className="text-xl font-bold tracking-tight">{event.title}</h2>
            {event.description && (
              <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{event.description}</p>
            )}
          </div>

          {/* Details Card */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-lg border bg-muted/20 p-4 text-xs">
            <div className="flex items-center gap-2 text-foreground">
              <CalendarIcon className="h-4 w-4 text-primary shrink-0" />
              <span className="capitalize">{dateFormatted}</span>
            </div>
            <div className="flex items-center gap-2 text-foreground">
              <Clock className="h-4 w-4 text-primary shrink-0" />
              <span>{timeFormatted}</span>
            </div>
            {event.location && (
              <div className="flex items-center gap-2 text-foreground sm:col-span-2">
                <MapPin className="h-4 w-4 text-primary shrink-0" />
                <span>{event.location}</span>
              </div>
            )}
          </div>

          {/* Audiencia */}
          <div className="space-y-3 pt-1">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Audiencia / Convocados
            </h4>

            {assignedTags.length > 0 && (
              <div className="space-y-1">
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <TagIcon className="h-3.5 w-3.5 text-indigo-500" /> Etiquetas vinculadas:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {assignedTags.map((at) => (
                    <span
                      key={at.tag_id}
                      className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium text-white shadow-sm"
                      style={{ backgroundColor: at.tags?.color || "#6366f1" }}
                    >
                      {at.tags?.name || "Etiqueta"}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Asistencia */}
            {directEmployees.length > 0 ? (
              <div className="space-y-2">
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Users className="h-3.5 w-3.5 text-blue-500" /> Registro de Asistencia:
                </span>
                <div className="rounded-md border divide-y max-h-48 overflow-y-auto">
                  {directEmployees.map((cee) => {
                    const emp = cee.employees;
                    if (!emp) return null;
                    const isAttended = !!attendance[emp.id];

                    return (
                      <div key={emp.id} className="flex items-center justify-between p-2 hover:bg-muted/30">
                        <span className="font-medium text-xs">{emp.first_name} {emp.last_name}</span>
                        <button
                          type="button"
                          onClick={() => setAttendance((prev) => ({ ...prev, [emp.id]: !prev[emp.id] }))}
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium transition-colors ${isAttended
                              ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40"
                              : "bg-muted text-muted-foreground hover:bg-accent"
                            }`}
                        >
                          {isAttended ? (
                            <>
                              <Check className="h-3 w-3" /> Asistió
                            </>
                          ) : (
                            "Sin marcar"
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <p className="text-xs text-muted-foreground italic">
                Convocatoria general
              </p>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 px-6 py-4 border-t bg-muted/20">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleDelete}
            disabled={isPending}
            className="text-destructive hover:text-destructive hover:bg-destructive/10 text-xs w-full sm:w-auto"
          >
            <Trash2 className="h-4 w-4 mr-1.5" />
            Eliminar Actividad
          </Button>

          <div className="flex flex-wrap gap-2 w-full sm:w-auto justify-end">
            {event.status !== "completed" && (
              <Button
                type="button"
                size="sm"
                onClick={() => handleStatusChange("completed")}
                disabled={isPending}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs"
              >
                {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4 mr-1.5" />}
                Marcar como Realizada
              </Button>
            )}

            {event.status !== "cancelled" && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleStatusChange("cancelled")}
                disabled={isPending}
                className="text-xs"
              >
                <XCircle className="h-4 w-4 mr-1.5" />
                Marcar Cancelada
              </Button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
