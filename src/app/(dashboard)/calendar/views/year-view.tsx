"use client";

import { useState } from "react";
import { type CalendarEvent, eventTypeLabels } from "../schema";
import { Calendar as CalendarIcon, ChevronRight } from "lucide-react";

interface YearViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  onSelectEvent: (event: CalendarEvent) => void;
  onSelectDate: (dateStr: string) => void;
}

export default function YearView({
  currentDate,
  events,
  onSelectEvent,
  onSelectDate,
}: YearViewProps) {
  const currentYear = currentDate.getFullYear();
  const [selectedDayEvents, setSelectedDayEvents] = useState<{ dateStr: string; events: CalendarEvent[] } | null>(null);

  const monthNames = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
  ];

  const weekDaysShort = ["L", "M", "X", "J", "V", "S", "D"];

  const getEventsForDay = (year: number, monthIndex: number, day: number) => {
    return events.filter((evt) => {
      const d = new Date(evt.start_date);
      return d.getFullYear() === year && d.getMonth() === monthIndex && d.getDate() === day;
    });
  };

  const handleDayClick = (year: number, monthIndex: number, day: number) => {
    const dayEvts = getEventsForDay(year, monthIndex, day);
    const mStr = (monthIndex + 1).toString().padStart(2, "0");
    const dStr = day.toString().padStart(2, "0");
    const dateStr = `${year}-${mStr}-${dStr}`;

    if (dayEvts.length > 0) {
      setSelectedDayEvents({ dateStr, events: dayEvts });
    } else {
      onSelectDate(dateStr);
    }
  };

  return (
    <div className="space-y-6">
      {/* Grid de 12 Meses */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {monthNames.map((monthName, monthIdx) => {
          const firstDay = new Date(currentYear, monthIdx, 1);
          const lastDay = new Date(currentYear, monthIdx + 1, 0);

          let startDayOfWeek = firstDay.getDay() - 1;
          if (startDayOfWeek === -1) startDayOfWeek = 6;

          const daysInMonth = lastDay.getDate();

          const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);
          const emptyPrefix = Array.from({ length: startDayOfWeek });

          return (
            <div
              key={monthIdx}
              className="rounded-xl border bg-card text-card-foreground p-3.5 shadow-sm space-y-2 hover:border-primary/40 transition-colors"
            >
              <h3 className="font-bold text-xs uppercase tracking-wider text-primary text-center">
                {monthName}
              </h3>

              {/* Encabezado días semana */}
              <div className="grid grid-cols-7 text-center text-[10px] font-semibold text-muted-foreground border-b pb-1">
                {weekDaysShort.map((wd, i) => (
                  <div key={i}>{wd}</div>
                ))}
              </div>

              {/* Días del mes */}
              <div className="grid grid-cols-7 gap-1 text-center text-xs">
                {emptyPrefix.map((_, i) => (
                  <div key={`empty-${i}`} />
                ))}

                {daysArray.map((dayNum) => {
                  const dayEvents = getEventsForDay(currentYear, monthIdx, dayNum);
                  const hasEvents = dayEvents.length > 0;

                  const hasOverdue = dayEvents.some((e) => e.status === "overdue");
                  const hasCompleted = dayEvents.some((e) => e.status === "completed");
                  const hasScheduled = dayEvents.some((e) => e.status === "scheduled");

                  let dotColor = "bg-primary";
                  if (hasOverdue) dotColor = "bg-destructive";
                  else if (hasCompleted) dotColor = "bg-emerald-500";
                  else if (hasScheduled) dotColor = "bg-primary";

                  return (
                    <button
                      key={dayNum}
                      type="button"
                      onClick={() => handleDayClick(currentYear, monthIdx, dayNum)}
                      className={`h-7 w-7 rounded-full flex flex-col items-center justify-center text-[11px] font-medium transition-all mx-auto ${
                        hasEvents
                          ? "bg-accent/80 font-bold hover:scale-110 shadow-xs border border-primary/30"
                          : "hover:bg-muted"
                      }`}
                      title={
                        hasEvents
                          ? `${dayEvents.length} actividad(es) agendada(s)`
                          : `Crear actividad el ${dayNum} de ${monthName}`
                      }
                    >
                      <span>{dayNum}</span>
                      {hasEvents && (
                        <span className={`h-1 w-1 rounded-full ${dotColor} -mt-0.5`} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Drawer / Popover de actividades para el día seleccionado */}
      {selectedDayEvents && (
        <div className="rounded-xl border bg-card p-4 shadow-md space-y-3 animate-in fade-in zoom-in-95">
          <div className="flex items-center justify-between border-b pb-2">
            <h4 className="font-semibold text-sm flex items-center gap-2">
              <CalendarIcon className="h-4 w-4 text-primary" />
              <span>Actividades del {selectedDayEvents.dateStr}</span>
            </h4>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectDate(selectedDayEvents.dateStr)}
                className="text-xs text-primary font-medium hover:underline flex items-center gap-1"
              >
                <span>+ Agregar otra actividad</span>
                <ChevronRight className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => setSelectedDayEvents(null)}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                Cerrar
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
            {selectedDayEvents.events.map((evt) => (
              <div
                key={evt.id}
                onClick={() => onSelectEvent(evt)}
                className="cursor-pointer rounded-lg border p-3 bg-muted/20 hover:bg-muted/40 transition-colors space-y-1"
              >
                <div className="font-semibold text-xs truncate">{evt.title}</div>
                <div className="text-[11px] text-muted-foreground flex justify-between">
                  <span>{eventTypeLabels[evt.event_type]}</span>
                  <span className="capitalize">{evt.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
