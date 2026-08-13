"use client";

import { type CalendarEvent, eventTypeLabels } from "../schema";
import { Clock, Plus } from "lucide-react";

interface WeekViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  onSelectEvent: (event: CalendarEvent) => void;
  onSelectDate: (dateStr: string) => void;
}

export default function WeekView({
  currentDate,
  events,
  onSelectEvent,
  onSelectDate,
}: WeekViewProps) {
  // Obtener lunes de la semana actual
  const startOfWeek = new Date(currentDate);
  const dayOfWeek = startOfWeek.getDay();
  const diffToMonday = startOfWeek.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
  startOfWeek.setDate(diffToMonday);

  // Generar los 7 días de la semana
  const weekDays: Date[] = [];
  for (let i = 0; i < 7; i++) {
    const day = new Date(startOfWeek);
    day.setDate(startOfWeek.getDate() + i);
    weekDays.push(day);
  }

  // Horas del día de 07:00 a 19:00
  const hours = Array.from({ length: 13 }, (_, i) => i + 7);

  const today = new Date();

  const getEventsForDayAndHour = (dayDate: Date, hour: number) => {
    return events.filter((evt) => {
      const sDate = new Date(evt.start_date);
      const isSameDay =
        sDate.getFullYear() === dayDate.getFullYear() &&
        sDate.getMonth() === dayDate.getMonth() &&
        sDate.getDate() === dayDate.getDate();

      if (!isSameDay) return false;
      if (evt.is_all_day) return hour === 7; // agrupar todo el día a las 7am

      return sDate.getHours() === hour;
    });
  };

  const getEventBadgeClass = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30";
      case "cancelled":
        return "bg-gray-500/20 text-gray-700 dark:text-gray-400 border-gray-500/40 hover:bg-gray-500/30 line-through opacity-70";
      case "overdue":
        return "bg-destructive/20 text-destructive border-destructive/40 hover:bg-destructive/30 font-semibold";
      default:
        return "bg-primary/20 text-primary border-primary/40 hover:bg-primary/30";
    }
  };

  return (
    <div className="rounded-xl border bg-card text-card-foreground shadow-sm overflow-hidden flex flex-col">
      {/* Week Header */}
      <div className="grid grid-cols-8 border-b bg-muted/40 text-center font-medium text-xs py-2.5 divide-x">
        <div className="flex items-center justify-center text-muted-foreground font-semibold">
          <Clock className="h-3.5 w-3.5 mr-1" /> Hora
        </div>
        {weekDays.map((d, idx) => {
          const isToday =
            today.getFullYear() === d.getFullYear() &&
            today.getMonth() === d.getMonth() &&
            today.getDate() === d.getDate();

          const dayName = d.toLocaleDateString("es-CO", { weekday: "short" });
          const dayNumber = d.getDate();

          return (
            <div key={idx} className="flex flex-col items-center justify-center py-1">
              <span className="text-[11px] text-muted-foreground uppercase font-semibold">{dayName}</span>
              <span
                className={`mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                  isToday ? "bg-primary text-primary-foreground shadow-sm" : "text-foreground"
                }`}
              >
                {dayNumber}
              </span>
            </div>
          );
        })}
      </div>

      {/* Hourly Grid */}
      <div className="overflow-y-auto max-h-[600px] divide-y">
        {hours.map((hour) => {
          const hourLabel = `${hour.toString().padStart(2, "0")}:00`;

          return (
            <div key={hour} className="grid grid-cols-8 divide-x min-h-[60px]">
              {/* Columna Hora */}
              <div className="flex items-start justify-center pt-2 text-[11px] font-mono text-muted-foreground bg-muted/10">
                {hourLabel}
              </div>

              {/* Columnas de los 7 días */}
              {weekDays.map((d, dayIdx) => {
                const dayEvents = getEventsForDayAndHour(d, hour);
                const dateStr = d.toISOString().split("T")[0];

                return (
                  <div
                    key={dayIdx}
                    className="group relative p-1 transition-colors hover:bg-muted/20 min-h-[60px] flex flex-col justify-start gap-1"
                  >
                    {dayEvents.map((evt) => (
                      <div
                        key={evt.id}
                        onClick={() => onSelectEvent(evt)}
                        className={`cursor-pointer rounded-md p-1.5 text-xs border shadow-xs transition-all ${getEventBadgeClass(
                          evt.status
                        )}`}
                      >
                        <div className="font-semibold truncate">{evt.title}</div>
                        <div className="text-[10px] opacity-80 flex items-center justify-between mt-0.5">
                          <span>{eventTypeLabels[evt.event_type]}</span>
                          {evt.is_all_day ? <span>Todo el día</span> : <span>{hourLabel}</span>}
                        </div>
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={() => onSelectDate(dateStr)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity absolute top-1 right-1 p-0.5 rounded bg-background/80 border text-muted-foreground hover:text-foreground"
                      title="Agregar actividad"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
