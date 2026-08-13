"use client";

import { type CalendarEvent, eventTypeLabels } from "../schema";
import { Plus } from "lucide-react";

interface MonthViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  onSelectEvent: (event: CalendarEvent) => void;
  onSelectDate: (dateStr: string) => void;
}

export default function MonthView({
  currentDate,
  events,
  onSelectEvent,
  onSelectDate,
}: MonthViewProps) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Primer día del mes y total de días
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);

  // Ajustar primer día a Lunes (0 = Domingo -> 6, 1 = Lunes -> 0)
  let startDayOfWeek = firstDayOfMonth.getDay() - 1;
  if (startDayOfWeek === -1) startDayOfWeek = 6;

  const totalDays = lastDayOfMonth.getDate();

  // Días del mes anterior para completar la primera semana
  const prevMonthLastDay = new Date(year, month, 0).getDate();
  const prevDays = [];
  for (let i = startDayOfWeek - 1; i >= 0; i--) {
    prevDays.push({
      day: prevMonthLastDay - i,
      month: month - 1,
      year: month === 0 ? year - 1 : year,
      isCurrentMonth: false,
    });
  }

  // Días del mes actual
  const currentDays = [];
  for (let i = 1; i <= totalDays; i++) {
    currentDays.push({
      day: i,
      month,
      year,
      isCurrentMonth: true,
    });
  }

  // Días del mes siguiente para completar la última semana (42 celdas total en grilla 7x6)
  const remainingCells = 42 - (prevDays.length + currentDays.length);
  const nextDays = [];
  for (let i = 1; i <= remainingCells; i++) {
    nextDays.push({
      day: i,
      month: month + 1,
      year: month === 11 ? year + 1 : year,
      isCurrentMonth: false,
    });
  }

  const allCalendarDays = [...prevDays, ...currentDays, ...nextDays];

  const weekDayNames = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

  // Helper para verificar si la fecha coincide
  const getEventsForDay = (y: number, m: number, d: number) => {
    return events.filter((evt) => {
      const evtDate = new Date(evt.start_date);
      return (
        evtDate.getFullYear() === y &&
        evtDate.getMonth() === m &&
        evtDate.getDate() === d
      );
    });
  };

  const today = new Date();
  const isToday = (y: number, m: number, d: number) => {
    return (
      today.getFullYear() === y &&
      today.getMonth() === m &&
      today.getDate() === d
    );
  };

  const getEventBadgeClass = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/25";
      case "cancelled":
        return "bg-gray-500/15 text-gray-700 dark:text-gray-400 border-gray-500/30 hover:bg-gray-500/25 line-through opacity-70";
      case "overdue":
        return "bg-destructive/15 text-destructive border-destructive/30 hover:bg-destructive/25 font-semibold";
      default:
        return "bg-primary/15 text-primary border-primary/30 hover:bg-primary/25";
    }
  };

  return (
    <div className="rounded-xl border bg-card text-card-foreground shadow-sm overflow-hidden flex flex-col">
      {/* Weekday headers */}
      <div className="grid grid-cols-7 border-b bg-muted/40 text-center font-medium text-xs py-2.5">
        {weekDayNames.map((dayName) => (
          <div key={dayName} className="text-muted-foreground uppercase tracking-wider">
            {dayName}
          </div>
        ))}
      </div>

      {/* Grid 7x6 */}
      <div className="grid grid-cols-7 divide-x divide-y auto-rows-fr min-h-[560px]">
        {allCalendarDays.map((cell, idx) => {
          const dayEvents = getEventsForDay(cell.year, cell.month, cell.day);
          const isCurrentDay = isToday(cell.year, cell.month, cell.day);

          // Format date string YYYY-MM-DD
          const monthFormatted = (cell.month + 1).toString().padStart(2, "0");
          const dayFormatted = cell.day.toString().padStart(2, "0");
          const dateStr = `${cell.year}-${monthFormatted}-${dayFormatted}`;

          return (
            <div
              key={idx}
              className={`group relative p-1.5 flex flex-col transition-colors min-h-[90px] ${
                cell.isCurrentMonth
                  ? "bg-background hover:bg-muted/20"
                  : "bg-muted/10 text-muted-foreground/50"
              }`}
            >
              {/* Day Header */}
              <div className="flex items-center justify-between mb-1">
                <span
                  className={`inline-flex items-center justify-center h-6 w-6 rounded-full text-xs font-semibold ${
                    isCurrentDay
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : cell.isCurrentMonth
                      ? "text-foreground"
                      : "text-muted-foreground/60"
                  }`}
                >
                  {cell.day}
                </span>

                {cell.isCurrentMonth && (
                  <button
                    type="button"
                    onClick={() => onSelectDate(dateStr)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground"
                    title="Agregar actividad este día"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Event Chips */}
              <div className="flex-1 space-y-1 overflow-y-auto max-h-[85px]">
                {dayEvents.map((evt) => (
                  <div
                    key={evt.id}
                    onClick={() => onSelectEvent(evt)}
                    className={`cursor-pointer rounded px-1.5 py-0.5 text-[11px] font-medium border truncate transition-all ${getEventBadgeClass(
                      evt.status
                    )}`}
                    title={`${evt.title} (${eventTypeLabels[evt.event_type]})`}
                  >
                    <div className="truncate">
                      <span className="font-bold mr-1">•</span>
                      {evt.title}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
