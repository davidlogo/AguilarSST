"use client";

import { Button } from "@/components/ui/button";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Plus,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  LayoutGrid,
  CalendarDays,
  CalendarRange,
} from "lucide-react";

export type CalendarViewMode = "year" | "month" | "week";

interface CalendarToolbarProps {
  viewMode: CalendarViewMode;
  onViewModeChange: (mode: CalendarViewMode) => void;
  currentDate: Date;
  onNavigate: (direction: "prev" | "next" | "today") => void;
  onNewEvent: () => void;
  stats: {
    scheduled: number;
    completed: number;
    cancelled: number;
    overdue: number;
  };
}

export default function CalendarToolbar({
  viewMode,
  onViewModeChange,
  currentDate,
  onNavigate,
  onNewEvent,
  stats,
}: CalendarToolbarProps) {
  const getHeaderTitle = () => {
    if (viewMode === "year") {
      return currentDate.getFullYear().toString();
    }
    if (viewMode === "month") {
      return currentDate.toLocaleDateString("es-CO", { month: "long", year: "numeric" });
    }
    // Week view title
    const startOfWeek = new Date(currentDate);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1);
    startOfWeek.setDate(diff);

    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);

    const startMonth = startOfWeek.toLocaleDateString("es-CO", { month: "short", day: "numeric" });
    const endMonth = endOfWeek.toLocaleDateString("es-CO", { month: "short", day: "numeric", year: "numeric" });
    return `${startMonth} - ${endMonth}`;
  };

  return (
    <div className="flex flex-col space-y-4">
      {/* Top row: Navigation & View Mode & Actions */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Left: Month/Year Title & Navigation */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
          <h2 className="text-xl font-bold capitalize flex items-center gap-2">
            <CalendarIcon className="h-5 w-5 text-primary" />
            <span>{getHeaderTitle()}</span>
          </h2>

          <div className="flex items-center gap-1 bg-muted/50 p-1 rounded-lg border">
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={() => onNavigate("prev")}
              title="Anterior"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 px-2 text-xs font-semibold"
              onClick={() => onNavigate("today")}
            >
              Hoy
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={() => onNavigate("next")}
              title="Siguiente"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Center: View Switcher (Anual, Mensual, Semanal) */}
        <div className="flex items-center bg-muted/60 p-1 rounded-lg border shadow-sm">
          <button
            type="button"
            onClick={() => onViewModeChange("year")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              viewMode === "year"
                ? "bg-background text-primary shadow-sm font-semibold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <CalendarRange className="h-3.5 w-3.5" />
            <span>Anual</span>
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange("month")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              viewMode === "month"
                ? "bg-background text-primary shadow-sm font-semibold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <CalendarDays className="h-3.5 w-3.5" />
            <span>Mensual</span>
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange("week")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              viewMode === "week"
                ? "bg-background text-primary shadow-sm font-semibold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>Semanal</span>
          </button>
        </div>

        {/* Right: New Event Button */}
        <Button onClick={onNewEvent} className="w-full md:w-auto bg-primary hover:bg-primary/90 shadow-sm">
          <Plus className="h-4 w-4 mr-2" />
          Nueva Actividad
        </Button>
      </div>

      {/* Bottom row: Status Summary Badges */}
      <div className="flex flex-wrap items-center gap-2 pt-1 border-t text-xs">
        <span className="text-muted-foreground font-medium mr-1">Resumen de Actividades:</span>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium">
          <Clock className="h-3 w-3" /> Programadas: <strong>{stats.scheduled}</strong>
        </span>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-medium">
          <CheckCircle2 className="h-3 w-3" /> Realizadas: <strong>{stats.completed}</strong>
        </span>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gray-500/10 text-gray-600 dark:text-gray-400 border border-gray-500/20 font-medium">
          <XCircle className="h-3 w-3" /> Canceladas: <strong>{stats.cancelled}</strong>
        </span>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-destructive/10 text-destructive border border-destructive/20 font-medium">
          <AlertTriangle className="h-3 w-3" /> Vencidas: <strong>{stats.overdue}</strong>
        </span>
      </div>
    </div>
  );
}
