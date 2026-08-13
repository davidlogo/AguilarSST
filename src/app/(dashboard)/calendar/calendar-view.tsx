"use client";

import { useState, useMemo } from "react";
import { type CalendarEvent, type CalendarEventFormValues } from "./schema";
import { saveCalendarEvent } from "./actions";
import CalendarToolbar, { type CalendarViewMode } from "./calendar-toolbar";
import MonthView from "./views/month-view";
import WeekView from "./views/week-view";
import YearView from "./views/year-view";
import EventDialog from "./event-dialog";
import EventDetailDialog from "./event-detail-dialog";

interface CalendarViewProps {
  initialEvents: CalendarEvent[];
  catalogs: {
    employees: { id: string; first_name: string; last_name: string; email?: string }[];
    tags: { id: string; name: string; color?: string }[];
    users: { id: string; email: string }[];
  };
  pendingInductions: { id: string; name: string; hire_date: string }[];
}

export default function CalendarView({
  initialEvents,
  catalogs,
  pendingInductions,
}: CalendarViewProps) {
  const [viewMode, setViewMode] = useState<CalendarViewMode>("month");
  const [currentDate, setCurrentDate] = useState<Date>(new Date());

  // Modales
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [eventToEdit, setEventToEdit] = useState<CalendarEvent | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [selectedDateStr, setSelectedDateStr] = useState<string | undefined>(undefined);

  // Navegación de fecha (Anterior, Siguiente, Hoy)
  const handleNavigate = (direction: "prev" | "next" | "today") => {
    if (direction === "today") {
      setCurrentDate(new Date());
      return;
    }

    const newDate = new Date(currentDate);

    if (viewMode === "year") {
      newDate.setFullYear(currentDate.getFullYear() + (direction === "next" ? 1 : -1));
    } else if (viewMode === "month") {
      newDate.setMonth(currentDate.getMonth() + (direction === "next" ? 1 : -1));
    } else if (viewMode === "week") {
      newDate.setDate(currentDate.getDate() + (direction === "next" ? 7 : -7));
    }

    setCurrentDate(newDate);
  };

  // Acciones de Modales
  const handleOpenNewEvent = (dateStr?: string) => {
    setEventToEdit(null);
    setSelectedDateStr(dateStr);
    setIsFormOpen(true);
  };

  const handleSelectEvent = (event: CalendarEvent) => {
    setSelectedEvent(event);
    setIsDetailOpen(true);
  };

  const handleEditFromDetail = (event: CalendarEvent) => {
    setSelectedEvent(null);
    setIsDetailOpen(false);
    setEventToEdit(event);
    setIsFormOpen(true);
  };

  // Guardar Actividad (con flag de notificación por correo)
  const handleSaveEvent = async (
    data: CalendarEventFormValues,
    shouldNotify: boolean
  ): Promise<{ success?: boolean; message?: string }> => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (key === "employee_ids" && Array.isArray(value)) {
        value.forEach((id) => formData.append("employee_ids", id));
      } else if (key === "tag_ids" && Array.isArray(value)) {
        value.forEach((id) => formData.append("tag_ids", id));
      } else if (value !== undefined && value !== null) {
        formData.append(key, value.toString());
      }
    });

    const result = await saveCalendarEvent(undefined, formData, shouldNotify);
    return result;
  };

  // Resumen estadístico de eventos
  const stats = useMemo(() => {
    let scheduled = 0;
    let completed = 0;
    let cancelled = 0;
    let overdue = 0;

    initialEvents.forEach((evt) => {
      if (evt.status === "completed") completed++;
      else if (evt.status === "cancelled") cancelled++;
      else if (evt.status === "overdue") overdue++;
      else scheduled++;
    });

    return { scheduled, completed, cancelled, overdue };
  }, [initialEvents]);

  return (
    <div className="space-y-6">
      {/* Barra de Herramientas (Views, Nav, Stats) */}
      <CalendarToolbar
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        currentDate={currentDate}
        onNavigate={handleNavigate}
        onNewEvent={() => handleOpenNewEvent()}
        stats={stats}
      />

      {/* Renderizado de Vistas */}
      <div>
        {viewMode === "year" && (
          <YearView
            currentDate={currentDate}
            events={initialEvents}
            onSelectEvent={handleSelectEvent}
            onSelectDate={handleOpenNewEvent}
          />
        )}

        {viewMode === "month" && (
          <MonthView
            currentDate={currentDate}
            events={initialEvents}
            onSelectEvent={handleSelectEvent}
            onSelectDate={handleOpenNewEvent}
          />
        )}

        {viewMode === "week" && (
          <WeekView
            currentDate={currentDate}
            events={initialEvents}
            onSelectEvent={handleSelectEvent}
            onSelectDate={handleOpenNewEvent}
          />
        )}
      </div>

      {/* Modal Formulario (Creación/Edición) */}
      <EventDialog
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        eventToEdit={eventToEdit}
        selectedDate={selectedDateStr}
        onSave={handleSaveEvent}
        catalogs={catalogs}
      />

      {/* Modal Detalle y Registro de Asistencia */}
      <EventDetailDialog
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        event={selectedEvent}
        onEdit={handleEditFromDetail}
        catalogs={catalogs}
      />
    </div>
  );
}
